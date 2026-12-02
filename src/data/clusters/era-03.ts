import type { Cluster } from '../../types/music';

export const ERA_03_CLUSTERS: Cluster[] = [
  // =========================================================================
  // c10: 法-佛兰德与意大利·黄金无伴奏复调与威尼斯乐派
  // =========================================================================
  {
    id: 'c10',
    eraId: 'era-03',
    title: '法-佛兰德与意大利·黄金无伴奏复调与威尼斯乐派',
    subtitle: '跨越阿尔卑斯山的人声天鹅绒，与圣马可拱顶下的立体声奇迹',
    regionLabel: '法-佛兰德与意大利文艺复兴双轴 · 罗马与威尼斯 / 佛兰德',
    regionGroup: 'europe',
    periodLabel: '1450 – 1613',
    locations: [
      {
        id: 'c10-rome-venice',
        name: '罗马与威尼斯',
        nameEn: 'Rome & Venice',
        coordinates: [12.32, 45.44],
        role: '西斯廷教堂帕莱斯特里纳无伴奏复调圣殿与圣马可大教堂复合唱摇篮',
        primary: true,
      },
      {
        id: 'c10-cambrai-antwerp',
        name: '佛兰德与安特卫普',
        nameEn: 'Flanders & Antwerp',
        coordinates: [4.4, 51.22],
        role: '法-佛兰德复调工艺摇篮与文艺复兴欧洲乐谱印刷重镇',
      },
    ],
    multiLocationNote:
      '文艺复兴欧洲音乐最壮阔的画卷，由跨越阿尔卑斯山的南北大迁徙共同绘就：北方的佛兰德与法兰西北部大教堂唱诗班，孕育出若斯坎与拉索这批精通精密模仿对位的超级工匠；随着意大利美第奇家族、罗马教廷与威尼斯共和国重金礼聘，北方工艺与南方阳光般的人文歌唱性激烈碰撞，终在罗马锻成澄明圣洁的帕莱斯特里纳黄金复调，并在威尼斯水城升华为震撼欧洲的圣马可复合唱与器乐立体声。',
    historicalNarrative:
      '如果说中世纪奥尔加农像一座冷峻高耸的哥特式石头尖塔，那么步入 15 至 16 世纪的文艺复兴，欧洲的教堂与宫廷音响骤然变得温暖、圆润、充满人的体温。一个看似微小的声学观念转变点燃了整场革命——作曲家终于把中世纪视为“刺耳不协和”的大三度与小三度音程奉为珍宝！刹那间，冰冷空阔的纯五度长廊变成了天鹅绒般丰满柔和的人声合唱；1501 年威尼斯出版商佩特鲁奇印出人类历史上第一部活字印刷复调乐谱集，让若斯坎与拉索的新作首次像畅销书一样传遍欧洲大陆。\n\n这场黄金时代既有最虔诚的圣洁，也有最狂放的暗涌。在罗马，帕莱斯特里纳以水晶般清澈的六声部弥撒回应特伦托宗教会议对礼仪音乐的严苛审视；在威尼斯圣马可大教堂，乔瓦尼·加布里埃利巧妙利用左右对称的双管风琴廊台，让铜管与人声隔空呼啸对答，甚至在 1597 年破天荒写下了西方史上最早的强弱记号；而在那不勒斯阴郁的城堡里，弑妻贵族杰苏阿尔多则用令人窒息的疯狂半音坠落写下五声部牧歌，把文艺复兴推至崩裂边缘——再往前迈出一步，巴洛克歌剧的大门就要轰然洞开。',
    culturalSoil:
      '人文主义思潮把目光从神坛拉回“有血有肉的人的悲欢”，古希腊“音乐应服从诗句情感”的理想催生了精致的“音画法（Word Painting）”；同时活字乐谱印刷术的普及与宗教改革、反宗教改革的激烈博弈，共同锻造出西方无伴奏人声合唱的终极黄金纪元。',
    signatureInstruments: [
      '无伴奏混声复调合唱（A Cappella）',
      '木制短号（Cornett）与文艺复兴古长号（Sackbut）',
      '维奥尔琴族（Viols）',
      '教堂管风琴（圣马可双管风琴）',
      '文艺复兴琉特琴',
    ],
    theorySpotlight: {
      title: '模仿复调的黄金平衡与圣马可复合唱立体声',
      subtitle: '四五个声部同时唱不同歌词，怎么做到不吵不乱反而像天鹅绒般通透？',
      intuitiveAnalogy:
        '文艺复兴的「模仿复调」就像一场极其有教养的圆桌清谈：女高音先优雅地抛出一个诗句主题，还没说完，女低音接过同一句话低声呼应，紧接着男高音与男低音依次接力织入——没有谁永远压倒谁，所有声部平等交错，连不协和的碰撞都被提前“铺垫”并温柔地化解，让整首曲子听起来像没有接缝的丝绸水流。而威尼斯的「复合唱」则更像人类最早的环绕杜比立体声！',
      coreMechanics:
        '自若斯坎至帕莱斯特里纳，欧洲无伴奏复调在「教会调式」框架内确立了「模仿复调（Imitative Polyphony）」的黄金法则：各声部轮流以相同的旋律动机进入，并在纵向上严格以丰满的三度、六度为主干；任何不协和音（如留音 Suspension）必须先在弱拍做好协和预备，再于强拍轻碰摩擦，最后下行二度丝滑解决，由此营造出永不停歇却又极度安宁的“无重力漂浮感”。而在威尼斯圣马可大教堂，维拉尔特与加布里埃利叔侄因地制宜创立了「复合唱（Cori Spezzati）」，将乐手与歌者分置教堂两翼廊台，借由空间回声、明暗音色与强弱对比，孕育出近代协奏曲与管弦乐配器的雏形。',
      listeningTakeaway:
        '听文艺复兴复调时，不要死盯最高音的主旋律！试着把耳朵当成雷达，跟踪同一句拉丁歌词如何像浪花接力般从高声部传到低声部；而听加布里埃利与杰苏阿尔多时，则要留意空间左右对答的宏阔回响，以及不按常理出牌的半音刺痛感。',
      glossaryRefs: ['imitative-polyphony', 'cori-spezzati', 'church-modes'],
    },
    mediaKey: 'cluster-c10',
    fallbackMotif: 'organ',
    composers: [
      {
        id: 'josquin-des-prez',
        name: '若斯坎·德普雷',
        originalName: 'Josquin des Prez',
        lifespan: '约 1450/1455 – 1521（生于海诺特/佛兰德，活跃于米兰、罗马、费拉拉）',
        locationId: 'c10-cambrai-antwerp',
        epithet: '被马丁·路德盛赞为“音符之主”的法-佛兰德复调之王',
        bio: '如果米开朗基罗是文艺复兴雕塑的峰顶，那么若斯坎·德普雷便是文艺复兴音乐无可争议的最高偶像。他出身北方佛兰德唱诗班，南下意大利先后效力于米兰斯福尔扎宫廷、罗马西斯廷教堂与费拉拉大公，报酬高得令诸侯咋舌却依然敢“只在自己想写时才动笔”。宗教改革领袖马丁·路德曾由衷赞叹：“别的作曲家受制于音符，唯有若斯坎是音符的主人！”',
        styleDNA: ['配对模仿透明织体', '诗乐一体音画', '人文主义抒情', '法-佛兰德巅峰'],
        mediaKey: 'composer-josquin',
        fallbackMotif: 'organ',
        works: [
          {
            id: 'josquin-ave-maria',
            title: '四声部经文歌《圣母颂》（Ave Maria... virgo serena）',
            originalTitle: 'Ave Maria... virgo serena (4-voice Motet)',
            yearLabel: '约 1485 年创作 / 1502 年威尼斯佩特鲁奇首印',
            duration: '约 6 分钟',
            instrumentation: '无伴奏四声部混声合唱（女高、女低、男高、男低）',
            entryLevel: 'beginner',
            moodTags: ['澄澈', '温柔圣洁', '通透平衡', '文艺复兴破晓'],
            story:
              '1502 年，当威尼斯出版商佩特鲁奇出版人类史上第一部经文歌活字印刷选集《Motetti A》时，放在整本书第一页打头阵的作品，正是若斯坎这首四声部《圣母颂》。在它之前，佛兰德前辈的复调往往绵密繁复得像一座密不透风的哥特丛林；若斯坎却宛如拉斐尔在画布上拉开窗帘迎进意大利清晨的阳光——他大刀阔斧地削减冗余装饰，让四个声部像四束清泉般逐一明净涌出，每个拉丁诗节都焕发出崭新的光影与节奏。听到最后八小节四个声部骤然收起一切炫技、像孩童一样齐声低语“O Mater Dei, memento mei（天主之母，请垂念我）”时，五百年来无数听众都曾瞬间眼眶湿润。',
            theoryHighlight: {
              concept: '“逐句模仿（Syntactic Imitation）”与“配对二重唱”呼吸感',
              explanation:
                '若斯坎在这首名作里确立了统治整个 16 世纪的「模仿复调」新范式：每换一句新歌词，便配一个全新动机由四声部依次模仿接力；更绝妙的是中段频繁出现的“配对模仿（Paired Imitation）”——先由女高与女低两声部轻盈合唱一句，话音未落再由男高与男低两声部如影随形地低八度呼应，在厚重与通透之间腾出如画廊廊柱般明朗的空气感。',
              glossaryRefs: ['imitative-polyphony', 'church-modes'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '15 世纪末米兰大教堂或罗马礼拜堂的圣母瞻礼弥撒：全曲由七段祈祷诗句组成，依次歌颂圣母领报、基督诞生、洁净礼、升天等神圣时刻，最终化为作曲家极其私密谦卑的个人祈祷。',
              vocalForces:
                '无伴奏四声部室内合唱（SATB，每声部 2–4 人最为通透清亮）',
              textAndMusicCues: [
                {
                  moment: '开篇四声部阶梯式接力（0:00–1:10）',
                  cue: '从最高音女高音独自吐出清澄的“Ave Maria”，随后女低、男高、男低每隔两小节从上至下优雅接力，犹如圣光沿教堂石柱逐级洒下。',
                  lyricEssence: '“Ave Maria, gratia plena（万福玛利亚，满被圣宠者）……”',
                },
                {
                  moment: '中段“配对对答”与欢欣三拍子舞动',
                  cue: '留意歌颂圣母喜乐（Ave vera virginitas）处突然切换为轻盈摇曳的三拍子，男女声部像两两牵手般交替唱和，充满文艺复兴的人间暖意。',
                },
                {
                  moment: '终曲骤停与纯朴主调祈祷（末尾 40 秒）',
                  cue: '所有奔涌的复调线条在片刻静默后奇迹般对齐为缓慢厚重的柱式和声——若斯坎撤去一切神学威严，只留一颗凡人赤诚祈求的心。',
                  lyricEssence: '“O Mater Dei, memento mei（啊，天主之母，请垂念我）。”',
                },
              ],
              referenceProductions: [
                {
                  performer: '塔利斯学者合唱团（The Tallis Scholars，指挥：Peter Phillips）',
                  year: '1986–2000s',
                  note: '水晶般纯净无瑕的英式无伴奏美声，把若斯坎配对模仿的通透建筑感雕琢得无以复加。',
                },
                {
                  performer: '卡佩拉·普拉滕西斯古乐团（Cappella Pratensis）',
                  year: '2010s',
                  note: '围聚于 15 世纪原版巨型手抄大谱架前演唱，还原文艺复兴男声与假声男高音温暖古朴的教堂原音。',
                },
              ],
            },
            searchQuery: 'Josquin des Prez Ave Maria virgo serena Tallis Scholars',
          },
        ],
      },
      {
        id: 'palestrina',
        name: '乔瓦尼·皮耶路易吉·达·帕莱斯特里纳',
        originalName: 'Giovanni Pierluigi da Palestrina',
        lifespan: '约 1525 – 1594（罗马圣彼得大教堂与西斯廷教堂）',
        locationId: 'c10-rome-venice',
        epithet: '以“天鹅绒复调”为罗马圣乐立法的文艺复兴圣手',
        bio: '生于罗马近郊帕莱斯特里纳古城，几乎终生执掌罗马各大圣殿（圣彼得大教堂、圣母大殿、拉特兰大殿）的唱诗班。他一生写下逾百部弥撒曲与两百五十余首经文歌，把声部平衡、旋律弧线与不协和音控制推到了教科书级的完美境界——此后三百年，从巴赫、莫扎特到勃拉姆斯，几乎所有欧洲作曲家都曾以帕莱斯特里纳对位法作为自己的必修基石。',
        styleDNA: ['罗马乐派宗师', '绝对平滑旋律弧线', '严密不协和音控制', '澄澈歌词清晰度'],
        mediaKey: 'composer-palestrina',
        fallbackMotif: 'organ',
        works: [
          {
            id: 'missa-papae-marcelli',
            title: '《马塞卢斯教皇弥撒》（Missa Papae Marcelli）',
            originalTitle: 'Missa Papae Marcelli (6-voice Mass)',
            yearLabel: '约 1562 年创作 / 1567 年罗马刊行',
            duration: '约 32–36 分钟（精选《慈悲经》《光荣颂》《圣哉经》极佳）',
            instrumentation: '无伴奏六声部混声合唱（女高、女低、两男高、两男低）',
            entryLevel: 'beginner',
            moodTags: ['圣洁', '平和圆满', '光辉流动', '完美平衡'],
            story:
              '音乐史上流传着一则惊心动魄的传奇：1562 年特伦托宗教会议期间，许多红衣主教怒斥当时的教堂复调把世俗情歌塞进圣诗、六七个声部乱成一团让人听不清一句经文，险些下令一刀切封杀多声部音乐、退回单声部圣咏！传说就在千钧一发之际，帕莱斯特里纳在枢机团面前唱响了这部献给早逝恩主马塞卢斯二世教皇的六声部弥撒——歌声如晨曦拂过西斯廷壁画，每一个拉丁词句都清晰得宛如雕玉，红衣主教们热泪盈眶，复调音乐由此得救！尽管当代史学家考证会议并未真正打算全面禁绝复调，但这部杰作的确以登峰造极的澄明之美，成为了反宗教改革时代神圣艺术的永恒化身。',
            theoryHighlight: {
              concept: '“帕莱斯特里纳风格”的级进拱形旋律与温柔留音',
              explanation:
                '为什么这部六声部巨作听起来丝毫不觉拥挤？秘密藏在帕莱斯特里纳严苛如建筑师般的“声部呼吸术”里：他几乎杜绝刺耳的大跨度跳进，每条声部都像平缓起伏的山丘般以级进为主，偶有上跳便立刻向下级进抚平；六声部极少同时全员齐唱，而是不断分组重组（3 声部对答 4 声部），并在歌词繁密的《光荣颂》与《信经》中巧妙切换成整齐划一的主调宣叙，确保每一句神圣经文都能穿过教堂回声清晰抵达人耳。',
              glossaryRefs: ['imitative-polyphony', 'church-modes'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '16 世纪中叶罗马圣彼得大教堂的庄严教皇弥撒：六组无伴奏人声在米开朗基罗设计的宏阔穹顶下交织出毫无世俗燥气的永恒光晕。',
              vocalForces:
                '六声部无伴奏人声（SATTBB，传统由童声与成年男声唱诗班或现代澄澈混声室内团演绎）',
              textAndMusicCues: [
                {
                  moment: '《慈悲经》（Kyrie）如海潮层叠的六声部模仿',
                  cue: '细听男高音与女高音轻轻升起的纯四度上行拱形动机，六股声浪此起彼伏却从无生硬折角，仿佛水面上无休止漾开的金色涟漪。',
                  lyricEssence: '“Kyrie eleison（上主求你垂怜）。”',
                },
                {
                  moment: '《光荣颂》（Gloria）的明晰齐诵与光彩切换',
                  cue: '注意原本交错流动的声部突然收敛成如大理石阶梯般整洁清脆的和弦宣叙，让“Et in terra pax（地上平安）”字字朗润清晰。',
                },
                {
                  moment: '《羔羊经 II》（Agnus Dei II）的七声部卡农收束',
                  cue: '帕莱斯特里纳在全曲终点暗藏了一记惊人的七声部双卡农，声浪丰满如天堂大门敞开，却依然平和静谧得让人忘记呼吸。',
                },
              ],
              referenceProductions: [
                {
                  performer: '塔利斯学者合唱团（The Tallis Scholars，指挥：Peter Phillips）',
                  year: '1980 / 2005',
                  note: '全球最负盛名的帕莱斯特里纳经典录音，音准如激光校准般澄澈，听得见每一粒声部波纹的呼吸。',
                },
                {
                  performer: '威斯敏斯特大教堂唱诗班（Westminster Cathedral Choir，指挥：David Hill）',
                  year: '1988',
                  note: '采用纯正男童高音与男声唱诗班，声场丰润深沉，最贴近 16 世纪罗马圣殿的真实礼仪厚重感。',
                },
              ],
            },
            searchQuery: 'Palestrina Missa Papae Marcelli Tallis Scholars Kyrie Gloria',
          },
        ],
      },
      {
        id: 'orlande-de-lassus',
        name: '奥兰多·迪·拉索',
        originalName: 'Orlande de Lassus (Orlando di Lasso)',
        lifespan: '约 1532 – 1594（生于佛兰德蒙斯，盛名于慕尼黑巴伐利亚宫廷）',
        locationId: 'c10-cambrai-antwerp',
        epithet: '通晓四国语言、亦庄亦谐的文艺复兴“音乐王子”',
        bio: '少年时因歌喉美得惊人，竟接连三次被意大利贵族“绑架”去充当唱诗班童声！这位佛兰德奇才足迹踏遍罗马、那不勒斯、安特卫普，最终在慕尼黑巴伐利亚公爵宫廷受享盛誉三十八年。他一生留下了超过两千部涵盖拉丁经文歌、意大利牧歌、法国香颂与德国利德的浩瀚作品，是文艺复兴最多产、风格跨度最惊人的全能巨匠。',
        styleDNA: ['跨语种全能大师', '深邃宗教悔罪', '戏谑世俗幽默', '鲜活音画修辞'],
        mediaKey: 'composer-lassus',
        fallbackMotif: 'scroll',
        works: [
          {
            id: 'lassus-penitential-psalms-matona',
            title: '《大卫悔罪诗篇》与诙谐牧歌《亲爱的夫人》（Matona mia cara）',
            originalTitle: 'Psalmi Davidis Poenitentiales & "Matona mia cara"',
            yearLabel: '约 1560 年代（悔罪诗篇）/ 1581 年（Matona mia cara）',
            duration: '《Matona mia cara》约 3 分钟；《大卫悔罪诗篇》单首约 15 分钟',
            instrumentation: '无伴奏四至五声部人声重唱（《悔罪诗篇》偶配文艺复兴低音乐器衬托）',
            entryLevel: 'beginner',
            moodTags: ['深沉忏悔', '机智谐谑', '市井生机', '两极对照'],
            story:
              '如果要彻底打破“文艺复兴音乐只有一本正经唱圣歌”的刻板印象，只需把奥兰多·迪·拉索的两首名作放在一起连听！一边是巴伐利亚公爵锁在金碧辉煌泥金手抄本里珍藏的《大卫悔罪诗篇》——拉索用幽暗深沉、近乎撕裂人心的复调低吟，写尽人类在黑夜里直面罪疚与死亡的灵魂战栗；另一边则是他写于 1581 年的爆笑小品《亲爱的夫人（Matona mia cara）》——讲述一名德意志雇佣兵操着一口蹩脚的“洋泾浜意大利语”，在威尼斯贵妇窗下边弹琉特琴边献唱粗鲁又滑稽的小夜曲，连四个声部都在齐声模仿弹拨琉特琴的“don don don diridiridon”！同一双手竟能同时写出天堂的泪水与街头的笑声，这正是文艺复兴人文主义最迷人的体温。',
            theoryHighlight: {
              concept: '修辞学“音画法（Word Painting）”与极简喜剧主调',
              explanation:
                '拉索是 16 世纪最精通“音乐修辞学”的大师：在《大卫悔罪诗篇》（尤以首篇《主啊，求你不要在怒中责备我》为最）中，他用骤然坠落的半音与孤寂稀疏的二重唱刻画罪人的战栗，把「模仿复调」变成精密的心理剖析刀；而在《Matona mia cara》这类威尼斯乡土小调（Villanella）里，他故意抛弃复杂对位，以明快跳跃的齐步主调、戏谑的故意“五度平行”破格写法和活灵活现的人声拟声，制造出跃然纸上的喜剧舞台感。',
              glossaryRefs: ['imitative-polyphony', 'church-modes'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '一暗一明的文艺复兴双幕剧：一幕是慕尼黑宫廷礼拜堂烛影幽微的大斋期忏悔之夜；另一幕是威尼斯运河月色下笨拙德意志士兵在阳台上讨好贵妇的爆笑闹剧。',
              vocalForces:
                '四声部至五声部无伴奏独唱重唱团（需要极高超的喜剧咬字与深沉戏剧表现力）',
              textAndMusicCues: [
                {
                  moment: '《Matona mia cara》开篇蹩脚表白与“琉特琴拟声副歌”',
                  cue: '听男声们一本正经却带滑稽重音地唱出把“Madonna”念错的“Matona”，随后立刻爆出欢脱拟声“don, don, don, diridiridon”，仿佛四把人声瞬间化作了拨弦琉特琴！',
                  lyricEssence: '“亲爱的夫（马托娜）人，请你听我唱首好歌，像公鸡一样引吭高歌……咚咚咚嘀哩嘀哩咚！”',
                },
                {
                  moment: '《大卫悔罪诗篇》（第一篇 Domine, ne in furore tuo）开篇幽暗呼求',
                  cue: '切换至《悔罪诗篇》：听拉索如何让低沉凝重的男声在漫长阴郁的弗里吉亚下行半音里缓缓哀告，与《Matona》形成震撼人心的冰火对照。',
                  lyricEssence: '“上主啊，求你不要在烈怒中责备我，怜悯我吧，因为我已软弱枯竭。”',
                },
              ],
              referenceProductions: [
                {
                  performer: '国王歌手合唱团（The King’s Singers）',
                  year: '1980s–2000s',
                  note: '演绎《Matona mia cara》的喜剧绝顶版本，诙谐传神、咬字精巧，令人忍俊不禁。',
                },
                {
                  performer: '根特声乐学院合唱团（Collegium Vocale Gent，指挥：Philippe Herreweghe）',
                  year: '2004（Harmonia Mundi）',
                  note: '《大卫悔罪诗篇》的殿堂级深情诠释，既保留佛兰德复调的清透骨力，又饱含摄人心魄的悲剧张力。',
                },
              ],
            },
            searchQuery: 'Orlande de Lassus Matona mia cara Penitential Psalms Herreweghe',
          },
        ],
      },
      {
        id: 'giovanni-gabrieli',
        name: '乔瓦尼·加布里埃利',
        originalName: 'Giovanni Gabrieli',
        lifespan: '约 1554/1557 – 1612（威尼斯圣马可大教堂）',
        locationId: 'c10-rome-venice',
        epithet: '在圣马可金色穹顶下发明强弱记号与立体声配器的威尼斯巨匠',
        bio: '生于威尼斯，师承叔父安德烈亚·加布里埃利并曾赴慕尼黑随拉索深造。1585 年起担任威尼斯圣马可大教堂首席管风琴师兼作曲家，将威尼斯乐派的辉煌推至极盛。他不仅彻底解放了器乐合奏的独立地位，更培养出德国早期巴洛克宗师海因里希·许茨，架起了从文艺复兴通向巴洛克的金桥。',
        styleDNA: ['威尼斯圣马可复合唱', '史上最早强弱力度记号', '指定乐器配器先驱', '铜管空间对答'],
        mediaKey: 'composer-giovanni-gabrieli',
        fallbackMotif: 'brass',
        works: [
          {
            id: 'sonata-pian-e-forte',
            title: '《弱与强奏鸣曲》（Sonata pian’ e forte）',
            originalTitle: "Sonata pian' e forte (from Sacrae Symphoniae, Ch. 175)",
            yearLabel: '1597 年威尼斯出版（《神圣交响曲集》）',
            duration: '约 4 分 30 秒',
            instrumentation: '八声部分置两组：第一组（木制短号 + 三支古长号）；第二组（中音维奥尔琴/中提琴 + 三支古长号）',
            entryLevel: 'beginner',
            moodTags: ['辉煌', '空间对答', '建筑回响', '历史破冰'],
            story:
              '这首短短四分半钟的威尼斯教堂器乐曲，藏着西方音乐史两项史无前例的“第一次”！在 1597 年之前，绝大多数器乐乐谱既不写清楚到底该用什么乐器演奏（手头有什么乐器就凑合吹），也从不在谱面上标注哪里该响、哪里该轻。然而乔瓦尼·加布里埃利在威尼斯圣马可大教堂马赛克金顶下出版《神圣交响曲集》时，破天荒地在这首曲子的标题和总谱里清清楚楚写下了两个意大利词——“pian’”（弱）与“forte”（强），并首次严格规定了每一声部的精确乐器！当教堂左侧廊台的短号与长号轻声诉说、右侧廊台的提琴与长号隔空温柔应答，紧接着两组八件乐器猛然合流爆发出金碧辉煌的“forte”洪流时，现代管弦乐队与立体声艺术在威尼斯水城诞生了。',
            theoryHighlight: {
              concept: '“复合唱（Cori Spezzati）”空间声学与阶梯式力度对比',
              explanation:
                '加布里埃利巧妙利用圣马可大教堂拜占庭式希腊十字穹顶与左右双廊台的天然建筑格局，把「复合唱」技术从人声拓展到纯器乐合奏：两支音色一明一暖的四重奏乐队像两座隔河相望的大理石露台，单独演奏时标为克制的“piano”（弱），唯有两组汇合齐鸣时才释放出恢弘的“forte”（强）——这种以“人数增减与空间叠加”驱动强弱对比的手法，直接孕育了巴洛克时代著名的“阶梯力度”与大协奏曲体裁。',
              glossaryRefs: ['cori-spezzati', 'imitative-polyphony', 'church-modes'],
            },
            listeningGuide: {
              mode: 'scored-classical',
              catalogNo: 'Ch. 175（选自《Sacrae Symphoniae》卷一，1597）',
              formOverview:
                '通体连贯的多段体复合唱器乐奏鸣曲（此时 Sonata 仅指“器乐奏响之曲”，非古典奏鸣曲式），依托左、右两组乐队轮流呼应（piano）与八声部合奏高潮（forte）的交替推进全曲。',
              listeningCues: [
                {
                  section: '开篇左侧第一组轻声启幕（piano，0:00–0:45）',
                  cue: '戴上耳机立刻能感到声音来自一侧廊台：短号如温柔人声般领奏，三支古长号烘托出古铜色的庄严薄雾。',
                },
                {
                  section: '右侧第二组隔空对答与首次八声部强奏（forte）',
                  cue: '另一侧温暖略带弦乐颗粒感的维奥尔中提琴与长号轻轻接棒，随后两侧廊台第一次猛然汇合，金色声浪扑面而来、直冲穹顶！',
                },
                {
                  section: '中后段紧促对答与壮丽终结',
                  cue: '两组乐队接力切换的间隔越来越短，宛如两股潮水在圣马可广场交汇激荡，最终在辉煌壮阔的八声部大三和弦长鸣中落幕。',
                },
              ],
              referenceRecordings: [
                {
                  performer: '加布里埃利古乐团（Gabrieli Consort & Players，指挥：Paul McCreesh）',
                  year: '1990 / 1997（Archiv Produktion《A Venetian Coronation 1595》）',
                  note: '在教堂真实巨幅声场中采用仿古短号与古长号实录，左右立体声空间定位令人仿佛置身 1597 年的威尼斯圣马可大教堂。',
                },
                {
                  performer: 'His Majestys Sagbutts & Cornetts / Concerto Palatino',
                  year: '1990s',
                  note: '古铜管音色温润如人声而非现代军乐般刺耳，最准确还原文艺复兴威尼斯铜管的高贵质感。',
                },
              ],
            },
            searchQuery: "Giovanni Gabrieli Sonata pian e forte Paul McCreesh Concerto Palatino",
          },
        ],
      },
      {
        id: 'carlo-gesualdo',
        name: '卡洛·杰苏阿尔多',
        originalName: 'Carlo Gesualdo (Prince of Venosa)',
        lifespan: '1566 – 1613（意大利那不勒斯、费拉拉与杰苏阿尔多城堡）',
        locationId: 'c10-rome-venice',
        epithet: '在血色罪愆与幽闭疯狂中超前时代三百年的半音鬼才',
        bio: '意大利南部维诺萨亲王，西方音乐史上最令人不寒而栗的传奇异端。1590 年，他在那不勒斯宫殿当场捉奸，亲手惨杀出轨的妻子与情夫，随后在惊恐、悔罪与精神折磨中幽居偏远城堡终老。因贵为王侯、无需讨好任何雇主或观众，他在五声部牧歌里释放出惊世骇俗的极端半音和声——连 20 世纪大师斯特拉文斯基都曾专门奔赴他的故乡城堡致敬，并将他奉为现代主义的精神先祖。',
        styleDNA: ['极端半音滑落', '非功能三度转调', '死亡与爱欲主题', '超前时代三百年'],
        mediaKey: 'composer-gesualdo',
        fallbackMotif: 'scroll',
        works: [
          {
            id: 'moro-lasso',
            title: '五声部牧歌《我的死啊，别急着来》（Moro, lasso, al mio duolo）',
            originalTitle: 'Moro, lasso, al mio duolo (Book VI of Madrigals)',
            yearLabel: '1611 年印行于杰苏阿尔多城堡私家印坊',
            duration: '约 3 分 30 秒',
            instrumentation: '无伴奏五声部独唱重唱（两女高、女低、男高、男低）',
            entryLevel: 'intermediate',
            moodTags: ['诡谲', '撕裂', '爱欲与死', '暗黑奇美'],
            story:
              '1611 年，年迈而深受抑郁与幻觉折磨的杰苏阿尔多亲王干脆把印刷工匠直接请进自己阴森的山顶城堡，亲手监印了他一生最骇人听闻的杰作——《第六牧歌集》。全集压轴之作《我的死啊，别急着来（Moro, lasso, al mio duolo）》一开口就让五百年后的听众汗毛直竖：五个声部在极缓慢的煎熬中沿着半音阶像坠崖一样接连滑落，C♯ 大三和弦毫无逻辑地猛跌进毫无关系的 a 小三和弦，再猝不及防地滑向 B 大调与 G 大调！短短几秒之间，文艺复兴经营了百年的澄明平衡被撕成碎片——你听到的不是 1611 年的优雅宫廷，而是直通瓦格纳《特里斯坦》甚至 20 世纪表现主义的暗黑深渊。',
            theoryHighlight: {
              concept: '“极端半音主义”与死生对照的节奏撕裂',
              explanation:
                '为了把诗句里“我因痛苦死去，而能赐我生命者却杀死了我”的悖论逼到极致，杰苏阿尔多彻底粉碎了「教会调式」的温和引力：每当唱到“Moro（我死去）”与“dolorosa（痛苦）”时，织体瞬间冻结成缓慢下坠、充满刺痛半音碰撞的奇诡和弦锁链；而只要一出现“dar vita（赐予生命）”的字眼，音乐立刻毫无过渡地爆发为灵巧欢快的「模仿复调」奔跑线条，死与生、狂喜与绝望在三分钟内反复剧烈撕扯。',
              glossaryRefs: ['imitative-polyphony', 'church-modes', 'tristan-chord'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '1611 年意大利南部古堡摇曳的烛火间，五位顶尖宫廷歌手围桌无伴奏吟唱一首关于爱欲、背叛与死亡悖论的暗黑抒情诗。',
              vocalForces:
                '五声部无伴奏人声重唱（SSATB，要求极度精准的纯律音准方能呈现出毛骨悚然的和声奇异色彩）',
              textAndMusicCues: [
                {
                  moment: '开篇 15 秒震慑乐史的“半音坠落”（Moro, lasso）',
                  cue: '听第一个极其陌生的升 C 大三和弦骤然像失去地心引力般扭曲跌入 a 小调，随后整个五声部如垂死叹息般一格一格半音滑落。',
                  lyricEssence: '“Moro, lasso, al mio duolo（疲惫的我啊，正死于我的剧痛之中）……”',
                },
                {
                  moment: '“e chi mi può dar vita（而能赐我生命者）”的骤然苏醒',
                  cue: '死寂的半音雾霾瞬间劈开，明朗流动的快速模仿复调如心跳复苏般窜出，却转瞬又在“ahi, che m’ancide（啊，却杀死了我）”处惨烈折断。',
                },
                {
                  moment: '终句绝望的叹息重复（O dolorosa sorte）',
                  cue: '杰苏阿尔多把那套幽灵般的半音下坠动机再放一遍，最终在一个悬空诡谲、毫无宽慰意味的和弦中戛然而止。',
                },
              ],
              referenceProductions: [
                {
                  performer: '繁花古乐团（Les Arts Florissants，指挥：Paul Agnew）',
                  year: '2019–2020（杰苏阿尔多牧歌全集项目）',
                  note: '声线如戏剧刀锋般精准炽烈，把亲王内心的撕裂、爱欲与疯狂演活到了毛孔里。',
                },
                {
                  performer: '拉·孔帕尼亚牧歌团（La Compagnia del Madrigale） / 杰苏阿尔多六重唱（The Gesualdo Six）',
                  year: '2013–2021',
                  note: '意大利本土发音鲜活入骨，半音和声的幽暗光彩呈现出令人屏息的现代雕塑感。',
                },
              ],
            },
            searchQuery: 'Carlo Gesualdo Moro lasso al mio duolo Les Arts Florissants Gesualdo Six',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // c11: 伊丽莎白英格兰·琉特琴歌与黄金牧歌
  // =========================================================================
  {
    id: 'c11',
    eraId: 'era-03',
    title: '伊丽莎白英格兰·琉特琴歌与黄金牧歌',
    subtitle: '莎士比亚伦敦的“英式忧郁”、四十声部星河与深夜琉特泪歌',
    regionLabel: '都铎与伊丽莎白英格兰 · 伦敦',
    regionGroup: 'europe',
    periodLabel: '1540 – 1626',
    locations: [
      {
        id: 'c11-london',
        name: '伦敦',
        nameEn: 'London',
        coordinates: [-0.13, 51.51],
        role: '皇家礼拜堂圣乐巅峰、莎士比亚剧场与伊丽莎白琉特歌及牧歌中心',
        primary: true,
      },
    ],
    historicalNarrative:
      '16 世纪下半叶的伦敦泰晤士河畔，正经历着英国历史上最剧烈也最灿烂的灵魂阵痛。宗教改革的铁锤反复翻覆——亨利八世与罗马决裂、玛丽女王短暂复辟天主教、伊丽莎白一世最终确立英国国教，无数修道院唱诗班被遣散，乐谱被焚毁。然而奇迹却在风暴眼中央绽放了：在皇家礼拜堂里，托马斯·塔利斯与高徒威廉·伯德如走钢丝般在信仰夹缝中写出了全欧洲最深沉壮丽的合唱圣乐，甚至敢于私下印行没有封面与出版商名字的地下天主教弥撒谱！\n\n而在宫廷之外，正值莎士比亚在环球剧场写下《哈姆雷特》与《第十二夜》的黄金年代。伊丽莎白时代的英国人患上了一种极度迷人而时髦的精神气质——“英式忧郁（Melancholy）”：贵族们在烛光摇曳的橡木书房里围坐弹奏维奥尔琴合奏，或静听一位歌手伴随梨形琉特琴轻唱着约翰·道兰的《流吧，我的泪》。与意大利明艳热烈的阳光牧歌不同，英格兰黄金时代的声音永远蒙着一层伦敦薄雾般的酸涩、克制与直击肺腑的深情。',
    culturalSoil:
      '都铎宗教动荡激发出隐忍深沉的精神张力，莎士比亚与锡德尼引领的英语抒情诗高峰催生了“诗乐无缝贴合”的琉特琴歌（Ayre），而英国绅士将“饭后识谱视唱多声部牧歌”视为必备教养，令家庭室内音乐空前繁荣。',
    signatureInstruments: [
      '文艺复兴十弦琉特琴（Renaissance Lute）',
      '维奥尔琴合奏族（Consort of Viols）',
      '维吉那古键琴（Virginals）',
      '皇家礼拜堂无伴奏童声与男声合唱',
    ],
    theorySpotlight: {
      title: '英式忧郁和声、斜关系摩擦与琉特诗乐',
      subtitle: '为什么英国文艺复兴音乐总带着一抹“又甜又涩、让人心头一酸”的独特味道？',
      intuitiveAnalogy:
        '如果帕莱斯特里纳的罗马复调像一杯滤尽杂质的清泉，伊丽莎白英格兰的和声则像在浓郁红茶里滴入两滴微涩的青柠汁——英国作曲家特别迷恋让两个声部在几乎同一瞬间分别唱出“明亮的大三度”与“忧伤的小三度”（行话叫“英式斜关系”），那刹那甘苦交织的微微刺痛，正是莎士比亚时代“忧郁美”的听觉基因。',
      coreMechanics:
        '英格兰作曲家继承欧陆「模仿复调」与「教会调式」的同时，发展出极具岛国辨识度的“英式斜关系（English Cross-Relation / False Relation）”：比如高声部刚唱完一个明亮的还原 F♯，低声部紧接着（甚至同时）撞出一个幽暗的还原 F♮，在温和协和的底色上划出一道极其动人的悲情裂痕。而在约翰·道兰的琉特琴歌与帕凡舞曲中，低音线常借鉴「固定低音」与下行四音“叹息动机（Lachrimae）”，在琉特琴温暖短促的拨弦和声烘托下，把英语诗歌的每一个抑扬顿挫化作最私密的灵魂低语。',
      listeningTakeaway:
        '听塔利斯与伯德时，留意和声表面平静之下偶发的那一两记“酸楚擦音”与宏阔声部空间；听道兰时，则请把耳朵调到最安静的深夜模式，去追踪那串从高处缓缓坠落的“四音泪滴”动机。',
      glossaryRefs: ['imitative-polyphony', 'church-modes', 'ground-bass'],
    },
    mediaKey: 'cluster-c11',
    fallbackMotif: 'lute',
    composers: [
      {
        id: 'thomas-tallis',
        name: '托马斯·塔利斯',
        originalName: 'Thomas Tallis',
        lifespan: '约 1505 – 1585（伦敦皇家礼拜堂）',
        locationId: 'c11-london',
        epithet: '跨越四位君主宗教风暴、织就四十声部天籁的英格兰圣乐之父',
        bio: '一生先后服侍亨利八世、爱德华六世、玛丽一世与伊丽莎白一世四位信仰截然相反的都铎君主，堪称西方音乐史上最神奇的“风暴幸存者”。他不仅以宽厚深邃的拉丁经文歌与简洁庄严的英语国教圣歌为英国圣乐立下根基，更与爱徒威廉·伯德共获女王颁赐的英国首份乐谱印刷专利，并在古稀之年写下了人类复调史上空前绝后的四十声部奇观《Spem in alium》。',
        styleDNA: ['四十声部声海奇观', '都铎宗教跨界巨匠', '英式斜关系摩擦', '宏阔庄严'],
        mediaKey: 'composer-tallis',
        fallbackMotif: 'organ',
        works: [
          {
            id: 'spem-in-alium',
            title: '40 声部经文歌《除你以外别无所望》（Spem in alium）',
            originalTitle: 'Spem in alium nunquam habui (40-voice Motet)',
            yearLabel: '约 1570 年（或为纪念伊丽莎白女王四十岁寿辰而作）',
            duration: '约 10 分钟',
            instrumentation: '无伴奏四十个完全独立人声声部（编为 8 组五声部合唱团围成圆环）',
            entryLevel: 'beginner',
            moodTags: ['宇宙震撼', '神圣声海', '环绕光潮', '极致崇高'],
            story:
              '1567 年，意大利作曲家斯特里乔带着一首惊动欧洲的 40 声部经文歌访问伦敦，骄傲的英国贵族诺福克公爵大为不服，暗中向年过花甲的塔利斯下战书：“我们英格兰人难道写不出更伟大的四十声部吗？”几年后，一座令全人类瞠目结舌的声学大教堂诞生了——《除你以外别无所望》。塔利斯把四十位歌手拆成八个独立五声部合唱团，在伦敦南郊的无双宫（Nonsuch Palace）八角大厅里围成一个 360 度圆环。音乐从第一团独自轻吟起步，如浪潮沿着圆周顺时针逐团点亮，再逆时针回卷；当最后所有人声骤然屏息半秒，随即四十个独立声部轰然齐鸣唱出“垂顾我们的卑微”时，那阵仿佛苍穹撕开、银河倾泻的声浪，是此生必听一次的听觉神迹！',
            theoryHighlight: {
              concept: '八团环绕“超级复合唱”与 40 声部精密对位控制',
              explanation:
                '把四十条完全独立的人声写进同一张总谱而不变成一锅浑浊噪音，在数学与声学上近乎不可能的任务！塔利斯的秘诀在于结合威尼斯「复合唱」的空间轮转与英国「模仿复调」的严谨节奏疏密：全曲绝大多数时刻只有两三组声部在交错流动，像波浪沿圆环接力奔跑；唯独在全曲中段（“Praeter in te”）与终段高潮（“Respice humilitatem nostram”）才释放全部四十声部同时叠响，以极简清晰的三和弦轮廓与长音呼啸，爆发出海啸般的物理共鸣。',
              glossaryRefs: ['imitative-polyphony', 'cori-spezzati', 'church-modes'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '16 世纪英格兰八角形穹顶礼厅，四十位歌者分成八个五声部方阵环绕听众站立，以圣经《友弟德传》中深沉谦卑的拉丁祈祷词仰望苍天。',
              vocalForces:
                '40 声部无伴奏混声（8 组 × 每组女高、女低、男高、男中、男低各一独立声部）',
              textAndMusicCues: [
                {
                  moment: '顺时针“声浪环绕”启动（0:00–2:30）',
                  cue: '从第一合唱团孤寂柔和的女高音起步，听声音一团接一团顺着圆周逐渐变厚、宛如黎明光线一寸寸漫过整座大厅。',
                  lyricEssence: '“Spem in alium nunquam habui（除你以外，我从未将希望寄托于他处）。”',
                },
                {
                  moment: '第一次 40 声部惊天齐鸣（约 3:30 处 “Praeter in te”）',
                  cue: '当第八团抵达终点，前七团重新苏醒，四十道声波首次同时压境——感受空气仿佛开始震颤的壮丽奇观！',
                },
                {
                  moment: '全曲静默刹那与终极高潮（约 7:20 处 “Respice”）',
                  cue: '全部人声戛然而止陷入一瞬令人窒息的空白，紧接着四十声部以雷霆万钧的整齐和弦齐呼“Respice（求你垂顾！）”，令人瞬间起满鸡皮疙瘩。',
                  lyricEssence: '“Respice humilitatem nostram（求你垂顾我们的卑微）。”',
                },
              ],
              referenceProductions: [
                {
                  performer: '塔利斯学者合唱团（The Tallis Scholars，指挥：Peter Phillips）',
                  year: '1985（Gimell 传世名盘）',
                  note: '以此曲命名的世界第一文艺复兴合唱天团！立体声声场排布惊艳绝伦，清澈、纯净、直击天灵盖。',
                },
                {
                  performer: '十六人合唱团（The Sixteen，指挥：Harry Christophers）',
                  year: '2004',
                  note: '温暖厚润、戏剧反差极具冲击力，尤其“Respice”处的四十声部齐鸣撼动山河。',
                },
              ],
            },
            searchQuery: 'Thomas Tallis Spem in alium Tallis Scholars',
          },
        ],
      },
      {
        id: 'william-byrd',
        name: '威廉·伯德',
        originalName: 'William Byrd',
        lifespan: '约 1540 – 1623（伦敦与埃塞克斯郡）',
        locationId: 'c11-london',
        epithet: '在地下弥撒暗室里写下英格兰最深沉圣乐的“不列颠音乐之父”',
        bio: '托马斯·塔利斯最得意的门生，被同时代人尊为“不列颠音乐之父”。尽管在虔诚信仰新教的伊丽莎白女王宫廷担任皇家礼拜堂风琴师并屡获御宠，伯德终身都是一位坚定不移的“拒绝宣誓天主教徒（Recusant）”。他多次因缺席国教礼拜被罚款传讯，晚年干脆隐居埃塞克斯乡间贵族庄园，冒着叛国杀头之险秘密谱写并无署名印行了三部震古烁今的天主教弥撒曲。',
        styleDNA: ['地下弥撒深情', '英式斜关系大师', '哀恸克制祈祷', '键盘与声乐双绝'],
        mediaKey: 'composer-byrd',
        fallbackMotif: 'organ',
        works: [
          {
            id: 'byrd-mass-for-four-voices',
            title: '《四声部弥撒》（Mass for Four Voices）',
            originalTitle: 'Mass for Four Voices',
            yearLabel: '约 1592 – 1593 年（伦敦秘密无扉页印行）',
            duration: '约 23–25 分钟（尤以《慈悲经》《羔羊经》最催泪）',
            instrumentation: '无伴奏四声部室内合唱（SATB，原为贵族乡间密室四位独唱者而作）',
            entryLevel: 'intermediate',
            moodTags: ['隐忍', '悲悯', '甘苦斜关系', '暗夜祈求和平'],
            story:
              '1592 年前后，伦敦城里悄无声息地流传着几册古怪的薄薄乐谱：没有封面、没有书名、没有印厂地址，只在每页纸顶角用极小的字印着“W. Byrd”。那不是寻常教堂圣歌，而是给隐藏在埃塞克斯郡阴暗庄园密室里、随时可能被女王密探破门抓捕的地下天主教徒用的弥撒乐谱！正因为不可能在宏伟大教堂里动用几十人合唱，伯德把全部心血凝缩进仅仅四个声部之中。全曲最令无数听者瞬间破防的，是终章《羔羊经（Agnus Dei）》——当四个声部以颤抖般克制的斜关系摩擦层层哀求“Dona nobis pacem（赐予我们平安）”时，你听见的是一位身处宗教撕裂时代的老人，对人间宽容与安宁最刻骨铭心的呼唤。',
            theoryHighlight: {
              concept: '四声部“英式斜关系”与极度精炼的心理对位',
              explanation:
                '与帕莱斯特里纳如太阳般朗照无瑕的圆融不同，伯德在「教会调式」（本曲为沉郁内省的移调多利亚调式）中频繁置入精妙的“英式斜关系”——高声部与内声部大、小三度微妙撞击后立刻消融，仿佛喉头哽咽。全曲各乐章共享一个极其隐秘的开篇动机（Head-motif），在《羔羊经》中伯德甚至将全曲精简为先由两声部凄清对唱、再增至三声部、最终四声部汇聚为心碎而温暖的绵长祈祷。',
              glossaryRefs: ['imitative-polyphony', 'church-modes'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '16 世纪末英格兰乡间庄园门窗紧闭的秘密小礼拜堂：四位歌手借微弱烛光围坐无伴奏低吟，随时警觉着门外马蹄声，内心却升腾起无比崇高的宁静。',
              vocalForces:
                '四声部无伴奏室内人声（SATB，每声部 1–2 人的私密质感最动人）',
              textAndMusicCues: [
                {
                  moment: '《慈悲经》（Kyrie）的幽微酸涩擦音',
                  cue: '短短两分钟内，仔细听女高音与女低音交错处那一两道极其克制的“甘苦撞击”，瞬间定下全曲隐忍深情的基调。',
                  lyricEssence: '“Kyrie eleison（主啊，垂怜我们）。”',
                },
                {
                  moment: '《信经》（Credo）中“Et incarnatus est（道成肉身）”的骤然沉静',
                  cue: '原本紧凑推进的复调在唱到基督降生与受难（Crucifixus）处陡然放慢，化作极度温柔沉痛的和弦低语。',
                },
                {
                  moment: '终章《羔羊经》（Agnus Dei）三度祈求“赐予我们平安”',
                  cue: '从孤单的两声部起唱，到最后“Dona nobis pacem”四声部如波浪般一次次彼此扶携、久久不愿收束——这是整个文艺复兴最催泪的终章之一。',
                  lyricEssence: '“Agnus Dei, qui tollis peccata mundi, dona nobis pacem（除免世罪的天主羔羊，赐予我们平安）。”',
                },
              ],
              referenceProductions: [
                {
                  performer: '红衣主教古乐团（The Cardinall’s Musick，指挥：Andrew Carwood）',
                  year: '2000s（Hyperion 伯德全集获奖名盘）',
                  note: '温暖、亲密、饱含戏剧体温，把地下弥撒隐忍而炽热的悲悯演绎得催人泪下。',
                },
                {
                  performer: '塔利斯学者合唱团（The Tallis Scholars，指挥：Peter Phillips）',
                  year: '1984',
                  note: '声线如白银般晶莹澄澈，将伯德每一处英式斜关系的微妙酸楚呈现得纤毫毕现。',
                },
              ],
            },
            searchQuery: 'William Byrd Mass for Four Voices Agnus Dei Cardinalls Musick Tallis Scholars',
          },
        ],
      },
      {
        id: 'john-dowland',
        name: '约翰·道兰',
        originalName: 'John Dowland',
        lifespan: '1563 – 1626（伦敦、巴黎、哥本哈根丹麦宫廷）',
        locationId: 'c11-london',
        epithet: '自题“道兰常悲伤”的伊丽莎白忧郁琉特琴诗王',
        bio: '伊丽莎白时代享誉全欧洲的琉特琴巨匠与艺术歌曲之祖。他一生满腹才华却仕途坎坷——因早年旅法皈依天主教而迟迟未能获聘英格兰女王宫廷乐师，遂自嘲性地为自己写下著名拉丁语格言“Semper Dowland, semper dolens（常是道兰，常是悲伤）”。他曾受丹麦国王克里斯蒂安四世以等同海军上将的天价年薪礼聘，晚年终圆梦归返英国宫廷，用一把琉特琴把莎士比亚时代的忧郁化作不朽诗乐。',
        styleDNA: ['伊丽莎白琉特歌', '下行四音泪滴动机', '莎士比亚时代忧郁', '帕凡舞曲诗化'],
        mediaKey: 'composer-dowland',
        fallbackMotif: 'lute',
        works: [
          {
            id: 'flow-my-tears',
            title: '琉特琴歌《流吧，我的泪》（Flow, my tears）',
            originalTitle: 'Flow, my tears (from The Second Booke of Songs or Ayres)',
            yearLabel: '1600 年伦敦出版',
            duration: '约 4 分 30 秒',
            instrumentation: '独唱（假声男高音、女高音或男高音）配文艺复兴琉特琴（常加低音维奥尔琴衬底）',
            entryLevel: 'beginner',
            moodTags: ['忧郁', '泪光', '私密独白', '莎士比亚夜色'],
            story:
              '如果 1600 年的欧洲也有“全球金曲榜”，冠军宝座毫无疑问属于约翰·道兰这首《流吧，我的泪》！这首曲子先以器乐《泪之帕凡》风靡欧洲各国宫廷与酒馆，后来道兰亲自填上如哈姆雷特独白般幽暗深情的英语诗句——“流吧，我的泪，从你们泉源滚落！永远被放逐吧，让我哀悼……”在莎士比亚的伦敦，“流泪与忧郁”并非软弱，而是高贵灵魂洞察人间虚妄的标志。一盏烛火、一把温润木质的十弦琉特琴、一缕毫不张扬却直抵心底的人声，道兰就这样在四百年前亲手奠定了西方近代“艺术歌曲（Art Song）”的最初灵魂。',
            theoryHighlight: {
              concept: '“泪滴下行四音（Lachrimae Motif）”与帕凡三段体诗乐',
              explanation:
                '整首曲子最摄人心魄的秘密藏在开篇前四个音——从高音 A 缓缓坠落至 E 的下行四音级进（A–G–F–E，源自古老「教会调式」爱奥利亚小调的哀歌叹息音型），仿佛一串沉重的泪珠顺颊滑落！道兰依循庄重缓慢的西班牙宫廷「帕凡舞曲」三段反复结构（AABBCC）组织全曲，琉特琴并非机械扫弦伴奏，而是用精巧隐蔽的对位线条与人声倾心交谈，每到“Hark! you shadows that in darkness dwell（听吧！栖身黑暗的幽影们）”处骤然推向高音悲鸣，极具莎剧独白张力。',
              glossaryRefs: ['church-modes', 'ground-bass', 'imitative-polyphony'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '1600 年伦敦深夜的一间橡木镶板书房，一位失意诗人对着暗淡烛火，借琉特琴低声向黑夜中的幽影倾诉放逐之痛。',
              vocalForces:
                '清澈克制的独唱嗓音（假声男高音或古乐女高音最为传神），配独奏琉特琴（及可选低音维奥尔琴）',
              textAndMusicCues: [
                {
                  moment: '第一段开篇“四音泪滴”（Flow, my tears）',
                  cue: '人声独自吐出 A–G–F–E 四个缓缓下沉的长音，琉特琴在下方轻轻拨出温润暗哑的和声衬影，瞬间锁住全场呼吸。',
                  lyricEssence: '“Flow, my tears, fall from your springs! Exiled for ever, let me mourn（流吧，我的泪，从源泉滚落！让我永世放逐哀悼）。”',
                },
                {
                  moment: '第二段“Never may my woes be relieved”的高音紧绷',
                  cue: '旋律攀升至全曲最痛楚的高区，琉特琴低音缓缓下沉形成「叹息固定低音」般的牵拉张力。',
                },
                {
                  moment: '第三段“Hark! you shadows”的剧场呼告与绝望归寂',
                  cue: '节奏微颤加快，歌者仿佛呼唤着暗夜幽魂，随后在“Happy, happy they that in hell feel not the world’s despite（地狱中的灵魂反倒有福，因不再受尘世轻蔑）”中彻底沉入苍凉静默。',
                },
              ],
              referenceProductions: [
                {
                  performer: '安德烈亚斯·朔尔（Andreas Scholl，假声男高音）& 爱丁堡/琉特琴家 Andreas Martin',
                  year: '1999（Harmonia Mundi《A Musicall Banquet》）',
                  note: '当代最具魔力的假声男高音录音，嗓音如月光融雪，把伊丽莎白时代的贵族忧郁唱到了极致。',
                },
                {
                  performer: '艾玛·柯克比（Emma Kirkby，女高音）& 安东尼·鲁利（Anthony Rooley，琉特琴）',
                  year: '1980s（Decca / L’Oiseau-Lyre）',
                  note: '英伦古乐复兴黄金搭档，澄明朴素、字正腔圆，连流行摇滚传奇 Sting 也曾因痴迷道兰而灌录致敬专辑《Songs from the Labyrinth》（2006）。',
                },
              ],
            },
            searchQuery: 'John Dowland Flow my tears Andreas Scholl Emma Kirkby',
          },
          {
            id: 'lachrimae-pavan',
            title: '《泪之帕凡》（Lachrimae, or Seaven Teares）',
            originalTitle: 'Lachrimae, or Seaven Teares (figured in seaven passionate Pavans)',
            yearLabel: '1604 年伦敦出版（献给丹麦王后安妮）',
            duration: '完整七首帕凡约 28–32 分钟（首曲《古老之泪》约 4 分 30 秒）',
            instrumentation: '五把维奥尔琴合奏（Consort of 5 Viols）配琉特琴（亦有经典的琉特琴独奏版本）',
            entryLevel: 'intermediate',
            moodTags: ['深邃', '暗哑温润', '七重哀愁', '室内乐冥想'],
            story:
              '1604 年冬天，道兰从丹麦海路冒着风暴归返伦敦，出版了西方早期室内乐史上最惊艳的一部哲学概念专辑——《泪之帕凡，或七重泪水》。整部作品由七首缓慢庄重的五声部维奥尔琴与琉特琴帕凡舞曲构成，每一首都以同一个《流吧，我的泪》的“四音泪滴”作为开头，却分别冠以七个令人浮想联翩的拉丁文剧名：《古老之泪》《新生之泪》《叹息之泪》《哀伤之泪》《强忍之泪》《恋人之泪》与《真实之泪》！道兰仿佛在用一把音乐显微镜向世人证明：原来人类的“悲伤”绝非单一灰暗的颜色，而是有着七种截然不同的质地、温度与深度的宝石。',
            theoryHighlight: {
              concept: '单动机七重主题变奏与维奥尔琴“暗银共鸣”',
              explanation:
                '与现代小提琴族追求洪亮穿透力不同，文艺复兴「维奥尔琴（Viol）」琴背平直、六弦带品、用下弓法轻轻擦弦，音色宛如秋雨后的暗银与旧天鹅绒，最适合表现平等交织的五声部「模仿复调」。道兰在七首帕凡中把 A–G–F–E 泪滴动机不断变形、倒置、嵌入半音斜关系（尤以第五首《强忍之泪》的紧绷不协和与第七首《真实之泪》的释然最为绝妙），堪比巴赫《赋格的艺术》前一个世纪的英伦情绪变奏奇迹。',
              glossaryRefs: ['imitative-polyphony', 'church-modes', 'ground-bass'],
            },
            listeningGuide: {
              mode: 'scored-classical',
              catalogNo: '《Lachrimae, or Seaven Teares》（1604 年伦敦刊本，含七首泪之帕凡及十四首舞曲）',
              formOverview:
                '七首主题关联的五声部帕凡组曲（每首皆循三段反复式 A-A-B-B-C-C 展开），由五把维奥尔琴编织连绵丝绸般的内省复调，琉特琴在琴弓间隙点缀清脆温暖的和声星光。',
              listeningCues: [
                {
                  section: '第一首《古老之泪》（Lachrimae Antiquae）',
                  cue: '立刻能认出《流吧，我的泪》的经典旋律——不过这一次唱腔化作了五把维奥尔琴低回缠绵的弓弦对话，琉特琴如秋叶滴露般轻落其间。',
                },
                {
                  section: '第三首《叹息之泪》与第五首《强忍之泪》（Lachrimae Coactae）',
                  cue: '听道兰在《叹息之泪》里安插一连串欲言又止的休止符，又在《强忍之泪》中用密集尖锐的半音摩擦刻画强忍悲痛的痉挛感。',
                },
                {
                  section: '第七首《真实之泪》（Lachrimae Verae）',
                  cue: '经历六重情绪炼狱后，最后一道泪水不再撕裂挣扎，而是化作宽容、澄澈而温暖的安宁和解。',
                },
              ],
              referenceRecordings: [
                {
                  performer: 'Phantasm 维奥尔琴合奏团 & Elizabeth Kenny（琉特琴）',
                  year: '2016（Linn Records 留声机大奖名盘）',
                  note: '弓弦张力饱满深沉、录音质感极其温暖亲密，听来仿佛坐在 1604 年伦敦壁炉旁聆听大师私演。',
                },
                {
                  performer: '保罗·奥德特（Paul O’Dette，琉特琴独奏全集） / Fretwork 古提琴合奏团',
                  year: '1995–1999',
                  note: 'Fretwork 的五重奏清冷优雅，而 Paul O’Dette 的独奏版则将琉特琴本身的私密诗意推向极致。',
                },
              ],
            },
            searchQuery: 'John Dowland Lachrimae Seaven Teares Phantasm Fretwork Paul O Dette',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // c12: 明代江南·昆曲水磨腔与古琴流派百花齐放
  // =========================================================================
  {
    id: 'c12',
    eraId: 'era-03',
    title: '明代江南·昆曲水磨腔与古琴流派百花齐放',
    subtitle: '牡丹亭畔水磨百转，虞山桐木清微淡远，密率算盘震古今',
    regionLabel: '明代江南文化核心 · 苏州昆山 / 常熟虞山',
    regionGroup: 'east-asia',
    periodLabel: '1368 – 1644',
    locations: [
      {
        id: 'c12-suzhou',
        name: '苏州与昆山',
        nameEn: 'Suzhou & Kunshan',
        coordinates: [120.62, 31.3],
        role: '魏良辅创制昆曲水磨腔与明代江南园林家班雅集中心',
        primary: true,
      },
      {
        id: 'c12-changshu',
        name: '常熟虞山与江南',
        nameEn: 'Changshu (Yushan) & Jiangnan',
        coordinates: [120.75, 31.65],
        role: '严澂创立虞山琴派、《松弦馆琴谱》刊行与明代古琴百派兴盛地',
      },
    ],
    multiLocationNote:
      '16 世纪中后期的江南水乡，堪称与意大利佛罗伦萨遥相辉映的“东方文艺复兴现场”：在苏州与昆山的亭台画舫之间，魏良辅耗时十年磨出百转千回的“水磨腔”，随即借汤显祖《牡丹亭》席卷全国、确立“百戏之祖”昆曲长达两百年的至尊地位；一衣带水的常熟虞山脚下，严澂刊行《松弦馆琴谱》力倡“清、微、淡、远”，令《平沙落雁》《渔樵问答》等明代琴坛名作蔚为大观；同期中原明室世子朱载堉更以惊世算学破解两千年律学死结，领先世界百年确立了十二平均律。',
    historicalNarrative:
      '嘉靖年间的太仓南码头与昆山千灯古镇，曾有一位极其执拗的声乐革新家魏良辅，整整十年足不下楼，日夜揣摩南北声腔与吴语四声。在此之前，江南流传的昆山腔原本平直质朴，很难与高亢喧闹的弋阳腔抗衡；魏良辅却大刀阔斧地吸纳北曲之刚劲、南曲之柔婉，又以清透缠绵的曲笛、笙、箫、琵琶取代了震耳欲聋的大锣大鼓，把每个汉字的吐字行腔打磨得如同江南糯米细水慢磨般光洁柔润，世称“水磨腔”。万历二十六年（1598 年），临川才子汤显祖挥笔写就《牡丹亭》，“情不知所起，一往而深”的叛逆礼教之爱遇上婉转欲绝的昆曲水磨腔，竟令无数江南闺阁少女读曲听戏而如痴如醉。\n\n同一时期的江南文人书斋里，七弦古琴也迎来历史上流派最多、谱集最丰的黄金井喷。常熟名士严澂集结吴中琴家创立“虞山派”，力斥庸俗的“为古曲乱填俚词”风气，重新捍卫纯器乐古琴“清、微、淡、远”的孤高品格——《平沙落雁》的秋江闲逸、《渔樵问答》的隐逸笑谈，皆在此际定型流芳。而更令世界科学史与音乐史共同肃然起敬的是，就在明代文人细品水磨腔的 1584 年，隐居怀庆府土室十九年的明朝宗室朱载堉刊行了《律学新说》，用一把八十一档大算盘亲手推算出精确到小数点后二十五位的“十二平均律”数学秘钥，比欧洲同类完整公开发表早了整整一个世纪！',
    culturalSoil:
      '明中叶江南商品经济繁荣与晚明“主情说”思想解放（李贽、汤显祖一脉），催生了摆脱道学束缚的个人情感抒发；同时江南发达的刻书业与园林蓄养家班风气，使昆曲剧本、工尺谱与古琴减字谱得以空前规模刊刻流布。',
    signatureInstruments: [
      '昆曲曲笛（竹笛，贴笛膜）',
      '檀板与小鼓（板眼指挥）',
      '三弦、琵琶与笙（江南细乐）',
      '明代七弦古琴（仲尼、落霞、蕉叶式）',
      '朱载堉“均准”律学测音弦器',
    ],
    theorySpotlight: {
      title: '水磨腔依字行腔、曲牌联套与朱载堉十二平均律先声',
      subtitle: '昆曲为何唱一个字要绕出三四个弯？明朝皇室世子又如何用算盘解开两千年乐律死结？',
      intuitiveAnalogy:
        '听昆曲「水磨腔」，就像看一位顶尖书法家写行草——绝不是把音符像砖块一样生硬码齐，而是把每个汉字拆成“字头（起笔）—字腹（运笔蜿蜒）—字尾（收锋归韵）”，借着竹笛如影随形的托腔，划出一道道饱满圆润的“橄榄形”声波弧线。至于朱载堉的「十二平均律」，则像把原本怎么拼都总多出一丝缝隙的古老“三分损益”拼图，用 2 的 12 次方根这把完美卡尺彻底磨平，让十二个调终于能像圆环一样严丝合缝地自由流转！',
      coreMechanics:
        '昆曲的音乐构造建立在「曲牌联套」体系之上：全剧不像西洋歌剧那样为每段剧情从零重谱，而是由剧作家从数百个固定格律与情绪的传统“曲牌”（如委婉幽怨的【皂罗袍】、明快欢悦的【好姐姐】）中精选组合，按“引子—过曲—尾声”严密联缀成套；演唱时“依字行腔”，阴平、阳平、上声、去声严格决定旋律走向，慢板更采用极其舒展的“一板三眼（4/4 慢板）”赠板精雕细琢。而在律学巅峰上，朱载堉于 1584 年创立“新法密率”，证明将八度频率比 2:1 均分为十二个完全相等的半音（公比为 2 的 12 次方根，约 1.059463），彻底消除了「三分损益法」累积十二次后无法“黄钟还原”的千年音差，成为现代全球钢琴与交响乐团通用的「十二平均律」历史第一先声。',
      listeningTakeaway:
        '听《牡丹亭》时，把耳朵放慢三倍，去体味唱腔尾音如何像吐丝般在竹笛的颤音里轻轻收束，以及汉字声调本身化作旋律起伏的惊人魔力；听明代古琴《平沙落雁》与《渔樵问答》时，则细品“清微淡远”里藏着的江南书斋从容气度。',
      glossaryRefs: ['qupai-system', 'equal-temperament', 'guqin-three-tones', 'jianzipu'],
      diagramId: 'tuning-comparison',
    },
    mediaKey: 'cluster-c12',
    fallbackMotif: 'guqin',
    composers: [
      {
        id: 'wei-liangfu-tang-xianzu',
        name: '魏良辅 & 汤显祖',
        originalName: 'Wei Liangfu (Vocal Reformer) & Tang Xianzu (Playwright)',
        lifespan: '魏良辅（约 1489 – 1566）/ 汤显祖（1550 – 1616）',
        locationId: 'c12-suzhou',
        epithet: '磨出江南百转水磨腔、写尽生死至情《牡丹亭》的东方莎士比亚双璧',
        bio: '一个被尊为“曲圣”——昆山声乐革新家魏良辅闭门十载，联合张野塘、过云适等江南乐师将昆山土腔打磨为典雅流丽的水磨调；另一个则是与莎士比亚同年离世的晚明剧坛巨人汤显祖——他挥笔写就“临川四梦”，以《牡丹亭》中杜丽娘“生者可以死，死可以生”的惊世爱情，令昆曲水磨腔登上了人类抒情戏剧的绝顶。',
        styleDNA: ['昆曲水磨腔', '曲牌联套架构', '曲笛主奏细乐', '依字行腔极境'],
        mediaKey: 'composer-tang-xianzu',
        fallbackMotif: 'scroll',
        works: [
          {
            id: 'mudanting-zaoluopao',
            title: '昆曲《牡丹亭·游园惊梦（皂罗袍）》',
            originalTitle: 'The Peony Pavilion: "The Interrupted Dream" (Aria: Zaoluopao)',
            yearLabel: '1598 年汤显祖剧作 / 明末沈璟与苏州曲师定谱传承至今',
            duration: '单支【皂罗袍】约 6–7 分钟（完整《游园惊梦》折子戏约 40 分钟）',
            instrumentation: '昆曲闺门旦独唱，配曲笛（主奏托腔）、笙、箫、三弦、琵琶及檀板小鼓',
            entryLevel: 'beginner',
            moodTags: ['缱绻', '惊艳', '惜春幽怨', '水墨工笔'],
            story:
              '“原来姹紫嫣红开遍，似这般都付与断井颓垣。良辰美景奈何天，赏心乐事谁家院！”十六岁的太守千金杜丽娘，平生第一次偷出森严闺房步入春日后花园——眼前满园飞花啼鸟与无人怜惜的破败亭台瞬间击碎了她的心防：原来外面的春天如此绚烂，而自己的青春却正锁在深闺里悄然枯萎！这支传唱四百年的南曲仙吕过曲【皂罗袍】，被无数中西戏曲学者公认为中国古典戏曲最完美的一支咏叹调。当水袖轻扬、曲笛如春风绕梁般托起闺门旦清越委婉的声线，明代江南的园林光影与人类觉醒的青春悸动便在空气中永恒定格。',
            theoryHighlight: {
              concept: '【皂罗袍】曲牌格律、“一板三眼”赠板与橄榄腔润饰',
              explanation:
                '作为南曲「曲牌联套」中的经典过曲，【皂罗袍】在《游园》里被极大拉宽为舒缓缠绵的慢板（赠板），赋予歌者充裕时间施展魏良辅创立的「水磨腔」绝技：例如“原——来——”二字便在五声羽调与商调之间婉转回旋，起音轻盈、中腹圆润饱满、尾音借喉头微颤（撮腔/豁腔）轻轻收归韵尾；而伴奏曲笛并非抢在人声前头，而是以微妙的“半拍延迟与花舌颤音”如藤蔓般托住人声，构筑出丝竹与嗓音水乳交融的东方声乐奇观。',
              glossaryRefs: ['qupai-system', 'pentatonic-scale', 'suzipu'],
            },
            listeningGuide: {
              mode: 'stage-vocal',
              dramaticSetting:
                '明代南安太守府荒废而繁花似锦的春日后花园：豆蔻少女杜丽娘携侍女春香偷游园林，面对满目春色蓦然觉醒青春孤寂与对真爱的渴望。',
              vocalForces:
                '昆曲闺门旦（清亮圆润的假声小嗓，讲究吐字“四声阴阳准、出字归韵清”与身段水袖合一）',
              textAndMusicCues: [
                {
                  moment: '“原来姹紫嫣红开遍”——惊艳破题',
                  cue: '曲笛清亮起腔后，闺门旦声线如一缕晴空游丝缓缓舒展，“开遍”二字优雅扬起又微颤回落，瞬间点亮满园春色。',
                  lyricEssence: '“原来姹紫嫣红开遍，似这般都付与断井颓垣。”',
                },
                {
                  moment: '“良辰美景奈何天”——由喜转叹的跌宕折腔',
                  cue: '留意“奈何天”三字旋律陡然转折下行并拉长吟叹，前一秒的赏花之喜刹那化作深锁闺阁的无奈凄凉。',
                  lyricEssence: '“良辰美景奈何天，赏心乐事谁家院！”',
                },
                {
                  moment: '“朝飞暮卷，云霞翠轩”——如画长句与檀板轻叩',
                  cue: '听檀板清脆的一声“板”如何像画卷折页般优雅切分绵长乐句，声腔与曲笛一唱一和，把烟波画船的江南春昼写得如梦似幻。',
                },
              ],
              referenceProductions: [
                {
                  performer: '张继青（江苏省昆剧院，“张三梦”传奇大师）',
                  year: '1980s–1990s',
                  note: '二十世纪最具代表性的南昆杜丽娘典范，行腔细腻如江南丝绸，情意深婉入骨。',
                },
                {
                  performer: '梅兰芳 & 俞振飞（1959 经典昆曲电影及录音）',
                  year: '1959',
                  note: '两位梨园泰斗合璧的传世绝唱，气度雍容华贵、吐字归韵堪称教科书级奇珍。',
                },
                {
                  performer: '青春版《牡丹亭》（白先勇制作，沈丰英、俞玖林主演）',
                  year: '2004',
                  note: '让当代年轻听众重新爱上昆曲的现象级制作，声画清雅、最易亲近入门。',
                },
              ],
            },
            searchQuery: '昆曲 牡丹亭 游园惊梦 皂罗袍 张继青 梅兰芳',
          },
        ],
      },
      {
        id: 'yan-cheng-yushan',
        name: '严澂（虞山琴派宗师）与明代琴家',
        originalName: 'Yan Cheng (Founder of the Yushan Guqin School)',
        lifespan: '1547 – 1625（明代常熟虞山）',
        locationId: 'c12-changshu',
        epithet: '以《松弦馆琴谱》确立“清微淡远”琴学至境的虞山雅士',
        bio: '明代内阁首辅严讷之子，却淡泊官场、隐居江苏常熟虞山脚下，广交琴友创立了明清声势最浩大的“虞山琴派”（熟派）。他于万历四十二年（1614 年）刊行《松弦馆琴谱》，大声疾呼摒弃明代流俗的“按词填曲”习气，回归纯粹器乐丝桐之美，正式树起影响后世四百年的“清、微、淡、远”四字琴学最高准则。',
        styleDNA: ['虞山琴派开宗', '清微淡远美学', '纯器乐琴曲复兴', '江南秋江意境'],
        mediaKey: 'composer-yushan-guqin',
        fallbackMotif: 'guqin',
        works: [
          {
            id: 'pingsha-luoyan',
            title: '《平沙落雁》',
            originalTitle: 'Wild Geese Descending on the Sandbank (Pingsha Luoyan)',
            yearLabel: '1634 年明末《古音正宗》首刊（后有五十余种清代传谱）',
            duration: '约 6–7 分钟',
            instrumentation: '七弦古琴独奏（正调）',
            entryLevel: 'beginner',
            moodTags: ['静谧', '秋江暮色', '闲适旷达', '雁影低回'],
            story:
              '如果要评选近四百年来中国人最偏爱、流传版本最多（逾五十种琴谱！）的一首古琴曲，答案无疑是《平沙落雁》。它最早现身于明代崇祯七年（1634 年）的《古音正宗》，历经明清易代与江南文人代代打磨，将一片苍茫秋江上的群雁起落写成了士大夫精神栖居的理想图景。它不像《广陵散》那般烈火烹油，也没有《潇湘水云》的惊涛裂岸，而是在暮色微凉的沙洲上，看几只鸿雁远远盘旋、轻声呼应、次第翩然落沙——那一刻尘世喧嚣尽数褪去，唯有天地辽阔与一颗彻底安顿下来的从容之心。',
            theoryHighlight: {
              concept: '拟声滑音“雁鸣”与散按泛三音的静谧层次',
              explanation:
                '《平沙落雁》最令人拍案叫绝的乐理巧思，是用极其简洁克制的五声宫调骨架，借左手细腻的「吟」「猱」与短促上滑「进复」，在古琴高音徽位上惟妙惟肖地勾画出群雁凌空盘旋时的清亮呼鸣——声音远听如雁叫，细品却全无做作写实，依然严守古琴「清微淡远」的抽象韵味；而曲首与曲尾沉稳宽阔的「散音」长鸣，则如同无边平沙与缓缓流淌的秋江水，稳稳托起整幅画卷。',
              glossaryRefs: ['guqin-three-tones', 'jianzipu', 'pentatonic-scale'],
            },
            listeningGuide: {
              mode: 'living-tradition',
              notationAndTransmission:
                '传世流派极繁（以清代《蕉庵琴谱》广陵派本、《琴学丛书》管派本、闽派及川派本最著），全凭「减字谱」传薪；因速度平缓、结构清朗，往往最能直白照见不同琴家截然不同的胸襟气象。',
              schoolComparisons: [
                {
                  schoolOrMaster: '张子谦（广陵派宗师，1950s–1980s 经典录音）',
                  character:
                    '跌宕潇洒、节奏极富吟咏弹性，左手走手音灵动老辣，被誉“张平沙”，满纸江南秋风的疏朗洒脱。',
                },
                {
                  schoolOrMaster: '管平湖（九嶷派融合闽派，1950s 录音）',
                  character:
                    '苍劲雄浑、气度高旷，沙洲显得格外辽阔苍茫，鸿雁并非柔弱盘旋而是健羽凌空、壮志千里。',
                },
                {
                  schoolOrMaster: '吴景略 / 林友仁（虞山吴派 / 广陵幽微派）',
                  character:
                    '清润细腻、极尽留白之妙，仿佛暮色四合时江面泛起的一层薄雾，最宜深夜独坐静听。',
                },
              ],
              aestheticAnchors: [
                {
                  dimension: '开篇如江天一色的散音与泛音（0:00–1:10）',
                  cue: '体会低沉散音铺展出的辽阔平沙，随即一串清冷泛音点出秋空高远、晚风初起的静谧时刻。',
                },
                {
                  dimension: '中段高徽位“群雁呼应”的灵动滑音',
                  cue: '留意中后段频频在高音区出现的短促回旋滑音与轻重对答——一高一低、一远一近，宛如头雁引领群雁盘旋寻找落脚沙洲。',
                },
              ],
              referenceMasters: [
                {
                  performer: '张子谦（广陵派丝弦古琴）',
                  year: '1950s–1960s',
                  note: '“张平沙”传世绝响，节奏如风行水上、跌宕自然，是最能听懂中国古琴“韵味”的入门圣品。',
                },
                {
                  performer: '管平湖（丝弦古琴）',
                  year: '1950s',
                  note: '苍茫大气、铁骨松风，赋予这首秋江名曲难得一见的开阔史诗感。',
                },
              ],
            },
            searchQuery: '张子谦 管平湖 古琴 平沙落雁 广陵派',
          },
        ],
      },
      {
        id: 'ming-guqin-masters',
        name: '明清琴坛经典传人（《杏庄太音续谱》一脉）',
        originalName: 'Ming Dynasty Guqin Masters (Xingzhuang Taiyin Xupu Lineage)',
        lifespan: '16 世纪中叶（明嘉靖至清代江南琴坛）',
        locationId: 'c12-changshu',
        epithet: '将青山笑谈与世事沧桑收入七弦对话的明代隐逸琴师',
        bio: '明嘉靖三十九年（1560 年），江南琴家萧鸾编纂《杏庄太音续谱》，首次将流传于吴越山林间的经典对答琴曲《渔樵问答》刊刻问世。此后经清代《琴学入门》等名谱历代润泽，这批隐于江南青山绿水间的无名琴师，用七根丝弦为中国文人谱出了最潇洒自在的隐逸精神肖像。',
        styleDNA: ['明代江南写意', '音区角色对答', '山水隐逸哲学', '清越跌宕'],
        mediaKey: 'composer-ming-guqin',
        fallbackMotif: 'guqin',
        works: [
          {
            id: 'yuqiao-wenda',
            title: '《渔樵问答》',
            originalTitle: 'Dialogue Between the Fisherman and the Woodcutter (Yuqiao Wenda)',
            yearLabel: '1560 年明《杏庄太音续谱》首刊 / 清《琴学入门》通行定本',
            duration: '约 7–8 分钟',
            instrumentation: '七弦古琴独奏（正调）',
            entryLevel: 'beginner',
            moodTags: ['洒脱', '幽默豁达', '山水笑谈', '古今兴废'],
            story:
              '青山绿水间，夕阳斜照渡口，一位摇橹归来的老渔夫偶遇肩挑柴担的樵夫，两人席地而坐，把酒闲聊起历代帝王将相的兴衰成败——聊到动情处哈哈大笑：“是非成败转头空，青山依旧在，几度夕阳红！”这首首见于明代 1560 年的《渔樵问答》，是古琴曲中罕见地充满鲜活“戏剧对话感”与生活烟火气的杰作。它绝不故作深沉苦闷，而是借着琴弦一问一答的机智幽默，唱出了中国文人面对滚滚红尘最洒脱通透的生命智慧。',
            theoryHighlight: {
              concept: '高低音区“人物对答”与滚拂拟态（伐木与摇橹）',
              explanation:
                '作曲者巧妙利用古琴宽广的音域和「散、按、泛」音色差异扮演两位老友：用高音区轻快灵动的「按音」大跳模仿发问者的清亮语气，再以低音区浑厚稳重的「散音」与下滑吟猱作从容应答，一高一低、一急一缓，活脱脱一段有声的青山清谈！中后段更以清脆有力的“泼剌”与连续滑音摹写樵夫斧斤伐木“丁丁”回谷、渔夫摇橹“咿呀”破浪的鲜活声景，随后又在洒脱笑声中悠然归于山水宁静。',
              glossaryRefs: ['guqin-three-tones', 'jianzipu', 'pentatonic-scale'],
            },
            listeningGuide: {
              mode: 'living-tradition',
              notationAndTransmission:
                '现今最流行的是清代《琴学入门》传本（脱胎于明代《杏庄太音续谱》），结构紧凑、旋律朗朗上口，历代虞山吴派、广陵派与川派大师均留有极具个人魅力的打谱演绎。',
              schoolComparisons: [
                {
                  schoolOrMaster: '吴景略（虞山吴派宗师，1950s–1960s 录音）',
                  character:
                    '清越飞扬、神采奕奕，问答语气鲜活得仿佛两位老友就在眼前眉飞色舞地推杯换盏，被公认为二十世纪《渔樵》最高标杆。',
                },
                {
                  schoolOrMaster: '李祥霆 / 龚一（当代名家演绎）',
                  character:
                    '节奏明晰矫健、音色光亮饱满，中段伐木与摇橹的写意张力极具画面感，非常利于初听者迅速爱上古琴。',
                },
              ],
              aestheticAnchors: [
                {
                  dimension: '辨认“问句上扬”与“答句沉落”的对话感',
                  cue: '从第二段开始，仔细听乐句如何频繁在高徽位轻轻上挑抛出一个“问号”，随即由低沉浑厚的散音笑呵呵地接住作答。',
                },
                {
                  dimension: '中后段“斧声丁丁”与“江上放歌”的高潮',
                  cue: '乐曲陡然加速跃动，右手大力扫拂叠加大跨度滑音，仿佛山谷斧鸣与渔翁放声高歌回荡青山，随后骤然收束为轻舟远去的闲适余韵。',
                },
              ],
              referenceMasters: [
                {
                  performer: '吴景略（古琴独奏）',
                  year: '1950s–1960s',
                  note: '洒脱飘逸、活灵活现，堪称听懂中国古琴“清趣与幽默”的最佳入门典范。',
                },
                {
                  performer: '龚一（古琴独奏）',
                  year: '1990s',
                  note: '线条清透规整，层次分明，录音音质极佳。',
                },
              ],
            },
            searchQuery: '吴景略 龚一 古琴 渔樵问答',
          },
        ],
      },
      {
        id: 'zhu-zaiyu',
        name: '朱载堉',
        originalName: 'Zhu Zaiyu (Prince of Zheng)',
        lifespan: '1536 – 1611（明代怀庆府河内，今河南沁阳）',
        locationId: 'c12-suzhou',
        epithet: '独居土室十九年、以算盘开出十二平均律的世界律学巨匠',
        bio: '明仁宗朱高炽六世孙、郑藩世子。十四岁时因父亲遭诬陷蒙冤下狱，少年朱载堉愤然离开王府，在宫门外自筑简陋土室席藁独居整整十九载！他把悲愤全部倾注进天文、历法、数学与乐律研究，后来更主动辞让世袭亲王爵位，潜心写下洋洋百万字的《乐学全书》，于 1584 年在人类历史上首次以严密数学公式完整创立了“十二平均律”（新法密率）。',
        styleDNA: ['十二平均律世界第一人', '新法密率 25 位精度', '八十一档珠算开方', '旋宫转调终极解'],
        mediaKey: 'composer-zhu-zaiyu',
        fallbackMotif: 'scroll',
        works: [
          {
            id: 'zhu-zaiyu-new-tuning-xuangong',
            title: '《律学新说》“新法密率”十二平均律与旋宫古曲示例',
            originalTitle: 'A New Account of the Science of the Pitch-Pipes (Equal Temperament & Xuan-Gong Studies)',
            yearLabel: '1584 年《律学新说》成书 / 1606 年《乐学全书》刊行 / 当代律学音响复原',
            duration: '约 5–8 分钟（视《旋宫合乐谱》与明代《瑟谱》重构段落而定）',
            instrumentation: '均准测音弦器、十二平均律复原编钟/律管，及明代雅乐瑟、古琴、箫、人声弦歌实验编制',
            entryLevel: 'deep',
            moodTags: ['理性之光', '科学奇观', '旋宫自由', '明代雅乐'],
            story:
              '自春秋《管子》和古希腊毕达哥拉斯以来，东西方音乐家被同一道数学魔咒困住了整整两千年：用纯五度生律（三分损益法）连续推演十二次，第十三个音永远比原本的八度高出一小截（最大音差），导致乐器一旦大幅度转调就会立刻走音刺耳！1584 年，隐居土室苦算十九年的明朝皇族科学家朱载堉，竟用一把特制的八十一档巨型珠算盘，连续开平方再开立方，硬生生算出了“2 的 12 次方根”精确到小数点后二十五位的惊天数字！他亲手制作出“均准”定音弦器和竹律管，在《乐学全书》中附上了可任意十二调无缝轮转的《旋宫合乐谱》与《瑟谱》。遗憾的是僵化的明廷礼部把他的伟大发明束之高阁，反倒经传教士东学西渐启迪了欧洲，最终在一百多年后照亮了巴赫的《平均律钢琴曲集》！',
            theoryHighlight: {
              concept: '“新法密率”十二平均律与无缝十二调“旋宫转调”',
              explanation:
                '朱载堉的「十二平均律」（新法密率）放弃了对单个纯五度（3:2）的执念，将八度（2:1）精确均分为十二个等比半音（每升一半音，管长/弦长除以 2 的 12 次方根，约 1.059463094359...）。如此一来，每个纯五度仅比绝对纯律微微压缩了区区 2 音分（人耳几乎无觉），却换来了人类音乐史上最梦寐以求的自由——十二个调性彻底平等，乐曲可以在黄钟、大吕、太簇直至应钟十二律间任意「旋宫转调」而永不走音！',
              glossaryRefs: ['equal-temperament', 'sanfen-sunyi', 'xuangong-zhuandiao'],
            },
            listeningGuide: {
              mode: 'reconstruction',
              sourceArtifact:
                '明万历年间朱载堉《律学新说》（1584）、《律吕精义》（1596）及《乐学全书》所载《旋宫合乐谱》《瑟谱》雅乐诗经弦歌与六代小舞谱；原谱多为律学理论与礼乐教化示范谱，明代宫廷并未真正投入日常演出。',
              reconstructionNote:
                '朱载堉流传下来的不是抒情剧场名曲，而是具有世界科学史意义的“律学实证与明代礼乐复原谱”。当代聆听可分为两条极有意思的路径：一是律学实验室按《律学新说》尺寸复原均准与律管进行的“十二调无缝旋宫对比实测”，二是当代古乐团据《瑟谱》复原的端严明代弦歌。',
              competingEditions: [
                {
                  scholarOrPerformer: '戴念祖 / 陈应时 / 河南沁阳朱载堉纪念馆声学复原实验',
                  approach:
                    '严格依照朱载堉《律吕精义》记载的异径管律（考虑管口校正）与均准弦长比例，对比实测三分损益律与新法密率在连续旋宫转调时的听觉差异。',
                  sonicCharacter:
                    '清澈直观、科学感极强，能亲耳听见古老律制在转到远关系调时的“狼音跑调”如何在朱载堉平均律下奇迹般化为顺滑和谐。',
                },
                {
                  scholarOrPerformer: '当代明代雅乐重构演出（《乐学全书·瑟谱》诗经弦歌与小舞配乐）',
                  approach:
                    '依照朱载堉亲手记述的二十五弦瑟谱与歌诗节奏，配以箫、笛、编磬与古雅吟唱，重建他理想中“端庄中正、八音谐和”的明代礼乐。',
                  sonicCharacter:
                    '古朴简淡、一字一音、雍容肃穆，与江南昆曲的婉转缠绵形成强烈的“庙堂理性 vs 园林至情”时代对照。',
                },
              ],
              crossVersionAnchors: [
                {
                  focus: '对比聆听“三分损益律”与“新法密率”旋宫转调',
                  cue: '借助本图鉴的律制互动图谱或实测录音，听相同旋律在十二个半音调上依次移调循环——感受朱载堉平均律如何令八度终点完美闭合。',
                },
                {
                  focus: '体味《瑟谱》雅乐的庄重中正呼吸',
                  cue: '欣赏明代雅乐重构版时，聆听二十五弦大瑟与人声缓慢稳重的齐步前行，体会一位明朝皇族科学家试图以数学重塑天地秩序的赤诚理想。',
                },
              ],
              anchoredRecommendation: {
                edition: '朱载堉《律学新说》十二平均律声学对比演示 + 《乐学全书·瑟谱》明代雅乐复原选段',
                searchTip:
                  '搜索 "朱载堉 十二平均律 旋宫 演示" 与 "朱载堉 瑟谱 明代雅乐 复原"，结合本图鉴的律制对比图直观体验这一领先世界百年的科学奇迹。',
              },
            },
            searchQuery: '朱载堉 十二平均律 律学新说 瑟谱 旋宫',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // c13: 莫卧儿与南印·印度斯坦与卡纳提克古典定型
  // =========================================================================
  {
    id: 'c13',
    eraId: 'era-03',
    title: '莫卧儿与南印·印度斯坦与卡纳提克古典定型',
    subtitle: '阿克巴宫廷的唤雨拉格，南印圣歌与十六拍宇宙圆环',
    regionLabel: '莫卧儿北印与南印毗奢耶那伽罗 · 阿格拉与德里 / 卡纳塔克',
    regionGroup: 'south-asia',
    periodLabel: '1484 – 1605',
    locations: [
      {
        id: 'c13-agra-delhi',
        name: '阿格拉与德里（莫卧儿帝国）',
        nameEn: 'Agra & Delhi (Mughal Empire)',
        coordinates: [78.01, 27.18],
        role: '阿克巴大帝宫廷“九宝”乐圣坦森与北印度兴都斯坦古典定型中心',
        primary: true,
      },
      {
        id: 'c13-vijayanagara',
        name: '维查耶纳伽罗与卡纳塔克（南印度）',
        nameEn: 'Vijayanagara & Karnataka (South India)',
        coordinates: [76.46, 15.33],
        role: '“卡纳提克之父”普兰达拉·达萨确立南印度古典教学与圣歌体系之地',
      },
    ],
    multiLocationNote:
      '16 世纪是印度古典音乐最壮观的“南北双峰分流定型”时代：在北方莫卧儿帝国阿格拉与德里的红砂岩宫殿里，印度教古老吠陀吟诵与波斯—中亚宫廷审美深度交融，由阿克巴大帝御前乐圣坦森铸就了深沉冥想、即兴辽阔的“兴都斯坦（Hindustani）”古典体系；而千里之外未受波斯风潮强烈冲击的南方毗奢耶那伽罗帝国，则由“卡纳提克之父”普兰达拉·达萨系统规范了音阶教法与虔诚圣歌，奠定了以精密节奏与炽热神性著称的“卡纳提克（Carnatic）”古典正脉。',
    historicalNarrative:
      '1562 年，当莫卧儿雄主阿克巴大帝派使节翻山越岭把传奇歌手坦森请入阿格拉宫廷时，印度古典音乐迎来了一个神话般的黎明。坦森不仅被尊为阿克巴宫廷“九大瑰宝（Navaratnas）”之一，更在民间传说里拥有驱动天地元素的神力——唱起火神拉格时殿内灯油竟自行燃起，唱起雨季拉格时旱季长空骤然乌云翻滚、甘霖倾盆！剥去神话外衣，坦森真正的历史伟业在于打破宗教壁垒，将古老庄严的印度教德鲁帕德（Dhrupad）声乐与波斯宫廷细腻优雅的器乐装饰熔为一炉，亲手创制出《Darbari Kanada》《Miyan ki Malhar》等至今响彻全球音乐厅的传世拉格。\n\n几乎就在同一个百年里，印度南方的卡纳塔克大地上，一位曾坐拥万贯家财、以吝啬闻名的富商斯里尼瓦萨·纳亚卡在一次神启中顿悟，散尽全部金银珠宝，手持坦布拉琴与小铜钹化身为云游歌者——他便是后来被尊为“卡纳提克音乐之父”的普兰达拉·达萨。他不仅谱写出数以万计直击人心的卡纳达语虔诚圣歌，更天才地创立了一套科学循序的音阶与装饰音阶梯教程，整整五百年后，今天全印度乃至全世界每一位学习南印度古典音乐的孩童，开口唱的第一句练习曲依然出自普兰达拉·达萨之手！',
    culturalSoil:
      '莫卧儿阿克巴大帝倡导宗教宽容与波斯—印度文化合流，孕育出宫廷“加拉纳（Gharana）”师徒家族传承制；南方毗奢耶那伽罗则浸润在“巴克提（Bhakti）”虔诚爱神运动之中，让音乐成为凡人与神明倾心对话的直接桥梁。',
    signatureInstruments: [
      '坦布拉琴（Tanpura，持续低音嗡鸣琴）',
      '鲁德拉维纳琴与西塔琴（Sitar）',
      '萨罗德琴（Sarod）与班苏里竹笛',
      '帕卡瓦吉双面鼓与塔布拉鼓（Tabla）',
      '姆里丹加姆南印双面鼓（Mridangam）',
    ],
    theorySpotlight: {
      title: 'Alap 散板冥想、Raga 情绪时辰与 Tala 十六拍圆环',
      subtitle: '为什么印度古典音乐不靠和弦变幻，却能让整座音乐厅在四十分钟里陷入催眠狂喜？',
      intuitiveAnalogy:
        '西方交响曲像一部跌宕起伏的直线电影，而印度古典音乐则像在深山里静静凝视一朵莲花从午夜花苞缓缓绽放到烈日盛开：整场演奏背后永远铺着一层像宇宙心跳般永不换调的坦布拉琴持续嗡鸣（Drone），「拉格（Raga）」规定了这朵花的颜色、香气与开放时辰，而「塔拉（Tala）」则是一个首尾相接的十六拍圆环——无论鼓手与琴手在圆环中即兴兜出多么惊心动魄的数学迷宫，最终都必须精准无误地在第一拍“Sam（交汇点）”处同时击掌重逢！',
      coreMechanics:
        '「拉格（Raga，梵语意为“染色心境之物”）」远不止七声音阶，它精确规定了上行与下行的不同音列、核心主导音（Vadi）、二十二个细微「什鲁蒂（Shruti）」微音程滑颤（Meend / Gamaka）以及对应的昼夜时辰与季节情感「味（Rasa）」。一次完整的北印度拉格演绎宛如宇宙演化：先以完全无鼓、无拍子的散板冥想 Alap 逐音唤醒神性，继而转入隐现脉冲的 Jor 与疾速拨弦 Jhala，最后塔布拉鼓切入周期性节奏圆环 「塔拉（Tala）」（最著名的是 4+4+4+4 构成的十六拍 Teentaal），在速度层层倍增的即兴交锋中直抵出神入化的狂喜。',
      listeningTakeaway:
        '听印度古典音乐千万别急着等高潮！先在 Alap 里放空呼吸，感受坦布拉琴恒定嗡鸣上方每一个音符如何像水墨般滑行微颤；等塔布拉鼓入场后，试着在心里默数 16 拍圆环，捕捉乐手在每轮“第 1 拍（Sam）”精准重逢时全场观众情不自禁发出的惊叹！',
      glossaryRefs: ['raga', 'tala', 'shruti', 'rasa'],
      diagramId: 'raga-tala-cycle',
    },
    mediaKey: 'cluster-c13',
    fallbackMotif: 'lute',
    composers: [
      {
        id: 'mian-tansen',
        name: '宫廷乐圣坦森',
        originalName: 'Mian Tansen (Ramtanu Pandey)',
        lifespan: '约 1500 – 1586（瓜廖尔与莫卧儿阿格拉宫廷）',
        locationId: 'c13-agra-delhi',
        epithet: '以嗓音唤雨点灯、奠定北印度兴都斯坦古典基石的乐圣',
        bio: '原名拉姆塔努，早年师从隐士圣人斯瓦米·哈里达斯研习古老德鲁帕德声乐，后被莫卧儿阿克巴大帝盛礼延揽为宫廷首席乐师，赐尊号“米安（Mian，大师）”。北印度几乎所有伟大的古典器乐与声乐流派（Senia Gharana）都以追认坦森为始祖为最高荣耀；他创制的数十个拉格四百余年来经久不衰，是南亚音乐史上地位堪比巴赫的宗师丰碑。',
        styleDNA: ['德鲁帕德庄严古风', '深夜帝王拉格', '唤雨季风传奇', '微音程沉缓滑颤'],
        mediaKey: 'composer-tansen',
        fallbackMotif: 'lute',
        works: [
          {
            id: 'raga-darbari-kanada',
            title: '深夜帝王拉格《Raga Darbari Kanada》',
            originalTitle: 'Raga Darbari Kanada (Midnight Court Raga)',
            yearLabel: '16 世纪坦森创制于阿克巴宫廷（活态传承至今）',
            duration: '约 18–35 分钟（单场 Alap 与 Gat 精选约 12–20 分钟）',
            instrumentation: '北印度古典声乐（Khyal / Dhrupad）或萨罗德琴、西塔琴独奏，配坦布拉琴与塔布拉鼓',
            entryLevel: 'intermediate',
            moodTags: ['威严', '深沉幽思', '午夜宫廷', '沉雄催眠'],
            story:
              '“Darbari”在波斯语与印地语中正是“帝王朝堂”之意。相传 16 世纪莫卧儿阿克巴大帝结束繁重朝政、深夜疲惫独坐于阿格拉红堡大理石露台时，唯有乐圣坦森低沉吟唱起这支《Raga Darbari Kanada》，方能令帝王紧绷的心神彻底沉静。与许多灵动轻盈的拉格截然不同，Darbari Kanada 是公认的“拉格之王”——它拒绝一切轻佻炫技，始终在深邃宽厚的低音区缓缓踱步，连最细微的音程震颤都带着大理石宫殿深夜烛火般的厚重威仪，至今仍是检验一位印度古典大师精神定力的终极试金石。',
            theoryHighlight: {
              concept: '“安多兰（Andolan）”沉缓微音程摇荡与低音区威仪',
              explanation:
                'Raga Darbari Kanada 的灵魂标志，是它那极度缓慢、深沉如钟摆摇荡的微音程颤动——称为“Andolan”（绝非西方歌剧快速颤音），专门施加在极低沉的降三音（Ati-Komal Gandhar）与降六音（Komal Dhaivat）之上！这两个音借助「什鲁蒂（Shruti）」微音程被压得比标准小调略低一丝，散发出庄严、孤寂而充满敬畏感的「味（Rasa：Gambhirya / Karuna）」，且规定只能在午夜深更奏响。',
              glossaryRefs: ['raga', 'shruti', 'rasa', 'tala'],
            },
            listeningGuide: {
              mode: 'modal-improvisation',
              modalFramework:
                'Raga Darbari Kanada（属 Asavari 音阶族，含降三、降六、降七音，以曲折沉重的下行标志乐句“g-m-R-S”闻名；专属深夜时辰）。',
              rhythmicCycle:
                '声乐传统常以长达 12 拍的极慢板 Ektaal 或 16 拍慢板 Teentaal 展开（有时一拍竟可长达数秒！），器乐版则在漫长深邃的 Alap 后稳步步入中慢板 Gat。',
              improvisationArc: [
                {
                  stage: '深渊苏醒：低音区 Alap 冥想',
                  description:
                    '在坦布拉琴恒定嗡鸣上，歌者或琴手不急于攀高，而是潜入极低音域，像雕塑家般缓慢摩挲着降三音与降六音上厚重的微音程摇荡（Andolan）。',
                },
                {
                  stage: '慢板入拍（Vilambit Khyal / Masitkhani Gat）',
                  description:
                    '塔布拉鼓低沉入场，旋律像披着天鹅绒长袍的夜巡仪仗般庄严缓行，每次绕过悠长的 12 拍或 16 拍周期稳稳扣回第一拍 Sam。',
                },
                {
                  stage: '中快板沉稳辉光（Drut）',
                  description:
                    '即便进入后半段加速即兴（Taan），真正的 Darbari 大师也绝不流于轻浮疾跑，始终保持着帝王宫廷般稳如泰山的深沉气度。',
                },
              ],
              anchoredRecordings: [
                {
                  performer: '乌斯塔德·阿米尔·汗（Ustad Amir Khan，印多尔派声乐至尊）',
                  albumOrConcert: '《Raga Darbari Kanada》（经典 1960s 独唱实况）',
                  year: '1960s',
                  cue: '印度乐坛公认不可逾越的灵魂神品！他如大提琴般深沉浑厚的男低音与极慢板呼吸，堪称把莫卧儿午夜宫廷直接搬到了你耳边。',
                },
                {
                  performer: '乌斯塔德·阿里·阿克巴·汗（Ustad Ali Akbar Khan，萨罗德琴大师）',
                  albumOrConcert: '《Signature Series / Morning & Evening Ragas》',
                  year: '1960s–1990s',
                  cue: '无品金属指板的萨罗德琴发出深邃苍凉的滑音，把 Darbari 的低音滑颤呈现得如丝绒般令人沉醉。',
                },
              ],
            },
            searchQuery: 'Raga Darbari Kanada Ustad Amir Khan Ali Akbar Khan',
          },
          {
            id: 'raga-miyan-ki-malhar',
            title: '雨季祈雨拉格《Raga Miyan ki Malhar》',
            originalTitle: 'Raga Miyan ki Malhar (Monsoon Raga)',
            yearLabel: '16 世纪坦森创制（“米安的马尔哈尔”）',
            duration: '约 15–25 分钟',
            instrumentation: '古典声乐、印度唢呐（Shehnai）、班苏里竹笛（Bansuri）或西塔琴，配塔布拉鼓与坦布拉琴',
            entryLevel: 'beginner',
            moodTags: ['雷霆暴雨', '炽热期盼', '季风狂喜', '天人感应'],
            story:
              '这大概是世界音乐史上最惊心动魄的一则“声波魔法”传说：嫉妒坦森的莫卧儿奸臣怂恿阿克巴大帝命坦森演唱失传已久的火神拉格《Raga Deepak》。坦森明知唱响此曲不仅会让大殿油灯自燃，更会令歌者自身经脉焚毁，却无法抗旨——他只能暗中教会女儿萨拉斯瓦蒂演唱自己独创的雨季拉格《Miyan ki Malhar》。当坦森高歌至烈焰腾空、浑身滚烫濒死之际，庭院外的女儿及时放声唱响《Miyan ki Malhar》，霎时间干涸的阿格拉上空乌云蔽日、惊雷劈空、倾盆暴雨浇熄烈火救了父亲一命！四百多年来，每当六月酷暑结束、印度洋季风卷着滚滚黑云扑向次大陆时，全印度的音乐会都会奏响这支属于雷电与甘霖的传奇拉格。',
            theoryHighlight: {
              concept: '“双七音紧贴滑行”与雷鸣般的大跨度滑音（Meend）',
              explanation:
                '坦森在这支名为“米安（坦森尊号）的雨季拉格”中埋入了一个极其绝妙的声学写意装置：它同时保留了降七音（Komal Ni）与还原七音（Shuddha Ni），并在招牌动机里让两个只差半音的七音彼此紧咬、剧烈拉扯（n-D-N-S），配以从低音区猛然向上甩出的宏大滑音（Meend）和沉重连滚的「伽玛卡（Gamaka）」震音——闭眼一听，那正是热带季风前夕低沉滚动的闷雷、闪电撕裂乌云的寒光，以及第一波豆大雨点砸落滚烫土地的狂喜！',
              glossaryRefs: ['raga', 'shruti', 'rasa', 'tala'],
            },
            listeningGuide: {
              mode: 'modal-improvisation',
              modalFramework:
                'Raga Miyan ki Malhar（雨季拉格家族之王；特征为招牌四度滑行“m-R-P”与双七音颤动“n-D-N-S”，全天候可在季风雨季奏响）。',
              rhythmicCycle:
                '由气象万千的自由散板 Alap 启幕，随即切入 16 拍 Teentaal 或 12 拍 Ektaal，塔布拉鼓的强力低音鼓（Bayan）以滑压鼓面模拟阵阵滚雷。',
              improvisationArc: [
                {
                  stage: '黑云压城：深沉湿润的 Alap 起兴',
                  description:
                    '乐声从低音区潮湿凝重地盘旋升起，借着标志性的滑音跳跃“Ma → Re → Pa”铺开干热大地翘首盼雨的巨大张力。',
                },
                {
                  stage: '电闪雷鸣：双七音碰撞与中板入拍',
                  description:
                    '塔布拉鼓低沉的滚雷声切入，独奏者在降七音与还原七音间疾速摩擦，宛如闪电划破墨黑云层、狂风卷动树梢。',
                },
                {
                  stage: '倾盆甘霖：快板 Jhala / Drut 生命狂欢',
                  description:
                    '速度层层倍增，密集清脆的拨弦或笛音倾泻如骤雨瀑布，把历经酷暑后迎来季风甘霖的万众欢腾推向顶峰。',
                },
              ],
              anchoredRecordings: [
                {
                  performer: '乌斯塔德·比斯米拉·汗（Ustad Bismillah Khan，印度国宝级唢呐 Shehnai 大师）',
                  albumOrConcert: '《Raga Miyan ki Malhar》（经典录音）',
                  year: '1960s–1970s',
                  cue: '双簧谢奈管高亢炽热而又饱含穿透力的音色，听来宛如真的撕开了季风铅云、唤来漫天甘霖！',
                },
                {
                  performer: '潘迪特·比姆森·乔希（Pandit Bhimsen Joshi，声乐巨匠）/ 哈里普拉萨德·乔拉西亚（竹笛）',
                  albumOrConcert: '《Monsoon Ragas / Raga Miyan ki Malhar》',
                  year: '1970s–1990s',
                  cue: '比姆森·乔希雷霆万钧的嗓音震颤令人血脉偾张；乔拉西亚的竹笛版则透出雨后青翠竹林的清透生机。',
                },
              ],
            },
            searchQuery: 'Raga Miyan ki Malhar Bismillah Khan Bhimsen Joshi Hariprasad Chaurasia',
          },
        ],
      },
      {
        id: 'hindustani-evening-tradition',
        name: '兴都斯坦傍晚拉格传统（西塔琴与塔布拉乐派）',
        originalName: 'Hindustani Classical Sitar & Tabla Lineage (Senia Maihar & Imdadkhani)',
        lifespan: '16 世纪坦森一脉延绵至今',
        locationId: 'c13-agra-delhi',
        epithet: '以共鸣银弦与手掌雷鸣向世界敞开印度古典之门的暮色乐师',
        bio: '承袭莫卧儿宫廷坦森血脉（Senia Gharana），北印度古典器乐在近世以长颈多共鸣弦的“西塔琴（Sitar）”与成对木皮手鼓“塔布拉（Tabla）”为核心，孕育出迈哈尔派（拉维·香卡、尼基尔·班纳吉）与伊姆达德汗派（维拉亚特·汗）等光芒万丈的大师世家，把莫卧儿傍晚的清辉洒向全球音乐厅。',
        styleDNA: ['西塔琴泛音共鸣', '塔布拉十六拍对话', 'Alap-Jor-Jhala-Gat', '暮色吉祥祥和'],
        mediaKey: 'composer-hindustani-sitar',
        fallbackMotif: 'lute',
        works: [
          {
            id: 'raga-yaman',
            title: '傍晚拉格《Raga Yaman》（西塔琴与塔布拉演绎）',
            originalTitle: 'Raga Yaman (Evening Raga for Sitar & Tabla)',
            yearLabel: '北印度古典核心母调（16 世纪成熟，活态即兴传承）',
            duration: '约 20–45 分钟（精选单场实况约 15–25 分钟）',
            instrumentation: '西塔琴（Sitar，带十余根自动共振的共鸣弦）、塔布拉鼓（Tabla）与坦布拉持续低音琴',
            entryLevel: 'beginner',
            moodTags: ['祥和', '清澈光辉', '暮色初灯', '层层沸腾'],
            story:
              '如果你此前从未听过一场完整的印度古典音乐会，那么《Raga Yaman》就是全宇宙最温柔、最璀璨的入门之门！在北印度，几乎每一位初学声乐或西塔琴的学徒上的第一堂课就是它，而大型音乐会也最爱在傍晚华灯初上之时以它祈福开篇。传说它诞生于印度传统与波斯音乐家阿米尔·库斯鲁及莫卧儿乐师的深情交汇——当夕阳把阿格拉河面染成琥珀金，西塔琴拨出那枚无比通透的升四音，仿佛一阵带着茉莉花香的晚风拂过心头，令一切焦躁瞬间化为宁静的欢喜。',
            theoryHighlight: {
              concept: '“升四音（Tivra Ma）”利底亚光辉与四步完整演化架构',
              explanation:
                'Raga Yaman 归属 Kalyan 音阶族，最迷人的秘密在于第四级音比普通大调升高半音（Tivra Ma，类似西方「教会调式」里最具飞升光彩的利底亚调式），赋予全曲如晚霞浮云般的清澈、祥和与超脱「味（Rasa：Shanta / Bhakti）」。它是体会北印度古典标准四步曲式 Alap（散板冥想）→ Jor（无鼓脉冲觉醒）→ Jhala（疾速共鸣弦扫击）→ Gat（塔布拉切入十六拍 Teentaal 竞奏） 最清澈直观的听觉教科书！',
              glossaryRefs: ['raga', 'tala', 'shruti', 'rasa'],
            },
            listeningGuide: {
              mode: 'modal-improvisation',
              modalFramework:
                'Raga Yaman（全还原大调音阶唯独升第四音：S R G M♯ P D N S’，通常刻意避开直直从主音 Sa 起步，而是优雅地从低七音 Ni 滑入，尽显暮色柔情）。',
              rhythmicCycle:
                '后半段 Gat 几乎必定采用最经典的十六拍圆环 Teentaal（4+4+4+4：重拍在第 1 拍 Sam、第 5、13 拍，第 9 拍为轻空拍 Khali），由慢板（Vilambit）推进至令人目眩的极快板（Drut）。',
              improvisationArc: [
                {
                  stage: '第一幕 Alap & Jor（无鼓散板到脉动苏醒）',
                  description:
                    '西塔琴独自在坦布拉琴嗡鸣之上横向拉扯琴弦做出不可思议的弯音（Meend），逐一展露 Yaman 清澈明亮的升四音光晕，随后在 Jor 中浮现稳定心跳。',
                },
                {
                  stage: '第二幕 Gat 切入与塔布拉鼓对话（Teentaal 16 拍圆环）',
                  description:
                    '塔布拉鼓灵巧清脆的手指拍击突然加入！西塔琴与塔布拉开始“你追我赶（Sawal-Jawab 问答竞奏）”——琴手弹出一串复杂切分，鼓手立刻用两面小鼓一字不差地模仿回击！',
                },
                {
                  stage: '第三幕 快板 Jhala 与“三叠终止（Tihai）”狂欢',
                  description:
                    '速度翻倍疾驰，西塔琴高频拨击金属高音共鸣弦如星雨倾泻，最后琴鼓双方连续重复三次高难度数学切分乐句（Tihai），恰好严丝合缝地同时砸回第 1 拍 Sam，引爆全场掌声！',
                },
              ],
              anchoredRecordings: [
                {
                  performer: '拉维·香卡（Ravi Shankar，西塔琴）& 阿拉·拉卡（Alla Rakha，塔布拉）',
                  albumOrConcert: '《Raga Yaman》（1960s/1970s 经典录音及音乐会实况）',
                  year: '1968–1974',
                  cue: '两位把印度古典带向全世界的黄金搭档！阿拉·拉卡的十六拍塔布拉鼓神乎其技，两人问答互动充满幽默与火花。',
                },
                {
                  performer: '尼基尔·班纳吉（Nikhil Banerjee，西塔琴大师）',
                  albumOrConcert: '《Raga Yaman / Live in Berkeley》',
                  year: '1980s',
                  cue: '如果说拉维·香卡如烈日辉煌，尼基尔·班纳吉则如秋夜冷月——他的 Alap 冥想深邃得令人几乎忘却尘世时间。',
                },
              ],
            },
            searchQuery: 'Raga Yaman Ravi Shankar Alla Rakha Nikhil Banerjee Sitar',
          },
        ],
      },
      {
        id: 'purandara-dasa',
        name: '普兰达拉·达萨',
        originalName: 'Purandara Dasa',
        lifespan: '1484 – 1564（南印度卡纳塔克与毗奢耶那伽罗帝国）',
        locationId: 'c13-vijayanagara',
        epithet: '散尽千金化为云游歌圣的“卡纳提克古典音乐之父”',
        bio: '本名斯里尼瓦萨·纳亚卡，早年是南印度卡纳塔克富甲一方且以守财奴闻名的珠宝典当商。中年因一桩神奇的鼻环神迹大彻大悟，毅然将万贯家财尽数施舍穷人，携妻儿身披粗布行吟南印大地。他以质朴动人的卡纳达语写下传世圣歌，更一手建立了延续至今五百年的卡纳提克古典音乐系统教学体系（以 Mayamalavagowla 音阶为初阶蓝本），被尊为“卡纳提克音乐之父（Karnataka Sangeeta Pitamaha）”。',
        styleDNA: ['卡纳提克之父', '虔诚巴克提圣歌', '系统音阶教法奠基', '明朗灵动节拍'],
        mediaKey: 'composer-purandara-dasa',
        fallbackMotif: 'scroll',
        works: [
          {
            id: 'bhagyada-lakshmi-baramma',
            title: '卡纳提克古圣歌《吉祥女神降临》（Bhagyada Lakshmi Baramma）',
            originalTitle: 'Bhagyada Lakshmi Baramma (Carnatic Devarnama / Kriti Precursor)',
            yearLabel: '16 世纪前半叶创作（卡纳达语圣歌，活态传唱五百年）',
            duration: '约 4–7 分钟',
            instrumentation: '南印度古典人声、小提琴（近世融入的卡纳提克随腔乐器）、维纳琴、姆里丹加姆双面鼓与坦布拉琴',
            entryLevel: 'beginner',
            moodTags: ['吉祥明媚', '虔诚喜悦', '脚铃轻摇', '南印清风'],
            story:
              '这首在南印度家喻户晓、逢年过节必唱的祈福古圣歌，出自散尽家财后反而活得无比富足的普兰达拉·达萨之手！歌词温柔而充满人间烟火气：“赐福的吉祥女神拉克什米啊，请款步走进我们的家门吧！脚踝上的金铃叮当作响，迈着轻柔的小碎步，像搅动牛油般带来甘甜与平安……”五百年来，这首朴素动人的卡纳达语圣歌（Devarnama）不仅为后来南印“音乐三圣”的圣歌体裁（Kriti）铺平了道路，更成了跨越印度南北两派的奇缘桥梁——连北印度兴都斯坦声乐巨匠比姆森·乔希也终生酷爱在音乐会尾声以此曲作压轴返场，令全印度听众热泪盈眶。',
            theoryHighlight: {
              concept: '帕拉维—阿努帕拉维—查拉南三部圣歌结构与卡纳提克“伽玛卡”',
              explanation:
                '普兰达拉·达萨在这首名作里奠定了南印度古典圣歌「克里提（Kriti）」的黄金骨架：Pallavi（副歌主题，呼唤女神降临）→ Anupallavi（副主题，音区扬升）→ Charanam（多段细腻描绘女神步态与赐福的展开段，每段唱罢皆优雅折回副歌）。传统卡纳提克版本多采用明朗祥和的 Raga Sri（或 Madhyamavati，清纯五声核心带微颤装饰）配摇曳轻盈的八拍 Adi Tala，而细腻连绵的「伽玛卡（Gamaka）」颤滑装饰音，宛如真的模拟出吉祥女神脚踝银铃的叮当轻颤。',
              glossaryRefs: ['raga', 'tala', 'kriti', 'rasa'],
            },
            listeningGuide: {
              mode: 'modal-improvisation',
              modalFramework:
                '卡纳提克传统采用吉祥肃穆的 Raga Sri（或清丽五声 Raga Madhyamavati）；北印度跨界名版则常以甜美的 Raga Bhimpalasi 演绎，皆洋溢着温暖虔诚的“巴克提（Bhakti）”爱神之味。',
              rhythmicCycle:
                '典型卡纳提克版采用工整流丽的八拍 Adi Tala（4+2+2），或如轻舞步般灵动的 Rupaka / Chapu 摇曳节拍，由姆里丹加姆双面鼓与坎吉拉铃鼓细密托举。',
              improvisationArc: [
                {
                  stage: '副歌祈福（Pallavi：“Bhagyada Lakshmi Baramma”）',
                  description:
                    '歌者以清澈甜润的嗓音呼唤吉祥女神，小提琴或维纳琴紧随人声半步之内同步描摹每一丝微音程装饰（Gamaka）。',
                },
                {
                  stage: '细腻音画展开（Charanam：脚铃叮当）',
                  description:
                    '歌词唱到“Hejje mele hejjeyanikkuta（一步叠着一步轻移莲步）”时，歌者在核心乐句上即兴生发出繁复闪耀的节奏变奏（Niraval），宛如满地金铃轻响。',
                },
                {
                  stage: '返朴归真与鼓乐收束',
                  description:
                    '在南印鼓乐清脆利落的“莫拉（Mora）”三叠终止之后，人声温柔回归开篇那句最纯粹的祈福祝愿。',
                },
              ],
              anchoredRecordings: [
                {
                  performer: 'M. S. 苏布拉克什米（M. S. Subbulakshmi，南印度圣歌女王）',
                  albumOrConcert: '《Bhaja Govindam / Carnatic Classical Devotionals》',
                  year: '1960s–1970s',
                  cue: '印度国民级的神圣女声！甘地生前曾说宁愿听她念诵也不愿听他人歌唱——她唱的《Bhagyada Lakshmi Baramma》澄澈如清晨神庙莲池。',
                },
                {
                  performer: '潘迪特·比姆森·乔希（Pandit Bhimsen Joshi）',
                  albumOrConcert: '《Santvani / Bhagyada Lakshmi Baramma》经典音乐会实况',
                  year: '1980s',
                  cue: '北印度大师致敬南印度鼻祖的跨界神作！在苍劲深情的 Raga Bhimpalasi 润饰下，展现印度南北古典血脉相连的动人奇迹。',
                },
              ],
            },
            searchQuery: 'Bhagyada Lakshmi Baramma MS Subbulakshmi Bhimsen Joshi Purandara Dasa',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // c14: 奥斯曼帝国与中亚·苏菲旋转礼乐与维吾尔十二木卡姆
  // =========================================================================
  {
    id: 'c14',
    eraId: 'era-03',
    title: '奥斯曼帝国与中亚·苏菲旋转礼乐与维吾尔十二木卡姆',
    subtitle: '博斯普鲁斯海峡的芦笛旋转，天山绿洲间的十二部人类史诗',
    regionLabel: '奥斯曼小亚细亚与中亚叶尔羌 · 伊斯坦布尔 / 喀什与叶尔羌',
    regionGroup: 'middle-east-central-asia',
    periodLabel: '1453 – 1700',
    locations: [
      {
        id: 'c14-istanbul',
        name: '伊斯坦布尔（君士坦丁堡）',
        nameEn: 'Istanbul',
        coordinates: [28.98, 41.01],
        role: '奥斯曼苏丹托普卡帕宫廷乐派、梅夫莱维苏菲旋转礼乐与坎特米尔古乐谱中心',
        primary: true,
      },
      {
        id: 'c14-yarkand',
        name: '喀什与叶尔羌（塔里木西缘）',
        nameEn: 'Kashgar & Yarkand',
        coordinates: [77.25, 38.42],
        role: '叶尔羌汗国阿曼尼莎汗与卡迪尔汗集大成整理维吾尔《十二木卡姆》圣地',
      },
    ],
    multiLocationNote:
      '16 至 17 世纪，从巴格达出发的古老木卡姆火种，在横跨四千公里的欧亚腹地双峰并峙、结出最宏阔的史诗果实：西端的奥斯曼帝国首都伊斯坦布尔，融汇波斯、拜占庭与突厥血脉，锻造出以芦苇奈伊笛、长颈坦布尔琴与超长乌苏勒节拍著称的宫廷与苏菲旋转礼乐；而东端帕米尔高原东麓的喀什与叶尔羌绿洲，则在叶尔羌汗国王妃阿曼尼莎汗与民间宗师卡迪尔汗的主持下，将古老龟兹—回鹘丝路遗音与伊斯兰木卡姆熔成十二部绵延二十余小时的史诗套曲《十二木卡姆》。',
    historicalNarrative:
      '1453 年以后，横跨欧亚非三洲的奥斯曼帝国以博斯普鲁斯海峡畔的伊斯坦布尔为心脏，汇聚了波斯诗人、希腊拜占庭乐师、亚美尼亚提琴手、犹太卡农筝手与突厥行吟歌手。在苏丹托普卡帕宫的玫瑰庭院与梅夫莱维苏菲教团的木制大厅里，一套极其精妙、气韵雍容的古典体系蔚然成型：一支以空心芦苇制成的奈伊笛（Ney）吹出灵魂与造物主分离的嘶哑叹息，身穿白袍的旋转舞僧以左脚为轴、双臂一掌承天一掌覆地，在长达数十拍的乌苏勒鼓点漩涡里如行星绕日般旋转出神。幸亏 1700 年前后客居伊斯坦布尔的摩尔达维亚博学王子迪米特里·坎特米尔创制字母记谱法，亲手抄下三百五十余首宫廷乐曲，才让今天的人们得以窥见奥斯曼帝国鼎盛时期的真实音响华彩。\n\n同一时期的东方丝路绿洲，一场同样关乎文明存续的抢救与创造正在叶尔羌汗国悄然发生。16 世纪中叶，年轻聪慧的维吾尔王妃阿曼尼莎汗深深忧虑流传于天山南北的古老木卡姆散佚失传，遂在阿布都热西提汗支持下礼聘传奇乐师卡迪尔汗，历时十余载踏遍莎车、喀什与和田村落，向数百位民间老艺人采风整理、剔芜存精，终将融合了先秦龟兹古调、回鹘歌舞与中亚古典诗学的音乐长河，系统编纂为十二部浩瀚的“人类声音百科全书”——维吾尔《十二木卡姆》。',
    culturalSoil:
      '奥斯曼梅夫莱维苏菲教团视音乐与旋转为直通神性的冥想阶梯（Sema），催生了高度抽象而绵长的宫廷器乐形式；而丝路绿洲的农耕与商旅传统，则让维吾尔十二木卡姆同时承载着中亚古典哲理诗（纳瓦依、麦西来甫）、英雄爱情叙事与绿洲集体狂欢麦西热甫的滚烫生命力。',
    signatureInstruments: [
      '奈伊芦苇笛（Ney）与库杜姆双面小定音鼓（Kudüm）',
      '奥斯曼长颈坦布尔琴（Tanbur）与卡农筝（Kanun）',
      '维吾尔萨塔尔（Satar，长颈拉弦共鸣琴）',
      '维吾尔弹布尔（Tambur）、都塔尔与热瓦普',
      '达甫手鼓（Dap）与艾捷克',
    ],
    theorySpotlight: {
      title: '乌苏勒长周期拍型与十二木卡姆宏阔套曲',
      subtitle: '长达 28 拍甚至 64 拍的节奏怎么数？维吾尔《十二木卡姆》为何被称为“声音上的万里长城”？',
      intuitiveAnalogy:
        '现代流行歌大多只有“一二三四”4 拍一循环的小步子，而奥斯曼古典的「乌苏勒（Usul）」却像行星运行的椭圆轨道——一轮拍子可以长达 10 拍（3+2+2+3 的优雅跛行舞步）、28 拍甚至上百拍，靠低沉的“Dum”与清脆的“Tek”像星座一样标出每一颗星的位置；而维吾尔《十二木卡姆》则像十二座由慢到快层层递进的宏伟大厦，每座都带你走过“孤寂沉思（琼乃格曼）→ 叙事长歌（达斯坦）→ 全场起舞（麦西热甫）”的完整人生悲欢！',
      coreMechanics:
        '奥斯曼古典音乐将「木卡姆（Makam）」微音程划分推至极致（理论将全音细分为九个微小“科马 Comma”，诞生出比阿拉伯更细密的微调变化），并搭配极富结构建筑感的「乌苏勒（Usul）」长周期节拍（如 10/8 拍的 Aksak Semai 与 28/4 拍的 Devr-i Kebir），乐手在严谨的节奏星图之上展开如水流畅的旋律盘旋。而在东端天山绿洲，维吾尔《十二木卡姆》共有 12 部大型套曲（拉克、且比亚特、木夏吾莱克等，含 300 余首乐曲、全演超 20 小时），每部皆严格以无拍子散板序唱“穆凯迪曼”启幕，经庄严恢弘的“琼乃格曼”、叙事抒情的“达斯坦”，最终在手鼓达甫强烈切分推动的“麦西热甫”群体热舞中直冲云霄，堪称丝路多文明大曲结构的集大成者。',
      listeningTakeaway:
        '听奥斯曼苏菲与宫廷乐曲时，闭眼感受奈伊笛气声里的苍凉孤独，并试着数出“1-2-3｜1-2｜1-2｜1-2-3”的十拍跛行律动；听维吾尔十二木卡姆时，则留心听乐曲如何从萨塔尔如泣如诉的散板独白，一步步升温为令双脚情不自禁打拍子的绿洲狂欢！',
      glossaryRefs: ['usul', 'maqam', 'quarter-tone'],
    },
    mediaKey: 'cluster-c14',
    fallbackMotif: 'drum',
    composers: [
      {
        id: 'mevlevi-sufi-masters',
        name: '奥斯曼宫廷与梅夫莱维苏菲礼乐乐师',
        originalName: 'Ottoman Court & Mevlevi Sufi Ceremony Masters (Buhurizade Mustafa Itri Lineage)',
        lifespan: '16 – 17 世纪（伊斯坦布尔与科尼亚梅夫莱维道场）',
        locationId: 'c14-istanbul',
        epithet: '以芦苇笛声与行星旋转叩问宇宙之爱的神秘乐师',
        bio: '13 世纪波斯神秘主义大诗人鲁米创立的梅夫莱维苏菲教团，在 16 至 17 世纪的奥斯曼伊斯坦布尔演变为全帝国最高雅的音乐学院与精神圣殿——奥斯曼最伟大的古典作曲家（如“奥斯曼巴赫”布胡里扎德·穆斯塔法·伊特里与伊斯梅尔·德德·埃芬迪）几乎皆出自梅夫莱维门下，将苏菲旋转礼仪（Ayin-i Şerif / Sema）锻造成融合建筑、诗歌、舞蹈与宏伟木卡姆套曲的宗教艺术巅峰。',
        styleDNA: ['奈伊芦笛气声', '梅夫莱维旋转礼乐', '超长乌苏勒周期', '神秘主义天人合一'],
        mediaKey: 'composer-mevlevi-sufi',
        fallbackMotif: 'drum',
        works: [
          {
            id: 'sema-pesrev-makam-hicaz',
            title: '苏菲旋转舞礼乐《Sema / Peşrev in Makam Hicaz》',
            originalTitle: 'Mevlevi Sema Ceremony: Ney Taksim & Peşrev in Makam Hicaz',
            yearLabel: '16–17 世纪奥斯曼梅夫莱维古典礼仪传统',
            duration: '约 12–18 分钟（完整四幕旋转礼乐可达 45 分钟）',
            instrumentation: '奥斯曼奈伊芦笛（Ney）、库杜姆双面小鼓（Kudüm）、坦布尔琴、卡农筝、土耳其凯曼恰与男声齐唱',
            entryLevel: 'beginner',
            moodTags: ['空灵出尘', '行星旋转', '催眠庄严', '苏菲灵性'],
            story:
              '“倾听这支芦笛的泣诉吧，它正在诉说着分离的苦痛：自从我被从芦苇荡中割下，我的叹息便让世间男女潸然泪下……”苏菲大诗人鲁米《玛斯纳维》开篇的这几句千古绝唱，正是整场奥斯曼梅夫莱维旋转舞礼乐（Sema）的灵魂序言。每当仪式在伊斯坦布尔高挑的木质圆形殿堂开启，所有乐器皆屏息静默，唯有首席奈伊笛手（Neyzenbaşı）对着一根简陋的九节干枯芦苇吹出如风过荒原般嘶哑深邃的散板独白（Taksim）；随即库杜姆双面定音鼓敲出庄严深沉的“大旋转（Devr-i Kebir）”二十八拍长周期序曲（Peşrev），身穿长黑斗篷象征尘世墓碑的舞僧们缓缓褪去黑袍、露出洁白旋转长裙，在如行星自转公转般的无尽圆弧里，与木卡姆微音程一同升入忘我之境。',
            theoryHighlight: {
              concept: '奈伊笛“气声微音程”与 28 拍 Devr-i Kebir 宏阔序曲',
              explanation:
                '奥斯曼古典的「Peşrev（佩什雷夫，庄严器乐序曲）」采用独特的回旋结构（第一乐段 Hane 1 → 叠句 Teslim → Hane 2 → Teslim……），常承载长达 28 拍甚至 32 拍的超长「乌苏勒（Usul）」节拍周期（如 Devr-i Kebir），宛如一片无比宽阔的大海托起缓慢旋转的白裙。而在 Makam Hicaz（奥斯曼希贾兹，以极精微的科马级增二度著称）的微音程幽影下，芦苇奈伊笛靠吹奏者嘴唇角度与气息强弱细微掰弯音高，发出带着沙哑呼吸温度的苍凉天籁。',
              glossaryRefs: ['usul', 'maqam', 'quarter-tone'],
            },
            listeningGuide: {
              mode: 'modal-improvisation',
              modalFramework:
                'Makam Hicaz（奥斯曼古典核心调式之一：A – B降半格 – C♯微低 – D – E – F♯/F – G – A；带有超越普通半音的极精微科马级张力，常在曲中短暂转入 Hicazkar 或 Uşşak 再优雅归回）。',
              rhythmicCycle:
                '先以完全无拍子的奈伊笛散板 Taqsim 净心，随后切入庄严宏阔的 28/4 拍 Devr-i Kebir（佩什雷夫序曲），待进入四段旋转舞高潮（Selam）时则转为轻盈摇曳如圆舞曲般的 6/4 拍 Devr-i Revan 与 3/4 拍 Yürük Semai。',
              improvisationArc: [
                {
                  stage: '奈伊芦笛孤鸣（Baş Taksim）',
                  description:
                    '一支空心芦苇在寂静殿堂里独自吐出略带风声与叹息的长音，反复在增二度裂谷间低回盘旋，仿佛灵魂仰望星空。',
                },
                {
                  stage: '28 拍佩什雷夫庄严巡礼（Peşrev）',
                  description:
                    '库杜姆双面鼓沉重落槌，坦布尔琴与卡农筝齐奏出对称宏伟的宫廷主题，舞僧们彼此鞠躬行礼、缓步绕行殿堂三周。',
                },
                {
                  stage: '旋转起飞与渐入禅定（Selam → 归寂）',
                  description:
                    '节拍转为连绵流转的圆弧律动，合唱吟唱鲁米波斯情诗，白裙旋转加速化作满室莲花，最终戛然而止，只余奈伊笛一声极轻的散板余韵飘散空中。',
                },
              ],
              anchoredRecordings: [
                {
                  performer: '库德西·埃尔居纳尔乐团（Kudsi Erguner Ensemble，土耳其传奇奈伊笛大师）',
                  albumOrConcert: '《Whirling Dervishes of Turkey / Mevlevi Ayin》',
                  year: '1980s–1990s',
                  cue: '出自奥斯曼最后一代传统奈伊笛世家，气息苍古沉厚、毫无商业浮华，最真实呈现苏菲礼乐的灵魂震颤。',
                },
                {
                  performer: '内杰代特·亚沙尔 / 萨杜恩·阿克苏特古乐团（Istanbul Mevlevi Ensemble）',
                  albumOrConcert: '《The Music of the Whirling Dervishes》',
                  year: '1990s',
                  cue: '精准展现 28 拍 Devr-i Kebir 佩什雷夫与旋转礼赞的完整脉络，录音空间极具仪式沉浸感。',
                },
              ],
            },
            searchQuery: 'Mevlevi Sema Pesrev Makam Hicaz Kudsi Erguner Ney Whirling Dervishes',
          },
        ],
      },
      {
        id: 'dimitrie-cantemir',
        name: '迪米特里·坎特米尔与奥斯曼古典器乐派',
        originalName: 'Dimitrie Cantemir (Kantemiroğlu)',
        lifespan: '1673 – 1723（摩尔达维亚王子，青年与壮年二十二载居于伊斯坦布尔）',
        locationId: 'c14-istanbul',
        epithet: '以阿拉伯字母记谱抢救三百五十首奥斯曼宫廷古曲的博学王子',
        bio: '摩尔达维亚（今罗马尼亚与摩尔多瓦一带）王子，少时作为政治人质送往伊斯坦布尔托普卡帕宫廷生活了整整二十二年，却在这里迷恋上奥斯曼古典音乐，成长为全帝国最负盛名的坦布尔琴大师、理论家兼作曲家（土耳其人尊称他为“坎特米尔奥卢”）。约 1700 年，他独创一套精确的阿拉伯字母记谱法，写就《依字母之音律科学之书》，抢救性封存了 16 至 17 世纪奥斯曼宫廷三百五十余首珍贵器乐曲，是奥斯曼古典音乐史最宝贵的活碑。',
        styleDNA: ['坎特米尔古乐谱集', '长颈坦布尔琴大师', '十拍跛行节拍', '东西欧文明桥梁'],
        mediaKey: 'composer-cantemir',
        fallbackMotif: 'lute',
        works: [
          {
            id: 'aksak-semai-ottoman',
            title: '《Aksak Semai 十拍宫廷器乐曲》（坎特米尔乐谱集传统）',
            originalTitle: 'Saz Semaisi in Aksak Semai (10/8) – Cantemir Collection Tradition',
            yearLabel: '约 1700 年坎特米尔抄本集（收 16–17 世纪奥斯曼古典器乐）',
            duration: '约 6–8 分钟',
            instrumentation: '奥斯曼长颈坦布尔琴（Tanbur）、土耳其乌德琴、卡农筝、奈伊笛、古典凯曼恰与手鼓（Bendir / Def）',
            entryLevel: 'beginner',
            moodTags: ['优雅失衡', '明快华贵', '海峡宫廷', '精巧舞步'],
            story:
              '如果说西方华尔兹靠工整的“砰恰恰（3/4 拍）”让人翩翩旋转，那么奥斯曼伊斯坦布尔最令人着迷的节奏魔术，便是一种听起来像是“走三步、顿两步、再轻跃三步”的奇异节拍——土耳其语直白而可爱地叫它 “Aksak（跛行拍）”！在坎特米尔王子 1700 年前后珍贵记录下的奥斯曼宫廷器乐终曲《Saz Semaisi》中，长达十拍的 Aksak Semai（3+2+2+3） 成为了整个帝国最具贵族风范的招牌脉动：它既不像 4/4 拍那样呆板直线，又比圆舞曲多出一份耐人寻味的悬空停顿，令伊斯坦布尔金角湾畔的夜风、银盏与琴音全部随之优雅摇摆。',
            theoryHighlight: {
              concept: '十拍“跛行乌苏勒（Aksak Semai）”与第四乐段“三拍提速”惊喜',
              explanation:
                '奥斯曼古典器乐体裁 Saz Semaisi 堪称中东版的精致回旋曲（四段不同乐思 Hane 1–4 穿插同一优美叠句 Teslim）：前三段全都在优雅摇曳的十拍「乌苏勒」Aksak Semai（10/8：3+2+2+3，对应鼓声 Dum – Tek – Ka – Dum – Tek） 里从容起舞，乐手们各展微音程装饰与短促即兴；而每当步入第四乐段（Hane 4）时，作曲家总会突然把十拍切换为轻快疾驰的三拍或六拍（Yürük Semai），掀起一阵令人措手不及的欢快旋风，最后再优雅折回十拍叠句完美收官！',
              glossaryRefs: ['usul', 'maqam', 'quarter-tone'],
            },
            listeningGuide: {
              mode: 'modal-improvisation',
              modalFramework:
                '常见于深情明朗的 Makam Hüseyni、Makam Mahur 或炽热的 Makam Hicaz / Kürdî（坎特米尔乐谱集完整保存了数十种 17 世纪奥斯曼宫廷调式古貌）。',
              rhythmicCycle:
                '核心拍型为十拍 Aksak Semai（10/8：数作 1-2-3｜4-5｜6-7｜8-9-10），第四乐段照例短暂转入疾步三拍/六拍（Yürük Semai）制造高潮反差，随后回归十拍终结。',
              improvisationArc: [
                {
                  stage: '坦布尔琴或乌德琴短篇引子（Taksim）',
                  description:
                    '在宫廷器乐曲正式入拍前，独奏者用长达一米的长颈坦布尔琴轻拨出清亮微带金属古韵的散板独白，点明当晚的木卡姆调式。',
                },
                {
                  stage: '十拍“跛行步态”华丽呈示（Hane 1–3 与 Teslim 叠句）',
                  description:
                    '听手鼓清晰敲出 3+2+2+3 的标志性摇摆重音，全团乐器以华丽的支声齐奏（各乐器依据自身特性同步微饰同一旋律）穿梭于各个乐段。',
                },
                {
                  stage: '第四乐段节奏突跃与优雅归位（Hane 4 → Teslim）',
                  description:
                    '突然间“跛行十拍”融化为疾走如飞的轻盈六拍，仿佛宫廷舞者甩袖飞旋，随后在一记精准的停顿后稳稳落回最初的十拍叠句，余韵无穷。',
                },
              ],
              anchoredRecordings: [
                {
                  performer: '约尔迪·萨瓦尔 & 西斯佩里翁二十一古乐团（Jordi Savall & Hespèrion XXI，携土耳其顶尖古乐大师）',
                  albumOrConcert: '《Istanbul – Dimitrie Cantemir: The Book of the Science of Music》（Alia Vox）',
                  year: '2009',
                  cue: '轰动全球古典乐坛的跨文明录音神作！直接从坎特米尔 1700 年手稿出发，让土耳其奈伊笛、卡农筝与欧洲古提琴共谱金角湾绝世芳华。',
                },
                {
                  performer: '内杰代特·亚沙尔乐团（Necdet Yaşar Ensemble）',
                  albumOrConcert: '《Music of Turkey / Ottoman Classical Instrumental Works》',
                  year: '1990s',
                  cue: '当代最伟大的奥斯曼坦布尔琴宗师亲奏，最纯正地道的伊斯坦布尔古典微音程与十拍弹性韵律。',
                },
              ],
            },
            searchQuery: 'Dimitrie Cantemir Istanbul Jordi Savall Aksak Semai Saz Semaisi',
          },
        ],
      },
      {
        id: 'amannisa-khan-muqam',
        name: '阿曼尼莎汗、卡迪尔汗与喀什—叶尔羌木卡姆乐师',
        originalName: 'Amannisa Khan, Qadir Khan & Uyghur Twelve Muqam Masters',
        lifespan: '阿曼尼莎汗（1526 – 1560，叶尔羌汗国）/ 喀什噶尔木卡姆千年传承',
        locationId: 'c14-yarkand',
        epithet: '于塔克拉玛干西缘集大成整理人类音乐瑰宝《十二木卡姆》的诗乐王妃与宗师',
        bio: '16 世纪叶尔羌汗国苏丹阿布都热西提汗的传奇王妃阿曼尼莎汗，出身民间樵夫之家，自幼才貌双全、精通诗词与弹布尔琴。她不愿让散落天山南北的古老西域乐舞与木卡姆在岁月中湮灭，遂礼聘德高望重的民间乐圣卡迪尔汗，邀集全境名师历时十余载系统采风、删繁就简、定调分章，最终铸就了被联合国教科文组织列入首批人类非物质文化遗产的东方史诗巨构——维吾尔《十二木卡姆》。',
        styleDNA: ['维吾尔十二木卡姆', '琼乃格曼—达斯坦—麦西热甫', '萨塔尔长颈拉弦', '丝路绿洲史诗'],
        mediaKey: 'composer-amannisa-khan',
        fallbackMotif: 'drum',
        works: [
          {
            id: 'rak-muqam',
            title: '维吾尔《十二木卡姆·拉克木卡姆》（十二木卡姆之首）',
            originalTitle: 'Rak Muqam (First of the Uyghur Twelve Muqams)',
            yearLabel: '16 世纪叶尔羌汗国定型整理（1950 年代万桐书抢救记录吐尔地阿洪传本）',
            duration: '完整套曲近 2 小时（核心选段《穆凯迪曼序唱 + 达斯坦 + 麦西热甫》约 15–20 分钟）',
            instrumentation: '萨塔尔（领奏拉弦琴）、弹布尔、都塔尔、热瓦普、卡龙筝、艾捷克、达甫手鼓（Dap）与高亢男女群唱',
            entryLevel: 'beginner',
            moodTags: ['辽阔沧桑', '英雄叙事', '绿洲狂欢', '丝路史诗'],
            story:
              '如果西方交响曲是欧洲人的史诗，那么全套演完需要整整二十多个小时、囊括三百余首乐曲的维吾尔《十二木卡姆》，便是丝绸之路绿洲文明矗立在塔克拉玛干沙漠边缘的“声音万里长城”！居于十二部之首的《拉克木卡姆（Rak）》，意为“正道、开端与辉煌”，宛如旭日初升于帕米尔雪峰。更令人动容的是它险些断绝又奇迹重生的近代传奇：1951 年，当全疆几乎只剩下七十高龄的民间最后一位全能老宗师吐尔地阿洪能从头到尾完整背唱整套《十二木卡姆》时，年轻音乐学者万桐书扛着笨重的钢丝录音机赶赴南疆，历时数年将老人沙哑却如天籁般的歌声抢救刻录成总谱，才让阿曼尼莎汗四百年前的心血得以永远流芳人间！',
            theoryHighlight: {
              concept: '三大宏阔乐章架构与西域—中亚木卡姆微音程融合',
              explanation:
                '每一部维吾尔大木卡姆都遵循着极其严整壮观的三部交响式推进，恰与盛唐大曲“散—慢—急”血脉遥相呼应：第一部分 “琼乃格曼（大乃格曼）” 以萨塔尔独自拉响高亢沧桑的无拍子散板序唱 “穆凯迪曼” 启幕，随即由低沉庄严的长周期节奏吟唱纳瓦依等古典哲理诗；第二部分 “达斯坦” 切换为明朗流畅的叙事歌曲与器乐间奏，传唱丝路英雄与忠贞爱情；第三部分 “麦西热甫” 则在达甫手鼓炽热紧凑的切分与七拍/五拍复合律动中点燃全场，将整座绿洲推向载歌载舞的集体狂欢！',
              glossaryRefs: ['maqam', 'usul', 'quarter-tone', 'daqu'],
            },
            listeningGuide: {
              mode: 'living-tradition',
              notationAndTransmission:
                '维吾尔《十二木卡姆》四百年来全靠民间“木卡姆奇（艺人）”在绿洲麦西热甫聚会中口传心授，直到 1950 年代万桐书据吐尔地阿洪演唱记录成《十二木卡姆》乐谱全集方首次拥有系统书面定本，现存喀什南疆原生态传承与新疆木卡姆艺术团专业合奏两大风格支脉。',
              schoolComparisons: [
                {
                  schoolOrMaster: '吐尔地阿洪（1950s 历史珍贵原声抢救录音）',
                  character:
                    '仅凭一把古朴萨塔尔与手鼓自拉自唱，嗓音苍劲高亢如大漠孤鹰，不带丝毫现代学院修饰，直听最原始震撼的丝路血脉。',
                },
                {
                  schoolOrMaster: '新疆维吾尔木卡姆艺术团 / 阿布杜拉等当代经典演绎',
                  character:
                    '编制宏大齐整、丝竹弹拨与合唱声浪气势磅礴，音响层次极为清晰，最适合初学者完整听懂从散板序唱到麦西热甫狂欢的三部曲巨变。',
                },
                {
                  schoolOrMaster: '莎车（叶尔羌）民间麦西热甫活态乐队',
                  character:
                    '保留最滚烫鲜活的乡村庭院烟火气，即兴呼喊与达甫手鼓的节奏加速度令人热血沸腾。',
                },
              ],
              aestheticAnchors: [
                {
                  dimension: '开篇“穆凯迪曼（序唱）”的苍茫高音长啸',
                  cue: '闭眼听萨塔尔细长的弓弦泛音托起歌者一声高入云霄、略带微音程滑颤的无拍子长吟——那声音仿佛穿透了千年大漠风沙。',
                },
                {
                  dimension: '“达斯坦”与“麦西热甫”的节奏加速升温',
                  cue: '留意手鼓达甫如何从庄重的散慢节奏一步步切入极具弹跳力的切分舞拍，弹布尔与热瓦普齐声跃动，情绪从独自哲思彻底沸腾为满城欢歌。',
                },
              ],
              referenceMasters: [
                {
                  performer: '新疆维吾尔木卡姆艺术团（《中国新疆维吾尔木卡姆艺术·拉克木卡姆》）',
                  year: '1990s–2000s',
                  note: '完整度最高、音质清澈磅礴的权威标杆录音，尽显东方大型套曲的交响气度。',
                },
                {
                  performer: '吐尔地阿洪（1950s 历史田野录音文献）',
                  year: '1951–1954',
                  note: '抢救人类非遗的活历史见证，老宗师沧桑高远的孤弦吟唱令人肃然起敬。',
                },
              ],
            },
            searchQuery: '维吾尔 十二木卡姆 拉克木卡姆 穆凯迪曼 新疆木卡姆艺术团',
          },
          {
            id: 'chebiyat-muqam',
            title: '维吾尔《十二木卡姆·且比亚特木卡姆》',
            originalTitle: 'Chebiyat Muqam (Second of the Uyghur Twelve Muqams)',
            yearLabel: '16 世纪叶尔羌汗国整理定型（喀什噶尔经典抒情套曲）',
            duration: '核心选段约 12–18 分钟（完整套曲逾 1 小时 30 分钟）',
            instrumentation: '萨塔尔、弹布尔、都塔尔、艾捷克、卡龙筝、达甫手鼓与抒情男女声演唱',
            entryLevel: 'intermediate',
            moodTags: ['深情婉转', '如泣如诉', '绿洲月夜', '欢悲交织'],
            story:
              '在十二部维吾尔木卡姆的宏伟星座里，如果说居首的《拉克》如雄浑壮阔的帕米尔日出，那么紧随其后的第二部《且比亚特木卡姆（Chebiyat）》便是整部套曲中最深情婉转、最令听者心醉神迷的抒情夜明珠。维吾尔民间历来赞叹《且比亚特》“听之令人柔肠百结，如见月下泉水潺潺”。它的唱词大量汲取了 15 至 17 世纪中亚大诗人纳瓦依、麦西来甫关于挚爱、离愁与生命觉悟的不朽诗行——从序唱里撕裂心扉的低回思念，到中段轻快优美的绿洲情歌，最终依然汇入拥抱生活、载歌载舞的麦西热甫热浪，把丝路人民“再痛也要笑着起舞”的炽热哲学表达得淋漓尽致。',
            theoryHighlight: {
              concept: '且比亚特微降音忧郁色彩与“散—慢—中—快”情绪变奏',
              explanation:
                '与《拉克》的宏阔明亮不同，《且比亚特》的调式灵魂带有浓郁的「木卡姆」小调—中立微音程色彩（尤以第二、六级音上细微的滑颤与「四分之一音」倾向著称），萨塔尔长达十余根的金属共鸣弦在主弦拉奏时自动发出银丝般的空灵和鸣，赋予旋律如泣如诉的透明忧伤；进入中后段后，达甫手鼓引入极具新疆特色的不对称复合「乌苏勒」节奏（如 5/8 或 7/8 拍的明快律动），将前期积蓄的幽微悲情一键转化为酣畅淋漓的欢腾舞潮。',
              glossaryRefs: ['maqam', 'usul', 'quarter-tone'],
            },
            listeningGuide: {
              mode: 'living-tradition',
              notationAndTransmission:
                '《且比亚特》是民间艺人（尤其是喀什与莎车一带）最常传唱、旋律辨识度最高的木卡姆之一，其多段“达斯坦”与“麦西热甫”选曲早已化入维吾尔日常民间歌舞血脉之中。',
              schoolComparisons: [
                {
                  schoolOrMaster: '新疆维吾尔木卡姆艺术团经典套曲录音',
                  character:
                    '器乐配器丰富饱满，萨塔尔与卡龙筝的音色交映宛如月光洒在喀什老城土墙，声乐情感收放极具感染力。',
                },
                {
                  schoolOrMaster: '伦敦/巴黎世界音乐唱片中的喀什民间大师实录（如 Abdulla Majnun 等）',
                  character:
                    '小型室内乐编制亲密细腻，能极清晰地听见都塔尔指尖轻拂琴箱的木质节奏与微音程滑揉的细微呼吸。',
                },
              ],
              aestheticAnchors: [
                {
                  dimension: '《且比亚特·穆凯迪曼》的银丝拉弦独白',
                  cue: '倾听开篇萨塔尔弓毛轻擦主弦时激发出的共鸣弦余韵，配以歌者宛如叹息般委婉起伏的长花腔，体会与《拉克》截然不同的阴柔深情。',
                },
                {
                  dimension: '中段“朱拉”与“塞乃姆”到终章“麦西热甫”的明朗转身',
                  cue: '感受音乐如何从月夜幽思里悄然扬起嘴角——达甫手鼓利落地翻转切分拍型，都塔尔轻快扫弦，整首作品宛如破涕为笑的炽热绿洲之夜。',
                },
              ],
              referenceMasters: [
                {
                  performer: '新疆维吾尔木卡姆艺术团（《且比亚特木卡姆》）',
                  year: '1990s–2000s',
                  note: '深情细腻、音色华美，是感受维吾尔十二木卡姆抒情诗意与狂欢热力反差的绝佳选本。',
                },
                {
                  performer: '喀什民间木卡姆大师合奏（UNESCO / Ocora 丝路田野典藏）',
                  year: '1990s–2000s',
                  note: '原汁原味的塔里木绿洲现场质感，萨塔尔与达甫手鼓的即兴呼应灵动逼人。',
                },
              ],
            },
            searchQuery: '维吾尔 十二木卡姆 且比亚特木卡姆 Chebiyat Muqam 萨塔尔',
          },
        ],
      },
    ],
  },
];
