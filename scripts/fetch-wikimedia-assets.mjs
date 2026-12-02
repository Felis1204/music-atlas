#!/usr/bin/env node
/**
 * Wikimedia Commons Public-Domain & CC Media Curator
 * for 《声律舆图 · 世界音乐史鉴赏图鉴》 (Atlas of Sound)
 *
 * Usage:
 *   node scripts/fetch-wikimedia-assets.mjs [options]
 *
 * Options:
 *   --force         Re-fetch keys even if already verified in media-manifest.json
 *   --all-catalog   Resolve every entry in MEDIA_CATALOG
 *   --dry-run       Query Wikimedia Commons API and print summary without writing JSON
 *   --no-search     Only query exact curated File: titles (skip targeted search fallback)
 *   --keys=a,b,c    Restrict execution to a comma-separated list of mediaKey values
 *   --help          Print usage help
 *
 * Strict provenance policy:
 *   - Never fabricates or guesses image URLs.
 *   - Every URL written to src/data/media-manifest.json is returned directly by the
 *     official Wikimedia Commons API (https://commons.wikimedia.org/w/api.php),
 *     validated to be hosted by Wikimedia Commons, and verified to carry
 *     a Public Domain or free Creative Commons / Free Culture license.
 *   - Unmapped or unresolved keys are cleanly omitted so <AntiqueImage /> renders
 *     its engraved copperplate SVG fallback.
 */

import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const CLUSTERS_DIR = path.join(PROJECT_ROOT, 'src/data/clusters');
const MANIFEST_PATH = path.join(PROJECT_ROOT, 'src/data/media-manifest.json');
const PUBLIC_MEDIA_DIR = path.join(PROJECT_ROOT, 'public/media');

// en.wikipedia.org exposes full InstantCommons access (all Wikimedia Commons files + extmetadata)
// and resolves cleanly across proxies where commons.wikimedia.org may be throttled.
const API_ENDPOINTS = [
  'https://commons.wikimedia.org/w/api.php',
  'https://en.wikipedia.org/w/api.php',
];
const USER_AGENT = 'AtlasOfSound/1.0 (Educational Music History Atlas)';
const THUMB_WIDTH = 960;
// https://www.mediawiki.org/wiki/Common_thumbnail_sizes
const SMALL_THUMB_WIDTHS = [500, 330, 250, 120, 60, 40, 20];
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const BATCH_SIZE = 20;
const BATCH_DELAY_MS = 200;
const DOWNLOAD_CONCURRENCY = 6;
const REQUEST_TIMEOUT_MS = 18000;

const ALLOWED_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const RASTER_URL_RE = /\.(jpe?g|png|webp)(\?.*)?$/i;
const WIKIMEDIA_IMAGE_RE = /^https:\/\/(?:upload|thumb)\.wikimedia\.org\//;
const LOCAL_IMAGE_RE = /^\/media\/[a-z0-9_-]+\.(?:jpeg|jpg|png|webp|gif)$/i;
const SEARCH_EXCLUDED_TITLE_RE =
  /(signature|autograph|grave|tomb|cemetery|plaque|memorial\s*stone|coat\s*of\s*arms|flag\s*of|logo|icon|map\s*of|diagram|score\s*page|stamp|postage|banknote|coin|medal|\.svg$|\.pdf$|\.djvu$|\.ogg$|\.oga$|\.wav$|\.mid$)/i;

/**
 * Curated Wikimedia Commons catalog keyed by `mediaKey`.
 *
 * Every `files` entry is an exact, historically verified Wikimedia Commons `File:...`
 * title listed in priority order. Search terms can surface candidates in a dry run.
 * Only exact curated titles are eligible for automatic download.
 *
 * Covers all 10 eras (44 clusters & historical/free-licensed composers). Living or
 * modern composers without verified free Commons portraits are intentionally omitted
 * so <AntiqueImage /> renders its antique engraved copperplate SVG fallback.
 */
