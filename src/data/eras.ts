import type { Era } from '../types/music';

export const ERAS: Era[] = [
  {
    id: 'era-01',
    order: 1,
    title: '上古礼乐与轴心文明',
    shortTitle: '上古礼乐',
    titleEn: 'Antiquity & Axial Civilizations',
    periodLabel: '约前 2000 – 公元 500',
    startYear: -2000,
    endYear: 500,
    timelineWeight: 0.9,
    accentColor: '#8B5A2B',
    summary:
      '当人类第一次将声音与宇宙秩序、祭祀礼仪和哲学思辨相连，东西方轴心文明几乎同时发现了弦长、管长与和谐音程背后的数学秘密。',
    zeitgeist:
      '这一时期的音乐既是通神的仪式，也是君子修身与城邦教化的工具：曾侯乙编钟铸刻出完整的十二律铭文，毕达哥拉斯在琴弦上听见天体运行，古印度吠陀吟诵奠定了数千年的声韵传统。',
    theoryBreakthrough: {
      title: '从自然泛音到最早的律学计算',
      explanation:
        '古代中原的「三分损益法」与古希腊的「毕达哥拉斯五度相生律」殊途同归：两地先贤都发现弦长按简单整数比（2:1 得八度，3:2 得纯五度）分割会产生最协和的声音，从而推演出五声、七声与十二律体系。',
      glossaryRefs: ['sanfen-sunyi', 'pythagorean-tuning', 'overtone-series', 'pentatonic-scale'],
    },
    globalParallels: [
      {
        region: '中原先秦两汉',
        headline: '曾侯乙编钟与七弦古琴定型',
        detail: '礼乐制度孕育出宏大的金石雅乐，同时也诞生了士人独坐鼓琴的《高山流水》与《广陵散》。',
      },
      {
        region: '古希腊与地中海',
        headline: '悲剧合唱与四音列调式',
        detail: '音乐（Mousike）与诗歌、戏剧融为一体，留下了可考的最早完整有谱短歌《塞基洛斯墓志铭》。',
      },
      {
        region: '古印度与早期丝路',
        headline: '吠陀吟诵与泥板楔形谱',
        detail: '《乐舞论》系统提出“味（Rasa）”的审美理论，而两河流域则留下了距今三千四百年的赫里安泥板赞歌。',
      },
    ],
  },
  {
    id: 'era-02',
    order: 2,
    title: '中世纪圣咏、盛唐燕乐与东方雅集',
    shortTitle: '中世盛唐',
    titleEn: 'Medieval Chant, Tang Splendor & Eastern Courts',
    periodLabel: '500 – 1400',
    startYear: 500,
    endYear: 1400,
    timelineWeight: 1.0,
    accentColor: '#7A3E48',
    summary:
      '欧亚大陆进入跨文明大融合时代：丝绸之路将西域琵琶与乐调送入长安，盛唐雅乐东渡日本奈良；巴格达的学者著述木卡姆律学，而西欧修道院则从单声部圣咏中萌发出复调的嫩芽。',
    zeitgeist:
      '这是记谱法大爆发的千年——唐代减字谱让古琴曲得以跨越千年流传，宋代姜夔的俗字谱定格了文人词韵，西欧纽姆谱与圭多四线谱则开启了多声部织体的伟大实验。',
    theoryBreakthrough: {
      title: '记谱法革命与复调的诞生',
      explanation:
        '东方走向了高度精微的单音线美学（减字谱、燕乐二十八调与木卡姆微音程），而西欧则从单旋律的教会调式跨出了垂直和声的第一步——奥尔加农让两个以上的声部开始在教堂穹顶下彼此交织。',
      glossaryRefs: ['jianzipu', 'church-modes', 'organum', 'maqam'],
    },
    globalParallels: [
      {
        region: '隋唐至宋元中国',
        headline: '长安燕乐大曲到宋代文人琴词',
        detail: '盛唐吸收龟兹胡乐缔造辉煌的宫廷大曲，两宋转向含蓄深远的浙派古琴与姜夔自度词。',
      },
      {
        region: '中世纪西欧',
        headline: '格里高利圣咏与巴黎圣母院乐派',
        detail: '希尔德加德写下神秘壮丽的圣咏，佩罗坦在巴黎圣母院将复调推进至四声部。',
      },
      {
        region: '日本奈良与伊斯兰世界',
        headline: '东亚宫廷雅乐与巴格达黄金时代',
        detail: '唐乐在日本宫廷活态留存为雅乐（Gagaku）；法拉比与齐里亚布奠定阿拉伯—安达卢斯古典体系。',
      },
    ],
  },
  {
    id: 'era-03',
    order: 3,
    title: '文艺复兴复调、明清戏曲与古典世界体系',
    shortTitle: '文艺复兴',
    titleEn: 'Renaissance Polyphony & Classical World Systems',
    periodLabel: '1400 – 1600',
    startYear: 1400,
    endYear: 1600,
    timelineWeight: 1.0,
    accentColor: '#A24B36',
    summary:
      '人文主义与市民文化的勃兴，让全球多个古典音乐体系在同一世纪臻于完熟：欧洲迎来了无伴奏复调的黄金时代，明代江南磨出了婉转水磨腔昆曲，莫卧儿印度与奥斯曼宫廷也完成了各自的古典定型。',
    zeitgeist:
      '三度与六度音程终于在欧洲被接纳为“甜美协和音”，声部如流水般平等模仿；而在江南水乡，魏良辅将声腔与汉字四声打磨至极，令曲牌体戏曲成为文人雅士的精神家园。',
    theoryBreakthrough: {
      title: '模仿复调与东方古典套曲定型',
      explanation:
        '欧洲发展出声部独立而又严密呼应的模仿对位与威尼斯复合唱空间音响；同期东方则以“套曲联缀”构建宏大时间架构——无论是明代昆曲曲牌联套、印度拉格的散慢中快展开，还是维吾尔十二木卡姆。',
      glossaryRefs: ['imitative-polyphony', 'cori-spezzati', 'qupai-system', 'raga'],
    },
    globalParallels: [
      {
        region: '法-佛兰德、意大利与英格兰',
        headline: '黄金无伴奏复调与伊丽莎白琉特歌',
        detail: '若斯坎、帕莱斯特里纳、拉索与道兰将人声与琉特琴的细腻情感推向巅峰。',
      },
      {
        region: '明代江南',
        headline: '昆曲水磨腔与古琴百派争鸣',
        detail: '《牡丹亭》诞生，虞山派等古琴流派奠定“清微淡远”的文人审美标准。',
      },
      {
        region: '印度与奥斯曼/中亚',
        headline: '坦森宫廷拉格与十二木卡姆整理',
        detail: '印度南北古典乐系分流并熟化，叶尔羌汗国阿曼尼莎汗主持整理传世十二木卡姆。',
      },
    ],
  },
  {
    id: 'era-04',
    order: 4,
    title: '巴洛克辉煌与东亚器乐成熟',
    shortTitle: '巴洛克',
    titleEn: 'Baroque Splendor & East Asian Instrumental Mastery',
    periodLabel: '1600 – 1750',
    startYear: 1600,
    endYear: 1750,
    timelineWeight: 1.1,
    accentColor: '#B68B3A',
    summary:
      '“畸形的珍珠”巴洛克赋予西方音乐前所未有的戏剧张力与建筑恢弘：歌剧与协奏曲在意大利诞生，巴赫在德奥将复调与键盘律学推至人类顶峰；同一时期的江户日本，尺八、古筝与三味线也走向独奏艺术的高峰。',
    zeitgeist:
      '这是科学理性与强烈情感并驾齐驱的时代：拉莫写下《和声学》，大小调功能体系取代古老教会调式；古键琴、大提琴与管风琴构成庄严华丽的巴洛克音响殿堂。',
    theoryBreakthrough: {
      title: '大小调功能体系、通奏低音与平均律革命',
      explanation:
        '巴洛克确立了以「通奏低音」为地基、以主—下属—属功能推动张力的现代和声语法，并借助十二平均律（及良律）实现了二十四个大小调的自由穿行，在巴赫的赋格中结晶为严密的精神建筑。',
      glossaryRefs: ['basso-continuo', 'equal-temperament', 'fugue', 'functional-harmony'],
    },
    globalParallels: [
      {
        region: '意大利与德奥',
        headline: '歌剧诞生、维瓦尔第与巴赫巅峰',
        detail: '从蒙特威尔第的《奥菲欧》到巴赫《哥德堡变奏曲》《马太受难曲》，西方器乐与声乐双翼齐飞。',
      },
      {
        region: '法兰西与英格兰',
        headline: '凡尔赛宫廷舞曲与珀塞尔哀歌',
        detail: '吕利与拉莫定义法国华贵乐风，珀塞尔用半音固定低音谱出震动灵魂的《狄多的哀歌》。',
      },
      {
        region: '日本江户时代',
        headline: '尺八本曲与八桥检校古筝定型',
        detail: '虚无僧尺八以气声与留白体悟禅境，八桥检校《六段之调》确立近世筝曲经典范式。',
      },
    ],
  },
  {
    id: 'era-05',
    order: 5,
    title: '古典主义理性之光与东方器乐巅峰',
    shortTitle: '古典主义',
    titleEn: 'Classical Clarity & Eastern Instrumental Peaks',
    periodLabel: '1750 – 1827',
    startYear: 1750,
    endYear: 1827,
    timelineWeight: 1.05,
    accentColor: '#2C555B',
    summary:
      '启蒙运动将音乐从宫廷与教堂带向市民音乐厅。维也纳三杰以明晰、平衡而又充满戏剧冲突的奏鸣曲式，铸就了交响曲与弦乐四重奏的黄金范式；与此同时，清代中国琵琶武曲与南印度卡纳提克三圣亦登上历史高峰。',
    zeitgeist:
      '繁复的对位退居幕后，歌唱性的主调旋律与清澈均衡的乐句成为主流；直到晚年的贝多芬以雷霆之力撕开古典框架，将个人意志与全人类博爱注入交响史诗。',
    theoryBreakthrough: {
      title: '奏鸣曲式的戏剧辩证法与现代管弦乐队',
      explanation:
        '奏鸣曲式将一首器乐曲组织成“呈示（提出矛盾）—展开（激烈碰撞）—再现（高位和解）”的三幕无词戏剧，配合标准化双管编制交响乐队，使纯器乐获得了媲美文学史诗的叙事深度。',
      glossaryRefs: ['sonata-form', 'homophony', 'banqiang-system', 'kriti'],
    },
    globalParallels: [
      {
        region: '维也纳（德奥）',
        headline: '海顿、莫扎特与贝多芬',
        detail: '短短七十年间，维也纳完成了交响曲、协奏曲、弦乐四重奏与钢琴奏鸣曲的经典化，并推开浪漫主义大门。',
      },
      {
        region: '清代中国',
        headline: '华秋苹琵琶谱与京剧雏形',
        detail: '《十面埋伏》《霸王卸甲》以精湛技法演绎古战场叙事，徽班进京孕育出集大成的板腔体京剧。',
      },
      {
        region: '南印度丹焦尔',
        headline: '卡纳提克“音乐三圣”',
        detail: '提亚加拉贾等三位大师在丹焦尔宫廷外创作了数千首克里蒂圣歌，至今仍是南印度音乐会的灵魂。',
      },
    ],
  },
  {
    id: 'era-06',
    order: 6,
    title: '浪漫主义：激情、诗意与歌剧狂潮',
    shortTitle: '浪漫主义',
    titleEn: 'Romantic Passion, Poetry & Grand Opera',
    periodLabel: '1815 – 1890',
    startYear: 1815,
    endYear: 1890,
    timelineWeight: 1.1,
    accentColor: '#8B2624',
    summary:
      '工业革命与个人觉醒激发了人类最炽热的情感喷涌：艺术家不再是宫廷雇员，而是孤独的诗人与先知。钢琴成为倾诉心曲的媒介，歌剧成为全民狂热的戏剧殿堂，而远在南洋的爪哇与巴厘正回荡着神秘的青铜甘美兰。',
    zeitgeist:
      '文学、自然风景、爱情与宿命全面涌入音乐；从舒伯特的雪夜漫游、肖邦的流亡夜曲，到威尔第的歌剧呐喊与瓦格纳震碎传统调性的“特里斯坦和弦”，感性体验被推向极限。',
    theoryBreakthrough: {
      title: '半音化和声扩张、主导动机与标题叙事',
      explanation:
        '浪漫主义者不断延迟和弦解决以拉长渴望感，瓦格纳的「特里斯坦和弦」动摇了维持两百年的大小调引力中心；柏辽兹的「固定乐思」与瓦格纳的「主导动机」让旋律直接化身人物、命运与象征。',
      glossaryRefs: ['tristan-chord', 'leitmotif', 'idee-fixe', 'rubato'],
    },
    globalParallels: [
      {
        region: '德奥与巴黎',
        headline: '艺术歌曲、钢琴诗人与乐剧革命',
        detail: '舒伯特、勃拉姆斯与瓦格纳在德奥开辟三条道路；肖邦、李斯特与柏辽兹令巴黎成为浪漫主义的沙龙中心。',
      },
      {
        region: '意大利',
        headline: '美声时代到威尔第史诗舞台',
        detail: '罗西尼、贝利尼与威尔第将人类嗓音的戏剧表现力发挥到极致，歌剧咏叹调传遍大街小巷。',
      },
      {
        region: '爪哇与巴厘群岛',
        headline: '青铜甘美兰的复层音响宇宙',
        detail: '非平均律的佩洛格与斯伦德罗音阶、精密互锁的节奏纹理，后来在 1889 年巴黎世博会震撼了整个欧洲乐坛。',
      },
    ],
  },
  {
    id: 'era-07',
    order: 7,
    title: '民族乐派觉醒与世纪末转折',
    shortTitle: '民族与印象',
    titleEn: 'Nationalism, Impressionism & Fin-de-Siècle',
    periodLabel: '1850 – 1920',
    startYear: 1850,
    endYear: 1920,
    timelineWeight: 1.15,
    accentColor: '#3B5C6B',
    summary:
      '德奥古典霸权之外，俄罗斯、波西米亚、北欧与西班牙作曲家纷纷回望故土民歌与史诗；而在世纪之交的巴黎，德彪西与拉威尔吸收东方五声音阶与甘美兰光影，用色彩和声轻轻吹散了厚重的浪漫主义浓雾。',
    zeitgeist:
      '这是一个交响乐膨胀到极致的黄昏（马勒“交响曲必须像世界一样包罗万象”），也是新声破晓的前夜——民族身份的寻找与光影瞬间的捕捉共同拓宽了听觉边界。',
    theoryBreakthrough: {
      title: '和声从“功能推进”转向“色彩绘画”',
      explanation:
        '德彪西大胆采用全音阶、五声音阶与不按传统规则解决的平行和弦，让和弦不再急于奔向终点，而是像莫奈笔下的光斑般悬停在空气中；民族乐派则把弗里吉亚、八声音阶与民间切分拍注入交响巨作。',
      glossaryRefs: ['whole-tone-scale', 'parallel-harmony', 'octatonic-scale', 'phrygian-mode'],
    },
    globalParallels: [
      {
        region: '俄国、东欧、北欧与伊比利亚',
        headline: '民族之声群星闪耀',
        detail: '柴可夫斯基、穆索尔斯基、德沃夏克、格里格、西贝柳斯与阿尔贝尼斯勾勒出鲜明的欧洲地域画卷。',
      },
      {
        region: '巴黎',
        headline: '印象主义的光影革命',
        detail: '德彪西与拉威尔以极其精妙的管弦配器与键盘触键，重写了“声音如何描绘水、风与梦境”。',
      },
      {
        region: '维也纳与意大利',
        headline: '世纪末交响巨构与真实主义歌剧',
        detail: '马勒与理查·施特劳斯把浪漫主义管弦乐推向辉煌终点，普契尼以深情细腻的歌剧为传统舞台画上华彩句号。',
      },
    ],
  },
  {
    id: 'era-08',
    order: 8,
    title: '现代主义革命与东方新声',
    shortTitle: '现代革命',
    titleEn: 'Modernist Revolutions, Jazz & Modern East',
    periodLabel: '1900 – 1950',
    startYear: 1900,
    endYear: 1950,
    timelineWeight: 1.1,
    accentColor: '#5B3E63',
    summary:
      '20 世纪上半叶的剧变彻底粉碎了古典秩序：斯特拉文斯基用《春之祭》的原始重锤砸碎对称节拍，勋伯格宣告十二音平等；大西洋彼岸的爵士乐以摇摆与即兴征服世界，民国中国与南美探戈也在动荡中锻造出崭新的民族之声。',
    zeitgeist:
      '战争、迁徙、录音工业与广播彻底改变了音乐的传播方式——巴黎与列宁格勒、维也纳与布达佩斯、新奥尔良与纽约、无锡街头与布宜诺斯艾利斯酒馆，处处激荡着现代性的阵痛与生命力。',
    theoryBreakthrough: {
      title: '调性解体、节拍解放与布鲁斯即兴语法',
      explanation:
        '古典世界迎来了「无调性」与「十二音序列」，将十二个半音从主音统治下彻底解放；与此同时，爵士乐以「布鲁斯降音」与摇摆律动重塑了全球流行与艺术音乐的节奏基因。',
      glossaryRefs: ['atonality', 'twelve-tone-row', 'bitonality', 'blues-scale', 'swing'],
    },
    globalParallels: [
      {
        region: '巴黎 × 列宁格勒 / 维也纳 × 布达佩斯',
        headline: '节奏狂飙、十二音与悲剧见证',
        detail: '斯特拉文斯基、勋伯格与巴托克颠覆听觉惯性，肖斯塔科维奇在极权与战火下以交响曲写就灵魂证词。',
      },
      {
        region: '新奥尔良 × 纽约 / 巴西 × 阿根廷',
        headline: '爵士黄金时代与新探戈萌芽',
        detail: '阿姆斯特朗、艾灵顿公爵与查理·帕克确立美洲艺术音乐；皮亚佐拉日后将街头探戈带入严肃音乐厅。',
      },
      {
        region: '民国中国',
        headline: '民族器乐专业化与街头绝唱',
        detail: '刘天华改造二胡走上学院讲台，阿炳在无锡街头拉出苍凉绝世的《二泉映月》，《黄河大合唱》响彻山河。',
      },
    ],
  },
  {
    id: 'era-09',
    order: 9,
    title: '战后先锋、调式爵士与极简浪潮',
    shortTitle: '战后极简',
    titleEn: 'Postwar Avant-Garde, Modal Jazz & Minimalism',
    periodLabel: '1950 – 1990',
    startYear: 1950,
    endYear: 1990,
    timelineWeight: 0.95,
    accentColor: '#3A6B5C',
    summary:
      '二战废墟之后，作曲家开始追问“声音本身究竟是什么”：有人将寂静与电子合成请进音乐厅，有人在微复调云雾中消解旋律；而在纽约，迈尔斯·戴维斯用调式爵士开启冥想空间，极简主义则用细微重复重新夺回了听众的脉冲与专注。',
    zeitgeist:
      '录音室本身成为了乐器，东西方彻底双向渗透——日本作曲家武满彻把尺八与琵琶放进西方交响乐队，中国《梁祝》用越剧声腔写就家喻户晓的小提琴协奏曲。',
    theoryBreakthrough: {
      title: '从“音高旋律”走向“音色纹理、调式与过程”',
      explanation:
        '利盖蒂的「微复调」让数十个声部融成流动的音色云；调式爵士跳出繁密和弦转换，赋予即兴者辽阔呼吸感；史蒂夫·莱希的「相位偏移」与阿沃·帕特的「钟鸣技法」则以极简元素雕琢时间的质感。',
      glossaryRefs: ['micropolyphony', 'modal-jazz', 'phasing', 'tintinnabuli'],
    },
    globalParallels: [
      {
        region: '欧洲与美国先锋',
        headline: '偶然、电子与极简主义反弹',
        detail: '梅西安、凯奇、利盖蒂挑战“音乐”的定义，莱希、格拉斯与帕特以纯粹脉动和静谧抚慰听觉。',
      },
      {
        region: '纽约现代爵士',
        headline: '《Kind of Blue》与灵性爵士巅峰',
        detail: '迈尔斯·戴维斯、约翰·柯川与比尔·埃文斯将爵士乐推向堪比古典室内乐的深邃高度。',
      },
      {
        region: '当代中国与日本先锋',
        headline: '《梁祝》与武满彻的东西共振',
        detail: '东方传统乐器与戏曲腔调不再是异国点缀，而是成为塑造现代交响结构的核心基因。',
      },
    ],
  },
  {
    id: 'era-10',
    order: 10,
    title: '当代跨界、银幕史诗与全球新古典',
    shortTitle: '当代跨界',
    titleEn: 'Contemporary Cinema, Neo-Classical & Global Dialogues',
    periodLabel: '1980 – 2020s',
    startYear: 1980,
    endYear: 2020,
    timelineWeight: 0.85,
    accentColor: '#6E4F3A',
    summary:
      '进入数字与影像时代，古典、爵士、电子与世界各地的古老乐器打破一切高墙。电影银幕承接了瓦格纳主导动机的交响史诗传统，日本跨界大师以东方留白对话合成器，丝绸之路的古老乐器也在当代舞台上开启了跨文明即兴重逢。',
    zeitgeist:
      '音乐不再被单一地域或学科所垄断：一位听众可以在同一晚从三千年前的古琴泛音、巴赫赋格一路聆听至莫里康内的银幕柔情、坂本龙一的雨夜钢琴与丝路即兴对话。',
    theoryBreakthrough: {
      title: '混合声景、银幕主导动机与跨文明音律对话',
      explanation:
        '当代配乐与新古典将原声管弦、近场拾音钢琴与模拟合成器熔为一炉；悬留和弦与东方“间（Ma）”的留白意识结合，创造出既私密又具宇宙尺度的当代听觉美学。',
      glossaryRefs: ['leitmotif', 'suspended-chord', 'ma-aesthetic', 'pentatonic-scale'],
    },
    globalParallels: [
      {
        region: '好莱坞、罗马与伦敦',
        headline: '银幕交响与新古典重构',
        detail: '莫里康内、约翰·威廉姆斯与汉斯·季默缔造当代大众的集体听觉史诗，马克斯·里希特以当代视角重塑巴洛克经典。',
      },
      {
        region: '东京',
        headline: '坂本龙一、久石让与东方跨界美学',
        detail: '从 YMO 电子先驱、动画交响童话到《async》的哲学听觉实验，日本当代音乐走出独树一帜的静谧与深情。',
      },
      {
        region: '全球网络',
        headline: '丝绸之路合奏与北欧室内新古典',
        detail: '马友友丝路计划让琵琶、卡曼恰、塔布拉与大提琴同台对话，艾奥迪与阿纳尔兹掀起全球私密钢琴聆听风潮。',
      },
    ],
  },
];
