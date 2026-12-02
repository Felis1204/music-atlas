import type { Cluster } from '../../types/music';

export const ERA_04_CLUSTERS: Cluster[] = [
  {
    id: 'c15',
    eraId: 'era-04',
    title: '巴洛克意大利·歌剧诞生与协奏曲王国',
    subtitle: '人类情感的声乐剧场、威尼斯红发神父与弦乐的黄金黎明',
    regionLabel: '意大利 · 威尼斯 / 曼图亚 / 罗马 / 那不勒斯',
    regionGroup: 'europe',
    periodLabel: '1600 – 1750',
    locations: [
      {
        id: 'c15-venice',
        name: '威尼斯与曼图亚',
        nameEn: 'Venice & Mantua',
        coordinates: [12.32, 45.44],
        role: '西方歌剧诞生地、圣马可广场与维瓦尔第独奏协奏曲中心',
        primary: true,
      },
      {
        id: 'c15-rome',
        name: '罗马与那不勒斯',
        nameEn: 'Rome & Naples',
        coordinates: [12.49, 41.90],
        role: '科雷利大协奏曲沙龙、那不勒斯乐派与斯卡拉蒂键盘源流',
      },
    ],
    multiLocationNote:
      '巴洛克意大利呈现南北双星辉映的壮丽版图：北部的曼图亚宫廷与水城威尼斯不仅在 1607 年孕育了第一部伟大歌剧《奥菲欧》、在 1637 年开设了全球首座公众售票歌剧院，更在孤儿院里催生了维瓦尔第炽烈华丽的独奏协奏曲；南部的罗马红衣主教沙龙与那不勒斯音乐学院，则打磨出科雷利均衡温润的大协奏曲、斯卡拉蒂灿烂机智的古键琴美学以及佩尔戈莱西催人泪下的圣乐抒情。',
    historicalNarrative:
      '1600 年前后，一群痴迷古希腊悲剧的意大利文人与乐师厌倦了文艺复兴繁复交叠、让人听不清歌词的无伴奏复调——他们渴望一种让孤单人声直接剖白灵魂悲喜的新音乐。1607 年曼图亚公爵宫廷里，蒙特威尔第的《奥菲欧》揭开了歌剧的百年帷幕；短短三十年后，歌剧走下贵族神坛，在威尼斯运河畔的公众歌剧院里掀起全民狂热。\n\n与此同时，克雷莫纳的阿马蒂、瓜尔内里与斯特拉迪瓦里家族将小提琴制琴工艺推至绝巅。借由这件宛如歌唱女高音般的弓弦神器，科雷利在罗马确立了清澈端庄的大协奏曲典范，维瓦尔第在威尼斯“红发神父”的疾风骤雨中锻造出快—慢—快三乐章独奏协奏曲，连远在德奥的巴赫都曾彻夜抄写并改编他们的乐谱。从威尼斯的狂欢面具到那不勒斯修道院的垂暮烛光，意大利定义了整个欧洲巴洛克音乐的语言与心跳。',
    culturalSoil:
      '反宗教改革的戏剧化视觉美学（贝尔尼尼的雕塑与卡拉瓦乔的明暗对照法）渗入听觉艺术，催生出“情感论（Affektenlehre）”——每一首乐章都专注把喜悦、哀恸、狂怒或惊叹推向极致；发达的城邦剧院、教会音乐学院与克雷莫纳制琴作坊共同构筑了欧洲最繁荣的音乐工商业生态。',
    signatureInstruments: ['克雷莫纳巴洛克小提琴', '羽管键琴（古键琴）', '西奥伯长颈鲁特琴（Theorbo）', '管风琴', '木管短号（Cornetto）'],
    theorySpotlight: {
      title: '通奏低音、宣叙调与大协奏曲返回段',
      subtitle: '为什么听巴洛克意大利音乐，总像在看一场光影明暗强烈对话的戏剧？',
      intuitiveAnalogy:
        '如果说文艺复兴复调像几股粗细相同的锦缎并排编织，巴洛克意大利音乐则像一栋全新的剧场建筑：地下打牢一根永不断裂的钢筋混凝土承重梁（通奏低音），上面让孤胆英雄（独唱或独奏小提琴）站在聚光灯下自由吟诵或炫技；而在协奏曲里，乐队合奏与独奏者就像演讲大厅里的“群众齐呼”与“主角独白”，你来我往、明暗碰撞。',
      coreMechanics:
        '巴洛克的两大结构引擎均在意大利定型：一是「通奏低音（Basso Continuo）」，作曲家只写出低音旋律和代表和弦的数字（数字低音），由大提琴/低音维奥尔奏出骨干、羽管键琴或西奥伯鲁特琴即兴填充和声，从而解放出高度灵活的「宣叙调」与「咏叹调」，并推动「功能性和声」全面取代旧教会调式；二是维瓦尔第炉火纯青的「返回段曲式（Ritornello）」，以气势轩昂的全奏主题像石柱般反复回归，在不同调性上锚定穿插其间的独奏华彩段落。',
      listeningTakeaway:
        '听这一时期的意大利作品，试着把耳朵分成两路：一路盯住底下稳步走动的低音线（常常像心跳或钟摆一样充满驱动力），另一路欣赏上方独奏小提琴或独唱人声如何在明暗对比、强弱阶梯（阶梯力度）与返回段轮替间织出饱满张力。',
      glossaryRefs: ['basso-continuo', 'ritornello', 'functional-harmony'],
    },
    mediaKey: 'cluster-c15',
    fallbackMotif: 'violin',
    composers: [
      {
        id: 'monteverdi',
        name: '克劳迪奥·蒙特威尔第',
        originalName: 'Claudio Monteverdi',
        lifespan: '1567 – 1643',
        locationId: 'c15-venice',
        epithet: '以“第二常规”推开西方歌剧大门的跨时代巨匠',
        bio: '生于小提琴之城克雷莫纳，早年服务于曼图亚贡扎加宫廷，晚年出任威尼斯圣马可大教堂乐长三十年。他旗帜鲜明地宣告：“歌词应当是和声的主人，而非奴仆。”正是他用惊心动魄的不协和音与戏剧化配器，完成了文艺复兴复调向巴洛克歌剧与现代情感表达的惊险一跃。',
        styleDNA: ['歌剧开山鼻祖', '词为主宰（第二常规）', '强烈情感不协和音', '威尼斯圣马可空间声响'],
        mediaKey: 'composer-monteverdi',
        fallbackMotif: 'violin',
        works: [
          {
            id: 'monteverdi-orfeo',
            title: '歌剧《奥菲欧》',
            originalTitle: "L'Orfeo, favola in musica, SV 318",
            yearLabel: '1607（曼图亚首演）',
            duration: '约 1 小时 45 分钟（经典焦点：序曲托卡塔与第三幕《强大的神灵》约 12 分钟）',
            instrumentation: '独唱群、合唱团、羽管键琴、管风琴、双竖琴、西奥伯琴、弦乐、木管短号、长号',
            entryLevel: 'intermediate',
            moodTags: ['神话庄严', '撕心裂肺', '辉煌号角', '歌剧创世纪'],
            story:
              '1607 年狂欢节期间，曼图亚公爵宫殿的一间大厅里响起三遍金光闪耀的铜管号角《托卡塔》——西方音乐史上第一部真正意义上的伟大歌剧《奥菲欧》就此诞生。神话歌手奥菲欧凭借神赐的竖琴与歌声深入冥府，祈求冥河船夫卡戎渡他寻回亡妻欧律狄刻。蒙特威尔第竟特意用乐器音色划分阴阳两界：人间牧场洋溢着轻柔的弦乐与竖笛，而幽暗地府则响起令人战栗的低沉长号、木管短号与嗡嗡作响的簧管便携风琴（Regal）。当奥菲欧在第三幕唱起《强大的神灵》感化鬼神，音乐本身第一次成了舞台上战胜死亡的主角。',
            theoryHighlight: {
              concept: '“以词驭乐”的戏剧宣叙调与通奏低音配器象征',
              explanation:
                '在第二幕噩耗传来的一刻，报信女在极其稀疏的「通奏低音」衬托下，突然以刺耳的远关系转调（从明亮 E 大调骤跌至幽暗 g 小调）与未经预备的不协和音惊呼“你深爱的欧律狄刻死了”——这正是蒙特威尔第震撼守旧派的“第二常规”（Seconda Prattica）：为了赤裸呈现人类痛苦，和声规则必须向戏剧表情俯首称臣。',
              glossaryRefs: ['basso-continuo', 'functional-harmony', 'cori-spezzati'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '取材奥维德《变形记》：半神乐师奥菲欧新婚当日痛失遭毒蛇咬死的爱妻欧律狄刻，毅然携竖琴下冥界救妻，却因归途按捺不住回望一眼而永失所爱。',
              vocalForces:
                '奥菲欧（抒情男高音/高男中音）、音乐女神与欧律狄刻（女高音）、报信女（女中音）、卡戎（深沉男低音）及田园牧人与地府鬼魂合唱团。',
              textAndMusicCues: [
                {
                  moment: '开场《托卡塔》（Toccata）',
                  cue: '五件自然小号与定音鼓在同一个 C 大调和弦上喷薄出三次辉煌号角，仿佛推开歌剧四百年历史的金门。',
                },
                {
                  moment: '第二幕《你已死去》（Tu se\' morta）',
                  cue: '奥菲欧听闻死讯后从呆滞到决绝下地府的宣叙调：当唱到“深渊”时旋律骤降低音，唱到“星辰”时猛然攀升，字字皆画。',
                  lyricEssence: '你已死去，我的生命，而我却仍在呼吸？我将告别阳光，深入最深的深渊……',
                },
                {
                  moment: '第三幕《强大的神灵》（Possente spirto）',
                  cue: '全剧炫技与情感的双巅峰！蒙特威尔第罕见地写下两行谱（素唱与炫技花腔），让两把小提琴、两支短号与双竖琴依次与男高音的绝技花腔竞奏，活生生把铁石心肠的船夫唱到昏睡。',
                  lyricEssence: '强大的神灵与威严之神啊，没有你，任何灵魂都无法渡往彼岸。',
                },
              ],
              referenceProductions: [
                {
                  performer: '约翰·艾略特·加德纳 John Eliot Gardiner / 英国巴洛克独奏家乐团（Anthony Rolfe Johnson 饰奥菲欧）',
                  year: '1987（Archiv）',
                  note: '戏剧张力饱满、配器华彩层次分明，是公认最具感染力的经典全剧标杆。',
                },
                {
                  performer: '乔迪·萨瓦尔 Jordi Savall / 国家古乐团（巴塞罗那利塞乌大剧院现场录像）',
                  year: '2002',
                  note: '古乐器音色醇厚温暖，冥府管乐与地中海诗意氛围相得益彰。',
                },
              ],
            },
            searchQuery: 'Monteverdi Orfeo Gardiner Possente spirto',
          },
        ],
      },
      {
        id: 'corelli',
        name: '阿尔坎杰洛·科雷利',
        originalName: 'Arcangelo Corelli',
        lifespan: '1653 – 1713',
        locationId: 'c15-rome',
        epithet: '塑造现代小提琴学派与大协奏曲典范的“罗马奥菲欧”',
        bio: '生于艾米利亚-罗马涅，一生大部分时光在罗马为瑞典退位女王克里斯蒂娜与红衣主教奥托博尼主持豪华音乐沙龙。他创作极度克制，生前仅出版六部作品集（Op.1–Op.6），却部部成为全欧洲小提琴家与作曲家争相临摹的圣经；他去世后被破格安葬在罗马万神殿拉斐尔墓旁。',
        styleDNA: ['大协奏曲定型者', '温润歌唱弦乐', '完美功能级进和声', '克制典雅的罗马气度'],
        mediaKey: 'composer-corelli',
        fallbackMotif: 'violin',
        works: [
          {
            id: 'corelli-christmas-concerto',
            title: 'g小调“圣诞”大协奏曲',
            originalTitle: 'Concerto Grosso in G minor, Op. 6 No. 8 ("Fatto per la notte di Natale")',
            yearLabel: '约 1690 年作 / 1714 年阿姆斯特丹出版',
            duration: '约 14 分钟',
            instrumentation: '主奏组（两把独奏小提琴、独奏大提琴）与协奏大乐队（弦乐与羽管键琴/管风琴通奏低音）',
            entryLevel: 'beginner',
            moodTags: ['圣洁温暖', '平安夜', '端庄明朗', '巴洛克经典'],
            story:
              '1690 年罗马的某个圣诞平安夜，红衣主教奥托博尼的烛光大厅里第一次响起了这首“专为圣诞之夜而作”的弦乐杰作。彼时巴洛克乐坛正流行剑拔弩张的炫技，科雷利却反其道而行之：他不卖弄刺耳高音，而是让两把独奏小提琴和一把大提琴组成亲密的“主奏三人组”，与温暖厚重的弦乐合奏队轻声应答。全曲前面五个短乐章在庄严悲悯的 g 小调与活泼快板间起落，直到终曲陡然拨云见日，转入 12/8 拍 G 大调的《田园曲（Pastorale）》——宛如意大利山区牧羊人在星空下吹起摇篮风笛，抚慰了三百年来无数冬夜的心灵。',
            theoryHighlight: {
              concept: '大协奏曲“主奏组与合奏队”明暗对话与连环延留音',
              explanation:
                '科雷利在《Op.6》中确立了「大协奏曲（Concerto Grosso）」的黄金编制：以三件独奏乐器（Concertino）对抗全弦乐队（Ripieno），通过声音体量的骤然缩放营造建筑般的明暗层次。此外，他极擅使用“五度圈模进”与一连串甘美的“延留音”（把前一个和弦的音拖进下一个和弦制造轻微刺痛，随即向下温柔解决），将现代「功能性和声」的甜蜜牵引力发挥得淋漓尽致。',
              glossaryRefs: ['basso-continuo', 'functional-harmony', 'ritornello'],
            },
            listeningGuide: {
              mode: 'scored-classical',
              catalogNo: 'Op. 6 No. 8',
              formOverview:
                '教会协奏曲（Concerto da chiesa）多乐章体裁：共六个短小精悍、首尾相连的乐章（Vivace-Grave / Allegro / Adagio-Allegro-Adagio / Vivace / Allegro / 终曲 Pastorale）。',
              listeningCues: [
                {
                  section: '第一乐章 Grave（庄严的缓板）',
                  cue: '两把独奏小提琴如藤蔓般缠绕下行的“延留音链”——每一次轻轻碰撞又温柔化解，正是科雷利独步天下的高贵哀愁。',
                },
                {
                  section: '第三乐章 Adagio—Allegro—Adagio',
                  cue: '静谧祈祷般的慢板突然被狂飙突进的快板打断，随即又沉回肃穆，宛如寒夜风雪与教堂烛火的瞬间切换。',
                },
                {
                  section: '第六乐章 Pastorale（G大调田园曲）',
                  cue: '全曲最治愈的灵魂时刻！转入明亮温暖的大调与摇篮曲般的 12/8 拍，低音弦乐模仿风笛持续音（Drone），勾勒出牧羊人仰望伯利恒之星的安详画卷。',
                },
              ],
              referenceRecordings: [
                {
                  performer: '特雷弗·平诺克 Trevor Pinnock / 英国协奏团 The English Concert',
                  year: '1988（Archiv）',
                  note: '本真古乐器演绎的典范，羊肠弦温暖剔透、节拍弹性优雅，终曲田园曲如丝绒般抚慰人心。',
                },
                {
                  performer: '意大利音乐家合奏团 I Musici',
                  year: '1961 / 1990s（Philips）',
                  note: '经典现代弦乐团版本，音色圆润如意大利陈酿，流畅温暖、极适合入门。',
                },
              ],
            },
            searchQuery: 'Corelli Christmas Concerto Op 6 No 8 Pinnock English Concert',
          },
        ],
      },
      {
        id: 'vivaldi',
        name: '安东尼奥·维瓦尔第',
        originalName: 'Antonio Vivaldi',
        lifespan: '1678 – 1741',
        locationId: 'c15-venice',
        epithet: '点燃三百年弦乐风暴的威尼斯“红发神父”',
        bio: '生于威尼斯，因一头耀眼红发与神职身份人称“红发神父（Il Prete Rosso）”。他长期在威尼斯慈悲圣母院（Ospedale della Pietà）教导孤女演奏管弦乐，将这支全女子乐团训练成名震欧洲的超级劲旅。一生高产超过五百首协奏曲，虽晚年客死维也纳、沉寂近两百年，却在二十世纪重绽夺目光华。',
        styleDNA: ['独奏协奏曲之王', '快慢快三乐章', '炽烈音画叙事', '返回段引擎'],
        mediaKey: 'composer-vivaldi',
        fallbackMotif: 'violin',
        works: [
          {
            id: 'vivaldi-four-seasons',
            title: '《四季》小提琴协奏曲集',
            originalTitle: 'Le quattro stagioni, Op. 8 Nos. 1–4 (RV 269, 315, 293, 297)',
            yearLabel: '约 1718–1720 年作 / 1725 年阿姆斯特丹出版',
            duration: '约 40 分钟（春/夏/秋/冬各约 10 分钟）',
            instrumentation: '独奏小提琴、弦乐队、羽管键琴/西奥伯琴/管风琴通奏低音',
            entryLevel: 'beginner',
            moodTags: ['生机勃勃', '电闪雷鸣', '凛冽狂飙', '画面感十足'],
            story:
              '1725 年，维瓦尔第在阿姆斯特丹出版了名为《和声与创意的较量》的协奏曲集，开篇四首分别冠名《春》《夏》《秋》《冬》，并在乐谱上方亲自题写四首十四行诗，把诗句一字一句对准具体的乐谱小节！原来早在柏辽兹与电影配乐诞生前一百多年，这位红发神父就已经用一把独奏小提琴和几件弦乐拍出了一部全景声大自然纪录片：春林里的鸟鸣与午睡牧童身旁的吠犬、盛夏暴雷倾盆而下的冰雹、秋收农夫烂醉踉跄的舞步，以及严冬在冰面打颤滑倒的狼狈与炉火旁的片刻暖意，无一不跃然弦上。',
            theoryHighlight: {
              concept: '返回段曲式（Ritornello）与最早的系统化标题音画',
              explanation:
                '维瓦尔第把科雷利的多乐章大协奏曲凝练为利落明快的“快—慢—快”三乐章独奏协奏曲，并在两个快板乐章中炉火纯青地运用「返回段曲式」：乐队全奏奏出极具辨识度的主导主题（例如《春》的欢快齐奏），随后独奏小提琴便借由插部大秀音画拟声（高速颤音拟鸟啼、半音下行音阶拟狂风、拨弦拟窗外雨滴），待戏剧张力拉满，全奏返回段便在不同调性上铿锵回归，使天马行空的自然描绘拥有钢铁般的建筑逻辑。',
              glossaryRefs: ['ritornello', 'basso-continuo', 'functional-harmony'],
            },
            listeningGuide: {
              mode: 'scored-classical',
              catalogNo: 'Op. 8 Nos. 1–4 (RV 269 / 315 / 293 / 297)',
              formOverview:
                '四首独立的三乐章（快—慢—快）独奏小提琴协奏曲，每首均紧贴对应十四行诗展开线性叙事，全奏返回段与独奏插部交替推进。',
              listeningCues: [
                {
                  section: '《春》第二乐章 Largo（花丛中小憩的牧童）',
                  cue: '仔细听中提琴反复发出短促粗砺的双音节奏——维瓦尔第在乐谱上专门注明：“这是忠犬一直大声狂吠！”独奏小提琴则是沉睡牧童的绵长梦乡。',
                },
                {
                  section: '《夏》第三乐章 Presto（夏日风暴）',
                  cue: '整个巴洛克时期最震撼的“重金属摇滚瞬间”！全弦乐骤然齐拉疾速三十二分音符，仿佛黑云压城、冰雹瞬间砸碎成熟的麦田。',
                },
                {
                  section: '《冬》第一、二乐章（寒风哆嗦与炉边雨滴）',
                  cue: '第一乐章开头一把把乐器依次加入尖锐刺骨的不协和震音，模拟寒风中牙齿打颤；第二乐章独奏小提琴唱出炉火旁的温暖歌谣，而乐队轻柔拨弦（Pizzicato）正是敲打窗棂的冬雨。',
                },
              ],
              referenceRecordings: [
                {
                  performer: '法比奥·比翁迪 Fabio Biondi / 欧洲嘉兰古乐团 Europa Galante',
                  year: '1991 / 2001（Virgin）',
                  note: '颠覆甜美优雅的旧印象，以电光火石般的速度、锋利运弓和惊人戏剧张力让《四季》彻底“活”成狂暴又迷人的威尼斯音画。',
                },
                {
                  performer: '朱利亚诺·卡尔米尼奥拉 Giuliano Carmignola / 威尼斯巴洛克乐团（Andrea Marcon 指挥）',
                  year: '2000（Sony）',
                  note: '威尼斯本土血统的炫技与诗意并重，录音通透火热、细节栩栩如生。',
                },
              ],
            },
            searchQuery: 'Vivaldi Four Seasons Fabio Biondi Europa Galante',
          },
        ],
      },
      {
        id: 'domenico-scarlatti',
        name: '多梅尼科·斯卡拉蒂',
        originalName: 'Domenico Scarlatti',
        lifespan: '1685 – 1757',
        locationId: 'c15-rome',
        epithet: '把那不勒斯阳光与伊比利亚吉他魂铸入 555 首奏鸣曲的键盘鬼才',
        bio: '与巴赫、亨德尔同年（1685）诞生于那不勒斯的音乐世家，早年在罗马与亨德尔同台竞技羽管键琴竟难分伯仲。三十四岁时远赴里斯本与马德里担任葡萄牙公主玛丽亚·芭芭拉的宫廷乐师，余生沉醉于伊比利亚半岛的弗拉门戈吉他、响板与宫廷微风，写下 555 首奇思妙想、绝无雷同的单乐章键盘奏鸣曲。',
        styleDNA: ['555 首单乐章奏鸣曲', '吉他扫弦与响板拟声', '大胆交叉双手', '古典奏鸣曲式先声'],
        mediaKey: 'composer-domenico-scarlatti',
        fallbackMotif: 'piano',
        works: [
          {
            id: 'scarlatti-sonatas-k141-k380',
            title: 'd小调与E大调键盘奏鸣曲（K.141 / K.380）',
            originalTitle: 'Keyboard Sonatas in D minor, K. 141 & E major, K. 380',
            yearLabel: '约 1740s–1750s（马德里抄本）',
            duration: '约 4 分钟（K.141）+ 5 分钟（K.380）',
            instrumentation: '羽管键琴（古键琴）或现代钢琴独奏',
            entryLevel: 'beginner',
            moodTags: ['炽烈炫技', '西班牙风情', '优雅诙谐', '明暗反差'],
            story:
              '在巴赫忙于莱比锡教堂构筑庄严宗教圣殿的同时，同龄人多梅尼科·斯卡拉蒂正站在马德里王宫的阳台上，侧耳聆听安达卢西亚街巷里吉他的狂热扫弦、响板清脆的敲击和皇家猎队的远方号角。他把这位意大利人眼中的伊比利亚阳光、尘土与宫廷机智，尽数浓缩进五百余首短短三五分钟的“练习曲/奏鸣曲”中。其中 K.141 如一场疾风骤雨般的火焰托卡塔，令演奏家手指几欲冒烟；而 K.380 则像一幅洒满金色斜阳的宫廷队列风俗画——两首连听，恰如一场绝妙的冰火二重奏。',
            theoryHighlight: {
              concept: '二部曲式调性远航与“内爆式”吉他不协和音',
              explanation:
                '斯卡拉蒂的单乐章奏鸣曲虽短小，却是后世古典主义「奏鸣曲式」最关键的孵化器：前半段从主调启程，干脆利落地转入属调（或关系大调）建立新主题；后半段则通过大胆的调性探险与戏剧冲突重返主调。更令人拍案叫绝的是他独创的“附加音和弦（Acciaccatura）”——左手猛然同时砸下紧挨在一起的刺耳不协和音集群，模仿西班牙弗拉门戈吉他激烈的扫弦（Rasgueado）与响板炸裂，超前乐坛整整两百年！',
              glossaryRefs: ['sonata-form', 'functional-harmony', 'homophony'],
            },
            listeningGuide: {
              mode: 'scored-classical',
              catalogNo: 'K. 141 (L. 422) & K. 380 (L. 23)',
              formOverview:
                '均为典型的对称二部曲式（|: A :||: B :|），两段各自反复，通过明确的调性离去与回归制造强烈动势。',
              listeningCues: [
                {
                  section: 'K.141（d 小调快板）：机关枪般的同音轮指',
                  cue: '一开篇右手便在同一个音上急速弹跳同音反复（仿曼陀林与西班牙吉他拨片），伴随左手猛砸出的粗砺不协和重音，宛如马蹄踏碎石板路。',
                },
                {
                  section: 'K.380（E 大调行板）：皇家号角与回声游戏',
                  cue: '清脆的三拍子行进中，右手高音区忽而亮起一串清越的狩猎号角式三和弦，旋即在不同八度与大小调阴影间来回呼应，优雅中暗藏调皮眨眼。',
                },
                {
                  section: '对比羽管键琴与现代钢琴版本',
                  cue: '听古键琴版能捕捉到金属拨片锋利的吉他颗粒感；听钢琴版（如霍洛维茨或阿格里奇）则能享受色彩斑斓的强弱光影层次。',
                },
              ],
              referenceRecordings: [
                {
                  performer: '弗拉基米尔·霍洛维茨 Vladimir Horowitz（钢琴）',
                  year: '1964（Sony / CBS）',
                  note: 'K.380 的旷世名演！霍洛维茨用晶莹剔透的触键把每个音符雕琢成会呼吸的宝石与微风中的宫廷银铃。',
                },
                {
                  performer: '玛尔塔·阿格里奇 Martha Argerich（钢琴 K.141） / 斯科特·罗斯 Scott Ross（羽管键琴全集）',
                  year: '1988（Erato 罗斯全集）',
                  note: '阿格里奇的 K.141 炽烈如闪电，斯科特·罗斯的古键琴全集则最具伊比利亚原味与学者风范。',
                },
              ],
            },
            searchQuery: 'Scarlatti Sonata K 141 K 380 Horowitz Scott Ross',
          },
        ],
      },
      {
        id: 'pergolesi',
        name: '乔瓦尼·巴蒂斯塔·佩尔戈莱西',
        originalName: 'Giovanni Battista Pergolesi',
        lifespan: '1710 – 1736',
        locationId: 'c15-rome',
        epithet: '二十六岁燃尽生命写就千古绝唱的天才流星',
        bio: '那不勒斯乐派最令人扼腕的短命奇才。他既以轻盈机智的喜歌剧《女仆做夫人》点燃欧洲古典主义前夜的“喜歌剧之争”，又在生命的最后几周拖着严重肺结核病躯退居那不勒斯湾畔的修道院，赶在死神降临前亲手落笔完成传世圣乐《圣母悼歌》，随即撒手人寰，年仅二十六岁。',
        styleDNA: ['那不勒斯明澈抒情', '催泪悬留不协和音', '从巴洛克向古典过渡', '极简室内圣乐'],
        mediaKey: 'composer-pergolesi',
        fallbackMotif: 'scroll',
        works: [
          {
            id: 'pergolesi-stabat-mater',
            title: '圣母悼歌',
            originalTitle: 'Stabat Mater, P. 77',
            yearLabel: '1736（临终遗作）',
            duration: '约 38 分钟',
            instrumentation: '女高音、女低音（或假声男高音）、弦乐四部与管风琴通奏低音',
            entryLevel: 'beginner',
            moodTags: ['凄美绝伦', '圣洁悲悯', '柔肠寸断', '临终绝唱'],
            story:
              '1736 年早春，年仅二十六岁的佩尔戈莱西病入膏肓，被送往那不勒斯近郊波佐利的方济各会修道院静养。他手头还有一份来自宗教兄弟会的委约——为受难周谱写全新的《圣母悼歌》，描绘圣母玛利亚伫立十字架下目睹爱子受难的彻骨哀痛。明知自己大限将至的佩尔戈莱西，将对生命的眷恋与纯粹的怜悯尽数倾注于仅有两名独唱与小型弦乐队的清瘦总谱中。相传他在最后一页颤抖着写下“Finis Laus Deo（终了，赞美上帝）”后不久便悄然离世。此曲一经问世便风靡全欧，连孤傲的巴赫都在莱比锡亲自将其改编为德语康塔塔。',
            theoryHighlight: {
              concept: '双声部极度贴近的“哀叹二度碰撞”与华丽风格先声',
              explanation:
                '全曲开篇第一乐章堪称西方音乐史最动人的泪腺开关：在弦乐低音如沉重脚步般缓缓下沉的「通奏低音」上方，女高音与女低音先后切入，刻意制造出一连串尖锐而温柔的“小二度与大七度悬留碰撞”——两个声音紧贴着彼此摩擦、撕裂，再缓缓向协和音程滑落，宛如母子连心的阵痛。同时，它摆脱了早期巴洛克厚重繁复的对位，以清澄如歌的「主调织体」预言了即将到来的莫扎特时代。',
              glossaryRefs: ['basso-continuo', 'functional-harmony', 'homophony', 'bel-canto'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '十三世纪拉丁语哀歌长诗，全曲十二首分曲以交替的独唱与二重唱，凝视圣母玛利亚伫立在十字架下的无声恸哭，并祈求灵魂在肉身消逝后归于天国荣光。',
              vocalForces:
                '传统上由女高音与女低音（或当年意大利常见的阉伶/当代假声男高音）与精干的室内弦乐队亲密对话。',
              textAndMusicCues: [
                {
                  moment: '第一首二重唱《痛苦的圣母伫立着》（Stabat Mater dolorosa）',
                  cue: '弦乐先奏出脚步般沉沉下压的 f 小调叹息，随后女高音与女低音在极近音程上交替进入，每一次二度不协和碰撞都如针尖刺心，美到令人窒息。',
                  lyricEssence: '悲痛欲绝的母亲伫立在十字架旁泣泪，她的爱子正悬于其上。',
                },
                {
                  moment: '第四首女低音咏叹调《她多么忧伤哀痛》（Quae moerebat et dolebat）',
                  cue: '令人意外地转入轻快跳跃的降 E 大调——这是十八世纪那不勒斯乐派以明快节奏反衬纯真赤子哀怜的独特美学（切莫误以为欢快）。',
                },
                {
                  moment: '第十二首《当肉身死去》（Quando corpus morietur）与终曲《阿门》',
                  cue: '回到开篇令人心碎的慢速二度碰撞，仿佛垂死的作曲家正平静凝视自己的告别；紧接着轻盈飞扬的《阿门》小赋格轻轻托起灵魂升空。',
                  lyricEssence: '当我的肉身化作尘土，请赐予我的灵魂天国的荣耀。阿门。',
                },
              ],
              referenceProductions: [
                {
                  performer: '阿兰·柯蒂斯 Alan Curtis / 意大利古乐团（Emma Kirkby 女高音 & James Bowman 假声男高音）或 克里斯托夫·鲁塞 Christophe Rousset（Andreas Scholl & Barbara Bonney）',
                  year: '1999（Decca，Rousset 版）',
                  note: 'Barbara Bonney 圣洁温润的女高音与 Andreas Scholl 宛如天籁的假声男高音水乳交融，二度碰撞清晰剔透到令人落泪。',
                },
                {
                  performer: '克劳迪奥·阿巴多 Claudio Abbado / 伦敦交响乐团（Margaret Marshall & Lucia Valentini Terrani）',
                  year: '1985（DG）',
                  note: '线条极具歌剧抒情深度与温暖人文光辉，声乐音色如丝绒般动人。',
                },
              ],
            },
            searchQuery: 'Pergolesi Stabat Mater Rousset Barbara Bonney Andreas Scholl',
          },
        ],
      },
    ],
  },
  {
    id: 'c16',
    eraId: 'era-04',
    title: '巴洛克德奥·巴赫复调殿堂与亨德尔清唱剧',
    subtitle: '1685 年双子星的伟大分野：教堂管风琴的宇宙几何与泰晤士河畔的市民史诗',
    regionLabel: '德奥与伦敦 · 莱比锡 / 魏玛 / 哈雷 / 伦敦',
    regionGroup: 'europe',
    periodLabel: '1680 – 1759',
    locations: [
      {
        id: 'c16-leipzig',
        name: '莱比锡与魏玛',
        nameEn: 'Leipzig & Weimar',
        coordinates: [12.37, 51.34],
        role: '萨克森—图林根新教音乐腹地、巴赫与帕赫贝尔复调圣殿',
        primary: true,
      },
      {
        id: 'c16-london-halle',
        name: '哈雷与伦敦（亨德尔）',
        nameEn: 'Halle & London (Handel)',
        coordinates: [-0.12, 51.50],
        role: '同生于萨克森的亨德尔扬帆英伦，在伦敦缔造公共歌剧与英语清唱剧巅峰',
      },
    ],
    multiLocationNote:
      '音乐史上最富戏剧性的地理奇迹发生在 1685 年的德意志中部：约翰·塞巴斯蒂安·巴赫（艾森纳赫）与格奥尔格·弗里德里希·亨德尔（哈雷）同年降生于相距不足一百五十公里的图林根—萨克森腹地，一生却从未谋面。巴赫终身未曾踏出国门，在魏玛、科滕与莱比锡圣托马斯教堂内构筑起深邃无匹的复调精神宇宙；亨德尔则经意大利远渡重洋定居伦敦，以恢弘明朗的英语清唱剧与皇家户外庆典音乐征服了大英帝国的市民大厅与泰晤士河。一内一外，共同托起了晚巴洛克的双峰。',
    historicalNarrative:
      '经历三十年战争的焦土创伤后，德意志中部的新教城镇与小公国在十七世纪末重新焕发生机。路德宗教堂极为重视全体会众齐唱众赞歌与管风琴演奏，孕育出帕赫贝尔、布克斯特胡德等一代代严谨深沉的管风琴师——这片肥沃的土壤，终于在 1685 年结出了巴赫与亨德尔两枚参天巨果。\n\n在莱比锡，巴赫将德国的宗教复调、意大利的协奏活力与法国的宫廷舞曲熔于一炉：他为键盘写下走遍二十四个大小调的《平均律》，在《哥德堡变奏曲》里藏下严密的数学建筑，用《马太受难曲》将人类慈悲推至崇高之巅。而在彼岸伦敦，亨德尔则敏锐地把握住了商业都市的脉搏——当意大利歌剧渐退热潮，他另辟蹊径创立了宏伟通俗的英语“清唱剧”，让《弥赛亚》中的《哈利路亚》成为全人类共享的喜悦呐喊。1750 年巴赫逝世，标志着璀璨的巴洛克时代正式合上帷幕。',
    culturalSoil:
      '路德新教“音乐是仅次于神学的上帝恩赐（Soli Deo Gloria）”的信仰传统，令德奥作曲家把对位法视为揭示宇宙理性的圣洁工艺；而十八世纪初伦敦蓬勃兴起的市民售票音乐会、公共剧院与皇家庆典，则使亨德尔成为西方第一位摆脱单一宫廷依附的现代国际音乐企业家。',
    signatureInstruments: ['德意志巴洛克大管风琴', '双层手键盘羽管键琴', '巴洛克大提琴', '高音自然小号（Clarino）', '双簧管与现代雏形弦乐队'],
    theorySpotlight: {
      title: '十二平均律革命与赋格的建筑对位',
      subtitle: '为什么巴赫能在二十四个调里自由穿梭，还能让四条旋律同时独立歌唱却丝毫不乱？',
      intuitiveAnalogy:
        '古老的“五度相生律”或“中庸全音律”好比一栋只在客厅打光的房子——在常用白键调上晶莹剔透，可一旦推开生僻黑键调（如升 F 大调）的门，刺耳的“狼音”就会扑面而来。巴赫与德国律学家拥抱的“良律/平均律”思维，相当于巧妙微调每个半音的间距，把整栋大楼二十四个房间全点亮了！而「赋格（Fugue）」则像一场高智商的圆桌辩论：第一位发言人抛出金句（主题），第二位在五度上方复述金句（答题），第一位则顺势展开新论点（对题），三四个声部此起彼伏、倒影叠加，严密得宛如哥特式教堂的石拱穹顶。',
      coreMechanics:
        '必须做一个严谨的乐理澄清：巴赫在《平均律钢琴曲集》（Das Wohltemperierte Clavier）中实际使用的并非现代电子调音器般完全均等的「十二平均律」，而是当时允许所有 24 个大小调均能和谐演奏且各调仍保留细微色彩差异的“良律（Well-Temperament）”；但他的伟大实践无可逆转地铺平了现代十二平均律一统天下的道路。在结构上，巴赫将文艺复兴的模仿对位与巴洛克「功能性和声」彻底融合，使「赋格」的每一条横向旋律线条既高度独立，纵向相撞时又精准踩在主—下属—属的和声齿轮上。',
      listeningTakeaway:
        '听巴赫赋格的秘诀不是“一次全听懂”，而是玩一场“寻宝游戏”：先记住开头孤单响起的那段 2–4 秒短小主题，然后竖起耳朵在后续热闹的声部交织里捕捉它一次次钻出水面——有时在高音欢唱，有时沉到低音咆哮，有时甚至被倒过来或拉长一倍！',
      glossaryRefs: ['equal-temperament', 'fugue', 'basso-continuo', 'functional-harmony'],
      diagramId: 'fugue-voices',
    },
    mediaKey: 'cluster-c16',
    fallbackMotif: 'organ',
    composers: [
      {
        id: 'j-s-bach',
        name: '约翰·塞巴斯蒂安·巴赫',
        originalName: 'Johann Sebastian Bach',
        lifespan: '1685 – 1750',
        locationId: 'c16-leipzig',
        epithet: '集西方巴洛克复调大成、被奉为“西方音乐之父”的乐圣',
        bio: '出身图林根绵延两百年的音乐世家，历任魏玛宫廷管风琴师、科滕亲王乐长与莱比锡圣托马斯教堂乐长。生前以超凡的管风琴即兴闻名却被晚辈视作“过时的老学究”，直到 1829 年门德尔松重演《马太受难曲》才引发全球复兴热潮。他在总谱末尾习惯签下“S.D.G.（唯独荣耀归于上帝）”，却为人类留下了超越宗教与时代的永恒秩序之美。',
        styleDNA: ['终极复调建筑师', '24 调良律开拓者', '宗教崇高与世俗舞韵合一', '严谨数学与深沉慈悲'],
        mediaKey: 'composer-j-s-bach',
        fallbackMotif: 'organ',
        works: [
          {
            id: 'goldberg-variations',
            title: '哥德堡变奏曲',
            originalTitle: 'Goldberg-Variationen, BWV 988',
            yearLabel: '1741（纽伦堡初版）',
            duration: '约 45–80 分钟（取决于是否执行全部反复与演奏速度）',
            instrumentation: '双层手键盘羽管键琴（亦常以现代钢琴演绎）',
            entryLevel: 'beginner',
            moodTags: ['晶莹沉思', '精密建筑', '轮回圆满', '深夜良伴'],
            story:
              '相传俄国驻萨克森公使凯泽林克伯爵饱受失眠折磨，托巴赫为他的年轻贴身琴师约翰·戈特利布·哥德堡写一部柔和欢愉的键盘曲以便彻夜助眠，事后奉上一只装满百枚路易金币的金杯。无论轶事真伪，《哥德堡变奏曲》实为巴赫晚年倾尽心力的集大成“键盘交响诗”：一首如梦似幻的萨拉班德咏叹调缓缓启程，历经三十首风格千变万化的变奏——时而如孩童嬉戏，时而如法国序曲般雄伟，至第 25 变奏蓦然跌入刻骨铭心的暗夜哀歌——最终，最初的咏叹调竟一音不改地悄然重现。历经万水千山归来，同样的旋律却已饱含沧桑与释怀。',
            theoryHighlight: {
              concept: '32 音低音骨架与逢三必现的“卡农数学阶梯”',
              explanation:
                '令人惊叹的是，这三十首变奏并非简单装饰开篇的优美旋律，而是紧紧锚定在咏叹调下方那条 32 个音符组成的「通奏低音」与和声进行上！更隐藏着鬼斧神工的宏观结构：每三首变奏组成一组循环（舞曲/性格变奏 → 炫技二重奏 → 严格卡农），从第 3 变奏的同度卡农、第 6 变奏的二度卡农一路逐级攀升至第 27 变奏的九度卡农，再以第 16 变奏的宏伟法式序曲将全曲精准劈成对称的上下半场。',
              glossaryRefs: ['ground-bass', 'fugue', 'functional-harmony', 'basso-continuo'],
            },
            listeningGuide: {
              mode: 'scored-classical',
              catalogNo: 'BWV 988',
              formOverview:
                '咏叹调（Aria）+ 30 首变奏（分 10 组“性格—托卡塔—递增卡农”三联循环，第 30 首以民歌集锦 Quodlibet 取代十度卡农）+ 咏叹调原样重现（Aria da capo）。',
              listeningCues: [
                {
                  section: '开篇 Aria（咏叹调）',
                  cue: '不要只盯着右手宛如叹息的装饰旋律——试着留意左手缓慢踏下的 G–F#–E–D–B–C–D–G 低音阶梯，那是整座宏伟大厦的 32 根地基。',
                },
                {
                  section: '第 16 变奏（法式序曲）',
                  cue: '全曲正中线的壮丽大门！一串如瀑布般倾泻的下行音阶与庄严附点节奏，宣告上半场结束、下半场更深邃的旅程开启。',
                },
                {
                  section: '第 25 变奏（g 小调柔板）与终曲 Aria da capo',
                  cue: '旺达·兰多芙丝卡称之为全曲的“黑珍珠”——半音阶撕心裂肺的悲怆沉思；随后穿过欢快的集锦曲，当开篇咏叹调再次响起时，感受时间流逝后灵魂的彻底安宁。',
                },
              ],
              referenceRecordings: [
                {
                  performer: '格伦·古尔德 Glenn Gould（现代钢琴，1955 青春版 & 1981 晚年绝唱版）',
                  year: '1955 / 1981（Sony）',
                  note: '唱片史上最传奇的双生对照：1955 版如疾风闪电、朝气逼人（38 分钟）；1981 版深沉内省、建筑感无双（51 分钟），伴随大师忘我的轻声哼唱。',
                },
                {
                  performer: '皮埃尔·昂泰 Pierre Hantaï（羽管键琴） / 穆雷·佩拉希亚 Murray Perahia（钢琴）',
                  year: '1993（昂泰）/ 2000（佩拉希亚）',
                  note: '昂泰版让你体验巴赫原配双层古键琴的灿烂锋芒与节律火花；佩拉希亚版则温润明澈、线条歌唱如诗。',
                },
              ],
            },
            searchQuery: 'Bach Goldberg Variations BWV 988 Glenn Gould 1981',
          },
          {
            id: 'well-tempered-clavier',
            title: '《平均律钢琴曲集》第一卷选粹（C大调与c小调前奏曲与赋格）',
            originalTitle: 'Das Wohltemperierte Clavier, Book I, BWV 846–869',
            yearLabel: '1722（科滕手稿定稿）',
            duration: '约 110 分钟（全卷 24 套；BWV 846 & 847 两套约 9 分钟）',
            instrumentation: '任意键盘乐器（羽管键琴、击弦古钢琴或现代钢琴）',
            entryLevel: 'beginner',
            moodTags: ['澄澈透明', '理性光芒', '逻辑美感', '钢琴旧约'],
            story:
              '1722 年，在科滕担任宫廷乐长的巴赫，亲手誊写了一部名为《平均律键盘曲集》的教学范本，扉页上谦逊地题写着“献给渴望求知的音乐青年与已臻佳境的行家消遣”。他按半音阶顺序，从 C 大调、c 小调一路走完 B 大调、b 小调，用整整二十四套前奏曲与赋格证明：在新式“良律”调音之下，键盘上再也没有荒芜的禁区。十九世纪指挥大师彪罗将它尊为钢琴文献的《旧约圣经》（与贝多芬奏鸣曲《新约》并列）；哪怕是不识五线谱的人，也会在第一首 C 大调前奏曲那如清泉涌出的分解和弦里瞬间坠入宁静。',
            theoryHighlight: {
              concept: '即兴前奏与严格赋格的双生对比 & 24 调良律全景',
              explanation:
                '每一对曲目都呈现绝妙的“感性—理性”双璧结构：前奏曲脱胎于键盘即兴试音（如 BWV 846 纯粹用不断流动的和声色彩勾勒光影），紧随其后的「赋格」则将一条极简旋律种子培育成三、四乃至五声部的参天大树。巴赫利用「十二平均律」的前身“良律”实现所有远关系转调，使每个大小调既能畅行无阻，又保有微妙的明暗脾气。',
              glossaryRefs: ['equal-temperament', 'fugue', 'functional-harmony'],
            },
            listeningGuide: {
              mode: 'scored-classical',
              catalogNo: 'BWV 846–869（焦点：BWV 846 C大调 & BWV 847 c小调）',
              formOverview:
                '全卷按半音上行依次排列 12 组大小调（共 24 对前奏曲+赋格），每对皆由自由织体的前奏曲引出高度严密的复调赋格。',
              listeningCues: [
                {
                  section: '第一号 C 大调前奏曲（BWV 846）',
                  cue: '没有任何炫目主旋律，全曲由同一个优雅的分解和弦节奏型一以贯之——闭眼专注倾听和弦色彩如何如晨光穿过教堂彩窗般徐徐流转（后被古诺加上旋律成为著名的《圣母颂》）。',
                },
                {
                  section: '第一号 C 大调四声部赋格（BWV 846）',
                  cue: '一部没有闲笔的“密接和应（Stretto）”奇迹：记住开篇 14 个音的柔和主题，中段起四个声部甚至等不及前一个唱完就争先恐后地叠影涌入，织成一片温暖辉煌的圣歌海洋。',
                },
                {
                  section: '第二号 c 小调前奏曲与三声部赋格（BWV 847）',
                  cue: '前奏曲如疾风席卷的暗夜旋涡，临近尾声陡然刹住进入狂野的狂想宣叙段；随后的三声部赋格则灵巧俏皮、节奏弹性十足，是辨认“主题—答题—间插段”的最佳入门教科书。',
                },
              ],
              referenceRecordings: [
                {
                  performer: '斯维亚托斯拉夫·里赫特 Sviatoslav Richter（钢琴，1970–73 萨尔茨堡全集）',
                  year: '1973（RCA / Melodiya）',
                  note: '宏阔深邃、声部如教堂管风琴般澄澈庄严，拥有直抵灵魂的哲学厚度。',
                },
                {
                  performer: '安德拉斯·席夫 András Schiff（钢琴） / 格伦·古尔德 Glenn Gould（钢琴）',
                  year: '1986（席夫 Decca）/ 1962–71（古尔德 Sony）',
                  note: '席夫温暖通透、极富室内乐歌唱性；古尔德则如精密透视 X 光片般将每条对位线条拆解得纤毫毕现。',
                },
              ],
            },
            searchQuery: 'Bach Well-Tempered Clavier Book 1 BWV 846 847 Richter Schiff',
          },
          {
            id: 'cello-suite-1',
            title: 'G大调第一无伴奏大提琴组曲',
            originalTitle: 'Suite No. 1 in G major for Solo Cello, BWV 1007',
            yearLabel: '约 1717–1723（科滕时期）',
            duration: '约 18 分钟（前奏曲约 2 分 40 秒）',
            instrumentation: '无伴奏大提琴独奏',
            entryLevel: 'beginner',
            moodTags: ['温暖沉郁', '孤独自省', '流畅舞韵', '直击人心'],
            story:
              '在巴赫去世后的整整一百四十多年里，这六套无伴奏大提琴组曲几乎被世人遗忘，仅被当作枯燥的拉弦练习曲束之高阁。直到 1890 年，十三岁的西班牙少年帕布罗·卡萨尔斯在巴塞罗那一家幽暗的二手乐谱店里偶然翻出这本泛黄破旧的曲谱，如遭雷击。他独自闭门苦练了整整十二年才敢首次公开演奏全曲，并在 1936 年西班牙内战炮火中于伦敦留下传世录音。自此，大提琴从伴奏角落步入独奏圣坛，第一组曲《前奏曲》那如呼吸般起伏的温厚琴音，更成了无数人孤单时刻的精神慰藉。',
            theoryHighlight: {
              concept: '“复调单线条（隐伏复调）”如何让一把琴听起来像三把琴？',
              explanation:
                '大提琴原则上每次只能拉响一根弦，巴赫却施展了匪夷所思的听觉魔术——「隐伏复调（Implied / Compound Melody）」：在《前奏曲》绵绵不绝的十六分音符波浪中，每拍第一个低音连成稳重下沉的「通奏低音」骨架，中间的持续空弦提供和声共鸣，而最高音则勾勒出缓缓攀升的歌唱旋律线。你的大脑会自动把一条疾走的单音拆分成低、中、高三个同时呼吸的独立声部！',
              glossaryRefs: ['basso-continuo', 'functional-harmony', 'imitative-polyphony'],
            },
            listeningGuide: {
              mode: 'scored-classical',
              catalogNo: 'BWV 1007',
              formOverview:
                '标准巴洛克宫廷舞曲组曲序列：自由流动的前奏曲（Prélude）+ 德国阿勒曼德（Allemande）+ 法国库朗特（Courante）+ 西班牙萨拉班德（Sarabande）+ 优雅小步舞曲 I/II（Menuets）+ 欢腾吉格（Gigue）。',
              listeningCues: [
                {
                  section: '第一乐章 Prélude（前奏曲）',
                  cue: '开篇第一小节的 G—D—B 拱形波浪如晨风轻抚湖面；中段以后注意长长的持续空弦（A 弦与 D 弦）上方如何一步步积蓄和声浪潮，最终在高音区灿烂迸发。',
                },
                {
                  section: '第四乐章 Sarabande（萨拉班德）',
                  cue: '全组曲最深沉的心脏！三拍子中刻意加重第二拍的沉吟停顿，双弦和弦如教堂祈祷般缓慢吐纳，充满宽容与慈悲。',
                },
                {
                  section: '第五、六乐章 Menuets 与 Gigue',
                  cue: '一对明暗对比的小步舞曲（G 大调明朗 vs g 小调淡淡惆怅），随即以轻快弹跳的 6/8 拍吉格舞曲在阳光下圆满收官。',
                },
              ],
              referenceRecordings: [
                {
                  performer: '帕布罗·卡萨尔斯 Pablo Casals（1936–1939 历史珍录）',
                  year: '1938（EMI / Warner）',
                  note: '复活此曲的开山圣典！虽为历史单声道录音，但那份饱含人文热血与深沉呼吸的歌唱性至今无人能替。',
                },
                {
                  performer: '安纳·拜尔斯马 Anner Bylsma（巴洛克大提琴） / 马友友 Yo-Yo Ma / 让-吉安·奎拉斯 Jean-Guihen Queyras',
                  year: '1992（拜尔斯马 Sony）/ 2007（奎拉斯 HM）',
                  note: '拜尔斯马以羊肠弦呈现轻盈通透的巴洛克舞韵；奎拉斯与马友友则兼具温润音色与澄澈现代层次感。',
                },
              ],
            },
            searchQuery: 'Bach Cello Suite No 1 BWV 1007 Pablo Casals Queyras',
          },
          {
            id: 'st-matthew-passion',
            title: '马太受难曲',
            originalTitle: 'Matthäus-Passion, BWV 244',
            yearLabel: '1727 年莱比锡圣托马斯教堂首演 / 1736 年定稿',
            duration: '约 2 小时 45 分钟（核心焦点：开场双合唱、女低音《求主垂怜》与终曲合唱约 25 分钟）',
            instrumentation: '双合唱团、童声圣咏高音、双管弦乐队、两台管风琴及六位独唱家',
            entryLevel: 'deep',
            moodTags: ['崇高悲悯', '宏伟建筑', '灵魂震颤', '人类艺术巅峰'],
            story:
              '1727 年耶稣受难日的午后，莱比锡圣托马斯教堂弥漫着肃穆的晚祷气氛。巴赫动用了罕见的“双合唱团 + 双管弦乐队 + 居高临下的童声圣咏队”立体声编制，在教堂两个对峙的唱诗楼之间展开了近三小时的灵魂史诗。然而首演之后它竟沉睡百年，直到 1829 年，年仅二十岁的门德尔松在柏林挥棒重演，瞬间震动全欧洲——哲人黑格尔在观众席中热泪盈眶，人类自此真正重新发现了巴赫。无论你是否怀有宗教信仰，当听见背叛耶稣后的彼得放声痛哭、小提琴如泪珠滚落伴着女低音低吟《求主垂怜》时，都会感受到西方艺术史最深邃的忏悔与宽恕之力。',
            theoryHighlight: {
              concept: '立体声双合唱对话、耶稣“弦乐光环”与众赞歌情感凝结',
              explanation:
                '巴赫把威尼斯圣马可式的「复合唱空间音响（Cori Spezzati）」推向心理戏剧的巅峰：开篇第一合唱团（锡安女儿）与第二合唱团（信徒）在左右两翼彼此诘问呼喊，上方悬浮着纯洁如天籁的童声众赞歌，三条时间线与三层空间同时震响！更精妙的是，每当耶稣开口，巴赫总以柔和发光的弦乐四部和声紧紧包裹他的低沉嗓音（仿佛文艺复兴油画里的“神圣光环”），唯独在十字架上呼喊“我的神为何离弃我”的一刻，弦乐光环骤然熄灭，只余孤零零的冰冷伴奏——这是音乐史上最催泪的配器留白。',
              glossaryRefs: ['cori-spezzati', 'fugue', 'basso-continuo', 'functional-harmony'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '依据《新约·马太福音》第 26–27 章，以说书人（福音史家男高音）串起最后的晚餐、客西马尼园被捕、彼得三次不认主、审判、受难与安葬，穿插当代抒情咏叹调与会众齐唱的德语众赞歌。',
              vocalForces:
                '福音史家（高音域抒情男高音）、耶稣（庄严男低音）、女高音/女低音/男高音/男低音独唱、双混声合唱团及童声高音合唱。',
              textAndMusicCues: [
                {
                  moment: '第一曲开场大合唱《来吧，女儿们，助我同哀》（Kommt, ihr Töchter）',
                  cue: '如葬礼行进般沉重摇曳的 12/8 拍 e 小调低音步步紧逼，左右双合唱团一问一答（“看哪！——看谁？”“像一只羔羊！——如何？”），高空中突然飘下如水晶般纯净的童声圣咏，瞬间打开苍穹。',
                  lyricEssence: '来吧，女儿们，与我一同哀悼！看那新郎，如温顺羔羊般负起十架。',
                },
                {
                  moment: '第三十九曲女低音咏叹调《求主垂怜》（Erbarme dich, mein Gott）',
                  cue: '公认的全曲最美独唱！在彼得三次否认恩师而崩溃痛哭之后，独奏小提琴以一道撕心裂肺的升六度上行滑叹奏出无声哭泣，与女低音如泣如诉地互相缠绕抚慰。',
                  lyricEssence: '我的神啊，看在我满面泪痕的份上，求你怜悯我！',
                },
                {
                  moment: '终曲双合唱《我们含泪跪下》（Wir setzen uns mit Tränen nieder）',
                  cue: '所有的暴虐、喧嚣与苦痛终归寂静，双合唱团在温柔摇曳的萨拉班德摇篮节奏里轻声道别：“安息吧，安息吧，温软的肢体”，留下超越死亡的永恒平安。',
                },
              ],
              referenceProductions: [
                {
                  performer: '约翰·艾略特·加德纳 John Eliot Gardiner / 英国巴洛克独奏家乐团与蒙特威尔第合唱团',
                  year: '1989（Archiv）',
                  note: '戏剧节奏犀利紧凑、双合唱空间定位极佳，兼具历史真实感与震撼人心的情感爆发力。',
                },
                {
                  performer: '菲利普·赫尔维格 Philippe Herreweghe / 根特声乐合奏团（或 奥托·克伦佩勒 Otto Klemperer 1961 纪念碑版）',
                  year: '1999（HM 赫尔维格）/ 1961（EMI 克伦佩勒）',
                  note: '赫尔维格版清澄悲悯如圣光笼罩（Andreas Scholl 唱《求主垂怜》绝美）；克伦佩勒版则巍峨如花岗岩神殿。',
                },
              ],
            },
            searchQuery: 'Bach St Matthew Passion BWV 244 Erbarme dich Gardiner Herreweghe',
          },
          {
            id: 'brandenburg-concerto-2',
            title: '勃兰登堡协奏曲（焦点：F大调第二号与D大调第五号）',
            originalTitle: 'Brandenburgische Konzerte, BWV 1046–1051 (Focus: No. 2 in F major, BWV 1047)',
            yearLabel: '1721 年献呈勃兰登堡选帝侯',
            duration: '约 12 分钟（第二号）；全六首约 95 分钟',
            instrumentation: '第二号：高音自然小号、木笛（竖笛）、双簧管、独奏小提琴主奏组，弦乐与羽管键琴通奏低音',
            entryLevel: 'beginner',
            moodTags: ['金光璀璨', '喜悦飞扬', '万花筒配器', '宫廷华彩'],
            story:
              '1721 年，在科滕任职的巴赫为了向柏林的勃兰登堡-施韦特侯爵求职，精心挑选并润色了自己最引以为傲的六首乐队协奏曲，工整抄成一份精装乐谱呈献上去。讽刺的是，侯爵不仅从未给他职位，连封信都没回，这份绝世珍宝在档案室蒙尘了一百多年，死后估值竟只值区区几个银币！谁能想到，这六首“史上最伟大的求职简历”竟成了西方管弦乐色彩的百科全书——每一首采用截然不同的奇异乐器组合，尤其是 F 大调第二号，竟把震耳欲聋的高音小号与纤柔婉约的木笛塞进同一个独奏四人组，绽放出巴洛克最灿烂夺目的生命喜悦。',
            theoryHighlight: {
              concept: '大胆反差的主奏音色万花筒与赋格化返回段',
              explanation:
                '巴赫接过维瓦尔第明快的快—慢—快「返回段曲式」框架，却为其注入了空前的复调密度与音色奇想：第二号主奏组集齐了铜管（小号）、木管无簧（木笛）、木管双簧（双簧管）与弓弦（小提琴）四大截然不同的发声家族，全靠巴赫精确的声部避让与织体编排才让细小的木笛不被小号淹没；更在终曲直接写成一首光彩照人的四声部「赋格」协奏曲，而在第五号中则破天荒地让羽管键琴甩开“伴奏奴仆”身份，在一段惊世骇俗的六十五小节独奏华彩中催生了现代钢琴协奏曲的雏形。',
              glossaryRefs: ['ritornello', 'fugue', 'basso-continuo', 'functional-harmony'],
            },
            listeningGuide: {
              mode: 'scored-classical',
              catalogNo: 'BWV 1047（及全集 BWV 1046–1051）',
              formOverview:
                '典型的意大利式三乐章快—慢—快独奏群大协奏曲：第一乐章辉煌的返回段竞奏，第二乐章剔透的 d 小调室内三重奏（小号静默），第三乐章欢腾奔跑的赋格式快板。',
              listeningCues: [
                {
                  section: '第二号第一乐章 Allegro（欢快辉煌的起点）',
                  cue: '听四位性格迥异的独奏“选手”如何接力传球——小提琴、双簧管、木笛到高入云霄的巴洛克自然小号，在充满弹性的全奏返回段间欢欣跃动。',
                },
                {
                  section: '第二号第二乐章 Andante（温柔的深夜对话）',
                  cue: '高亢的小号悄然退场，留给小提琴、双簧管与木笛在平稳走动的低音上展开如丝绸般亲密的 d 小调叹息对位，瞬间洗尽喧嚣。',
                },
                {
                  section: '第二号第三乐章 Allegro assai（云端小号领跑的赋格狂欢）',
                  cue: '小号独自在令人屏息的超高音区吹响轻盈的赋格主题，随即双簧管、小提琴、木笛依次起飞追逐，堪称古典音乐史上最令人心旷神怡的晴朗终章（该乐章第一段同样被刻入 1977 年“旅行者号”金唱片！）。',
                },
              ],
              referenceRecordings: [
                {
                  performer: '弗赖堡巴洛克乐团 Freiburger Barockorchester（Gottfried von der Goltz）',
                  year: '2000（Harmonia Mundi）',
                  note: '充满呼吸弹性与闪电般的喜剧活力，古小号光辉而不刺耳，各声部透明度堪称绝佳。',
                },
                {
                  performer: '特雷弗·平诺克 Trevor Pinnock / 欧洲勃兰登堡合奏团（2007 新版）或 阿巴多 / 莫扎特乐团',
                  year: '2007（Avie / DG）',
                  note: '平诺克晚年重录版明朗喜悦、平衡典雅；阿巴多版则展现大师级室内乐默契。',
                },
              ],
            },
            searchQuery: 'Bach Brandenburg Concerto No 2 BWV 1047 Freiburger Barockorchester',
          },
        ],
      },
      {
        id: 'handel',
        name: '格奥尔格·弗里德里希·亨德尔',
        originalName: 'George Frideric Handel',
        lifespan: '1685 – 1759',
        locationId: 'c16-london-halle',
        epithet: '以宏伟合唱与皇家庆典征服不列颠的跨国音乐巨擘',
        bio: '生于德国哈雷，青年时代赴意大利深造并吸收威尼斯与罗马歌剧精髓，1712 年定居伦敦并最终入籍英国。他拥有罕见的戏剧魄力、商业远见与博爱情怀：当贵族资助的意大利歌剧陷入破产危机，他以英语“清唱剧”开辟出面向全市民的音乐新纪元，晚年虽双目失明仍亲临音乐厅指挥慈善义演，去世后以国葬礼遇安葬于伦敦威斯敏斯特大教堂。',
        styleDNA: ['英语清唱剧奠基人', '宏伟明快大合唱', '意大利歌剧旋律感', '市民与皇室双栖气度'],
        mediaKey: 'composer-handel',
        fallbackMotif: 'brass',
        works: [
          {
            id: 'handels-messiah',
            title: '清唱剧《弥赛亚》',
            originalTitle: 'Messiah, HWV 56',
            yearLabel: '1741 年作 / 1742 年都柏林慈善首演',
            duration: '约 2 小时 20 分钟（经典选粹《哈利路亚》等约 15 分钟）',
            instrumentation: '四位独唱家、混声合唱团、弦乐、双簧管、巴松、小号、定音鼓与管风琴/羽管键琴通奏低音',
            entryLevel: 'beginner',
            moodTags: ['光芒万丈', '气势恢弘', '抚慰鼓舞', '人类共鸣'],
            story:
              '1741 年的夏末，五十六岁的亨德尔正深陷人生低谷：歌剧院破产、中风初愈、债务缠身。然而收到朋友查尔斯·詹宁斯寄来的《圣经》选编脚本后，奇迹发生了——他将自己锁在伦敦布鲁克街的书房里，废寝忘食、泪流满面，仅用短短二十四天便一气呵成写完了长达两百六十页的《弥赛亚》总谱！据仆人回忆，写完《哈利路亚》那一刻，大师眼眶湿润地喃喃道：“我仿佛看见天门大开，看见了至高无上的上帝。”翌年春在都柏林为救济穷人与债务囚犯举行的首演轰动全城，女士们甚至应邀脱掉蓬蓬裙、男士卸下佩剑，只为多挤进一百位听众。',
            theoryHighlight: {
              concept: '主调齐呼与复调赋格的瞬间切换引擎',
              explanation:
                '如果说巴赫的合唱像深沉内敛的哥特穹顶，亨德尔的《弥赛亚》则像迎面扑来的明朗日光！他最擅长的剧场秘技，是在同一首合唱里把整齐划一的「主调织体」（全团齐声轰鸣“Hallelujah!”）与错落飞腾的「赋格」（“For the Lord God omnipotent reigneth”与“And He shall reign for ever and ever”）高速无缝切换，配合高耸清亮的 D 大调自然小号与定音鼓，将「功能性和声」的爆发力化作直击胸膛的集体欢呼。',
              glossaryRefs: ['homophony', 'fugue', 'functional-harmony', 'basso-continuo'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '无舞台布景与戏服的大型戏剧清唱剧，分为三部：第一部预言与基督降生，第二部受难、复活与传道（止于《哈利路亚》），第三部战胜死亡与永恒救赎。',
              vocalForces:
                '女高音、女低音（或假声男高音）、男高音、男低音四位独唱，以及作为全剧灵魂与英雄的混声大合唱团。',
              textAndMusicCues: [
                {
                  moment: '第一部男高音宣叙调与咏叹调《你们要安慰我的百姓》与《一切山洼都要填满》',
                  cue: '经过阴郁庄严的法式序曲后，弦乐忽然泛起银色微光，男高音温润唱出“Comfort ye”，紧接着明快的花腔如春水跃出峡谷。',
                  lyricEssence: '你们要安慰，安慰我的百姓；一切山洼都要填满，大小山冈都要削平。',
                },
                {
                  moment: '第一部合唱《因有一婴孩为我们而生》（For unto us a Child is born）',
                  cue: '先是轻盈灵动如溪流般穿梭的赋格花腔，随后全团突然如雷鸣般齐声炸响“Wonderful! Counsellor!”，戏剧反差令人全身起鸡皮疙瘩！',
                },
                {
                  moment: '第二部终曲《哈利路亚》（Hallelujah）',
                  cue: '音乐史最脍炙人口的胜利凯歌：听全团齐呼、单声齐唱“全能的主作王了”、层叠攀升的“万王之王、万主之主”如何三次步步高升，最终汇成灿烂洪流（相传伦敦首演时英王乔治二世感动起立，由此留下听众起立聆听此曲的传统）。',
                  lyricEssence: '哈利路亚！因为主我们的神、全能者作王了，他要作王直到永永远远！',
                },
              ],
              referenceProductions: [
                {
                  performer: '特雷弗·平诺克 Trevor Pinnock / 英国协奏团与合唱团（Arleen Augér, Anne Sofie von Otter 等）',
                  year: '1988（Archiv）',
                  note: '节拍轻盈充满弹性，既有古乐本真的清澈锋芒，又不失热泪盈眶的宏阔辉煌，公认的现代标杆。',
                },
                {
                  performer: '约翰·艾略特·加德纳 John Eliot Gardiner / 英国巴洛克独奏家乐团与蒙特威尔第合唱团',
                  year: '1983（Philips）',
                  note: '合唱团咬字如刻刀般清晰、戏剧爆发力惊人，令每一句圣经经文都焕发出歌剧般的鲜活呼吸。',
                },
              ],
            },
            searchQuery: 'Handel Messiah HWV 56 Hallelujah Pinnock Gardiner',
          },
          {
            id: 'water-music',
            title: '水上音乐（三套管弦乐组曲）',
            originalTitle: 'Water Music, HWV 348–350',
            yearLabel: '1717（泰晤士河皇家水上首演）',
            duration: '约 52 分钟（最经典的 D 大调第二组曲《号角舞曲》约 11 分钟）',
            instrumentation: '两支圆号、两支小号、双簧管、巴松、长笛/木笛、弦乐队与通奏低音',
            entryLevel: 'beginner',
            moodTags: ['金碧辉煌', '节日欢庆', '荡漾河波', '皇家气象'],
            story:
              '1717 年 7 月 17 日的伦敦夏夜，泰晤士河上灯光如昼、游船蔽江。刚即位不久的英王乔治一世乘皇家彩船自白厅缓缓顺流驶往切尔西，紧随其旁的一艘巨型驳船上，载着整整五十名身穿盛装的宫廷乐手——他们奏响的正是亨德尔专为露天水面声学量身定制的《水上音乐》！圆号与小号璀璨的金属共鸣掠过开阔河面传遍两岸，国王龙颜大悦，竟下令乐队一路上从头到尾连奏三遍，直到次日凌晨三点依然流连忘返。它是西方历史上最早一批真正意义上的“露天盛典交响音乐”。',
            theoryHighlight: {
              concept: '露天声学配器与法英舞曲组曲的完美联姻',
              explanation:
                '为了避免声音在开阔的河风中散失，亨德尔极具匠心地大幅扩充了双簧管、圆号与小号等高穿透力管乐群，并把三套组曲按调性与音色性格精准区分：F 大调第一组曲由温暖宽广的圆号主导，D 大调第二组曲由金光四射的小号与圆号联袂担当，G 大调第三组曲则交由轻柔的长笛与木笛在夜色里低语，巧妙融合了法式庄严序曲与英伦乡土角笛舞（Hornpipe）的爽朗活力。',
              glossaryRefs: ['basso-continuo', 'functional-harmony', 'homophony'],
            },
            listeningGuide: {
              mode: 'scored-classical',
              catalogNo: 'HWV 348 (F大调) / HWV 349 (D大调) / HWV 350 (G大调)',
              formOverview:
                '由二十余首巴洛克宫廷舞曲与咏叹调组成的三套大型管弦乐组曲，涵盖序曲、咏叹调、布雷舞曲、号角舞曲、小步舞曲与乡村舞曲。',
              listeningCues: [
                {
                  section: '第一组曲 F 大调《咏叹调》（Air）',
                  cue: '弦乐奏出荡漾摇曳的优美旋律，圆号紧随其后温润应答，宛如夏夜微风推着皇家彩船划开泰晤士河的金色水波。',
                },
                {
                  section: '第二组曲 D 大调《号角舞曲》（Alla Hornpipe）',
                  cue: '全曲最灿烂夺目的招牌名段！弦乐、小号与圆号三军交替呼啸，三拍子里充满豪爽有力的切分重音，尽显日不落帝国前夜的昂扬神采。',
                },
                {
                  section: '第三组曲 G 大调《小步舞曲》与《乡村舞曲》',
                  cue: '夜深宴罢，铜管暂歇，换上轻快清甜的木笛与长笛带领欢快的民间舞步，如月光下渐渐远去的灯影。',
                },
              ],
              referenceRecordings: [
                {
                  performer: '特雷弗·平诺克 Trevor Pinnock / 英国协奏团 The English Concert',
                  year: '1983（Archiv）',
                  note: '自然圆号与巴洛克小号光彩照人、舞曲节奏弹性一流，堪称几十年来最愉悦鲜活的黄金版本。',
                },
                {
                  performer: '埃尔韦·尼凯 Hervé Niquet / 灵思古乐团 Le Concert Spirituel',
                  year: '2003（Glossa）',
                  note: '刻意放大管乐编制重现当年五十人泰晤士河驳船的震撼声浪，酣畅淋漓、热力四射。',
                },
              ],
            },
            searchQuery: 'Handel Water Music HWV 349 Alla Hornpipe Pinnock',
          },
        ],
      },
      {
        id: 'pachelbel',
        name: '约翰·帕赫贝尔',
        originalName: 'Johann Pachelbel',
        lifespan: '1653 – 1706',
        locationId: 'c16-leipzig',
        epithet: '以八个低音写下永恒婚典回环的图林根管风琴师',
        bio: '生于纽伦堡，长年活跃于爱尔福特、魏玛与纽伦堡等中德重镇，是连接南德意大利明朗风与北德严肃复调的关键桥梁。鲜为人知的是，他正是年轻巴赫最仰慕的前辈之一——帕赫贝尔不仅是巴赫之父的挚友、巴赫姐姐的教父，还亲手教导了巴赫的长兄约翰·克里斯托夫，深刻塑造了少年巴赫的音乐语法。',
        styleDNA: ['明晰复调卡农', '固定低音变奏', '中德新教管风琴学派', '黄金和声公式缔造者'],
        mediaKey: 'composer-pachelbel',
        fallbackMotif: 'violin',
        works: [
          {
            id: 'pachelbel-canon',
            title: 'D大调卡农与吉格',
            originalTitle: 'Kanon und Gigue in D-Dur, PWC 37 / T. 337',
            yearLabel: '约 1680 年（爱尔福特时期）',
            duration: '约 6 分钟（含常被忽略的欢快吉格舞曲）',
            instrumentation: '三把小提琴与通奏低音（大提琴/维奥尔与羽管键琴）',
            entryLevel: 'beginner',
            moodTags: ['纯净永恒', '层层绽放', '温暖怀旧', '结构奇观'],
            story:
              '这大概是古典音乐史上最被“甜蜜误解”的一首杰作！自二十世纪七十年代法国指挥家让-弗朗索瓦·帕雅尔以慢速浪漫版录成畅销唱片以来，它几乎成了全球婚礼、毕业礼与流行金曲的永恒背景音；可事实上，在帕赫贝尔笔下它绝不是一首软绵绵的慢摇篮曲，而是一场结构严密、步步加速的巴洛克室内乐“魔术表演”，身后还紧跟着一首欢脱轻盈的《吉格舞曲》！更妙的是，它底下的八个低音和弦进行在三百年后竟然孵化出无数流行神曲，从摇滚乐队到华语抒情歌都仍在借用帕赫贝尔当年的黄金公式。',
            theoryHighlight: {
              concept: '严格三声部同度卡农与 28 轮固定低音变奏',
              explanation:
                '整首《卡农》堪称「固定低音（Ground Bass）」与模仿对位结合的绝世精妙模型：大提琴与羽管键琴在底部一成不变地循环 28 遍两小节八音低音线（D–A–B–F#–G–D–G–A，构成极其顺滑的“下四上二”和声引力链）；上方三把小提琴则每隔两小节严格一字不差地模仿前一把的旋律，从悠长的二分音符一路加密为疾走如飞的三十二分音符，仿佛一朵在严密几何规律里层层盛开的莲花。',
              glossaryRefs: ['ground-bass', 'imitative-polyphony', 'basso-continuo', 'functional-harmony'],
            },
            listeningGuide: {
              mode: 'scored-classical',
              catalogNo: 'PWC 37 / T. 337',
              formOverview:
                '第一乐章《卡农》：28 轮固定低音变奏上的三声部严格同度卡农；第二乐章《吉格》：灵巧轻快的 12/8 拍二部曲式赋格式舞曲。',
              listeningCues: [
                {
                  section: '卡农开篇（第 1–4 轮）',
                  cue: '大提琴独自踏出沉稳的八个低音，随后第一、二、三把小提琴依次以完全相同的悠长旋律跟进——注意辨认这三条像追逐影子般彼此缠绕的线条。',
                },
                {
                  section: '卡农中后段（十六分与三十二分音符高潮）',
                  cue: '如果听本真古乐版，你会惊喜地发现它远比婚礼慢版更具生命脉动！三把小提琴在越织越密的音符星雨里彼此穿梭，抵达欢欣鼓舞的顶点后悄然退回宁静。',
                },
                {
                  section: '别忘了听第二乐章《吉格》（Gigue）',
                  cue: '绝大多数精选集都砍掉了后半首吉格，但帕赫贝尔刻意把沉思的卡农与轻快跳跃的吉格配成一对——连着听完，才算真正认识这首作品的本来面目。',
                },
              ],
              referenceRecordings: [
                {
                  performer: '莱因哈德·戈贝尔 Reinhard Goebel / 科隆古乐团 Musica Antiqua Köln',
                  year: '1983（Archiv）',
                  note: '彻底洗去甜腻慢速滤镜的本真复兴名演！轻盈迅捷、颗粒透明，听完你会惊叹原版巴洛克卡农竟然如此鲜活飞扬。',
                },
                {
                  performer: '克里斯托弗·霍格伍德 Christopher Hogwood / 古乐学院乐团 Academy of Ancient Music',
                  year: '1981（L\'Oiseau-Lyre）',
                  note: '速度折中典雅，兼顾古乐透明感与深情歌唱性，并完整收录紧接其后的《吉格》。',
                },
              ],
            },
            searchQuery: 'Pachelbel Canon and Gigue in D Musica Antiqua Koln Goebel',
          },
        ],
      },
    ],
  },
  {
    id: 'c17',
    eraId: 'era-04',
    title: '巴洛克法兰西·凡尔赛宫廷舞曲与古键琴画意',
    subtitle: '太阳王的仪仗节拍、维奥尔琴的幽暗叹息与启蒙和声学曙光',
    regionLabel: '法兰西 · 凡尔赛与巴黎',
    regionGroup: 'europe',
    periodLabel: '1653 – 1764',
    locations: [
      {
        id: 'c17-versailles',
        name: '凡尔赛与巴黎',
        nameEn: 'Versailles & Paris',
        coordinates: [2.12, 48.80],
        role: '太阳王路易十四宫廷芭蕾、古键琴沙龙与拉莫启蒙和声学中心',
        primary: true,
      },
    ],
    historicalNarrative:
      '如果说巴洛克意大利是一座激情奔涌的歌剧院，那么路易十四统治下的凡尔赛宫就是一面折射权力、礼仪与精致感官的巨大镜厅。年轻时热爱亲自登台领舞的“太阳王”深知音乐的政治魔力：他把全法国的歌剧与管弦乐大权交给了意大利裔才子吕利，后者打造出全欧洲纪律最严明的“国王二十四小提琴乐队”，用威严挺拔的附点节奏定义了令各国君主竞相效仿的“法式序曲”与宫廷舞曲。\n\n然而在凡尔赛金碧辉煌的大厅背后，巴黎沙龙与贵族私室里还藏着法式巴洛克最私密、最迷人的另一面：弗朗索瓦·库泊兰把羽管键琴变成了画师的画笔，用繁复优雅的颤音与“散裂风格”描绘出如梦似幻的肖像微画；“维奥尔琴天使”马兰·马雷以七弦低音古提琴模仿巴黎钟声与人间泣泪；而到了十八世纪上半叶，集大成者让-菲利普·拉莫不仅以一本《和声学》为整个西方音乐史奠定了现代和声理论的科学基石，更在巴黎歌剧院用光彩陆离的舞剧《殷勤的印第安人》掀起了震撼启蒙时代的新声浪。',
    culturalSoil:
      '凡尔赛宫廷的礼仪舞蹈文化（每一项政事与社交都伴随小步舞、布雷舞或沙空舞）让法国巴洛克极为看重精致的节拍弹性（Notes inégales，不等时值摇摆）与繁丽装饰音；而笛卡尔理性哲学与启蒙百科全书精神，则催生了拉莫将声学物理与和声语法统一的理论革命。',
    signatureInstruments: ['法式双层羽管键琴', '七弦低音维奥尔琴（Viola da gamba）', '巴洛克弦乐队（二十四小提琴编制）', '木质巴洛克双簧管与长笛', '宫廷定音鼓'],
    theorySpotlight: {
      title: '拉莫《和声学》与法式宫廷附点节奏',
      subtitle: '为什么听完巴洛克法国乐曲，总觉得既像迈着高傲猫步的礼仪舞者，又藏着现代和声的科学密码？',
      intuitiveAnalogy:
        '在拉莫之前，作曲家学和声就像背诵成百上千条互不相干的“菜谱”；1722 年拉莫发表《和声学》，宛如乐坛里的牛顿发现万有引力——他指出不管 C–E–G、E–G–C 还是 G–C–E 怎么倒腾排列，它们的根都在同一个“根音 C”上（和弦转位原理），而且大三和弦直接藏在一根振动琴弦的自然「泛音列」之中！而在听觉表层，法国宫廷还偏爱把整齐的乐谱按“长—短、长—短”轻轻摇摆着演奏（不等时值法），再配上仪仗队般脆利挺拔的双附点节奏，造就了独一无二的法兰西高贵韵律。',
      coreMechanics:
        '拉莫在《和声学》（Traité de l\'harmonie, 1722）中正式提出“根音低音（Basse fondamentale）”、和弦转位与主—下属—属三功能支柱，彻底将巴洛克实践升华为体系完备的「功能性和声」科学，使「主调织体」拥有了清晰严密的内在逻辑。与此同时，法国音乐保留了极高的“音画诗意”：羽管键琴家喜用源自琉特琴的“散裂风格（Style brisé）”把和弦错落拆散，营造水波荡漾般的朦胧延音，与意大利直来直去的强劲节奏形成鲜明对照。',
      listeningTakeaway:
        '聆听法国巴洛克时，请特别留心两种迷人特质：一是宫廷剧场中那种带“顿挫感与王者迈步感”的法式附点节奏；二是独奏古键琴和维奥尔琴上如蕾丝花边般细碎灵动的装饰音，以及看似静止却暗流涌动的催眠式循环低音。',
      glossaryRefs: ['functional-harmony', 'basso-continuo', 'homophony'],
    },
    mediaKey: 'cluster-c17',
    fallbackMotif: 'piano',
    composers: [
      {
        id: 'lully',
        name: '让-巴蒂斯特·吕利',
        originalName: 'Jean-Baptiste Lully',
        lifespan: '1632 – 1687',
        locationId: 'c17-versailles',
        epithet: '以铁腕指挥杖统御凡尔赛乐坛的“太阳王总管”',
        bio: '原名乔瓦尼·巴蒂斯塔·卢利，生于佛罗伦萨，少年时以意大利语陪读兼厨房帮手身份进入巴黎贵族府邸，凭超凡的小提琴与舞蹈天赋赢得路易十四绝对宠信，垄断全法国歌剧特许权。他与喜剧大师莫里哀合作开创“喜剧芭蕾”，确立了法兰西抒情悲剧传统；1687 年因指挥时用沉重的长礼仪杖用力顿地不慎砸伤脚趾引发败血症身亡，成为音乐史最具戏剧性的告别。',
        styleDNA: ['法式序曲奠基人', '凡尔赛宫廷喜剧芭蕾', '纪律严明的整齐弓法', '戏剧讽刺与仪仗威仪'],
        mediaKey: 'composer-lully',
        fallbackMotif: 'baton',
        works: [
          {
            id: 'lully-marche-ceremonie-turcs',
            title: '《贵人迷》：土耳其典礼进行曲',
            originalTitle: 'Le Bourgeois gentilhomme, LWV 43: Marche pour la cérémonie des Turcs',
            yearLabel: '1670（香波堡首演）',
            duration: '约 2 分 30 秒',
            instrumentation: '巴洛克弦乐队、双簧管、巴松、羽管键琴、大鼓与土耳其式敲击乐（配剧场幽默男声合唱）',
            entryLevel: 'beginner',
            moodTags: ['威严滑稽', '仪式重拍', '波澜壮阔', '一听难忘'],
            story:
              '1669 年，奥斯曼帝国特使出访巴黎时对路易十四的凡尔赛宫表现出傲慢不屑，气得太阳王下令喜剧大师莫里哀与作曲家吕利火速创作一部讽刺土耳其礼仪的宫廷喜剧芭蕾——这就是次年在香波堡引爆笑声的《贵人迷》。剧中暴发户茹尔丹先生一心梦想混入贵族圈，竟被众人扮作“土耳其苏丹特使”团团糊弄，在一场装模作样、荒诞搞笑的加冕典礼上被封为子虚乌有的“马马穆希”爵士！当这场闹剧的开场《土耳其典礼进行曲》随着沉重敲击与全弦乐齐奏如滚滚铁骑般压迫而来，它既是喜剧里的绝妙反讽，更凭借震撼人心的庄严张力在三百年后因电影《日出时让悲伤终结》风靡全球。',
            theoryHighlight: {
              concept: '法式宫廷重拍律动与单线条齐奏的剧场震撼',
              explanation:
                '吕利仅用极度凝练的 g 小调核心乐思，便造出了堪比交响军乐的压倒性气场：开篇不玩任何花哨对位，让高音弦乐、管乐与「通奏低音」以近乎雷霆般精准一致的弓法齐声推进，刻意强化第一、第三拍的仪式顿挫与半音下行转折，再借大鼓与模拟奥斯曼军乐（土耳其风 Turquerie）的打击声响制造出既庄严肃穆又暗藏戏谑的戏剧反差。',
              glossaryRefs: ['homophony', 'basso-continuo', 'functional-harmony'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '莫里哀五幕喜剧芭蕾《贵人迷》第四幕末尾的滑稽加冕大典：头戴巨型土耳其头巾的假穆夫提与众侍从簇拥着受骗沾沾自喜的暴发户茹尔丹，大声念诵由伪意大利语、伪土耳其语与法语胡乱拼凑的荒诞祝词。',
              vocalForces:
                '在完整剧场版中，雄浑的器乐进行曲后紧接男低音穆夫提（首演竟由吕利本人粉墨登场扮演！）与滑稽男声合唱队一唱一和；独立器乐演出则纯粹放大仪仗的宏阔威压。',
              textAndMusicCues: [
                {
                  moment: '沉重敲击引出的第一主题齐奏',
                  cue: '大鼓与定音鼓如礼仪杖敲击大理石地面般骤然起拍，弦乐与双簧管以刀切般齐整的法式短促附点向前挺进，瞬间铺开凡尔赛宫廷的华贵气势。',
                },
                {
                  moment: '中段强弱突变的“神秘低语”与回归轰鸣',
                  cue: '留意乐队如何倏然压低音量转为潜行暗涌，随即再度如潮水拍岸般全奏爆发——在电影《日出时让悲伤终结》中，它化作了老大师圣·科隆布与宫廷权贵的宿命对峙。',
                },
                {
                  moment: '（完整剧场版）穆夫提念诵荒诞加冕咒语',
                  cue: '如果你听带人声的喜剧芭蕾全版，紧接着进行曲之后响起滑稽庄严的男低音胡言乱语“Se ti sabir, ti respondir”，方能领略莫里哀与吕利当年逗笑路易十四的真正妙趣。',
                  lyricEssence: '（伪地中海混合语胡诌）你若懂得便请回答，不懂就快闭嘴，我乃尊贵穆夫提！',
                },
              ],
              referenceProductions: [
                {
                  performer: '乔迪·萨瓦尔 Jordi Savall / 国家古乐团 Le Concert des Nations（电影《日出时让悲伤终结》原声带）',
                  year: '1991（Alia Vox）',
                  note: '最具冲击力与辨识度的名演！弓法凌厉、鼓声沉雄，完美展现法国巴洛克雷霆万钧的史诗感。',
                },
                {
                  performer: '文森特·杜梅斯特 Vincent Dumestre / 诗意谐乐团 Le Poème Harmonique（完整《贵人迷》戏剧版）',
                  year: '2005（Alpha）',
                  note: '忠实复原莫里哀与吕利的完整舞台喜剧芭蕾，还原当年香波堡宫廷演出时的荒诞笑料与华丽音响。',
                },
              ],
            },
            searchQuery: 'Lully Marche pour la ceremonie des Turcs Jordi Savall',
          },
        ],
      },
      {
        id: 'francois-couperin',
        name: '弗朗索瓦·库泊兰',
        originalName: 'François Couperin',
        lifespan: '1668 – 1733',
        locationId: 'c17-versailles',
        epithet: '在羽管键琴上编织微光与梦境的“大库泊兰”',
        bio: '出身巴黎绵延两百年的音乐世家，因成就最为卓著而被尊为“大库泊兰（Couperin le Grand）”。他身兼凡尔赛皇家礼拜堂管风琴师与王室古键琴教师，著有《羽管键琴演奏艺术》一书（连巴赫都认真研读），毕生出版四册共 27 套组曲（Ordres），用充满诗意与隐喻的法文标题描绘沙龙人物、自然微光与人间幽情。',
        styleDNA: ['古键琴微型肖像画', '散裂风格 Style brisé', '纤细繁复装饰音', '朦胧催眠的法式诗意'],
        mediaKey: 'composer-couperin',
        fallbackMotif: 'piano',
        works: [
          {
            id: 'couperin-barricades-mysterieuses',
            title: '神秘的障碍',
            originalTitle: 'Les Barricades Mystérieuses (Pièces de clavecin, Book II, Ordre 6)',
            yearLabel: '1717（巴黎出版）',
            duration: '约 2 分 30 秒 – 3 分钟',
            instrumentation: '羽管键琴（亦常以现代钢琴独奏）',
            entryLevel: 'beginner',
            moodTags: ['催眠迷离', '流动光影', '优雅忧愁', '法式谜语'],
            story:
              '这首短短不到三分钟的羽管键琴小品，是音乐史上最令人着迷的“未解之谜”。三百年来，乐迷与学者绞尽脑汁猜测标题《神秘的障碍》究竟隐喻什么——是女子的面纱与睫毛？是优雅贵族沙龙里的心防？是阻止酿酒葡萄顺流而下的木栅？抑或纯粹暗指这首乐曲中音符彼此羁绊、永不落定的切分织体？然而当你按下播放键，一切考据瞬间都不重要了：在低沉温润的中低音区里，绵密相连的琶音织成一张微微闪烁的丝绸之网，让人恍如在黄昏巴黎的细雨里陷入一场不愿醒来的白日梦，连后世德彪西与极简主义大师都为之神魂颠倒。',
            theoryHighlight: {
              concept: '琉特琴“散裂风格（Style brisé）”与延绵不绝的切分延留网',
              explanation:
                '库泊兰将法国琉特琴的“散裂风格”推至出神入化的境地：全曲左右手绝少同时整齐落键，而是把每一个和弦拆成错落咬合的链条，前一个音总跨越小节线紧紧拖住下一个音，形成连绵不断的温柔不协和「延留音」碰撞。在回旋曲式（Rondeau）里，那个如波纹荡漾的主叠句反复归来，每次穿插的插部（Couplet）则悄然游向幽暗微妙的小调阴影，展现出「功能性和声」极为罕见的冥想催眠魔力。',
              glossaryRefs: ['functional-harmony', 'basso-continuo', 'imitative-polyphony'],
            },
            listeningGuide: {
              mode: 'scored-classical',
              catalogNo: 'Pièces de clavecin, Livre II, 6e Ordre, No. 5',
              formOverview:
                '法式回旋曲（Rondeau）：主叠句（Refrain）+ 插部 1 + 主叠句 + 插部 2 + 主叠句 + 插部 3 + 主叠句，共七段严密而呼吸绵长的微缩回环。',
              listeningCues: [
                {
                  section: '开篇主叠句（降 B 大调温润中低音区）',
                  cue: '注意全曲始终徘徊在羽管键琴最肥厚温暖的中低音区，绝不炫耀尖锐高音；倾听那股永不中断、像水波轻拍岸堤般的连贯流动感。',
                },
                {
                  section: '第二与第三插部（隐秘的和声阴影）',
                  cue: '在看似一成不变的节奏织网之下，悄悄滑入 g 小调与 c 小调的淡淡忧郁与微微咬牙般的延留音张力，随后又如云散月出般融回降 B 大调主叠句。',
                },
              ],
              referenceRecordings: [
                {
                  performer: '斯科特·罗斯 Scott Ross 或 让·龙多 Jean Rondeau（羽管键琴）',
                  year: '1977（罗斯）/ 2019（龙多）',
                  note: '在古法式羽管键琴上聆听此曲最具催眠魔力——金属拨弦交叠出的泛音晕染，是现代钢琴极难完全复制的暗金色丝绒光晕。',
                },
                {
                  performer: '亚历山大·塔霍 Alexandre Tharaud（现代钢琴）',
                  year: '2007（Harmonia Mundi）',
                  note: '细腻通透、如梦似幻的现代钢琴名演，极富法国印象派般的柔和光影诗意。',
                },
              ],
            },
            searchQuery: 'Couperin Les Barricades Mysterieuses Jean Rondeau Scott Ross',
          },
        ],
      },
      {
        id: 'rameau',
        name: '让-菲利普·拉莫',
        originalName: 'Jean-Philippe Rameau',
        lifespan: '1683 – 1764',
        locationId: 'c17-versailles',
        epithet: '以《和声学》为音乐立法、五十岁横扫巴黎歌剧院的启蒙巨匠',
        bio: '生于第戎，前半生默默无闻地在外省担任管风琴师并潜心钻研声学与哲学。1722 年出版划时代的《和声学》，奠定了此后两百多年西方音乐学院的和声教学根基；令人惊叹的是，直到五十岁高龄他才推出首部歌剧，却凭惊人的配器色彩与大胆和声瞬间颠覆守旧派，成为启蒙时代法兰西最耀眼的歌剧与舞剧王者。',
        styleDNA: ['现代和声学之父', '大胆色彩配器', '舞剧节奏狂澜', '启蒙理性与感官奇观'],
        mediaKey: 'composer-rameau',
        fallbackMotif: 'baton',
        works: [
          {
            id: 'rameau-les-sauvages',
            title: '《殷勤的印第安人》：“野人舞”（和平烟斗大舞）',
            originalTitle: 'Les Indes galantes: Danse du grand calumet de la paix ("Les Sauvages")',
            yearLabel: '1735 / 1736（巴黎歌剧院增订第四幕）',
            duration: '约 3–5 分钟（器乐舞曲及带声乐合唱版）',
            instrumentation: '巴洛克管弦乐团（弦乐、木管、圆号、打击乐）及男女独唱与大合唱',
            entryLevel: 'beginner',
            moodTags: ['狂放欢腾', '魔性节奏', '异域狂欢', '电光石火'],
            story:
              '1725 年秋，两位来自北美路易斯安那的印第安部落首领来到巴黎意大利剧院，在巴黎观众惊叹的目光中表演了原始部落的“和平烟斗之舞”。坐在台下的拉莫顿时灵感迸发，先将那股粗犷急促的切分脚步写进古键琴名曲《野人》，十一年后更将其扩充为歌剧芭蕾《殷勤的印第安人》压轴大幕《宁静的森林（Forêts paisibles）》！在那个崇尚温文尔雅宫廷礼节的时代，拉莫竟让整个巴黎歌剧院乐队迸发出狂野跺脚般的重拍打击与惊险的半音阶狂飙，借北美部落礼赞自由与和平之名，对旧欧洲的虚伪繁文缛节投去一记灿烂而戏谑的回眸。',
            theoryHighlight: {
              concept: '自然泛音根基上的色彩和声与强悍节奏引擎',
              explanation:
                '作为「功能性和声」理论的缔造者，拉莫深谙如何利用和弦重心骤变制造剧场爆炸力：这首回旋舞曲虽牢牢扎根于 g 小调的稳固主属骨架，却在极快速度下频繁插入令人猝不及防的减七和弦、狂放的连续切分重音和全乐队暴烈齐奏，以纯粹的声学「泛音列」能量与管弦打击乐色彩，展现出法国启蒙巴洛克最炽烈张扬的舞台魔力。',
              glossaryRefs: ['functional-harmony', 'overtone-series', 'homophony'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '《殷勤的印第安人》第四幕“野人”：故事设于北美印第安森林，酋长女儿齐玛拒绝了傲慢的西班牙军官与轻浮的法国骑士，最终选择本族勇士阿达里奥；各族众人共舞和平烟斗大典，高歌森林里的纯真与自由。',
              vocalForces:
                '器乐《和平烟斗大舞》率先以雷霆节奏点燃全场，随后齐玛（女高音）、阿达里奥（男中音）与欢腾的全场大合唱交替唱响著名唱段《宁静的森林》（Forêts paisibles）。',
              textAndMusicCues: [
                {
                  moment: '开场器乐重拍与魔性主题爆发',
                  cue: '一记干脆利落的重击立刻点燃如跺脚般强劲的切分节奏，弦乐与木管在 g 小调上飞速俯冲旋转，简直像三百年前的巴洛克电音舞曲！',
                },
                {
                  moment: '独唱与合唱《宁静的森林》（Forêts paisibles）',
                  cue: '同样的旋律转化为明亮欢愉的声乐对唱，每一次合唱团呼应“永远不要违背爱的律法”时，打击乐与铜管齐鸣，将全场推向狂欢高潮。',
                  lyricEssence: '宁静的森林啊，永不背弃你们温柔的法则；唯有天真与自由在此常驻！',
                },
                {
                  moment: '当代跨界传奇演绎参考',
                  cue: '2019 年巴黎巴士底歌剧院的震撼复排甚至邀请街舞（Krump / Hip-hop）舞团在拉莫三百年前的节拍上起舞——听一听，你立刻明白这首乐曲的节奏律动有多么超前现代！',
                },
              ],
              referenceProductions: [
                {
                  performer: '威廉·克里斯蒂 William Christie / 繁花古乐团 Les Arts Florissants',
                  year: '1991（Harmonia Mundi）',
                  note: '法国巴洛克复兴运动的殿堂级名演，节奏凌厉火热、歌唱与管弦乐光泽璀璨无比。',
                },
                {
                  performer: '莱昂纳多·加西亚·阿拉尔孔 Leonardo García Alarcón / 地中海卡佩拉乐团（2019 巴黎歌剧院现场）',
                  year: '2019（录像版配 Clément Cogitore 编舞）',
                  note: '将拉莫的巴洛克狂放节奏与当代都市街舞震撼碰撞，成为二十一世纪歌剧史现象级名场面。',
                },
              ],
            },
            searchQuery: 'Rameau Les Indes Galantes Les Sauvages Forets paisibles Christie',
          },
        ],
      },
      {
        id: 'marin-marais',
        name: '马兰·马雷',
        originalName: 'Marin Marais',
        lifespan: '1656 – 1728',
        locationId: 'c17-versailles',
        epithet: '以七弦维奥尔琴倾诉凡尔赛暗夜深情的“魔鬼与天使”',
        bio: '出身巴黎鞋匠之家的平民天才，少年时投入孤僻隐世的维奥尔琴宗师圣·科隆布门下学艺（相传曾藏身老师木屋地板下偷听绝技），后成为路易十四宫廷首席低音维奥尔琴大师。当时人赞誉他“拉琴如天使，作曲如魔鬼”；二十世纪末凭借法国经典电影《日出时让悲伤终结》，他的沧桑琴声跨越三百年重新俘获了全世界听众的心。',
        styleDNA: ['七弦低音维奥尔琴之王', '私密深沉叹息', '钟声固定低音', '精微弓法表情符号'],
        mediaKey: 'composer-marin-marais',
        fallbackMotif: 'violin',
        works: [
          {
            id: 'marais-sonnerie-sainte-genevieve',
            title: '维奥尔琴曲：圣日内维耶芙钟声',
            originalTitle: 'Sonnerie de Sainte-Geneviève du Mont-de-Paris',
            yearLabel: '1723（收录于《音阶与其他交响曲集》）',
            duration: '约 7 分 30 秒',
            instrumentation: '低音维奥尔琴（Viola da gamba）、小提琴、羽管键琴通奏低音',
            entryLevel: 'beginner',
            moodTags: ['宿命钟鸣', '渐强迷狂', '沧桑深情', '巴黎暮色'],
            story:
              '晚年的马兰·马雷居于巴黎左岸，推窗便能听见圣日内维耶芙修道院（即今日巴黎先贤祠所在高地）每日准时敲响的三口大钟——沉重、执拗、循环往复，一声声叩问着光阴流逝与人生无常。1723 年，六十七岁的马雷把这三声钟鸣写进一首奇崛惊艳的三重奏中：羽管键琴与低音弦从头到尾几乎不停地敲击着仅仅三个音（D–F–E）组成的钟声低音，而低音维奥尔琴与小提琴就在这永恒不变的钟声里彼此倾诉、追逐、哭泣、狂奔，从最初如耳语般的微弱晨钟，一路积蓄成如海啸倾覆般的炽烈情感狂潮。',
            theoryHighlight: {
              concept: '极致极简的三音“钟声固定低音”变奏术',
              explanation:
                '如果说帕赫贝尔《卡农》用了八个低音，马雷的《圣日内维耶芙钟声》则把「固定低音（Ground Bass）」压缩到了惊人的极限——整首七分多钟的乐曲几乎完全架设在短短三拍、仅仅三个音符（D—F—E，模拟三口教堂钟的余震回响）的无尽循环上！凭借这极简如咒语般的声学地基，小提琴与七弦维奥尔琴大胆施展复杂的双弦和弦、疾速弓法与突然切入的远调色彩，让极简主义在三百年前就提前在巴黎街头响起。',
              glossaryRefs: ['ground-bass', 'basso-continuo', 'functional-harmony'],
            },
            listeningGuide: {
              mode: 'scored-classical',
              catalogNo: 'La Gamme et autres morceaux de symphonie (1723)',
              formOverview:
                '大型单乐章固定低音变奏曲（Chaconne / Ostinato）：超过百余次循环的三音钟声低音托起从静谧低吟到狂风骤雨、再到余韵消散的宏大情感弧线。',
              listeningCues: [
                {
                  section: '开篇：左岸暮色里的三声低钟',
                  cue: '羽管键琴与低音维奥尔极简地敲出“咚—咚—咚（D–F–E）”，先记住这个像心脏跳动或教堂大钟的短小循环，它将陪伴你走完整个七分钟。',
                },
                {
                  section: '中段：维奥尔琴与小提琴的交替炫技与狂飙',
                  cue: '听小提琴如飞鸟般盘旋在高音区，而七弦维奥尔琴则展现出极其罕见的宽广音域——时而如男低音深沉叹息，时而骤然跃起以密集音流与小提琴激烈交锋。',
                },
                {
                  section: '终段高潮与钟声渐远',
                  cue: '情感在飞瀑般疾驰的十六分音符中彻底引爆后，全曲陡然放慢呼吸，重归最初那三记苍茫平静的教堂晚钟，令人久久回味。',
                },
              ],
              referenceRecordings: [
                {
                  performer: '乔迪·萨瓦尔 Jordi Savall（维奥尔琴）/ 法比奥·比翁迪 Fabio Biondi（小提琴）/ 皮埃尔·昂泰（羽管键琴）',
                  year: '1991（Alia Vox，《Tous les matins du monde》专辑及单独唱片）',
                  note: '三位古乐宗师梦幻联动！萨瓦尔的维奥尔琴深沉如丝绒暗夜，与比翁迪火光四溅的小提琴相得益彰。',
                },
                {
                  performer: '尼古劳斯·哈农库特 Nikolaus Harnoncourt / 维也纳古乐合奏团 Concentus Musicus Wien',
                  year: '1970s（Teldec）',
                  note: '结构凌厉、戏剧对比强烈，极为清晰地凸显出“钟声循环”的宿命机械感与人性挣扎的张力。',
                },
              ],
            },
            searchQuery: 'Marin Marais Sonnerie de Sainte Genevieve Jordi Savall',
          },
        ],
      },
    ],
  },
  {
    id: 'c18',
    eraId: 'era-04',
    title: '巴洛克英格兰·复辟时期的哀歌与戏剧音乐',
    subtitle: '“不列颠奥菲欧”的短暂星辉、威斯敏斯特葬礼号角与永恒的半音叹息',
    regionLabel: '英格兰 · 伦敦',
    regionGroup: 'europe',
    periodLabel: '1660 – 1695',
    locations: [
      {
        id: 'c18-london',
        name: '伦敦',
        nameEn: 'London',
        coordinates: [-0.13, 51.51],
        role: '威斯敏斯特大教堂、皇家礼拜堂与复辟时期伦敦剧场中心',
        primary: true,
      },
    ],
    historicalNarrative:
      '1660 年，查理二世结束流亡重返英格兰王位，被清教徒革命封禁十余年的伦敦剧场、教堂管风琴与皇家乐团一夜苏醒。流亡法国多年的国王带回了对凡尔赛宫廷弦乐的热爱，却也让这片曾孕育莎士比亚与道兰的土地，催生出一种独一无二的英伦巴洛克风格——既有法国舞曲的优雅骨感与意大利歌剧的热情线条，更融汇了英格兰本土古老的忧郁、克制与英语诗歌特有的顿挫之美。\n\n站在这一短暂黄金时代最耀眼巅峰的，只有一个人：年仅三十六岁便英年早逝的亨利·珀塞尔。从威斯敏斯特大教堂的宏伟管风琴到切尔西女子寄宿学校的简朴舞台，从为莎士比亚剧作增光的“半歌剧”《仙后》到送别玛丽女王的哀婉葬礼鼓号，珀塞尔写出了全英国音乐史最令人心碎的一首咏叹调——《狄多的哀歌》。他逝世后，英格兰足足沉寂了整整两百年，直到二十世纪埃尔加与布里顿崛起，才重新接续起这位“不列颠奥菲欧”遗落的星火。',
    culturalSoil:
      '王政复辟时期的伦敦既充满剧场享乐的繁华，又笼罩着大瘟疫、1666 年伦敦大火与政教动荡的无常阴影；独特的“英语诗剧传统”令伦敦观众不习惯全程唱词的意大利纯歌剧，却催生了对话、戏剧情节与精美音乐盛景交织的英国“半歌剧（Semi-opera）”奇葩。',
    signatureInstruments: ['英式巴洛克弦乐与通奏低音', '平管拉管小号（Flat Trumpet）', '蒙布葬礼低音鼓', '木笛与双簧管', '威斯敏斯特管风琴'],
    theorySpotlight: {
      title: '固定低音（Ground Bass）与半音下行哀叹动机',
      subtitle: '为什么短短四五个向下滑落的半音，三百年来总能瞬间刺穿人类的泪腺？',
      intuitiveAnalogy:
        '想象一个沉重得无法挣脱的宿命脚步：在低音部里，声音每隔一小步就向下沉半个音，连跌四度（如 G → F# → F → E → Eb → D），走到底后无情地回到起点，一遍、两遍、十一遍周而复始——这就是巴洛克最催泪的音乐暗语“哀叹低音（Lamento Bass）”。它像沙漏里一颗颗往下坠落的细沙，提醒你结局已无法挽回；而站在它上方的歌者则像一只撞击透明牢笼的飞鸟，奋力向上呐喊，却终究被重力轻轻拖回地面。',
      coreMechanics:
        '珀塞尔是西方音乐史上驾驭「固定低音（Ground Bass）」的无冕之王。在《狄多的哀歌》中，他采用极为罕见的“五小节”（而非工整四小节）半音阶下行固定低音，在 11 次循环之上，故意让女高音的乐句落点与低音的循环起点“错位交叠”——低音明明该结束了，歌声却执着地跨过小节线悬在半空；再加上英伦特有的“假关系碰撞（False Relation，如一瞬间同时擦过升 F 与还原 F）”，将「通奏低音」的宿命感与「功能性和声」的撕裂张力拧成了一股直击灵魂的寒流。',
      listeningTakeaway:
        '听珀塞尔时，先让耳朵锁定低音提琴那条像钟摆或深呼吸般不断缓缓下沉的“阶梯”，再感受上方人声如何一次次倔强地挣脱、攀升、又最终顺服于悲剧宿命——那种克制、锋利、毫不矫揉造作的冰冷美感，正是英伦巴洛克独有的风骨。',
      glossaryRefs: ['ground-bass', 'basso-continuo', 'functional-harmony'],
    },
    mediaKey: 'cluster-c18',
    fallbackMotif: 'organ',
    composers: [
      {
        id: 'purcell',
        name: '亨利·珀塞尔',
        originalName: 'Henry Purcell',
        lifespan: '1659 – 1695',
        locationId: 'c18-london',
        epithet: '以三十六年短暂人生照亮英格兰音乐史的“不列颠奥菲欧”',
        bio: '生于伦敦威斯敏斯特乐师世家，自幼担任皇家礼拜堂童声歌手，二十岁即破格出任威斯敏斯特大教堂管风琴师，并历仕查理二世、詹姆斯二世及威廉与玛丽三代英王。他兼善宗教圣咏、室内幻想曲、宫廷颂歌与伦敦戏剧音乐，却在盛年 36 岁突发重病离世，安葬于威斯敏斯特大教堂管风琴旁——生前最后一首伟大仪典音乐，竟不久后奏响在了他自己的葬礼上。',
        styleDNA: ['不列颠奥菲欧', '半音固定低音圣手', '英语词韵极致贴合', '冷峻刺心的假关系和声'],
        mediaKey: 'composer-purcell',
        fallbackMotif: 'organ',
        works: [
          {
            id: 'purcell-didos-lament',
            title: '《狄多与埃涅阿斯》：“当我长眠地下”（狄多的哀歌）',
            originalTitle: 'Dido and Aeneas, Z. 626: "When I am laid in earth" (Dido\'s Lament)',
            yearLabel: '约 1689 年（伦敦切尔西女子学校首演）',
            duration: '约 4 分 30 秒（含前导宣叙调“你的手，贝琳达”）',
            instrumentation: '女中音/女高音独唱、巴洛克弦乐队与羽管键琴/西奥伯琴通奏低音',
            entryLevel: 'beginner',
            moodTags: ['凄绝心碎', '宿命坠落', '高贵克制', '西方歌剧至宝'],
            story:
              '这首被誉为英语世界最伟大歌剧咏叹调的悲怆绝唱，竟然并非为豪华皇家剧院所写，而是 1689 年献给伦敦切尔西一所女子寄宿学校汇报演出的迷你室内歌剧！故事源自维吉尔《埃涅阿斯纪》：迦太基女王狄多深爱流亡而来的特洛伊王子埃涅阿斯，却因邪恶女巫设局假传神谕，被迫面对爱人绝情扬帆远去的残酷命运。拒绝苟活的女王扶着侍女贝琳达的手，在步向火葬柴堆前的最后一刻唱出《当我长眠地下》——没有歇斯底里的哭嚎，只有一声声穿透骨髓的轻声叮嘱：“请记住我，但啊，请忘却我的命运。”',
            theoryHighlight: {
              concept: '五小节半音下行哀叹低音与错位声乐乐句',
              explanation:
                '整段咏叹调建立在 g 小调极其罕见的五小节「固定低音（Ground Bass）」上：低音从 G 沿半音阶一步步滑落至 D，再沉重跌回主音，全曲共重复十一次，像命运之轮无情碾压。珀塞尔的天才在于拒绝让歌声机械地跟低音齐头并进——女声乐句频频在低音循环中途悄然启程，唱到高潮的“Remember me!”时更破开沉重阴霾陡然跃上撕裂心肺的高音 G，随即缓缓低垂，留下弦乐在尾声独自重复哀叹，仿佛女王化作轻烟后的寂静余烬。',
              glossaryRefs: ['ground-bass', 'basso-continuo', 'functional-harmony'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '全剧第三幕高潮：港口帆影远去，心碎的迦太基女王狄多向侍女贝琳达交代临终遗言，准备以死守护尊严与爱。',
              vocalForces:
                '狄多（饱满深沉的戏剧女高音或抒情女中音），仅由最精简的巴洛克弦乐四部与拨弦通奏低音伴奏，其后紧接轻如叹息的混声终曲合唱《垂翼的爱神》。',
              textAndMusicCues: [
                {
                  moment: '前导宣叙调《你的手，贝琳达》（Thy hand, Belinda）',
                  cue: '只有孤零零的拨弦低音陪伴，人声如失血般沿着半音缓缓向下坠落，“黑暗笼罩着我”一句唱到极低微之处，为随之而来的咏叹调蓄足寒意。',
                  lyricEssence: '你的手，贝琳达；黑暗正步步紧逼，请让我靠在你怀中。',
                },
                {
                  moment: '咏叹调展开与两次《请记住我》（Remember me!）',
                  cue: '低音弦乐独自奏响一遍令人心悸的五小节半音下行哀叹主题；第一次“Remember me!”克制低吟，第二次陡然拔高至最高音泣血呐喊，紧接着那句轻飘飘的“但忘却我的命运”瞬间击溃所有防线。',
                  lyricEssence: '当我长眠地下，愿我的过错不致令你胸口绞痛；请记住我，但啊——请忘却我的命运。',
                },
                {
                  moment: '无言的弦乐尾奏（Postlude）',
                  cue: '歌声戛然而止，第一小提琴在最高处发出一声尖锐刺心的不协和延留音，犹如狄多闭上双眼的最后一声长叹。',
                },
              ],
              referenceProductions: [
                {
                  performer: '珍妮特·贝克 Janet Baker / 安东尼·刘易斯指挥（1961）或 洛林·亨特·利伯森 Lorraine Hunt Lieberson / 尼古拉斯·麦吉根指挥',
                  year: '1961（Decca 贝克）/ 1994（HM 利伯森）',
                  note: '珍妮特·贝克端庄悲恸、气度如真正女王；利伯森则嗓音暗红炽热，把悲伤唱到令空气凝固。',
                },
                {
                  performer: '威廉·克里斯蒂 William Christie / 繁花古乐团（Guillemette Laurens 饰狄多）或 特雷弗·平诺克（Anne Sofie von Otter）',
                  year: '1986（HM）/ 1989（Archiv）',
                  note: '古乐器冷冽通透的弓弦音色，让半音下行固定低音与假关系碰撞更具刀锋般的悲剧质感。',
                },
              ],
            },
            searchQuery: 'Purcell Dido Lament When I am laid in earth Janet Baker',
          },
          {
            id: 'purcell-fairy-queen',
            title: '半歌剧《仙后》选段（“看哪，夜神亲临”与“请听回声飘荡”）',
            originalTitle: 'The Fairy-Queen, Z. 629 (Excerpts: "See, even Night herself is here" & "Hark! the ech\'ing air")',
            yearLabel: '1692（伦敦多塞特花园剧院首演）',
            duration: '约 12 分钟（精选三大名段；全剧约 2 小时）',
            instrumentation: '独唱群、合唱团、巴洛克小号、双簧管、木笛、弦乐与通奏低音',
            entryLevel: 'intermediate',
            moodTags: ['仲夏幻梦', '星夜宁静', '巴洛克奇观', '精灵轻舞'],
            story:
              '1692 年的伦敦舞台掀起一场耗资巨万的视觉风暴：多塞特花园剧院将莎士比亚名剧《仲夏夜之梦》大刀阔斧改编为英式“半歌剧”《仙后》——台词由著名话剧演员念白，而每一幕结尾则降下华丽的机关布景（会喷水的中国花园、云端飞降的朱诺战车、翩翩起舞的猴子与四季精灵），由珀塞尔谱写长达两小时的奇幻假面音乐盛景！可惜手稿在珀塞尔死后离奇失踪，连戏院悬赏二十几尼都遍寻不着，直到整整两百年后的 1901 年才在伦敦皇家音乐学院图书馆的尘封架顶重见天日。',
            theoryHighlight: {
              concept: '精巧的“回声”空间配器与夜色弱音弦乐魔术',
              explanation:
                '《仙后》展现了珀塞尔作为戏剧音画大师的天马行空：在第二幕夜神降临的唱段中，他要求全部弦乐戴上弱音器（Con sordino），用几乎听不见的细碎对位织出一张如月光薄雾般的催眠银网；而在第五幕《请听回声飘荡》里，独唱声部与圆亮的高音巴洛克小号在「主调织体」与轻快「模仿复调」间你追我赶，制造出山谷回声般清脆迷人的空间幻觉。',
              glossaryRefs: ['basso-continuo', 'imitative-polyphony', 'ground-bass'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '取材莎士比亚《仲夏夜之梦》的五幕奇幻假面剧：仙后提泰妮娅在魔法森林陷入沉睡，夜神、神秘、秘密与睡神降临吟唱催眠圣歌；终幕众仙与人类恋人喜结良缘，婚礼女神欢呼祝福。',
              vocalForces:
                '灵动清澈的巴洛克女高音、假声男高音（Countertenor，英伦巴洛克最具标志性的天籁声部）、男低音及小规模精致合唱。',
              textAndMusicCues: [
                {
                  moment: '第二幕女高音咏叹调《看哪，夜神亲临》（See, even Night herself is here）',
                  cue: '弱音小提琴宛如萤火微光缓缓流淌，女高音在极其静谧的氛围里低唱，听觉瞬间降温，仿佛置身露珠滴落的仲夏幽林。',
                  lyricEssence: '看哪，连夜神自己也已降临，为大地披上柔和漆黑的幽影。',
                },
                {
                  moment: '第五幕《悲叹》（The Plaint: "O let me weep"）',
                  cue: '又一首堪比《狄多的哀歌》的固定低音催泪神作！女高音与如泣如诉的独奏小提琴（或双簧管）在沉重低音上倾诉失爱之痛。',
                },
                {
                  moment: '第五幕《请听回声飘荡》（Hark! the ech\'ing air）',
                  cue: '阴霾尽扫！高音小号与女高音展开喜气洋洋的模仿竞奏，尤其唱到“丘比特拍打双翼（Clap their wings）”时的快速跳音花腔俏皮绝伦。',
                  lyricEssence: '听啊，回声在空中荡漾，众天使与爱神拍响翅膀欢呼歌唱！',
                },
              ],
              referenceProductions: [
                {
                  performer: '约翰·艾略特·加德纳 John Eliot Gardiner / 英国巴洛克独奏家乐团与蒙特威尔第合唱团',
                  year: '1982（Archiv）',
                  note: '活力四射、戏剧机智满满，精准捕捉复辟时期伦敦剧场的华丽魔幻与幽默。',
                },
                {
                  performer: '保罗·麦克里什 Paul McCreesh / 加布里埃利古乐团（或 威廉·克里斯蒂 2009 格林德伯恩现场版）',
                  year: '2020（Signum）/ 2009（Opus Arte）',
                  note: '音色细腻梦幻，戏剧与音乐融合浑然天成。',
                },
              ],
            },
            searchQuery: 'Purcell Fairy Queen Hark the echoing air See even Night Gardiner',
          },
          {
            id: 'purcell-queen-mary-funeral',
            title: '玛丽女王葬礼音乐',
            originalTitle: 'Music for the Funeral of Queen Mary, Z. 860',
            yearLabel: '1695 年 3 月（伦敦威斯敏斯特大教堂）',
            duration: '约 11 分钟',
            instrumentation: '四支平管拉管小号（Flat Trumpets，现代常以低音长号/古小号演奏）、蒙布低音鼓、混声合唱团',
            entryLevel: 'beginner',
            moodTags: ['寒冽肃穆', '幽暗铜管', '哀恸庄严', '跨越三百年'],
            story:
              '1695 年 3 月 5 日，伦敦罕见地大雪纷飞，全城陷入深沉哀恸——深受爱戴的英格兰女王玛丽二世因天花骤逝，年仅三十二岁。在通往威斯敏斯特大教堂的漫漫风雪送葬长队前，四名乐手吹响了极为罕见、能够像长号一样滑出幽暗小调半音的“平管拉管小号（Flat Trumpets）”，伴随蒙着黑布的沉闷军鼓，奏出珀塞尔写下的《送葬进行曲》与《坎佐纳》。谁也没料到，仅仅八个月后，年仅三十六岁的珀塞尔自己也猝然长逝，同样的铜管哀歌再次回荡在威斯敏斯特冰冷的石柱之间。近三百年后，斯坦利·库布里克将它改编为冰冷迷幻的电子合成器版用作电影《发条橙》开篇，令这首十七世纪的王室挽歌成为现代文化最骇人难忘的声音图腾之一。',
            theoryHighlight: {
              concept: '罕见小调拉管铜管和声与直击心灵的素朴众赞歌',
              explanation:
                '十七世纪的常规巴洛克自然小号只能吹出明亮的大调泛音列，无法胜任阴郁的小调葬礼；珀塞尔别出心裁地动用了英国独有的“平管小号”（带双管拉杆可吹出完整半音阶），以极低沉的 c 小调和缓慢拖拽的「功能性和声」半音转折，配合不断撞击出的英式刺耳二度摩擦（假关系碰撞），造就了令人脊背发凉的金属寒意。而穿插其间的圣咏合唱《主啊，你知道我们心底的秘密》则返璞归真，以极度纯净简朴的四部「主调织体」唱出人类面对死亡时最赤诚的战栗。',
              glossaryRefs: ['functional-harmony', 'homophony', 'basso-continuo'],
            },
            listeningGuide: {
              mode: 'scored-classical',
              catalogNo: 'Z. 860（含葬礼进行曲、坎佐纳及圣咏 Z. 58c）',
              formOverview:
                '对称仪式组曲架构：送葬进行曲（March）→ 圣咏《人生于妇人》→ 复调铜管《坎佐纳》（Canzona）→ 圣咏《在生命正中我们已临死亡》→ 核心名段《主啊，你知道我们心底的秘密》→ 送葬进行曲重现。',
              listeningCues: [
                {
                  section: '开场《送葬进行曲》（March）',
                  cue: '蒙着黑布的低音鼓如冻土上的脚步缓慢叩响，四支暗沉的古铜管奏出令人毛骨悚然的缓慢下沉和弦——这一旋律正是电影《发条橙》片头的原型！',
                },
                {
                  section: '铜管《坎佐纳》（Canzona）',
                  cue: '肃穆中骤然涌起紧凑的模仿对位铜管合奏，短促急切的重音仿佛雪夜里压抑的哽咽与焦灼。',
                },
                {
                  section: '合唱《主啊，你知道我们心底的秘密》（Thou knowest, Lord, the secrets of our hearts）',
                  cue: '全曲最动人的静谧奇迹！没有华丽对位炫技，纯以朴素沉痛的四部和声直白诉说，当年礼拜堂听众闻之无不掩面痛哭，此曲至今仍是英国历代王室葬礼的必唱挽歌。',
                },
              ],
              referenceRecordings: [
                {
                  performer: '约翰·艾略特·加德纳 John Eliot Gardiner / 英国巴洛克独奏家乐团与蒙特威尔第合唱团',
                  year: '1977（Erato）',
                  note: '历史影响最深远的名演！拉管小号与低音长号音色苍凉冰冷，合唱圣洁动容，把威斯敏斯特雪夜葬礼的肃穆还原到极致。',
                },
                {
                  performer: '菲利普·赫尔维格 Philippe Herreweghe / 根特声乐合奏团（或 温切斯特大教堂合唱团）',
                  year: '1993（Harmonia Mundi）',
                  note: '教堂大厅混响真实丰满，人声与铜管的平衡如大理石浮雕般沉静庄严。',
                },
              ],
            },
            searchQuery: 'Purcell Music for the Funeral of Queen Mary Gardiner',
          },
        ],
      },
    ],
  },
  {
    id: 'c19',
    eraId: 'era-04',
    title: '日本江户时代·尺八本曲、筝曲与三味线剧场',
    subtitle: '德川锁国两百六十年的东方器乐绝唱：禅竹一音、京都雅筝与浮世剧场',
    regionLabel: '日本江户时代 · 京都 / 江户',
    regionGroup: 'east-asia',
    periodLabel: '1603 – 1868（江户时代）',
    locations: [
      {
        id: 'c19-kyoto',
        name: '京都',
        nameEn: 'Kyoto',
        coordinates: [135.77, 35.01],
        role: '盲人乐师行会“当道座”、八桥检校近世筝曲定型与普化宗明暗寺禅竹源流',
        primary: true,
      },
      {
        id: 'c19-edo',
        name: '江户（东京）',
        nameEn: 'Edo (Tokyo)',
        coordinates: [139.69, 35.69],
        role: '黑泽琴古尺八流派整理中心与町人歌舞伎长呗三味线剧场巅峰',
      },
    ],
    multiLocationNote:
      '江户时代（1603–1868）的日本音乐在“古都京都”与“新都江户”两大文化磁极间绽放出绝妙张力：京都保存着公卿雅韵与禅宗清寂，盲人宗师八桥检校在此摆脱宫廷雅乐束缚、创立近代十三弦筝独奏艺术，明暗寺的虚无僧则把尺八当作吹禅法器；而在商贾云集、浮世绘绚烂盛放的幕府新都江户，黑泽琴古系统整理出传世尺八本曲，歌舞伎剧场更将三味线与长呗声乐打磨成声震剧场的市井史诗。',
    historicalNarrative:
      '当十七世纪的欧洲正沉浸在巴洛克管风琴与大歌剧院的喧嚣辉煌之中，隔海相望的德川幕府日本正悄然步入长达两百六十年的锁国和平期。远离外部纷扰的孤岛土壤，却意外孕育出人类东亚器乐史上最惊人的一次“内爆式成熟”——音乐重心彻底从平安时代的贵族宫廷“雅乐”，转向了盲人乐师、浪人禅僧与城市市民（町人）的双手。\n\n在京都，双目失明的音乐巨匠八桥检校从中国明代古筝与冲绳三线中汲取灵感，确立了优雅阴柔的“平调子”都节音阶与《六段之调》，令十三弦筝首次成为独立自足的纯器乐独奏艺术；在全国各地的荒山古刹与孤寂驿道上，头戴天盖草笠的普化宗“虚无僧”不把尺八称作乐器，而称作“法器”，在一吸一吐的竹管风声里追求“一音成佛”；而在江户喧嚣沸腾的歌舞伎剧场中，猫皮绷面、象牙大拨敲击发声的三味线则以电石火光般的颗粒质感与长呗男声唱腔交相辉映，成就了浮世绘时代最炽热的声景奇观。',
    culturalSoil:
      '德川幕府对盲人乐师行会“当道座（Tōdōza）”的官方庇护制度，催生了无数耳力绝伦的筝曲与三味线大师（最高爵位称“检校 Kengyō”）；禅宗“吹禅（Suizen）”哲学则把呼吸本身升华为艺术；而繁荣的都市町人消费文化（浮世绘、俳句、歌舞伎）令三味线音乐兼具极高的娱乐活力与凌厉的艺术品格。',
    signatureInstruments: ['十三弦日本筝（Koto）', '普化尺八（竹制五孔竖吹管）', '细棹/中棹三味线（Shamisen）', '能管（Nohkan）', '小鼓与大鼓（Hayashi 囃子）'],
    theorySpotlight: {
      title: '日本都节音阶（阴音阶）与“一音成佛”的气韵美学',
      subtitle: '为什么日本江户音乐一响起来，瞬间就会浮现出“幽玄、清冷、留白”的独特东方气场？',
      intuitiveAnalogy:
        '中国传统五声音阶（宫商角徵羽，如 C–D–E–G–A）完全避开了半音，听起来开阔明朗、宛如阳光洒满中原大地；而江户时代的八桥检校却偏偏把两个尖锐敏感的“小二度半音”嵌进了五声音阶里（如 D–Eb–G–A–Bb–D，称作「都节音阶/阴音阶」）！就像一幅水墨画里刻意滴落的一滴幽蓝冷墨，这两个往下轻轻滑坠的半音瞬间赋予音乐难以言喻的幽微、典雅与淡淡物哀。而在时间维度上，日本音乐从不追求巴赫式填满每一拍的密集织体，反而极度迷恋音符与音符之间那口屏住呼吸的空白——“间（Ma）”。',
      coreMechanics:
        '江户器乐矗立在三大美学支柱上：第一是「都节音阶（Miyako-bushi，又称阴音阶）」，其核心音程包含两个极富向下牵引力的半音级进，奠定了后世几乎所有经典日本音乐的辨识度基因；第二是「间（Ma）」，静默绝非“没有声音”，而是让上一个音的余韵与下一个音的蓄势在空气中暗中发酵的张力场；第三是自古雅乐延续而来的「序破急（Jo-Ha-Kyu）」时间哲学——开篇极缓（序）、中段渐次展宽加快（破）、尾声疾走奔涌后陡然收束归寂（急），赋予了即便没有固定拍号的尺八与筝曲如自然生命呼吸般的宏大结构。',
      listeningTakeaway:
        '听尺八与江户筝曲时，切忌用西方“音准要绝对稳定、音色要纯净无杂音”的标准去衡量！相反，请专门去听那些“不完美”的奇迹：尺八管口呼啸而出的风声气音（Muraiki）、俯仰微调间如烟雾散开的音高微滑（Meri/Kari），以及古筝拨弦后左手轻轻按压余音造成的微颤——在禅竹的世界里，一口气里的全部风霜与静默，就是整座宇宙。',
      glossaryRefs: ['miyako-bushi', 'ma-aesthetic', 'jo-ha-kyu'],
    },
    mediaKey: 'cluster-c19',
    fallbackMotif: 'guqin',
    composers: [
      {
        id: 'yatsuhashi-kengyo',
        name: '八桥检校',
        originalName: 'Yatsuhashi Kengyō (八橋検校)',
        lifespan: '1614 – 1685',
        locationId: 'c19-kyoto',
        epithet: '打破千年宫廷禁忌、创立近世日本筝曲的盲人乐圣',
        bio: '本名城谈，生于陆奥国磐城平，双目失明却天赋异禀。早年以三味线名动江户，后入京都向筑紫流筝僧学习古老宫廷雅乐十三弦筝，并毅然打破“俗人不得擅改古法”的戒律，创制出清冷柔美的“平调子”阴音阶定弦法与大型纯器乐变奏曲《六段之调》，由此获封盲人行会最高荣誉“检校”，被后世尊为近世筝曲之祖（连京都著名和果子“八桥”都相传以他的筝形命名）。',
        styleDNA: ['近世筝曲之祖', '平调子都节音阶', '纯器乐六段变奏', '序破急典范'],
        mediaKey: 'composer-yatsuhashi-kengyo',
        fallbackMotif: 'guqin',
        works: [
          {
            id: 'rokudan-no-shirabe',
            title: '六段之调',
            originalTitle: '六段の調 (Rokudan no Shirabe)',
            yearLabel: '约 17 世纪中叶（江户前期京都）',
            duration: '约 7–9 分钟',
            instrumentation: '十三弦日本筝（Koto）独奏（亦常与尺八、三味线合奏“三曲”）',
            entryLevel: 'beginner',
            moodTags: ['清澄冷艳', '幽玄雅致', '流水渐疾', '枯山水意境'],
            story:
              '在八桥检校之前的数百年里，十三弦筝始终只是贵族宫廷雅乐或伴唱声乐背后的低调陪衬。十七世纪中叶的京都，双目失明的八桥检校大胆甩开歌词，仅凭十三根丝弦与右手三枚象牙义甲，写出了日本音乐史上最不朽的纯器乐独奏经典——《六段之调》。全曲由六个长度严丝合缝（每段恰为 52 拍，仅第一段多出 2 拍引子）的段落构成，却没有任何单调机械之感：开篇第一段如枯山水庭院里落下的第一颗细雨，清冷稀疏；此后每入一段，音符渐渐加密、速度悄然加快，至第五、六段如山涧清泉珠玉飞溅，最终在极速处戛然放缓回望，留下无尽禅意。',
            theoryHighlight: {
              concept: '平调子都节音阶、52 拍等长变奏与“序破急”加速弧线',
              explanation:
                '八桥检校在《六段之调》中正式定型了闻名世界的“平调子（Hira-jōshi）”定弦，也就是典型的日本「都节音阶（阴音阶）」，其高冷清寂的小二度半音色彩成为日本古典美学最鲜明的听觉印记。结构上，它类似欧洲巴洛克同时期的主题变奏曲，却严格遵循东方「序破急（Jo-Ha-Kyu）」时间律动——六个等拍段落并非匀速前进，而是由沉思般极缓（序）一步步自然加速至奔涌轻快（破、急），再用左手按弦微滑与音隙间的「间（Ma）」雕琢出微小的东方呼吸感。',
              glossaryRefs: ['miyako-bushi', 'jo-ha-kyu', 'ma-aesthetic'],
            },
            listeningGuide: {
              mode: 'living-tradition',
              notationAndTransmission:
                '原初通过盲人乐师行会“当道座”严格口传心授，江户中后期发展出生田流（京都关西，方形义甲、重细微抒情）与山田流（江户关东，椭圆义甲、重清晰明亮）两大主要传承谱系及数字/汉字筝谱。',
              schoolComparisons: [
                {
                  schoolOrMaster: '生田流（Ikuta-ryū，如泽井忠夫、宫城道雄系传人）',
                  character: '使用方形义甲斜触琴弦，音色圆润温婉、左手按揉余韵极细腻，尤擅呈现京都古都的幽静清雅。',
                },
                {
                  schoolOrMaster: '山田流（Yamada-ryū，江户传系）',
                  character: '使用尖椭圆义甲正面弹拨，颗粒清脆挺拔、节奏骨骼分明，更具爽朗戏剧张力。',
                },
                {
                  schoolOrMaster: '三曲合奏版（筝 + 尺八 + 地歌三味线）',
                  character: '江户后期极受欢迎的“三曲合奏”传统：尺八以绵长气息穿行在筝的清脆颗粒之间，构成一实一虚的支声异音美（Heterophony）。',
                },
              ],
              aestheticAnchors: [
                {
                  dimension: '第一段的“枯山水留白”',
                  cue: '开篇几个清朗而稀疏的八度与半音落点之间，留有漫长而屏息的空白（间 Ma）——仔细听每根丝弦余音如何在安静中缓缓熄灭。',
                },
                {
                  dimension: '左手“推弦（Oshide）”的半音微颤',
                  cue: '右手指甲拨出清脆音头后，左手会在琴柱左侧轻轻下压琴弦把音高推高半音或一全音，创造出类似人声哽咽叹息的阴音阶魔力。',
                },
                {
                  dimension: '第五至第六段的“序破急”飞奔与归寂',
                  cue: '感受全曲速度不知不觉越走越快、珠落玉盘般奔流而下，随后在最后数拍优雅减速煞停，令人心旷神怡。',
                },
              ],
              referenceMasters: [
                {
                  performer: '米川敏子 Toshiko Yonekawa 或 泽井忠夫 Tadao Sawai（生田流独奏）',
                  year: '1970s–1990s',
                  note: '颗粒剔透如玉、序破急速度推移浑然天成，是近世筝曲教科书级的经典独奏名演。',
                },
                {
                  performer: '山口五郎 Gorō Yamaguchi（尺八）与生田流筝曲名家合奏版（三曲版）',
                  year: '1970s',
                  note: '若想同时领略京都筝与禅宗尺八水乳交融的东方室内乐妙境，此三曲版必听。',
                },
              ],
            },
            searchQuery: 'Rokudan no Shirabe koto Yatsuhashi Kengyo Toshiko Yonekawa',
          },
        ],
      },
      {
        id: 'fuke-komuso-kinko',
        name: '普化宗虚无僧与黑泽琴古',
        originalName: 'Fuke Zen Komusō & Kurosawa Kinko I (黒沢琴古)',
        lifespan: '黑泽琴古 1710 – 1771（江户中期）',
        locationId: 'c19-edo',
        epithet: '走遍列岛采录三十六首禅竹圣曲的琴古流鼻祖',
        bio: '江户时代，大量无主武士（浪人）剃度或隐身于禅宗“普化宗”，成为头戴编笠遮面、佩挂尺八云游四方的“虚无僧（Komusō）”。一世黑泽琴古原为黑田藩武士，在江户一月寺与铃法寺出任吹合指南，毕生跋涉日本各地收集、整理并润色了三十六首经典尺八独奏圣曲（琴古流本曲），将原本隐秘零散的吹禅法曲升华为体系严密的东方独奏艺术巅峰。',
        styleDNA: ['吹禅法器', '琴古流三十六本曲', '极微气声与风啸', '鹤鸣拟态绝技'],
        mediaKey: 'composer-shakuhachi-komuso',
        fallbackMotif: 'scroll',
        works: [
          {
            id: 'tsuru-no-sugomori',
            title: '尺八本曲《鹤之巢笼》',
            originalTitle: '鶴の巣籠 (Tsuru no Sugomori / Nesting of Cranes)',
            yearLabel: '江户前期古本曲 / 18 世纪黑泽琴古整理定本',
            duration: '约 8–12 分钟',
            instrumentation: '普化宗根竹尺八（一尺八寸）独奏',
            entryLevel: 'beginner',
            moodTags: ['空灵高洁', '风竹呼吸', '自然拟声', '慈爱苍茫'],
            story:
              '在江户时代各地的普化宗虚无僧之间，流传着一首令人闻之动容的圣曲——《鹤之巢笼》。它没有一丝一毫人间烟火的喧嚣，整首曲子仅凭一根五孔毛竹管和演奏者的血肉呼吸，静静讲述一对仙鹤从荒原筑巢、孵卵育雏、细心哺育幼鹤，到最终目送羽翼渐丰的雏鹤振翅冲上云霄、唯余孤巢落叶的生命轮回。1977 年，日本“人间国宝”尺八大师山口五郎演奏的《鹤之巢笼》，与古琴《流水》、巴赫《勃兰登堡协奏曲》一同入选美国宇航局“旅行者号”金唱片——一根东方竹管里吐出的孤鹤清啼，如今正永恒回荡在浩瀚星际之间。',
            theoryHighlight: {
              concept: '俯仰变音（Meri/Kari）、滚指颤音（Korokoro）与“竹即自然”声学观',
              explanation:
                '现代长笛追求光洁圆润的纯音，尺八却刻意用未经打磨的竹根节腔放大呼吸本身的物理质感：演奏者通过细微低头遮掩吹口（Meri，俯吹）使音高平滑低沉、音色雾化幽暗，抬头迎风（Kari，仰吹）则令声音骤然明亮尖锐；在描绘雏鹤振翅与双鹤啼鸣时，更使出招牌绝技“コロコロ（Korokoro，快速交替开闭底孔造成的咕噜震音）”与爆发性的风啸气声（Muraiki），在极简的「都节音阶」与无尽的「间（Ma）」里织出令人屏息的生命画卷。',
              glossaryRefs: ['ma-aesthetic', 'miyako-bushi', 'jo-ha-kyu'],
            },
            listeningGuide: {
              mode: 'living-tradition',
              notationAndTransmission:
                '尺八本曲使用假名指法谱（如ロ、ツ、レ、チ、リ），不标固定小节线，节奏完全由吹奏者胸腹丹田的呼吸长短主宰，讲究“一息一宇宙”；全曲在全国流传多达十余个地域变体。',
              schoolComparisons: [
                {
                  schoolOrMaster: '琴古流（Kinko-ryū，代表大师：山口五郎 Gorō Yamaguchi）',
                  character: '江户都市审美熔铸的精致典范！线条流畅、情感绵密细腻、鸟鸣技巧圆润通透，旅行者号金唱片即采用山口五郎 1969 年名演。',
                },
                {
                  schoolOrMaster: '明暗流 / 九州系（Myōan / Kyūshū，代表大师：横山胜也 Katsuya Yokoyama / 渡边红月）',
                  character: '更古拙野性、风声气音粗砺震撼，如直面寒冬旷野里孤鹤的长啸与枯风穿林。',
                },
              ],
              aestheticAnchors: [
                {
                  dimension: '“咕噜颤音（Korokoro）”的雏鹤振翅声',
                  cue: '当竹管中突然滚出一连串奇特、温润如水泡翻涌又似羽翼扑棱的快速颤音时，那就是双鹤在巢中轻唤雏鸟的标志性乐句。',
                },
                {
                  dimension: '风啸气声（Muraiki）与极高音鹤唳',
                  cue: '留意演奏者猛然将大量气流撞向竹管边缘产生的呼啸风声，紧接着刺破天空的高音区长鸣，仿佛成年仙鹤冲入寒空，留白处令人瞬间鼻酸。',
                },
              ],
              referenceMasters: [
                {
                  performer: '山口五郎 Gorō Yamaguchi（琴古流，人间国宝）',
                  year: '1969（Nonesuch Explorer，1977 入选旅行者号金唱片）',
                  note: '全球最具历史传奇色彩的尺八录音！呼吸控气出神入化，优雅中透着直穿星空的孤寂与慈悲。',
                },
                {
                  performer: '横山胜也 Katsuya Yokoyama（国际尺八大师）',
                  year: '1980s–1990s',
                  note: '融合海童道与琴古流绝艺，音色张力如书法飞白般惊心动魄。',
                },
              ],
            },
            searchQuery: 'Goro Yamaguchi Tsuru no Sugomori shakuhachi Voyager',
          },
        ],
      },
      {
        id: 'fuke-myoan-lineage',
        name: '普化宗明暗真法流（京都古禅系）',
        originalName: 'Fuke Zen Myōan Lineage (明暗寺古本曲)',
        lifespan: '江户京都明暗寺传承（传说溯源唐代普化禅师）',
        locationId: 'c19-kyoto',
        epithet: '拒绝娱乐、只为“一音成佛”而吹禅的京都古刹行者',
        bio: '京都东福寺畔的明暗寺曾是全日本普化宗虚无僧的精神圣地。与江户琴古流后来逐渐步入音乐厅与三曲合奏不同，京都明暗系（如明暗真法流与二十世纪海童道祖传承）始终恪守“尺八非乐器，乃禅修行法器”的严苛古训，极力剥离华丽装饰，将全部生命力浓缩进一声孤单、绵长、饱含风尘的竹音之中。',
        styleDNA: ['吹禅 Suizen', '一音成佛', '京都明暗古本曲', '极致静默留白'],
        mediaKey: 'composer-myoan-shakuhachi',
        fallbackMotif: 'scroll',
        works: [
          {
            id: 'kyorei-honkyoku',
            title: '尺八古本曲《虚铃》',
            originalTitle: '虚鈴 (Kyorei / Empty Bell)',
            yearLabel: '传说源出唐代普化禅师 / 江户明暗寺确立核心“三虚灵”',
            duration: '约 7–11 分钟',
            instrumentation: '无漆天然古管尺八（地无管 Jinashi Shakuhachi）独奏',
            entryLevel: 'deep',
            moodTags: ['空寂禅定', '风铃回响', '极简呼吸', '一音成佛'],
            story:
              '在所有一百多首尺八古典本曲中，《虚铃》（与《虚空》《雾海篪》合称“三虚灵”）地位最为神圣古老。禅门传说称，唐代高僧普化禅师终日手持铜铎摇铃行化街头，唱诵着“明头来明头打，暗头来暗头打”，后人张伯听见那清越寂寥的铃声彻悟，遂削竹仿作《虚铃》，由南宋入华求法的日本僧人心地觉心（法灯国师）携归东瀛，在京都明暗寺薪火相传数百年。撇开传奇不论，当你静听《虚铃》中那一连串极慢、渐强又渐消入空气的长音，确实宛如听见孤寺檐角的一枚铜铃在寒风中摇响，随即连铃声也化作虚空。',
            theoryHighlight: {
              concept: '“一音成佛”的微观单音雕琢与极致“间（Ma）”',
              explanation:
                '如果西方古典乐追求多个音符织出的宏伟和声城堡，《虚铃》则走向了人类听觉光谱的另一极——在“一个音的内部”开凿整座宇宙！演奏者使用内膛不涂生漆、保留竹材原始粗粝肌理的“地无管”，用一口长达二三十秒的慢长音，让音色在极微弱的纯气声、饱满的竹鸣泛音、细微俯吹半音波动与戛然而止的寂静「间（Ma）」之间缓缓呼吸，印证了禅宗“一音成佛（Ichion Jōbutsu）”的终极极简美学。',
              glossaryRefs: ['ma-aesthetic', 'jo-ha-kyu', 'miyako-bushi'],
            },
            listeningGuide: {
              mode: 'living-tradition',
              notationAndTransmission:
                '明暗寺秘传的三大核心吹禅圣曲之首，各派传谱极简，只记录寥寥数十个骨干指法，完全倚赖吹奏者数十年坐禅调息的修为决定每一口气的生灭。',
              schoolComparisons: [
                {
                  schoolOrMaster: '海童道祖 Watazumi Dōso（荒野行者派，使用极长粗竹管“法竹”）',
                  character: '彻底颠覆音乐厅温文尔雅的审美：狂风呼啸般的气音、震人心魄的极静与骤然爆发的雷霆一喝，直击禅宗公案般的冷峻觉醒。',
                },
                {
                  schoolOrMaster: '谷口嘉信 / 塚本松韻 / 莱利·李 Riley Lee（明暗真法流与传统静禅系）',
                  character: '沉静圆融、气息绵长如云雾拂山，铃音回响般的余韵极具疗愈冥想感。',
                },
              ],
              aestheticAnchors: [
                {
                  dimension: '倾听“音从无中生、复归于无”的弧线',
                  cue: '不要急着等旋律发展！闭上眼专注听每一个孤单长音如何像一阵风从寂静里悄然浮现、饱满震颤，最后重新融回你房间的空气里。',
                },
                {
                  dimension: '“空铃”之颤与听觉留白',
                  cue: '在两口长音之间往往悬着长达数秒的彻底静默——不要以为曲子结束了，那片空白正是“虚铃”最震耳欲聋的回声。',
                },
              ],
              referenceMasters: [
                {
                  performer: '海童道祖 Watazumi Dōso（法竹《虚铃》/《萨》等吹禅名录）',
                  year: '1960s–1970s（Philips / King Records）',
                  note: '二十世纪最具震撼力的东方吹禅传奇录音，彻底打破音乐与自然风声的边界。',
                },
                {
                  performer: '横山胜也 Katsuya Yokoyama 或 山本邦山 / 明暗真法流诸大师',
                  year: '1980s–1990s',
                  note: '既保留京都明暗古刹的苍茫空寂，又具备极高声学清晰度，适合静夜独听。',
                },
              ],
            },
            searchQuery: 'Kyorei shakuhachi Watazumi Doso Katsuya Yokoyama Myoan',
          },
        ],
      },
      {
        id: 'kineya-rokusaburo-iv',
        name: '四世杵屋六三郎与歌舞伎长呗乐派',
        originalName: 'Kineya Rokusaburō IV (四世杵屋六三郎) & Edo Kabuki Nagauta',
        lifespan: '1779 – 1855（江户中后期长呗集大成）',
        locationId: 'c19-edo',
        epithet: '将能剧庄严与江户浮世热血熔铸一炉的三味线剧场巨匠',
        bio: '歌舞伎“长呗（Nagauta）”起源于十七世纪京都—江户交融期的三味线叙事剧场音乐，历经两百年市民演艺打磨，终在江户后期天才作曲家四世杵屋六三郎（后袭名十世杵屋六左卫门）手中登上艺术绝巅。他与七世市川团十郎珠联璧合，打破能剧贵族壁垒，用风雷激荡的三味线与能乐囃子缔造了歌舞伎不朽巅峰《劝进帐》。',
        styleDNA: ['歌舞伎长呗巅峰', '细棹三味线大拨疾弹', '能乐与浮世剧场融合', '炽烈武士豪情'],
        mediaKey: 'composer-kabuki-nagauta',
        fallbackMotif: 'lute',
        works: [
          {
            id: 'kanjincho-nagauta',
            title: '歌舞伎长呗《劝进帐》',
            originalTitle: '勧進帳 (Kanjinchō)',
            yearLabel: '1840 年江户河原崎座首演（江户长呗两百年传统之冠）',
            duration: '约 50–60 分钟（核心高潮《念诵劝进帐》与《延年之舞》约 15 分钟）',
            instrumentation: '长呗男声独唱与齐唱团、细棹三味线群、能管（横笛）、小鼓、大鼓与太鼓（能乐囃子）',
            entryLevel: 'intermediate',
            moodTags: ['剑拔弩张', '热血豪侠', '锋利拨弦', '浮世奇观'],
            story:
              '如果说京都的筝与尺八代表江户的“静与禅”，那么江户剧场的歌舞伎长呗就是江户滚烫的“火与血”。诞生于十七世纪市井舞台的长呗三味线艺术，在 1840 年江户河原崎座首演的《劝进帐》中达到了终极巅峰：落难英雄源义经乔装挑夫逃亡北陆，行至安宅关遭守将富樫盘查；忠仆武藏坊弁庆临危不乱，竟捧起一卷白纸充当“东大寺化缘募捐书（劝进帐）”朗声即兴背诵，更在身份濒临识破时含泪举起金刚杖痛打伪装成挑夫的主公以骗过关隘！舞台后方一字排开的红衣乐师端坐松羽目布景前，十余把三味线大拨齐落如刀剑出鞘，与鼓手尖锐的“哟——哦！”号子（Kakegoe）交织成东亚剧场史上最摄人心魄的声浪。',
            theoryHighlight: {
              concept: '三味线“萨瓦里（Sawari）”嗡鸣噪声美学与能乐节奏融合',
              explanation:
                '三味线在琴头刻意削出一道微小凹槽，让最粗的第一根丝弦震动时轻轻摩擦木面，发出一种独特、略带沙哑金属共鸣的嗡嗡声——日语称作「萨瓦里（Sawari）」，正是这层充满攻击性的声学微噪让细棹三味线拥有了媲美摇滚吉他的舞台穿透力！《劝进帐》更史无前例地把中世贵族能剧严苛的「序破急」鼓点（小鼓、大鼓与尖厉能管）嫁接到江户市民热爱的「都节音阶」长呗三味线快板上，形成动静劈裂、刚柔并济的宏伟东方歌剧声景。',
              glossaryRefs: ['miyako-bushi', 'jo-ha-kyu', 'ma-aesthetic'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '改编自古典能剧《安宅》：平安末期安宅关口，忠臣弁庆与智勇双全的守将富樫展开惊心动魄的心理博弈；脱险一刻，弁庆饮酒起舞《延年之舞》掩护主公逃生，最后飞奔“六方”退场。',
              vocalForces:
                '极具爆发力的长呗独唱领唱（Tate-uta）与齐唱男声群，搭配剧场内辨识度极高的鼓手喝彩喊声（Kakegoe：“イヤァー”“ハァー”），人声既叙事又直接化身人物心理脉搏。',
              textAndMusicCues: [
                {
                  moment: '开场《寄之合方》（Yose-no-aikata）与人物登场',
                  cue: '尖锐穿云的能管横笛划破剧场寂静，随即三味线整齐利落的象牙拨击（Bachi）敲击猫皮琴面，奏出“啪、咚”鲜明清脆的金属颗粒感，瞬间将气氛拉满。',
                },
                {
                  moment: '高潮对峙《瀑布流淌》（Taki-nagashi）与弁庆棍打主公后的悲歌',
                  cue: '三味线以疾风骤雨般的连绵拨奏模拟山涧激流，紧接着节奏陡然放缓——长呗唱出弁庆“含泪棒打主公、肝肠寸断”的深沉哀叹，都节音阶半音跌落催人泪下。',
                  lyricEssence: '哪怕身负大逆之罪，此刻唯有忍痛挥杖护主周全，滚滚泪水暗自吞入腹中。',
                },
                {
                  moment: '终段《延年之舞》（Ennen no Mai）与《飞六方》退场',
                  cue: '危机解除后的豪迈狂舞！大鼓、小鼓、太鼓与十余把三味线火力全开，速度按“序破急”一路狂飙至全剧沸点，宛如一场酣畅淋漓的江户交响摇滚。',
                },
              ],
              referenceProductions: [
                {
                  performer: '杵屋荣左卫门 / 芳村伊十郎等战后国宝级长呗名家录音（日本哥伦比亚 / Victor 歌舞伎长呗名盘）',
                  year: '1960s–1980s',
                  note: '唱腔中气如洪钟、三味线齐奏刀劈斧削般精准，最完整展现江户长呗的纯正威仪。',
                },
                {
                  performer: '十二世市川团十郎或松本白鹦（九世松本幸四郎）主演歌舞伎座全本现场录像',
                  year: '1990s–2000s（松竹映像）',
                  note: '强烈建议结合歌舞伎舞台录像欣赏——亲眼看见舞台后排二十余名长呗与囃子乐师与台上弁庆的每一次眼神呼吸咬合，方知日本剧场音乐的真正魔力。',
                },
              ],
            },
            searchQuery: 'Kanjincho Nagauta Kabuki shamisen Ennen no Mai',
          },
        ],
      },
    ],
  },
];