export const MEDIA_CATALOG = {
  // =========================================================================
  // ERA 01 — 上古礼乐与轴心文明 (c01 – c04)
  // =========================================================================
  'cluster-c01': {
    files: ["File:湖北博物館曾侯乙編鐘.jpg", "File:Wuhanbells.jpg"],
    caption: "湖北省博物馆展出的曾侯乙编钟",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-zenghouyi-bells': {
    files: ["File:湖北博物館曾侯乙編鐘.jpg", "File:Wuhanbells.jpg"],
    caption: "湖北省博物馆展出的曾侯乙编钟",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-boya': {
    files: ['File:Guqin-instrument.jpg', 'File:ZhongNiShi.jpg'],
    caption: '七弦古琴（仲尼式）——承载《高山流水》千年文人琴韵',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-cai-wenji': {
    files: [
      'File:宋 佚名 胡笳十八拍 文姬歸漢圖 卷-Eighteen Songs of a Nomad Flute- The Story of Lady Wenji MET DP213004.jpg',
      'File:Anonymous - Eighteen Songs of a Nomad Flute, The Story of Lady Wenji - 1973.120.3 - Metropolitan Museum of Art.jpg',
    ],
    caption: '《胡笳十八拍·文姬归汉图》卷（纽约大都会艺术博物馆藏）',
    fallbackCredit: 'The Metropolitan Museum of Art',
  },
  'composer-ji-kang': {
    files: ['File:The Seven Sages of the Bamboo Grove.jpg'],
    caption: '魏晋《竹林七贤与荣启期》砖画拓本——嵇康抚琴风骨',
    fallbackCredit: 'Nanjing Museum / Wikimedia Commons',
  },
  'composer-qiu-ming': {
    files: ['File:Elegant Orchid.jpg', 'File:Youlan.jpg'],
    caption: '唐抄本《碣石调·幽兰》文字谱（现存最早古琴曲谱）',
    fallbackCredit: 'Tokyo National Museum / Wikimedia Commons',
  },
  'cluster-c02': {
    files: ['File:Citharoedus-bp.jpg', 'File:Seikilos epitaph 01.jpg'],
    caption: "古希腊音乐与记谱传统的存世图像或文物",
    fallbackCredit: 'The Metropolitan Museum of Art',
  },
  'composer-seikilos': {
    files: ['File:Seikilos epitaph 01.jpg'],
    caption: '《塞基洛斯墓志铭》大理石柱（现存最早完整有谱古希腊短歌，丹麦国家博物馆藏）',
    fallbackCredit: 'National Museum of Denmark / Wikimedia Commons',
  },
  'composer-delphic-hymns': {
    files: [
      'File:Delphic hymns to Apollo, 128 BC, inscription in AM of Delphi, 201386a.jpg',
      'File:Delphic hymns to Apollo, 128 BC, inscription in AM of Delphi, 201388.jpg',
    ],
    caption: '公元前 128 年《德尔菲阿波罗颂歌》石刻乐谱（德尔菲考古博物馆藏）',
    fallbackCredit: 'Archaeological Museum of Delphi / Wikimedia Commons',
  },
  'composer-euripides': {
    files: [
      'File:Euripides Pio-Clementino Inv302.jpg',
      'File:Marble bust of the tragedian Euripides. Roman copy (1st century CE) of an original (330 BCE). Altes Museum, Berlin.jpg',
    ],
    caption: '古希腊悲剧诗人欧里庇得斯大理石胸像',
    fallbackCredit: 'Vatican Museums / Wikimedia Commons',
  },
  'composer-mesomedes': {
    files: ['File:Citharoedus-bp.jpg'],
    caption: '古希腊基萨拉琴弹唱传统（柏林画家红绘双耳瓶）',
    fallbackCredit: 'The Metropolitan Museum of Art',
  },
  'cluster-c03': {
    files: ["File:13th century collage of Natya Sastra dance mudra on Chidambaram Nataraja temple eastern gopura.jpg"],
    caption: "印度奇丹巴拉姆纳塔拉贾神庙东塔门的舞姿浮雕",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-vedic-chanters': {
    files: [
      'File:Rigveda MS2097.jpg',
      'File:Rigveda palm leaf, Sanskrit language, Sharada script, Kashmir.jpg',
    ],
    caption: '古印度梵文《吠陀》经典手抄本',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-bharata-muni': {
    files: [
      'File:13th century collage of Natya Sastra dance mudra on Chidambaram Nataraja temple eastern gopura.jpg',
    ],
    caption: '婆罗多仙人《乐舞论》古典乐舞身段石刻',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-rudra-veena': {
    files: [
      'File:Rudraveena1.JPG',
      'File:Rudraveena.JPG',
      'File:Rudra Veena instrument.jpg',
    ],
    caption: '印度古典鲁德拉维纳琴（Rudra Veena）',
    fallbackCredit: 'Wikimedia Commons',
  },
  'cluster-c04': {
    files: ["File:The Queen's Lyre, side view; British Museum, London.jpg"],
    caption: "大英博物馆展出的乌尔王陵王后里拉琴重建件",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-hurrian-hymn': {
    files: [
      'File:Hurrian tablet AO12016 mp3h8901.jpg',
      'File:Hurrian tablet AO12016 mp3h8900.jpg',
    ],
    caption: '乌加里特出土赫里安泥板楔形乐谱（公元前 1400 年）',
    fallbackCredit: 'Louvre / Wikimedia Commons',
  },
  'composer-ur-lyre': {
    files: ["File:The Queen's Lyre, side view; British Museum, London.jpg"],
    caption: "乌尔王陵王后里拉琴重建件，部分部件为现代复原",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-kucha-sujiva': {
    files: ['File:Pipa player from Kizil.jpg'],
    caption: '新疆龟兹克孜尔石窟曲项琵琶天宫伎乐壁画',
    fallbackCredit: 'Wikimedia Commons',
  },

  // =========================================================================
  // ERA 02 — 盛唐长安、中世纪圣咏与丝路黄金时代 (c05 – c09)
  // =========================================================================
  'cluster-c05': {
    files: ["File:莫高窟第112窟-南壁东侧-观无量寿经变之反弹琵琶乐舞-中唐.jpg"],
    fallbackSearch: 'Mogao Caves pipa mural Tang',
    caption: "敦煌莫高窟第 112 窟中唐壁画《反弹琵琶乐舞》",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-dunhuang-pipa': {
    files: ["File:莫高窟第112窟-南壁东侧-观无量寿经变之反弹琵琶乐舞-中唐.jpg"],
    fallbackSearch: 'Mogao Caves Pipa-Player',
    caption: "敦煌莫高窟第 112 窟中唐壁画《反弹琵琶乐舞》",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-tang-xuanzong': {
    files: [
      'File:Tangxuanzong(HD version).jpg',
      'File:Tangxuanzong.jpg',
      'File:Tang-xuanzong.jpg',
    ],
    fallbackSearch: 'Tang Xuanzong portrait painting',
    caption: '唐玄宗李隆基传世画像——长安梨园教坊与十部燕乐大曲鼎盛缔造者',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-wang-wei': {
    files: ['File:Wang Wei 001.jpg'],
    fallbackSearch: 'Wang Wei Tang poet portrait',
    caption: '盛唐「诗佛」王维传世画像——《阳关三叠》千古琴歌词宗',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-chen-kangshi': {
    files: ['File:Qin MET DP302703.jpg', 'File:Guqin-instrument.jpg'],
    fallbackSearch: 'Qin MET guqin instrument',
    caption: "七弦古琴，唐代琴乐条目的相关器物",
    fallbackCredit: 'The Metropolitan Museum of Art',
  },
  'cluster-c06': {
    files: ['File:Songhuizong8.jpg', 'File:Qin MET DP302703.jpg'],
    fallbackSearch: 'Emperor Huizong Listening to the Qin',
    caption: '北宋徽宗赵佶（传）《听琴图》（故宫博物院藏）——宋代文人琴韵与雅集写照',
    fallbackCredit: 'Palace Museum / Public Domain',
  },
  'composer-jiang-kui': {
    files: ['File:Songhuizong3.jpg', 'File:Songhuizong8.jpg'],
    fallbackSearch: 'Song Dynasty plum blossom painting',
    caption: '宋代《腊梅山禽图》——与白石道人姜夔《暗香》《疏影》词调同源的南宋雅意',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-guo-mian': {
    files: ['File:Imaginary tour through Xiao-xiang.jpg'],
    fallbackSearch: 'Imaginary tour through Xiao-xiang Song',
    caption: '南宋李氏《潇湘卧游图》卷（东京国立博物馆藏）——郭沔《潇湘水云》同代烟波画境',
    fallbackCredit: 'Tokyo National Museum / Public Domain',
  },
  'composer-huan-yi': {
    files: ['File:Manual of Plum Blossom Painting.jpg', 'File:Songhuizong3.jpg'],
    fallbackSearch: 'Manual of Plum Blossom Painting Song',
    caption: '南宋宋伯仁《梅花喜神谱》——呼应古琴《梅花三弄》凌霜清韵',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'cluster-c07': {
    files: ['File:Notre-Dame de Paris, facade.jpg'],
    fallbackSearch: 'Notre-Dame de Paris facade',
    caption: '巴黎圣母院西立面——十二至十三世纪早期复调奥尔加农的诞生地',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-gregorian-chant': {
    files: ['File:Viderunt omnes (Graduale).jpg'],
    fallbackSearch: 'Gregorian chant manuscript graduale',
    caption: '中世纪拉丁圣咏《普世瞻仰》（Viderunt omnes）方头纽姆谱羊皮纸手抄本',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-hildegard': {
    files: [
      'File:Hildegard von Bingen.jpg',
      'File:Meister des Hildegardis-Codex 001 cropped.jpg',
    ],
    fallbackSearch: 'Hildegard von Bingen Scivias manuscript',
    caption: '希尔德加德·冯·宾根《知主之道》（Scivias）中世纪泥金手抄本插画',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-perotin': {
    files: ['File:Pérotin - Viderunt omnes.jpg'],
    fallbackSearch: 'Perotin Viderunt omnes manuscript',
    caption: '佩罗坦四声部奥尔加农《普世瞻仰》（美第奇-洛伦齐图书馆手抄本 Pluteo 29.1）',
    fallbackCredit: 'Biblioteca Medicea Laurenziana / Public Domain',
  },
  'composer-machaut': {
    files: [
      'File:Machaut 1.jpg',
      'File:Guillaume de Machaut - Kyrie da Missa de Notre-Dame.jpg',
      'File:Œuvres poétiques de Guillaume de Machaut - BNF Fr1586 f1.jpg',
    ],
    fallbackSearch: 'Guillaume de Machaut manuscript',
    caption: '十四世纪法国泥金手抄本插画：自然女神将修辞与音乐献给纪尧姆·德·马肖',
    fallbackCredit: 'Bibliothèque nationale de France / Public Domain',
  },
  'cluster-c08': {
    files: ['File:Gagaku orchestra01.JPG', 'File:Gagaku.jpg'],
    fallbackSearch: 'Gagaku orchestra Japan',
    caption: '日本宫廷雅乐（Gagaku）管弦合奏——盛唐大曲的东亚活化石',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-gagaku-tang': {
    files: ["File:Bugaku (Izumo Taisha).jpg"],
    fallbackSearch: 'Bugaku Dance screen Japan',
    caption: "出云大社藏《舞乐图》屏风，狩野派，江户初期",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-heian-kangen': {
    files: [
      'File:Sho (wind instrument), Japan, 1800s AD, wood, lacquer, bamboo, silver - Peabody Essex Museum - DSC07499.jpg',
      'File:Gagaku orchestra01.JPG',
    ],
    fallbackSearch: 'Sho wind instrument Gagaku Japan',
    caption: '日本雅乐十七簧笙（Shō）——奏响平安管弦标志性「合竹」和声光晕',
    fallbackCredit: 'Peabody Essex Museum / Wikimedia Commons',
  },
  'composer-heian-biwa': {
    files: ['File:Types of Biwa, Japanese traditional instrument.jpg'],
    fallbackSearch: 'Biwa Japanese traditional lute',
    caption: '日本古典乐琵琶与平家琵琶形制谱系——平安雅乐与《平家物语》盲僧说唱之源',
    fallbackCredit: 'Wikimedia Commons',
  },
  'cluster-c09': {
    files: ['File:Œd MET DP340079.jpg', 'File:Arabic Oud.jpg'],
    fallbackSearch: 'Arabic Oud instrument museum',
    caption: '阿拉伯古典乌德琴（Oud）——巴格达黄金时代木卡姆律学载体',
    fallbackCredit: 'The Metropolitan Museum of Art',
  },
  'composer-al-farabi': {
    files: [
      'File:Al-Farabi.jpg',
      'File:Al-Farabi Alpharabius philosophus (titel op object) Liber Chronicarum (serietitel), RP-P-2016-49-86-16.jpg',
    ],
    fallbackSearch: 'Al-Farabi portrait',
    caption: '伊斯兰黄金时代哲人兼乐律学家阿尔·法拉比历史画像（《音乐大全》作者）',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-safi-al-din': {
    files: ['File:Œd MET DP340079.jpg', 'File:Arabic Oud.jpg'],
    fallbackSearch: 'Arabic Oud lute MET',
    caption: '古典乌德琴（纽约大都会艺术博物馆藏）——萨菲·丁·乌尔马维十七音律与音阶圈理论实器',
    fallbackCredit: 'The Metropolitan Museum of Art',
  },
  'composer-ziryab': {
    files: [
      'File:Mosque of Cordoba.jpg',
      'File:Cordoba Mosque 16. Mihrab.jpg',
      'File:Monumento a Ziryab 001.JPG',
    ],
    fallbackSearch: 'Mosque of Cordoba arches',
    caption: '西班牙科尔多瓦大清真寺拱廊——齐里亚布创立安达卢斯努巴乐派的黄金都城',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-persian-radif': {
    files: [
      'File:Setar, from the manuscript MURAQQA.jpg',
      'File:Setar.jpg',
      'File:Persian ney with 6 holes.jpg',
    ],
    fallbackSearch: 'Persian setar ney instrument',
    caption: "波斯古典音乐的相关乐器",
    fallbackCredit: 'Wikimedia Commons',
  },

  // =========================================================================
  // ERA 03 — 文艺复兴复调巅峰、明代昆曲与奥斯曼/莫卧儿古典 (c10 – c14)
  // =========================================================================
  'cluster-c10': {
    files: ['File:Basilica di San Marco.jpg'],
    fallbackSearch: 'Basilica di San Marco Venice',
    caption: '威尼斯圣马可大教堂——双唱诗楼复合唱与文艺复兴多声部黄金圣殿',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-josquin': {
    files: ['File:Josquin des Prez.jpg', 'File:Josquin.jpg'],
    fallbackSearch: 'Josquin des Prez portrait',
    caption: '文艺复兴法-佛兰德复调宗师若斯坎·德普雷版画肖像（据 1611 年木刻）',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-palestrina': {
    files: ['File:Giovanni Pierluigi da Palestrina.jpg'],
    fallbackSearch: 'Giovanni Pierluigi da Palestrina portrait',
    caption: '文艺复兴罗马乐派宗师帕莱斯特里纳肖像',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-lassus': {
    files: ['File:Orlande de Lassus.jpg', 'File:Orlando di Lasso.jpg'],
    fallbackSearch: 'Orlande de Lassus portrait',
    caption: '奥兰多·迪·拉索肖像（博洛尼亚国际音乐博物馆藏）',
    fallbackCredit: 'Museo Internazionale e Biblioteca della Musica',
  },
  'composer-giovanni-gabrieli': {
    files: ["File:Basilica di San Marco.jpg"],
    fallbackSearch: 'Giovanni Gabrieli portrait',
    caption: "威尼斯圣马可大教堂，乔瓦尼·加布里埃利任职的场所",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-gesualdo': {
    files: [
      'File:Carlo Gesualdo 02.jpg',
      'File:Gesualdo3.jpg',
      'File:Carlo Gesualdo.png',
    ],
    fallbackSearch: 'Carlo Gesualdo portrait',
    caption: '韦诺萨亲王、晚期文艺复兴半音奇才卡洛·杰苏阿尔多肖像',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'cluster-c11': {
    files: ['File:8-course-tenor-renaissance-lute-04.jpg'],
    fallbackSearch: 'Renaissance lute instrument',
    caption: '文艺复兴八复弦次中音琉特琴——伊丽莎白时代忧郁琴歌的亲密伴侣',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-tallis': {
    files: ['File:Thomas Tallis.jpg'],
    fallbackSearch: 'Thomas Tallis portrait engraving',
    caption: '都铎英格兰复调大师托马斯·塔利斯铜版肖像',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-byrd': {
    files: ['File:William Byrd (1543-1643) portrait.png'],
    fallbackSearch: 'William Byrd composer portrait',
    caption: '威廉·伯德肖像版画，杰拉德·范德古赫特刻制，约 1730–1770 年',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-dowland': {
    files: ["File:8-course-tenor-renaissance-lute-04.jpg"],
    fallbackSearch: 'John Dowland portrait',
    caption: "文艺复兴八复弦次中音琉特琴，道兰琴歌的相关器物",
    fallbackCredit: 'Wikimedia Commons',
  },
  'cluster-c12': {
    files: ['File:Kunqu Mudanting Scene.jpg', 'File:Kunqu - Dan.jpg'],
    fallbackSearch: 'Kunqu Mudanting opera',
    caption: '昆曲《牡丹亭》水磨腔舞台身段——明代江南文人剧乐巅峰',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-tang-xianzu': {
    files: [
      'File:湯顯祖.jpg',
      'File:The Peony Pavilion WDL7112.jpg',
      'File:The Four Dreams of Linchuan WDL11395.jpg',
    ],
    fallbackSearch: 'The Peony Pavilion Tang Xianzu',
    caption: '明代剧作家汤显祖传世画像——《临川四梦·牡丹亭》词曲宗师',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-yushan-guqin': {
    files: ['File:Qin MET DP302703.jpg', 'File:Guqin-instrument.jpg'],
    fallbackSearch: 'Qin MET guqin',
    caption: "七弦古琴，虞山琴派条目的相关器物",
    fallbackCredit: 'The Metropolitan Museum of Art',
  },
  'composer-ming-guqin': {
    files: ['File:Guqin-instrument.jpg', 'File:ZhongNiShi.jpg'],
    fallbackSearch: 'Guqin instrument zither',
    caption: "七弦古琴，明清琴乐条目的相关器物",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-zhu-zaiyu': {
    files: ['File:乐律全书全-1154.jpg'],
    fallbackSearch: 'Zhu Zaiyu Yuelu Quanshu',
    caption: '明代朱载堉《乐律全书》古籍书影——人类史上首创「新法密率」十二平均律',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'cluster-c13': {
    files: ['File:Bhairava raga, Ragamala, Chunar, 1591.jpg'],
    fallbackSearch: 'Ragamala Mughal miniature painting',
    caption: '1591 年印度莫卧儿时期《拉格画谱·拜拉瓦拉格》（Ragamala）细密画',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-tansen': {
    files: [
      'File:Tansen of Gwalior. (11.8x6.7cm) Mughal. 1585-90. National Museum, New Delhi..jpg',
    ],
    fallbackSearch: 'Tansen Mughal miniature National Museum',
    caption: '莫卧儿帝国阿克巴宫廷乐圣坦森细密画肖像（约 1585–1590 年，新德里国家博物馆藏）',
    fallbackCredit: 'National Museum, New Delhi / Public Domain',
  },
  'composer-hindustani-sitar': {
    files: [
      'File:Sitar.jpg',
      'File:Several instruments of India, drawn by Walt Crowley.jpg',
    ],
    fallbackSearch: 'Sitar Indian classical instrument',
    caption: '北印度兴都斯坦古典西塔琴（Sitar）——共鸣弦与拉格即兴的灵魂',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-purandara-dasa': {
    files: ['File:Purandara Dasa Pitamaha of Carnatic music Indian classical.jpg'],
    fallbackSearch: 'Purandara Dasa Carnatic',
    caption: '南印度卡纳提克古典音乐之父普兰达拉·达萨历史画像',
    fallbackCredit: 'Wikimedia Commons',
  },
  'cluster-c14': {
    files: ['File:Whirling Dervishes.jpg', 'File:Whirlingdervishes.JPG'],
    fallbackSearch: 'Whirling Dervishes Mevlevi ceremony',
    caption: '土耳其梅夫莱维苏菲旋转礼乐（Sema）——奈伊芦笛与奥斯曼宫廷木卡姆的灵性共振',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-mevlevi-sufi': {
    files: [
      'File:Whirling dervishes from Konya in Tunis.jpg',
      'File:Whirling Dervishes.jpg',
    ],
    fallbackSearch: 'Mevlevi whirling dervishes Konya',
    caption: '科尼亚梅夫莱维苏菲乐团与旋转舞仪轨',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-cantemir': {
    files: [
      'File:Dimitrie Cantemir - portrait from Descriptio Moldaviae, 1716.jpg',
      'File:Dimitrie Cantemir 02.jpg',
    ],
    fallbackSearch: 'Dimitrie Cantemir portrait',
    caption: "迪米特里·坎特米尔相关图像",
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-amannisa-khan': {
    files: ['File:El muqam uyghur del Xinjiang.jpg'],
    fallbackSearch: 'Uyghur Muqam Xinjiang',
    caption: '新疆维吾尔十二木卡姆传统乐师合奏——阿曼尼莎汗与喀什—叶尔羌木卡姆千年薪火',
    fallbackCredit: 'Wikimedia Commons',
  },

  // =========================================================================
  // ERA 04 — 巴洛克辉煌与东亚器乐成熟 (c15 – c19)
  // =========================================================================
  'cluster-c15': {
    files: [
      'File:Violin, 1716-Antonio Stradivari.jpg',
      'File:Stradivarius violin, Palacio Real, Madrid.jpg',
    ],
    caption: '安东尼奥·斯特拉迪瓦里制琴工艺（1716 年）——意大利巴洛克弦乐巅峰',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-monteverdi': {
    files: [
      'File:Claudio Monteverdi.jpg',
      'File:Bernardo Strozzi - Claudio Monteverdi (c.1630).jpg',
    ],
    caption: '贝尔纳多·斯特罗齐绘《克劳迪奥·蒙特威尔第像》（约 1630 年）',
    fallbackCredit: 'Bernardo Strozzi',
  },
  'composer-corelli': {
    files: [
      'File:Arcangelo Corelli, portrait by Hugh Howard (1697).jpg',
      'File:Arcangelo corelli.jpg',
    ],
    caption: '休·霍华德绘《阿坎杰洛·科雷利像》（1697 年）',
    fallbackCredit: 'Hugh Howard',
  },
  'composer-vivaldi': {
    files: ['File:Antonio Vivaldi.jpg'],
    caption: '安东尼奥·维瓦尔第肖像（博洛尼亚国际音乐博物馆藏，约 1723 年）',
    fallbackCredit: 'Museo Internazionale e Biblioteca della Musica',
  },
  'composer-domenico-scarlatti': {
    files: ['File:Retrato de Domenico Scarlatti.jpg'],
    caption: '多明戈·安东尼奥·贝拉斯科绘《多梅尼科·斯卡拉蒂像》（1738 年）',
    fallbackCredit: 'Domingo Antonio Velasco',
  },
  'composer-pergolesi': {
    files: [
      'File:G.B.Pergolesi.jpg',
      'File:Giovanni Battista Pergolesi.jpg',
    ],
    caption: '乔瓦尼·巴蒂斯塔·佩尔戈莱西肖像',
    fallbackCredit: 'Wikimedia Commons',
  },
  'cluster-c16': {
    files: [
      'File:Sauer organ Thomaskirche Leipzig 01.JPG',
      'File:Sauer organ in Thomaskirche (Leipzig).jpg',
    ],
    caption: '莱比锡圣托马斯教堂内部与管风琴——巴赫任乐长二十七载之地',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-j-s-bach': {
    files: ['File:Johann Sebastian Bach 1746.jpg', 'File:Bach.jpg'],
    caption: '埃利亚斯·戈特洛布·豪斯曼绘《约翰·塞巴斯蒂安·巴赫像》（1746 年）',
    fallbackCredit: 'Elias Gottlob Haussmann',
  },
  'composer-handel': {
    files: ['File:George Frideric Handel by Balthasar Denner.jpg'],
    caption: '巴尔塔萨·登纳绘《格奥尔格·弗里德里希·亨德尔像》（约 1726–1728 年）',
    fallbackCredit: 'Balthasar Denner',
  },
  'composer-pachelbel': {
    files: ['File:Pachelbel-hexachordum-cover.jpg'],
    caption: '约翰·帕赫贝尔《阿波罗六弦琴》（Hexachordum Apollinis, 1699）铜版扉页',
    fallbackCredit: '1699 Engraving / Public Domain',
  },
  'cluster-c17': {
    files: [
      'File:Chateau Versailles Galerie des Glaces.jpg',
      'File:Taskin1.jpg',
    ],
    caption: '凡尔赛宫镜厅——法国巴洛克宫廷芭蕾与室内乐的辉煌舞台',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-lully': {
    files: [
      'File:Paul Mignard - Jean-Baptiste Lully.jpg',
      'File:Portrait of Jean-Baptiste Lully MET DP834269.jpg',
    ],
    caption: '保罗·米尼亚尔绘《让-巴蒂斯特·吕利像》',
    fallbackCredit: 'Paul Mignard',
  },
  'composer-couperin': {
    files: ['File:François Couperin.jpg', 'File:Francois Couperin 2.jpg'],
    caption: '安德烈·布伊绘《弗朗索瓦·库普兰像》（凡尔赛宫藏）',
    fallbackCredit: 'André Bouys',
  },
  'composer-rameau': {
    files: ['File:Jean-Philippe Rameau by Jacques Aved.jpg'],
    caption: '雅克·阿韦德绘《让-菲利普·拉莫持小提琴像》（约 1728 年）',
    fallbackCredit: 'Joseph Aved',
  },
  'composer-marin-marais': {
    files: ['File:Marin-marais.jpg', 'File:Marin Marais 2.jpg'],
    caption: '安德烈·布伊绘《马兰·马雷持维奥尔琴像》（1704 年）',
    fallbackCredit: 'André Bouys',
  },
  'cluster-c18': {
    files: ["File:Portrait of Henry Purcell.png", "File:Purcell portrait.jpg"],
    caption: "英格兰作曲家亨利·珀塞尔肖像",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-purcell': {
    files: ["File:Portrait of Henry Purcell.png", "File:Purcell portrait.jpg"],
    caption: "英格兰作曲家亨利·珀塞尔肖像",
    fallbackCredit: 'Wikimedia Commons',
  },
  'cluster-c19': {
    files: ['File:Japanese Koto.jpg', 'File:Koto by Fumie Hihara 2016.png'],
    caption: '日本近世十三弦古筝（Koto）——江户器乐清雅风骨',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-yatsuhashi-kengyo': {
    files: ['File:Japanese Koto.jpg', 'File:Koto by Fumie Hihara 2016.png'],
    caption: '江户筝曲十三弦古筝——八桥检校《六段之调》传世乐器',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-shakuhachi-komuso': {
    files: [
      'File:Daikokuji-Sasayama Komusō Shakuhachi 大国寺（篠山市）丹波茶祭り 虚無僧 DSCF1443.jpg',
      'File:Komuso (monk) of Japan - shakuhachi players - MIM PHX (2014-02-09 13.28.31 by ksblack99).jpg',
    ],
    caption: '头戴天盖吹奏尺八的普化宗虚无僧——「吹禅」一音成佛传统',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-myoan-shakuhachi': {
    files: ['File:Shakuhachi.jpg'],
    caption: '真竹制日本古典尺八（Shakuhachi）',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-kabuki-nagauta': {
    files: [
      'File:Fumie Hihara, au shamisen (danse du Kabuki, musée Guimet).jpg',
    ],
    caption: '歌舞伎长呗三味线（Shamisen）演奏（巴黎吉美博物馆演出）',
    fallbackCredit: 'Wikimedia Commons',
  },

  // =========================================================================
  // ERA 05 — 维也纳古典主义、清代戏曲丝竹与南印卡纳提克三圣 (c20 – c22)
  // =========================================================================
  'cluster-c20': {
    files: [
      'File:Schloss Esterhazy 30045 in A-7000 Eisenstadt (b).jpg',
      'File:Musikverein Goldener Saal.jpg',
    ],
    fallbackSearch: 'Schloss Esterhazy Eisenstadt',
    caption: '奥地利艾森施塔特埃斯特哈齐宫——海顿执掌近三十载、孕育维也纳古典交响的摇篮',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-haydn': {
    files: ['File:Joseph Haydn, portrait by Thomas Hardy.jpg'],
    fallbackSearch: 'Joseph Haydn portrait Thomas Hardy',
    caption: '托马斯·哈迪绘《约瑟夫·海顿像》（1791 年）',
    fallbackCredit: 'Thomas Hardy',
  },
  'composer-mozart': {
    files: ['File:Barbara Krafft - Porträt Wolfgang Amadeus Mozart (1819).jpg'],
    fallbackSearch: 'Wolfgang Amadeus Mozart portrait Barbara Krafft',
    caption: '芭芭拉·克拉夫特绘《沃尔夫冈·阿马德乌斯·莫扎特像》（1819 年）',
    fallbackCredit: 'Barbara Krafft',
  },
  'composer-beethoven': {
    files: [
      "File:Joseph Karl Stieler's Beethoven mit dem Manuskript der Missa solemnis.jpg",
      'File:Beethoven.jpg',
    ],
    fallbackSearch: 'Ludwig van Beethoven portrait Stieler',
    caption: '约瑟夫·卡尔·施蒂勒绘《路德维希·范·贝多芬像》（1820 年）',
    fallbackCredit: 'Joseph Karl Stieler',
  },
  'cluster-c21': {
    files: ['File:Pipa (琵琶 ) - MET 89.4.52.jpg'],
    fallbackSearch: 'Chinese pipa instrument museum',
    caption: '19 世纪中国琵琶，纽约大都会艺术博物馆藏（89.4.52）',
    fallbackCredit: 'The Metropolitan Museum of Art',
  },
  'composer-hua-qiuping': {
    files: ["File:Pipa.JPG"],
    fallbackSearch: 'Pipa Chinese lute MET',
    caption: "清代十四品琵琶，华秋苹琵琶谱条目的相关器物",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-jiangnan-sizhu': {
    files: [
      'File:Dizi2.JPG',
      'File:Erhu in the Mets.jpg',
      'File:Chinese flutes circa 1900.JPG',
    ],
    fallbackSearch: 'Chinese dizi flute instrument',
    caption: '江南丝竹传统竹笛与丝弦乐器——《春江花月夜》与《欢乐歌》的委婉加花声景',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-peking-opera': {
    files: [
      'File:Peking opera orchestra.jpg',
      'File:Peking Opera 1.JPG',
      'File:Peking opera 3.JPG',
    ],
    fallbackSearch: 'Peking opera orchestra performance',
    caption: '京剧文武场乐队与舞台风华——板鼓、京胡与西皮二黄的百年戏韵',
    fallbackCredit: 'Wikimedia Commons',
  },
  'cluster-c22': {
    files: [
      'File:Saraswati veena (Indian long-necked lute).png',
      'File:Saraswati-veena.jpg',
    ],
    fallbackSearch: 'Saraswati veena Carnatic instrument',
    caption: '南印度萨拉斯瓦蒂维纳琴（Saraswati Veena）——丹焦尔卡纳提克古典乐派的核心弦器',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-tyagaraja': {
    files: [
      'File:Tyagaraja.jpg',
      'File:Sri Tyagaraja.png',
      'File:Rajam S Tyagaraja.jpg',
    ],
    fallbackSearch: 'Tyagaraja Carnatic composer',
    caption: "提亚加拉贾的后世纪念图像",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-dikshitar': {
    files: [
      'File:Saraswati-veena.jpg',
      'File:Saraswati veena (Indian long-necked lute).png',
    ],
    fallbackSearch: 'Saraswati veena Indian lute',
    caption: '萨拉斯瓦蒂维纳琴——穆图斯瓦米·迪克希塔慢板克里蒂与维纳琴演奏传统',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-syama-sastri': {
    files: [
      'File:Tuning Pegs (Kunti) of Saraswati Veena.jpg',
      'File:Saraswati-veena.jpg',
    ],
    fallbackSearch: 'Saraswati veena tuning pegs',
    caption: '南印度丹焦尔卡纳提克维纳琴弦轴细部——呼应夏玛·沙斯特里精妙错拍节律',
    fallbackCredit: 'Wikimedia Commons',
  },

  // =========================================================================
  // ERA 06 — 浪漫主义洪流、美声歌剧与爪哇巴厘甘美兰 (c23 – c26)
  // =========================================================================
  'cluster-c23': {
    files: [
      'File:Festspielhaus Bayreuth 1900.jpg',
      'File:Festspielhaus Bayreuth 2016.jpg',
      'File:Bayreuth Festspielhaus Seite.JPG',
    ],
    fallbackSearch: 'Festspielhaus Bayreuth Germany',
    caption: '德国拜罗伊特节日剧院（约 1900 年）——瓦格纳「整体艺术」与德奥浪漫乐剧圣殿',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-schubert': {
    files: [
      'File:Franz Schubert, watercolor portrait by Wilhelm August Rieder, 1825.jpg',
      'File:Franz Schubert by Wilhelm August Rieder.jpeg',
    ],
    fallbackSearch: 'Franz Schubert portrait Wilhelm August Rieder',
    caption: '威廉·奥古斯特·里德绘《弗朗茨·舒伯特水彩像》（1825 年）',
    fallbackCredit: 'Wilhelm August Rieder',
  },
  'composer-mendelssohn': {
    files: [
      'File:Felix Mendelssohn Bartholdy - Edward Magnus 1846.jpg',
      'File:Felix Mendelssohn by Horace Vernet1831.JPG',
    ],
    fallbackSearch: 'Felix Mendelssohn portrait Edward Magnus',
    caption: '爱德华·马格努斯绘《费利克斯·门德尔松肖像》（1846 年）',
    fallbackCredit: 'Eduard Magnus',
  },
  'composer-schumann': {
    files: ['File:Robert-schumann.jpg'],
    fallbackSearch: 'Robert Schumann portrait',
    caption: '罗伯特·舒曼历史肖像',
    fallbackCredit: 'Public Domain',
  },
  'composer-brahms': {
    files: ['File:JohannesBrahms.jpg'],
    fallbackSearch: 'Johannes Brahms portrait',
    caption: '约翰内斯·勃拉姆斯晚年肖像照',
    fallbackCredit: 'Public Domain',
  },
  'composer-wagner': {
    files: ['File:RichardWagner.jpg'],
    fallbackSearch: 'Richard Wagner portrait 1871',
    caption: '弗朗茨·汉夫施滕格尔摄《理查德·瓦格纳像》（1871 年）',
    fallbackCredit: 'Franz Hanfstaengl',
  },
  'cluster-c24': {
    files: ['File:Palais Garnier.jpg'],
    fallbackSearch: 'Palais Garnier Paris Opera',
    caption: '巴黎加尼叶歌剧院（Palais Garnier）——十九世纪巴黎浪漫主义音乐与沙龙之都地标',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-berlioz': {
    files: ['File:Hector Berlioz (1857).PNG'],
    fallbackSearch: 'Hector Berlioz portrait',
    caption: '埃克托·柏辽兹肖像照（1857 年）',
    fallbackCredit: 'Public Domain',
  },
  'composer-chopin': {
    files: ['File:Frederic Chopin photo.jpeg', 'File:Chopin 1849.png'],
    fallbackSearch: 'Frederic Chopin portrait Bisson',
    caption: "弗雷德里克·肖邦银版肖像",
    fallbackCredit: 'Louis-Auguste Bisson',
  },
  'composer-liszt': {
    files: ['File:Liszt-1870.jpg'],
    fallbackSearch: 'Franz Liszt portrait photo',
    caption: '弗朗茨·李斯特历史摄影肖像（约 1870 年）',
    fallbackCredit: 'Public Domain',
  },
  'composer-bizet': {
    files: [
      'File:Georges bizet.jpg',
      'File:Félix Henri Giacomotti - Georges Bizet (1838-1875), compositeur - P2501 - Musée Carnavalet.jpg',
    ],
    fallbackSearch: 'Georges Bizet portrait Carjat',
    caption: '艾蒂安·卡尔雅摄《乔治·比才历史肖像照》',
    fallbackCredit: 'Étienne Carjat',
  },
  'cluster-c25': {
    files: ['File:Teatro alla Scala.jpg'],
    fallbackSearch: 'Teatro alla Scala Milan',
    caption: '米兰斯卡拉大剧院（Teatro alla Scala）——意大利美声歌剧与威尔第史诗首演圣殿',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-rossini': {
    files: ['File:Composer Rossini G 1865 by Carjat.jpg'],
    fallbackSearch: 'Gioachino Rossini portrait Carjat',
    caption: '艾蒂安·卡尔雅摄《焦阿基诺·罗西尼像》（1865 年）',
    fallbackCredit: 'Étienne Carjat',
  },
  'composer-bellini': {
    files: [
      'File:Vincenzo bellini.jpg',
      'File:Vincenzo Bellini by Roberto Focosi (before 1862) - Archivio Storico Ricordi ICON010621.jpg',
    ],
    fallbackSearch: 'Vincenzo Bellini portrait',
    caption: '美声歌剧抒情巨匠温琴佐·贝利尼历史肖像',
    fallbackCredit: 'Public Domain / Archivio Storico Ricordi',
  },
  'composer-paganini': {
    files: ['File:NiccoloPaganini.jpg', 'File:Paganini.jpeg'],
    fallbackSearch: 'Niccolo Paganini portrait Ingres',
    caption: '让-奥古斯特-多米尼克·安格尔绘《尼科洛·帕格尼尼像》（1819 年）',
    fallbackCredit: 'Jean-Auguste-Dominique Ingres',
  },
  'composer-verdi': {
    files: [
      'File:Boldini - Ritratto di Giuseppe Verdi (1886) Google Art Project.jpg',
      'File:Giuseppe Verdi by Giovanni Boldini.jpg',
    ],
    fallbackSearch: 'Giuseppe Verdi portrait Boldini',
    caption: '乔瓦尼·博尔迪尼绘《朱塞佩·威尔第像》（1886 年）',
    fallbackCredit: 'Giovanni Boldini',
  },
  'cluster-c26': {
    files: [
      'File:Raffles Musical Instruments of Java Gamelan Salindro.jpg',
      'File:Javanese Gamelan.jpg',
    ],
    fallbackSearch: 'Javanese Gamelan Salindro instruments',
    caption: '爪哇青铜甘美兰（Gamelan）斯伦德罗乐器图谱',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-java-gamelan': {
    files: [
      'File:Gamelan-Yogyakarta.jpg',
      'File:Yogyakarta Indonesia Gamelan-players-with-gendèr-02.jpg',
      'File:Javanese Gamelan.jpg',
    ],
    fallbackSearch: 'Javanese gamelan Yogyakarta',
    caption: '中爪哇日惹宫廷青铜甘美兰合奏——绵密多层的轮回锣律（Colotomic Structure）',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-bali-gamelan': {
    files: [
      'File:Gamelan Bali.jpg',
      'File:Kecak Dance Bali.jpg',
      'File:Balinese Gamelan - Trompong.jpg',
    ],
    fallbackSearch: 'Balinese gamelan gong kebyar',
    caption: '巴厘岛甘美兰青铜击乐与电光火石般的「科特坎」交错声部',
    fallbackCredit: 'Wikimedia Commons',
  },

  // =========================================================================
  // ERA 07 — 民族乐派觉醒、法国印象主义与世纪末交响黄昏 (c27 – c32)
  // =========================================================================
  'cluster-c27': {
    files: ['File:Mariinsky Theatre001.jpg'],
    fallbackSearch: 'Mariinsky Theatre Saint Petersburg',
    caption: '圣彼得堡马林斯基剧院——俄罗斯强力集团与柴可夫斯基歌剧芭蕾黄金舞台',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-mussorgsky': {
    files: ['File:Modest Músorgski, por Iliá Repin.jpg'],
    fallbackSearch: 'Modest Mussorgsky portrait Repin',
    caption: '伊利亚·列宾绘《莫杰斯特·穆索尔斯基像》（1881 年）',
    fallbackCredit: 'Ilya Repin',
  },
  'composer-rimsky-korsakov': {
    files: ['File:Nikolai A. Rimsky-Korsakov.jpg'],
    fallbackSearch: 'Nikolai Rimsky-Korsakov portrait Repin',
    caption: '管弦乐配器宗师尼古拉·里姆斯基-科萨科夫历史肖像',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-tchaikovsky': {
    files: ['File:Chaikovskiy PI 1893.jpg'],
    fallbackSearch: 'Pyotr Ilyich Tchaikovsky portrait 1893',
    caption: "彼得·伊里奇·柴可夫斯基肖像",
    fallbackCredit: 'Alfred Fedetsky',
  },
  'composer-rachmaninoff': {
    files: ['File:Rachmaninoff.jpg'],
    fallbackSearch: 'Sergei Rachmaninoff portrait',
    caption: '谢尔盖·拉赫玛尼诺夫历史肖像照',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'cluster-c28': {
    files: ['File:Rudolfinum Prague.jpg'],
    fallbackSearch: 'Rudolfinum Prague',
    caption: '布拉格鲁道夫音乐厅（Rudolfinum）——捷克爱乐与波西米亚民族乐派殿堂',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-smetana': {
    files: ['File:Smetana.jpg'],
    fallbackSearch: 'Bedrich Smetana portrait',
    caption: '捷克民族乐派奠基人贝德里赫·斯美塔那历史肖像照',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-dvorak': {
    files: ['File:Antonín Dvořák.jpg'],
    fallbackSearch: 'Antonin Dvorak portrait',
    caption: '安东宁·德沃夏克历史肖像照',
    fallbackCredit: 'Public Domain',
  },
  'composer-janacek': {
    files: ['File:Leoš Janáček.jpg'],
    fallbackSearch: 'Leos Janacek portrait',
    caption: '摩拉维亚语调旋律大师莱奥什·雅纳切克历史肖像照',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'cluster-c29': {
    files: ['File:Troldhaugen 1022.jpg'],
    fallbackSearch: 'Troldhaugen Grieg Bergen',
    caption: '挪威卑尔根特罗尔豪根（Troldhaugen）——爱德华·格里格依峡湾而建的创作故居',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-grieg': {
    files: ['File:Edvard Grieg by Selmer 1858.jpg'],
    fallbackSearch: 'Edvard Grieg portrait',
    caption: '爱德华·格里格历史肖像照',
    fallbackCredit: 'Public Domain',
  },
  'composer-sibelius': {
    files: ['File:Jean Sibelius.jpg'],
    fallbackSearch: 'Jean Sibelius portrait',
    caption: '让·西贝柳斯肖像照',
    fallbackCredit: 'Public Domain',
  },
  'cluster-c30': {
    files: ['File:Alhambra - Granada.jpg'],
    fallbackSearch: 'Alhambra Granada Spain',
    caption: '西班牙格拉纳达阿尔罕布拉宫——激发塔雷加与法雅的安达卢西亚烈阳魂魄',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-tarrega': {
    files: ['File:Francisco Tarrega.jpg', 'File:Francisco Tárrega full.jpg'],
    fallbackSearch: 'Francisco Tarrega guitar portrait',
    caption: '近代古典吉他之父弗朗西斯科·塔雷加历史肖像照',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-albeniz': {
    files: ['File:Isaac Albéniz.jpg'],
    fallbackSearch: 'Isaac Albeniz portrait',
    caption: "伊萨克·阿尔贝尼斯相关图像",
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-falla': {
    files: ['File:Manuel de Falla.jpg'],
    fallbackSearch: 'Manuel de Falla portrait',
    caption: '西班牙民族乐派宗师曼努埃尔·德·法雅历史肖像照',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-rodrigo': {
    files: [
      'File:Aranjuez - Monumento a Joaquín Rodrigo.JPG',
      'File:Aranjuez MonumentoJoaquinRodrigo1.jpg',
    ],
    fallbackSearch: 'Monumento Joaquin Rodrigo Aranjuez',
    caption: '西班牙阿兰胡埃斯华金·罗德里戈纪念雕像——致敬《阿兰胡埃斯吉他协奏曲》',
    fallbackCredit: 'Wikimedia Commons',
  },
  'cluster-c31': {
    files: ["File:Water Lilies (1908) Claude Monet - Callimanopulos Collection (W 1725).jpg"],
    fallbackSearch: 'Claude Monet Water Lilies Nympheas',
    caption: "克洛德·莫奈《睡莲》（1908 年），法国印象主义绘画",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-debussy': {
    files: ['File:Claude Debussy, portrait by Marcel Baschet (1884).jpg'],
    fallbackSearch: 'Claude Debussy portrait Marcel Baschet',
    caption: '马塞尔·巴谢绘《克洛德·德彪西像》（1884 年）',
    fallbackCredit: 'Marcel Baschet',
  },
  'composer-ravel': {
    files: ['File:Maurice Ravel 1925.jpg'],
    fallbackSearch: 'Maurice Ravel portrait 1925',
    caption: '莫里斯·拉威尔肖像照（1925 年）',
    fallbackCredit: 'Public Domain',
  },
  'composer-satie': {
    files: ['File:Erik Satie portrait.jpg'],
    fallbackSearch: 'Erik Satie portrait',
    caption: '《吉诺佩蒂》作者埃里克·萨蒂的肖像照，摄于第一次世界大战前',
    fallbackCredit: 'Wikimedia Commons',
  },
  'cluster-c32': {
    files: ['File:Wiener Staatsoper.jpg'],
    fallbackSearch: 'Wiener Staatsoper Vienna',
    caption: '维也纳国家歌剧院——马勒与理查·施特劳斯执棒十载的世纪末交响剧场',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-mahler': {
    files: ['File:Photo of Gustav Mahler by Moritz Nähr 01.jpg'],
    fallbackSearch: 'Gustav Mahler portrait Moritz Nahr',
    caption: '莫里茨·纳尔摄《古斯塔夫·马勒像》（1907 年）',
    fallbackCredit: 'Moritz Nähr',
  },
  'composer-richard-strauss': {
    files: ['File:Richard Strauss.jpg'],
    fallbackSearch: 'Richard Strauss portrait',
    caption: '晚期浪漫交响诗与歌剧大师理查·施特劳斯历史肖像照',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-puccini': {
    files: [
      'File:Giacomo Puccini (1924) - Archivio Storico Ricordi FOTO003293 - Restoration.jpg',
    ],
    fallbackSearch: 'Giacomo Puccini portrait Ricordi',
    caption: '贾科莫·普契尼历史肖像（黎柯迪历史档案馆，1924 年）',
    fallbackCredit: 'Archivio Storico Ricordi',
  },

  // =========================================================================
  // ERA 08 — 现代主义革命与东方新声 (c33 – c37)
  // =========================================================================
  'cluster-c33': {
    files: ["File:Igor Stravinsky LOC 32392u.jpg"],
    caption: "伊戈尔·斯特拉文斯基肖像，约 1920–1925 年",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-stravinsky': {
    files: ["File:Igor Stravinsky LOC 32392u.jpg"],
    caption: "伊戈尔·斯特拉文斯基肖像，约 1920–1925 年",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-prokofiev': {
    files: ['File:Prokofieff (i.e. Prokofiev) LCCN2014708419 Crop 2.jpg'],
    caption: '谢尔盖·普罗科菲耶夫肖像照（约 1918 年，美国国会图书馆藏）',
    fallbackCredit: 'Bain News Service / Library of Congress',
  },
  'composer-shostakovich': {
    files: ['File:Fotothek df roe-neg 0002792 002 Portrait Dmitri Dmitrijewitsch Schostakowitchs im Publikum der Bachfeier (cropped).jpg'],
    caption: '肖斯塔科维奇在莱比锡巴赫纪念活动的观众席上（1950 年）',
    fallbackCredit: 'Roger und Renate Rössing / Deutsche Fotothek',
  },
  'cluster-c34': {
    files: ['File:Musikverein Goldener Saal.jpg'],
    caption: '维也纳音乐协会金色大厅内景',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-schoenberg': {
    files: ['File:Arnold-Schoenberg.jpg'],
    caption: '阿诺德·勋伯格签名肖像照',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-berg': {
    files: ['File:Portrait of Alban Berg.jpg'],
    caption: '阿诺德·勋伯格绘《阿尔班·贝尔格油画肖像》（1910 年）',
    fallbackCredit: 'Arnold Schoenberg',
  },
  'composer-bartok': {
    files: ['File:Bartók Béla 1927.jpg', 'File:Béla Bartók 1943.jpg'],
    caption: '贝拉·巴托克肖像照（1927 年）',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'cluster-c35': {
    files: ["File:Louis Armstrong2.jpg"],
    caption: "爵士小号手路易斯·阿姆斯特朗肖像（1953 年）",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-louis-armstrong': {
    files: ["File:Louis Armstrong2.jpg"],
    caption: "爵士小号手路易斯·阿姆斯特朗肖像（1953 年）",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-duke-ellington': {
    files: ['File:(Portrait of Duke Ellington, Zanzibar, New York, N.Y., ca. July 1946) (LOC) (4932368614).jpg'],
    caption: '纽约桑给巴尔俱乐部的艾灵顿公爵（约 1946 年 7 月）',
    fallbackCredit: 'William P. Gottlieb / Library of Congress',
  },
  'composer-gershwin': {
    files: ['File:Portrait of George Gershwin LCCN2004662906.jpg'],
    caption: '卡尔·范·韦克滕摄《乔治·格什温像》（1937 年，美国国会图书馆藏）',
    fallbackCredit: 'Carl Van Vechten / Library of Congress',
  },
  'composer-charlie-parker': {
    files: [
      'File:Charlie Parker, Downbeat, New York, N.Y., ca. 1947 (William P. Gottlieb 06861).jpg',
      'File:Charlie Parker, Tommy Potter, Miles Davis, Duke Jordan, Max Roach (Gottlieb 06851).jpg',
    ],
    caption: '查理·帕克在纽约爵士俱乐部吹奏中音萨克斯（威廉·戈特利布摄影，1947 年）',
    fallbackCredit: 'William P. Gottlieb / Library of Congress',
  },
  'cluster-c36': {
    files: ['File:Erhu musical instrument.jpg', 'File:Erhu.png'],
    caption: '中国二胡——从江南街头绝唱到现代音乐学院的专业国乐弓弦',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-liu-tianhua': {
    files: ['File:大音乐家刘天华.jpg'],
    caption: '民国国乐革新先驱刘天华历史肖像',
    fallbackCredit: 'Public Domain',
  },
  'composer-abing': {
    files: ['File:Abing.jpg', 'File:Erhu musical instrument.jpg'],
    caption: '无锡民间艺师阿炳（华彦钧）珍贵历史影像',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-he-luting': {
    files: [
      'File:年轻时的贺绿汀.jpg',
      'File:位于上海音乐学院内的贺绿汀雕像.jpg',
    ],
    fallbackSearch: 'He Luting composer',
    caption: '中国现代音乐教育家与作曲家、《牧童短笛》作者贺绿汀历史影像',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'composer-xian-xinghai': {
    files: ['File:Xian Xinghai.jpg', 'File:Xianxinghai.jpg'],
    caption: '《黄河大合唱》作曲家冼星海历史肖像',
    fallbackCredit: 'Public Domain',
  },
  'cluster-c37': {
    files: ['File:Bandoneonphoto.jpg', 'File:Bandoneon.jpg'],
    caption: "阿根廷探戈班多钮手风琴相关图像",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-villa-lobos': {
    files: ['File:Heitor Villa-Lobos (c. 1922).jpg'],
    caption: '巴西现代民族乐派宗师海托尔·维拉-罗伯斯（约 1922 年）',
    fallbackCredit: 'Public Domain',
  },
  'composer-carlos-gardel': {
    files: ['File:Carlos Gardel.jpg'],
    caption: '探戈歌王卡洛斯·加德尔历史肖像照',
    fallbackCredit: 'Public Domain',
  },
  'composer-piazzolla': {
    files: ['File:Astor Piazzolla.jpg'],
    caption: '阿根廷「新探戈」大师阿斯托尔·皮亚佐拉演奏班多钮手风琴',
    fallbackCredit: 'Wikimedia Commons',
  },

  // =========================================================================
  // ERA 09 — 战后先锋、调式爵士、极简浪潮与当代中国交响 (c38 – c41)
  // =========================================================================
  'cluster-c38': {
    files: ["File:Prepared piano 3.jpg"],
    fallbackSearch: 'Prepared piano strings',
    caption: "预制钢琴的琴弦与插入物，展示改变钢琴音色的一种方式",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-messiaen': {
    files: ['File:Olivier Messiaen (1986).jpg'],
    fallbackSearch: 'Olivier Messiaen composer',
    caption: '法国当代大师奥利维耶·梅西安（1986 年）',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-john-cage': {
    files: ['File:John Cage (1988).jpg'],
    fallbackSearch: 'John Cage composer',
    caption: '美国先锋音乐哲学家约翰·凯奇（1988 年）',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-ligeti': {
    files: ['File:Ligeti.jpg'],
    fallbackSearch: 'Gyorgy Ligeti composer',
    caption: '微复调与「音色云」大师捷尔吉·利盖蒂肖像照',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-penderecki': {
    files: ['File:Krzysztof.Penderecki (cropped).JPG'],
    fallbackSearch: 'Krzysztof Penderecki composer',
    caption: '波兰先锋与新浪漫作曲家克日什托夫·潘德列茨基肖像照',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-takemitsu': {
    files: ['File:Toru Takemitsu Shinchosha 1961-7.jpg'],
    fallbackSearch: 'Toru Takemitsu composer',
    caption: '日本当代作曲大师武满彻历史肖像照（1961 年）',
    fallbackCredit: 'Public Domain / Wikimedia Commons',
  },
  'cluster-c39': {
    files: ['File:Jeremy Pelt at Village Vanguard.jpg'],
    fallbackSearch: 'Village Vanguard jazz New York',
    caption: '爵士小号手杰里米·佩尔特在纽约先锋村爵士俱乐部演出（2007 年）',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-miles-davis': {
    files: ['File:Miles Davis by Palumbo.jpg', 'File:Miles Davis 24.jpg'],
    fallbackSearch: 'Miles Davis trumpet jazz',
    caption: '迈尔斯·戴维斯肖像照——调式爵士《Kind of Blue》开创者',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-john-coltrane': {
    files: ['File:John Coltrane in 1963.jpg'],
    fallbackSearch: 'John Coltrane saxophone 1963',
    caption: '约翰·柯川演奏照（1963 年）',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-bill-evans': {
    files: ['File:Bill Evans (1961 publicity photo by Steve Schapiro).jpg'],
    fallbackSearch: 'Bill Evans jazz pianist',
    caption: '比尔·埃文斯钢琴家肖像照（1961 年）',
    fallbackCredit: 'Steve Schapiro / Public Domain',
  },
  'composer-dave-brubeck': {
    files: [
      'File:Davebrubeckquartet1967a.jpg',
      'File:Dave Brubeck.jpg',
      'File:Dave Brubeck 1954.jpg',
    ],
    fallbackSearch: 'Dave Brubeck jazz piano',
    caption: '戴夫·布鲁贝克四重奏演出照（1967 年）——以 5/4 拍《Take Five》拓宽爵士节拍疆界',
    fallbackCredit: 'Wikimedia Commons',
  },
  'cluster-c40': {
    files: ["File:Arvo Pärt, 2011.jpg"],
    fallbackSearch: 'Tallinn Old Town Estonia spires',
    caption: "爱沙尼亚作曲家阿沃·帕特（2011 年）",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-terry-riley': {
    files: [
      'File:Terry Riley, Tokyo 8 Nov 2017 (cropped).jpg',
      'File:Terry Riley.jpg',
    ],
    fallbackSearch: 'Terry Riley composer',
    caption: '极简主义开山之作《In C》作曲家特里·赖利演出肖像（2017 年）',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-steve-reich': {
    files: ['File:Steve Reich, composer, cropped.jpg'],
    fallbackSearch: 'Steve Reich composer',
    caption: '美国极简主义先驱史蒂夫·莱希',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-philip-glass': {
    files: ['File:Philip Glass 1.jpg'],
    fallbackSearch: 'Philip Glass composer',
    caption: '美国极简主义作曲家菲利普·格拉斯',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-arvo-part': {
    files: ["File:Arvo Pärt, 2011.jpg"],
    fallbackSearch: 'Arvo Part composer',
    caption: "爱沙尼亚作曲家阿沃·帕特（2011 年）",
    fallbackCredit: 'Wikimedia Commons',
  },
  'cluster-c41': {
    files: ['File:Lyceum Theatre, Shanghai (20191114165625).jpg', 'File:Lyceum Theatre.jpg'],
    caption: '上海兰心大戏院，《梁祝》小提琴协奏曲于 1959 年在此首演',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-tan-dun': {
    files: ["File:Tan Dun.JPG"],
    fallbackSearch: 'Tan Dun composer',
    caption: "中国当代作曲家与指挥家谭盾",
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-he-zhanhao-chen-gang': {
    files: ['File:Liang Shanbo and Zhu Yingtai, China, Qing dynasty, 1644-1911 AD, cowhide - Sichuan Provincial Museum - Chengdu, China - DSC04610.jpg'],
    caption: '四川博物院藏清代《梁山伯与祝英台》皮影，呈现同名小提琴协奏曲取材的民间传说',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-yin-chengzong-chu-wanghua': {
    files: ['File:Yin Chengzong (cropped).jpg'],
    caption: '殷承宗演奏《黄河》钢琴协奏曲（1970 年纪录影片剧照）',
    fallbackCredit: '中央新闻纪录电影制片厂',
  },
  'composer-chen-qigang': {
    files: ['File:Fou performers at the Opening Ceremony of the 2008 Olympic Games.jpg'],
    caption: '2008 年北京奥运会开幕式击缶表演。陈其钢担任开幕式音乐总监',
    fallbackCredit: 'U.S. Air Force / Wikimedia Commons',
  },

  // =========================================================================
  // ERA 10 — 当代跨界、银幕史诗与全球新古典 (c42 – c44)
  // =========================================================================
  'cluster-c42': {
    files: ['File:Royal Albert Hall Organ.jpg'],
    caption: '伦敦皇家阿尔伯特音乐厅巨型管风琴——当代银幕交响与新古典的宏阔声场',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-morricone': {
    files: ['File:Ennio Morricone 2013.jpg', 'File:EnnioMorricone.jpg'],
    caption: '意大利电影配乐大师埃尼奥·莫里康内（2013 年）',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-john-williams': {
    files: [
      'File:John Williams 2024.jpg',
      'File:John Williams 2006. (2).jpg',
    ],
    caption: '银幕交响主导动机宗师约翰·威廉姆斯',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-hans-zimmer': {
    files: [
      'File:Hans-Zimmer-profile.jpg',
      'File:Hans Zimmer 2010 (1).jpg',
    ],
    caption: '混合管弦与合成器声景作曲家汉斯·季默',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-max-richter': {
    files: ['File:Max Richter (2021).jpg', 'File:Max-Richter-3.jpg'],
    caption: '当代后古典作曲家马克斯·里希特',
    fallbackCredit: 'Wikimedia Commons',
  },
  'cluster-c43': {
    files: ['File:Suntory Hall 2018.jpg', 'File:Suntory Hall 1.jpg'],
    fallbackSearch: 'Suntory Hall Tokyo',
    caption: '东京三得利音乐厅（Suntory Hall）——当代日本跨界美学与动画交响声场坐标',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-ryuichi-sakamoto': {
    files: ['File:RyuichiSakamotoJI4.jpg', 'File:Ryuichi Sakamoto.jpg'],
    caption: '跨界音乐大师坂本龙一',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-joe-hisaishi': {
    files: ['File:Joe Hisaishi 2011.jpg'],
    caption: '日本作曲家与指挥家久石让（2011 年）',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-ymo': {
    files: [
      'File:Yellow Magic Orchestra in 2008.jpg',
      'File:Yellow Magic Orchestra YMO (1981 Press Photo).jpg',
    ],
    caption: '电子音乐先驱组合 Yellow Magic Orchestra（YMO）',
    fallbackCredit: 'Wikimedia Commons',
  },
  'cluster-c44': {
    files: ['File:Harpa (concert hall).jpg'],
    caption: '冰岛雷克雅未克哈帕音乐厅——北欧当代新古典与全球音乐对话地标',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-yo-yo-ma': {
    files: ['File:Yo-Yo Ma in 2018.jpg', 'File:Yo-Yo Ma.jpg'],
    caption: '大提琴家与丝绸之路合奏团发起人马友友（2018 年）',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-ravi-shankar': {
    files: ['File:Ravi Shankar 2009.jpg', 'File:Ravi Shankar.jpg'],
    caption: '印度西塔琴大师拉维·香卡（2009 年）',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-einaudi': {
    files: [
      'File:Ludovico Einaudi 2014.jpg',
      'File:Ludovico Einaudi.jpg',
    ],
    caption: '意大利新古典钢琴作曲家鲁多维科·艾奥迪（2014 年）',
    fallbackCredit: 'Wikimedia Commons',
  },
  'composer-olafur-arnalds': {
    files: ['File:Olafur Arnalds.jpg'],
    caption: '冰岛新古典与氛围电子作曲家奥拉维尔·阿纳尔兹',
    fallbackCredit: 'Wikimedia Commons',
  },
};

// ===========================================================================
// Utilities
// ===========================================================================

export function stripHtml(input) {
  if (!input || typeof input !== 'string') return '';
  return input
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeAndValidateLicense(rawLicense) {
  const cleaned = stripHtml(rawLicense);
  if (!cleaned) return null;

  // Strictly reject non-free, fair-use, NC, or ND licenses
  if (/(fair\s*use|non-?free|copyrighted|all\s*rights\s*reserved|\bnc\b|\bnd\b)/i.test(cleaned)) {
    return null;
  }

  if (/^(public\s*domain|pd\b|no\s*(known\s*)?restrictions)/i.test(cleaned)) {
    return 'Public Domain';
  }
  if (/^cc0\b/i.test(cleaned)) {
    return 'CC0';
  }
  if (/^cc[- ]by([- ]sa)?(\s*\d+(\.\d+)?)?/i.test(cleaned)) {
    return cleaned.replace(/^cc-by/i, 'CC BY').replace(/-sa/i, '-SA');
  }
  if (/^(gfdl|fal|free\s*art\s*license)/i.test(cleaned)) {
    return cleaned;
  }
  return null;
}

export function cleanCredit(extmetadata, fallbackCredit) {
  const artist = stripHtml(extmetadata?.Artist?.value);
  const credit = stripHtml(extmetadata?.Credit?.value);

  const pick = (candidate) => {
    if (!candidate) return '';
    // Ignore unhelpful generic labels
    if (/^(?:unknown(?:\s*author)?(?:\s+unknown\s*author)*|anonymous|own\s*work|self-photographed)$/i.test(candidate)) {
      return '';
    }
    // Strip leading "Photograph by " / "Photo: " prefixes for concise figcaption display
    const concise = candidate
      .replace(/^(photograph(ed)?\s*by|photo\s*by|photo:|by)\s+/i, '')
      .replace(/\s*\(talk\)\s*/gi, ' ')
      .trim();
    if (concise.length <= 56) return concise;
    // If multi-clause museum credit, take first clean clause before comma/semicolon/pipe
    const firstClause = concise.split(/[;|]/)[0].trim();
    if (firstClause.length > 0 && firstClause.length <= 56) return firstClause;
    return `${concise.slice(0, 53).trim()}...`;
  };

  return pick(artist) || pick(credit) || pick(fallbackCredit) || 'Wikimedia Commons';
}

export function isValidManifestEntry(entry) {
  const validUrl =
    typeof entry?.url === 'string' &&
    (WIKIMEDIA_IMAGE_RE.test(entry.url) ||
      (LOCAL_IMAGE_RE.test(entry.url) &&
        Boolean(fs.statSync(path.join(PROJECT_ROOT, 'public', entry.url), { throwIfNoEntry: false })?.isFile())));

  return Boolean(
    entry &&
      typeof entry === 'object' &&
      validUrl &&
      typeof entry.caption === 'string' &&
      entry.caption.trim().length > 0 &&
      typeof entry.credit === 'string' &&
      entry.credit.trim().length > 0 &&
      typeof entry.license === 'string' &&
      entry.license.trim().length > 0 &&
      typeof entry.sourcePage === 'string' &&
      entry.sourcePage.startsWith('https://commons.wikimedia.org/'),
  );
}

/**
 * Scan all `src/data/clusters/era-*.ts` files for `mediaKey: '...'` declarations.
 */
export function scanClusterMediaKeys() {
  if (!fs.existsSync(CLUSTERS_DIR)) {
    throw new Error(`Clusters directory not found: ${CLUSTERS_DIR}`);
  }
  const files = fs
    .readdirSync(CLUSTERS_DIR)
    .filter((f) => /^era-\d+\.ts$/.test(f))
    .sort();

  const keys = [];
  const seen = new Set();
  const re = /mediaKey:\s*['"]([^'"]+)['"]/g;

  for (const file of files) {
    const content = fs.readFileSync(path.join(CLUSTERS_DIR, file), 'utf8');
    let match;
    while ((match = re.exec(content)) !== null) {
      const key = match[1].trim();
      if (key && !seen.has(key)) {
        seen.add(key);
        keys.push(key);
      }
    }
  }
  return keys;
}

function loadExistingManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) return {};
  try {
    const parsed = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const validOnly = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (isValidManifestEntry(v)) {
        validOnly[k] = v;
      }
    }
    return validOnly;
  } catch {
    return {};
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

let activeApiEndpoint = API_ENDPOINTS[0];

function fetchWithTimeout(url, options = {}) {
  return fetch(url, { ...options, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
}

function describeError(error) {
  if (!(error instanceof Error)) return String(error);
  const code = error.cause?.code;
  return typeof code === 'string' ? `${error.message} (${code})` : error.message;
}

async function fetchJsonWithRetry(url, attempt = 1) {
  const res = await fetchWithTimeout(url, {
    headers: {
      'User-Agent': USER_AGENT,
      Accept: 'application/json',
    },
  });

  if ((res.status === 429 || res.status >= 500) && attempt < 3) {
    const retryAfterSec = Number(res.headers.get('retry-after'));
    const waitMs = Number.isFinite(retryAfterSec) && retryAfterSec > 0 ? retryAfterSec * 1000 : attempt * 1200;
    await sleep(waitMs);
    return fetchJsonWithRetry(url, attempt + 1);
  }

  if (!res.ok) {
    throw new Error(`Wikimedia API HTTP ${res.status} ${res.statusText}`);
  }
  return res.json();
}

/**
 * Extract a verified MediaManifestEntry + remote download URLs from a MediaWiki `page` object.
 * Note: via en.wikipedia.org InstantCommons, shared Commons files include `missing: ""` alongside
 * `imagerepository: "shared"` and populated `imageinfo`, so we check `imageinfo` directly.
 */
export function buildVerifiedEntryFromPage(page, catalogSpec) {
  if (!page || !Array.isArray(page.imageinfo) || page.imageinfo.length === 0) {
    return null;
  }

  const info = page.imageinfo[0];
  const origUrl = info.url;
  const candidateUrl = info.thumburl || info.url;
  const sourcePage = info.descriptionurl;

  if (typeof candidateUrl !== 'string' || !WIKIMEDIA_IMAGE_RE.test(candidateUrl)) {
    return null;
  }
  if (typeof sourcePage !== 'string' || !sourcePage.startsWith('https://commons.wikimedia.org/')) {
    return null;
  }

  const mime = typeof info.mime === 'string' ? info.mime.toLowerCase() : '';
  const isRasterMime = ALLOWED_MIMES.has(mime);
  const isRasterThumb = typeof info.thumburl === 'string' && RASTER_URL_RE.test(info.thumburl);
  if (!isRasterMime && !isRasterThumb) {
    return null;
  }

  const ext = info.extmetadata ?? {};
  const license = normalizeAndValidateLicense(ext.LicenseShortName?.value ?? ext.UsageTerms?.value);
  if (!license) {
    return null;
  }

  const caption =
    catalogSpec.caption ||
    stripHtml(ext.ObjectName?.value) ||
    stripHtml(ext.ImageDescription?.value) ||
    page.title?.replace(/^File:/i, '') ||
    'Historical Music Archive';

  const credit = cleanCredit(ext, catalogSpec.fallbackCredit);

  const entry = {
    url: candidateUrl,
    caption,
    credit,
    license,
    sourcePage,
    _origUrl: typeof origUrl === 'string' && WIKIMEDIA_IMAGE_RE.test(origUrl) ? origUrl : candidateUrl,
    _thumbUrl: candidateUrl,
  };

  return isValidManifestEntry(entry) ? entry : null;
}

export function rasterExtension(buffer) {
  const magic = buffer.subarray(0, 12);
  if (magic.subarray(0, 3).toString('hex') === 'ffd8ff') return 'jpg';
  if (magic.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') return 'png';
  if (magic.subarray(0, 4).toString() === 'RIFF' && magic.subarray(8, 12).toString() === 'WEBP') return 'webp';
  if (['GIF87a', 'GIF89a'].includes(magic.subarray(0, 6).toString())) return 'gif';
  return null;
}

async function downloadImageToLocal(mediaKey, origUrl, thumbUrl) {
  const safeName = mediaKey.replace(/[^a-zA-Z0-9_-]/g, '_');
  const downloadCandidates = [...new Set([
    thumbUrl,
    origUrl,
  ])];

  for (const candidate of downloadCandidates) {
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      try {
        const res = await fetchWithTimeout(candidate, {
          headers: {
            'User-Agent': USER_AGENT,
            Accept: 'image/jpeg,image/webp,image/png,image/*,*/*;q=0.8',
          },
        });
        if (!res.ok) {
          if (res.status >= 500) {
            await sleep(attempt * 900);
            continue;
          }
          break;
        }
        const contentType = res.headers.get('content-type')?.split(';')[0].toLowerCase();
        if (!ALLOWED_MIMES.has(contentType) || Number(res.headers.get('content-length')) > MAX_IMAGE_BYTES) {
          break;
        }
        const buf = Buffer.from(await res.arrayBuffer());
        const extension = rasterExtension(buf);
        if (!extension || buf.length < 256 || buf.length > MAX_IMAGE_BYTES) {
          break;
        }
        const digest = createHash('sha256').update(buf).digest('hex').slice(0, 16);
        const fileName = `${safeName}-${digest}.${extension}`;
        fs.mkdirSync(PUBLIC_MEDIA_DIR, { recursive: true });
        fs.writeFileSync(path.join(PUBLIC_MEDIA_DIR, fileName), buf);
        return { publicUrl: `/media/${fileName}`, bytes: buf.length };
      } catch {
        if (attempt < 2) await sleep(600);
      }
    }
  }
  return null;
}

async function runWithConcurrency(items, concurrency, worker) {
  const results = new Array(items.length);
  let nextIdx = 0;
  async function runner() {
    while (nextIdx < items.length) {
      const idx = nextIdx++;
      results[idx] = await worker(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => runner()));
  return results;
}

/**
 * Map every requested `File:...` title to its resolved Wikimedia API `page` object,
 * correctly following `query.normalized` and `query.redirects`.
 */
export function indexPagesByRequestedTitle(requestedTitles, apiResponse) {
  const query = apiResponse?.query ?? {};
  const normalizedMap = new Map();
  for (const item of query.normalized ?? []) {
    normalizedMap.set(item.from, item.to);
  }
  const redirectMap = new Map();
  for (const item of query.redirects ?? []) {
    redirectMap.set(item.from, item.to);
  }
  const pagesByTitle = new Map();
  for (const page of Object.values(query.pages ?? {})) {
    if (page && typeof page.title === 'string') {
      pagesByTitle.set(page.title, page);
    }
  }

  const resolved = new Map();
  for (const rawTitle of requestedTitles) {
    let current = normalizedMap.get(rawTitle) ?? rawTitle;
    // Follow up to 4 redirect hops safely
    for (let hop = 0; hop < 4 && redirectMap.has(current); hop += 1) {
      current = redirectMap.get(current);
    }
    resolved.set(rawTitle, pagesByTitle.get(current) ?? null);
  }
  return resolved;
}

async function queryCommonsBatch(titles, thumbWidth = THUMB_WIDTH) {
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    redirects: '1',
    prop: 'imageinfo',
    iiprop: 'url|extmetadata|mime|size',
    iiurlwidth: String(thumbWidth),
    titles: titles.join('|'),
  });
  let lastErr;
  for (const endpoint of [activeApiEndpoint, ...API_ENDPOINTS.filter((e) => e !== activeApiEndpoint)]) {
    try {
      const url = `${endpoint}?${params.toString()}`;
      const data = await fetchJsonWithRetry(url);
      activeApiEndpoint = endpoint;
      return indexPagesByRequestedTitle(titles, data);
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}

async function queryCommonsSearchFallback(searchQuery, catalogSpec) {
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    generator: 'search',
    gsrnamespace: '6',
    gsrlimit: '6',
    gsrsearch: searchQuery,
    prop: 'imageinfo',
    iiprop: 'url|extmetadata|mime|size',
    iiurlwidth: String(THUMB_WIDTH),
  });
  const url = `${activeApiEndpoint}?${params.toString()}`;
  const data = await fetchJsonWithRetry(url);
  const pages = Object.values(data?.query?.pages ?? {}).sort(
    (a, b) => (a.index ?? 999) - (b.index ?? 999),
  );

  for (const page of pages) {
    if (SEARCH_EXCLUDED_TITLE_RE.test(page.title ?? '')) continue;
    const info = page.imageinfo?.[0];
    if (!info || (info.width ?? 0) < 320 || (info.height ?? 0) < 200) continue;
    const verified = buildVerifiedEntryFromPage(page, catalogSpec);
    if (verified) return verified;
  }
  return null;
}

function parseCliArgs(argv) {
  const flags = {
    force: false,
    allCatalog: false,
    dryRun: false,
    noSearch: false,
    keys: null,
    help: false,
  };

  for (const arg of argv) {
    if (arg === '--force') flags.force = true;
    else if (arg === '--all-catalog') flags.allCatalog = true;
    else if (arg === '--dry-run') flags.dryRun = true;
    else if (arg === '--no-search') flags.noSearch = true;
    else if (arg === '--help' || arg === '-h') flags.help = true;
    else if (arg.startsWith('--keys=')) {
      flags.keys = arg
        .slice('--keys='.length)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return flags;
}

function printHelp() {
  console.log(`Wikimedia Commons Asset Fetcher — 《声律舆图 · 世界音乐史鉴赏图鉴》

Usage:
  node scripts/fetch-wikimedia-assets.mjs [options]

Options:
  --force         Re-fetch keys even if already verified in src/data/media-manifest.json
  --all-catalog   Resolve every entry in MEDIA_CATALOG
  --dry-run       Verify against Wikimedia Commons API without writing media-manifest.json
  --no-search     Skip unapproved search suggestions during a dry run
  --keys=a,b      Only process the specified comma-separated mediaKey values
  --help, -h      Show this help text`);
}

async function main() {
  const flags = parseCliArgs(process.argv.slice(2));
  if (flags.help) {
    printHelp();
    return;
  }

  const discoveredKeys = scanClusterMediaKeys();
  const existingManifest = loadExistingManifest();

  let targetKeys;
  if (flags.keys) {
    targetKeys = flags.keys;
  } else if (flags.allCatalog) {
    targetKeys = Array.from(new Set([...discoveredKeys, ...Object.keys(MEDIA_CATALOG)]));
  } else {
    targetKeys = discoveredKeys;
  }

  const preservedKeys = [];
  const unmappedKeys = [];
  const keysToFetch = [];

  for (const key of targetKeys) {
    if (!flags.force && existingManifest[key] && !existingManifest[key].substitute) {
      preservedKeys.push(key);
      continue;
    }
    if (!MEDIA_CATALOG[key]) {
      unmappedKeys.push(key);
      continue;
    }
    keysToFetch.push(key);
  }

  console.log('============================================================================');
  console.log('  声律舆图 · Wikimedia Commons Public-Domain / CC Media Fetcher');
  console.log('============================================================================');
  console.log(`  Active mediaKeys scanned from era-*.ts : ${discoveredKeys.length}`);
  console.log(`  Target keys in this run                : ${targetKeys.length}`);
  console.log(`  Existing verified entries preserved    : ${preservedKeys.length}`);
  console.log(`  Keys queued for Wikimedia Commons API  : ${keysToFetch.length}`);
  console.log(`  Unmapped keys (will use SVG fallback)  : ${unmappedKeys.length}`);
  if (flags.dryRun) {
    console.log('  Mode                                   : DRY RUN (no files will be modified)');
  }
  console.log('');

  // Collect all unique candidate File: titles for Stage 1 batching
  const allCandidateTitles = [];
  const seenTitles = new Set();
  for (const key of keysToFetch) {
    for (const fileTitle of MEDIA_CATALOG[key].files ?? []) {
      if (!seenTitles.has(fileTitle)) {
        seenTitles.add(fileTitle);
        allCandidateTitles.push(fileTitle);
      }
    }
  }

  const resolvedPages = new Map();
  let networkFailures = 0;
  const totalBatches = allCandidateTitles.length > 0 ? Math.ceil(allCandidateTitles.length / BATCH_SIZE) : 0;

  if (allCandidateTitles.length > 0) {
    console.log(
      `  Stage 1: Querying ${allCandidateTitles.length} curated File: titles in ${totalBatches} batch(es) (max ${BATCH_SIZE}/req)...`,
    );

    for (let i = 0; i < allCandidateTitles.length; i += BATCH_SIZE) {
      const batch = allCandidateTitles.slice(i, i + BATCH_SIZE);
      const batchNo = Math.floor(i / BATCH_SIZE) + 1;
      try {
        const batchMap = await queryCommonsBatch(batch);
        const smallFilesByWidth = new Map();
        for (const [title, page] of batchMap) {
          const info = page?.imageinfo?.[0];
          // The API returns the original URL when the requested thumbnail is wider than the file.
          if (!info || info.thumburl?.includes('/thumb/')) continue;
          const width = SMALL_THUMB_WIDTHS.find((size) => size < info.width);
          if (!width) continue;
          const titles = smallFilesByWidth.get(width) ?? [];
          titles.push(title);
          smallFilesByWidth.set(width, titles);
        }
        for (const [width, titles] of smallFilesByWidth) {
          try {
            const smallPages = await queryCommonsBatch(titles, width);
            for (const [title, page] of smallPages) {
              if (page?.imageinfo?.[0]?.thumburl?.includes('/thumb/')) batchMap.set(title, page);
            }
          } catch (err) {
            console.warn(`    [thumbnail ${width}px] ${describeError(err)}`);
          }
        }
        for (const [title, page] of batchMap.entries()) {
          resolvedPages.set(title, page);
        }
        console.log(`    [batch ${batchNo}/${totalBatches}] fetched ${batch.length} title(s)`);
      } catch (err) {
        networkFailures += 1;
        console.error(
          `    [batch ${batchNo}/${totalBatches}] ERROR: ${describeError(err)}`,
        );
      }
      if (i + BATCH_SIZE < allCandidateTitles.length) {
        await sleep(BATCH_DELAY_MS);
      }
    }
  }

  const nextManifest = { ...existingManifest };
  const newlyResolved = [];
  const resolvedByFallback = [];
  const unresolved = [];
  const apiReachable = totalBatches === 0 || networkFailures < totalBatches;

  for (const key of keysToFetch) {
    const spec = MEDIA_CATALOG[key];
    const candidateFiles = spec.files ?? [];
    const fallbackQuery = spec.fallbackSearch ?? spec.searchQuery ?? null;
    let matchedEntry = null;
    let usedFallback = false;

    for (const fileTitle of candidateFiles) {
      const page = resolvedPages.get(fileTitle);
      const entry = buildVerifiedEntryFromPage(page, spec);
      if (entry) {
        matchedEntry = entry;
        break;
      }
    }

    if (!matchedEntry && candidateFiles.length > 0 && apiReachable) {
      console.log(
        `    [curated miss] ${key}: none of ${candidateFiles.length} curated File: title(s) verified (${candidateFiles.join(', ')})`,
      );
    }

    // Stage 2: Optional targeted Commons search fallback ONLY if spec defines fallbackSearch/searchQuery
    // Strictly enforces PD/CC license and raster validation inside queryCommonsSearchFallback -> buildVerifiedEntryFromPage.
    if (!matchedEntry && flags.dryRun && !flags.noSearch && fallbackQuery && apiReachable) {
      try {
        console.log(`    [fallback try] ${key}: searching Commons for "${fallbackQuery}"...`);
        await sleep(BATCH_DELAY_MS);
        matchedEntry = await queryCommonsSearchFallback(fallbackQuery, spec);
        if (matchedEntry) {
          usedFallback = true;
          console.log(
            `    [fallback ok]  ${key}: verified (${matchedEntry.license}) -> ${matchedEntry.sourcePage}`,
          );
        } else {
          console.log(
            `    [fallback miss] ${key}: no verified PD/CC raster match (omitting for SVG fallback)`,
          );
        }
      } catch (err) {
        console.error(
          `    [search fallback ${key}] ERROR: ${err instanceof Error ? err.message : String(err)}`,
        );
      }
    }

    if (matchedEntry) {
      nextManifest[key] = matchedEntry;
      newlyResolved.push({ key, license: matchedEntry.license, credit: matchedEntry.credit });
      if (usedFallback) {
        resolvedByFallback.push(key);
      }
    } else {
      unresolved.push(key);
    }
  }

  // The versioned filenames allow the old manifest to keep referencing the previous images.
  const downloadQueue = Object.entries(nextManifest).filter(
    ([, entry]) => entry && typeof entry._origUrl === 'string',
  );
  let downloadedCount = 0;
  let totalBytes = 0;
  const failedDownloads = [];

  if (!flags.dryRun && downloadQueue.length > 0) {
    console.log('');
    console.log(
      `  Stage 3: Downloading ${downloadQueue.length} verified image(s) to public/media/ (concurrency=${DOWNLOAD_CONCURRENCY})...`,
    );
    await runWithConcurrency(downloadQueue, DOWNLOAD_CONCURRENCY, async ([key, entry]) => {
      const result = await downloadImageToLocal(key, entry._origUrl, entry._thumbUrl);
      if (result) {
        nextManifest[key] = {
          url: result.publicUrl,
          caption: entry.caption,
          credit: entry.credit,
          license: entry.license,
          sourcePage: entry.sourcePage,
        };
        downloadedCount += 1;
        totalBytes += result.bytes;
        if (downloadedCount % 25 === 0 || downloadedCount === downloadQueue.length) {
          console.log(
            `    [download] ${downloadedCount}/${downloadQueue.length} saved (${(totalBytes / 1024 / 1024).toFixed(2)} MB)`,
          );
        }
      } else {
        if (existingManifest[key]) nextManifest[key] = existingManifest[key];
        else delete nextManifest[key];
        failedDownloads.push(key);
        console.warn(`    [download miss] ${key}: failed to cache locally; previous image or SVG retained`);
      }
    });
  } else {
    for (const [key, entry] of Object.entries(nextManifest)) {
      if (entry && '_origUrl' in entry) {
        nextManifest[key] = {
          url: entry.url,
          caption: entry.caption,
          credit: entry.credit,
          license: entry.license,
          sourcePage: entry.sourcePage,
        };
      }
    }
  }

  // Sort keys deterministically
  const sortedManifest = {};
  for (const key of Object.keys(nextManifest).sort()) {
    sortedManifest[key] = nextManifest[key];
  }

  console.log('');
  console.log('  RESULTS');
  console.log('  --------------------------------------------------------------------------');
  console.log(`  Newly verified & added : ${newlyResolved.length}`);
  console.log(`    - via curated File:  : ${newlyResolved.length - resolvedByFallback.length}`);
  console.log(`    - via fallbackSearch : ${resolvedByFallback.length}`);
  console.log(`  Cached locally on disk : ${downloadedCount} (${(totalBytes / 1024 / 1024).toFixed(2)} MB)`);
  if (failedDownloads.length > 0) {
    console.log(`  Download failed        : ${failedDownloads.length}`);
  }
  console.log(`  Preserved existing     : ${preservedKeys.length}`);
  console.log(`  Unresolved (omitted)   : ${unresolved.length}`);
  console.log(`  Unmapped (SVG fallback): ${unmappedKeys.length}`);
  console.log(`  Total manifest entries : ${Object.keys(sortedManifest).length}`);

  if (unresolved.length > 0) {
    console.log('');
    console.log(`  Unresolved keys (previous image or SVG retained): ${unresolved.join(', ')}`);
  }
  if (unmappedKeys.length > 0) {
    console.log(`  Omitted unmapped keys (clean SVG fallback)  : ${unmappedKeys.join(', ')}`);
  }

  if (flags.dryRun) {
    console.log('');
    console.log('  Dry run complete — src/data/media-manifest.json was NOT modified.');
    return;
  }

  if (keysToFetch.length > 0 && newlyResolved.length === 0 && networkFailures > 0) {
    console.error('');
    console.error(
      '  Network unreachable or API failed across all batches; preserving existing media-manifest.json untouched.',
    );
    process.exitCode = 1;
    return;
  }
  if (downloadQueue.length > 0 && downloadedCount === 0) {
    console.error('No verified image could be downloaded; preserving the current manifest.');
    process.exitCode = 1;
    return;
  }

  const stagedManifest = `${MANIFEST_PATH}.${process.pid}.tmp`;
  try {
    fs.writeFileSync(stagedManifest, `${JSON.stringify(sortedManifest, null, 2)}\n`, 'utf8');
    fs.renameSync(stagedManifest, MANIFEST_PATH);
  } finally {
    fs.rmSync(stagedManifest, { force: true });
  }
  console.log('');
  console.log(`  Wrote verified manifest -> ${MANIFEST_PATH}`);
}

const isDirectExecution =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isDirectExecution) {
  main().catch((err) => {
    console.error('Fatal error:', err);
    process.exit(1);
  });
}
