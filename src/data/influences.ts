import type { InfluenceLink } from '../types/music';

export const INFLUENCE_LINKS: InfluenceLink[] = [
  // =========================================================================
  // 中华礼乐、丝路东传与东亚雅韵
  // =========================================================================
  {
    id: 'inf-01',
    fromClusterId: 'c01',
    toClusterId: 'c05',
    label: '先秦礼乐五声汇入盛唐长安燕乐',
    narrative:
      '自战国曾侯乙编钟铸刻的十二律旋宫与魏晋清商乐绵延而下，中原典雅的五声琴瑟传统在盛唐长安与涌入的西域胡乐深度融汇，托举起气象恢弘的唐代宫廷大曲。',
    kind: 'lineage',
  },
  {
    id: 'inf-02',
    fromClusterId: 'c04',
    toClusterId: 'c05',
    fromLocationId: 'c04-kucha',
    label: '龟兹“五旦七声”催生盛唐燕乐二十八调',
    narrative:
      '北周至隋唐之际，龟兹乐师苏祇婆携四弦曲项琵琶与“五旦七声”西域调式理论东来长安，与中原七声传统碰撞融通，最终凝结为辉煌的「燕乐二十八调」，重塑了整个唐宋音乐的音律版图。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-03',
    fromClusterId: 'c05',
    toClusterId: 'c06',
    label: '唐代减字谱与燕乐词调沉潜为宋元琴词',
    narrative:
      '盛唐宫廷喧嚣散去后，长安乐师留下的古琴减字谱与燕乐宫调传统转入江南士人书斋：两宋孕育出清雅深邃的浙派古琴，姜夔更以俗字谱为十七首自度词封存了珍贵的两宋词乐原声。',
    kind: 'lineage',
  },
  {
    id: 'inf-04',
    fromClusterId: 'c06',
    toClusterId: 'c12',
    label: '宋元文人琴韵滋养明代江南水磨腔与虞山派',
    narrative:
      '两宋文人对“清微淡远”与字声格律的极致雕琢在明代江南开花结果：琴坛崛起以清润著称的虞山派，剧坛则由魏良辅将南北曲牌打磨出婉转缠绵的昆曲水磨腔。',
    kind: 'lineage',
  },
  {
    id: 'inf-05',
    fromClusterId: 'c12',
    toClusterId: 'c21',
    label: '江南曲牌丝竹演化出清代琵琶武曲与板腔京剧',
    narrative:
      '明清之交，昆曲的精妙唱念做打与江南丝竹的运腔技巧逐渐融入市民剧场与民间弦索：清代文武琵琶大套《十面埋伏》登峰造极，徽班进京更汲取昆腔精华孕育出以板腔体为引擎的京剧。',
    kind: 'lineage',
  },
  {
    id: 'inf-06',
    fromClusterId: 'c21',
    toClusterId: 'c36',
    label: '民间弦索戏曲在民国淬炼为专业国乐与街头绝唱',
    narrative:
      '承接清代深厚的民间器乐与道教吹打血脉，民国乐人开启了中国音乐的现代转身：刘天华吸收西洋小提琴技巧让二胡走上音乐学院讲台，盲人艺师阿炳则在无锡寒夜拉出震古烁今的《二泉映月》。',
    kind: 'lineage',
  },
  {
    id: 'inf-07',
    fromClusterId: 'c01',
    toClusterId: 'c36',
    fromLocationId: 'c01-luoyang',
    toLocationId: 'c36-wuxi-shanghai',
    label: '千年五声骨力与琴心气韵回响于民国二胡',
    narrative:
      '尽管相隔两千余年，先秦古琴对滑音绰注、留白气口与五声悲慨的审美直觉，依然深植在阿炳《二泉映月》如泣如诉的弓弦揉颤与刘天华《病中吟》的士人孤愤之中。',
    kind: 'lineage',
  },
  {
    id: 'inf-08',
    fromClusterId: 'c36',
    toClusterId: 'c41',
    label: '民国民族器乐革新结出当代中国交响硕果',
    narrative:
      '从刘天华、冼星海探索中西合璧出发，新一代中国作曲家让越剧声腔与民间五声彻底内化为现代交响结构，诞生了家喻户晓的《梁祝》小提琴协奏曲及谭盾、陈其钢的当代东方交响语汇。',
    kind: 'lineage',
  },
  {
    id: 'inf-09',
    fromClusterId: 'c36',
    toClusterId: 'c44',
    toLocationId: 'c44-boston',
    label: '近代中国弹拨拉弦气韵汇入全球丝路合奏',
    narrative:
      '历经民国现代规范化后的琵琶与二胡，在 21 世纪跨出国界走入马友友丝绸之路合奏团，吴蛮的琵琶轮指与大提琴、卡曼恰即兴对话，让中国弦乐的线性风神焕发世界回响。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-10',
    fromClusterId: 'c05',
    toClusterId: 'c08',
    label: '盛唐长安燕乐大曲东渡奈良化为日本雅乐',
    narrative:
      '遣唐使与渡海乐师将长安宫廷的琵琶、笙、筚篥及《兰陵王》《越天乐》等唐乐大曲完整带往奈良与京都；千年之后，当唐乐在中原散佚，日本宫廷雅乐（Gagaku）却成了聆听盛唐气象的活化石。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-11',
    fromClusterId: 'c08',
    toClusterId: 'c19',
    label: '雅乐“序破急”呼吸沉淀为江户尺八与筝曲',
    narrative:
      '平安贵族宫廷的庄严雅乐在江户时代步入禅寺与市井茶室：唐乐留下的「序破急」时间弧线与笙簧留白，内化为虚无僧尺八吹禅的一音成佛，以及八桥检校《六段之调》的清雅筝骨。',
    kind: 'lineage',
  },
  {
    id: 'inf-12',
    fromClusterId: 'c19',
    toClusterId: 'c43',
    label: '江户尺八“间”美学与都节音阶回荡当代东京',
    narrative:
      '江户器乐对寂静留白（Ma）的敬畏以及冷峻幽微的都节音阶，跨越三百年渗入当代东京的电子与银幕声景——无论是坂本龙一雨夜般克制的钢琴余韵，还是久石让澄澈而略带哀愁的旋律线条。',
    kind: 'lineage',
  },

  // =========================================================================
  // 古印度吠陀、阿拉伯木卡姆与丝绸之路跨文明回响
  // =========================================================================
  {
    id: 'inf-13',
    fromClusterId: 'c03',
    toClusterId: 'c13',
    label: '吠陀声韵与《乐舞论》味论演化为莫卧儿拉格',
    narrative:
      '古印度《娑摩吠陀》神圣的音高吟诵与《乐舞论》系统化的“味（Rasa）”情感哲学，历经千年演进，在阿克巴大帝宫廷乐圣坦森手中与波斯乐风交融，定型为辉煌深邃的北印度兴都斯坦拉格。',
    kind: 'lineage',
  },
  {
    id: 'inf-14',
    fromClusterId: 'c13',
    toClusterId: 'c22',
    label: '印度古典南北分流：从莫卧儿拉格到卡纳提克三圣',
    narrative:
      '当北印度拉格在莫卧儿宫廷融汇波斯气息之际，南印度丹焦尔以提亚加拉贾为首的“音乐三圣”恪守古老吠陀与梵语传统，把同一套拉格与塔拉语法锻造出精密炽热的卡纳提克圣歌（Kriti）。',
    kind: 'lineage',
  },
  {
    id: 'inf-15',
    fromClusterId: 'c22',
    toClusterId: 'c44',
    toLocationId: 'c44-boston',
    label: '南亚古典即兴与精密塔拉汇入当代全球对话',
    narrative:
      '南印度卡纳提克惊人的数学化节奏周期（Tala）与微音程滑音，连同北印度西塔琴的抒情拉格，共同成为 20 世纪下半叶至今全球跨界音乐家与丝路合奏团最富启发性的即兴源泉。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-16',
    fromClusterId: 'c03',
    toClusterId: 'c44',
    label: '三千年吠陀微音程与拉格味论响彻世界舞台',
    narrative:
      '从两千年前《乐舞论》提出的什鲁蒂微音程与九味美学出发，西塔琴大师拉维·香卡携塔布拉鼓登上蒙特雷与卡内基音乐厅，与梅纽因、披头士及极简作曲家展开震撼全球的跨文明共鸣。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-17',
    fromClusterId: 'c04',
    toClusterId: 'c09',
    fromLocationId: 'c04-ugarit',
    label: '两河古律与丝路弦管孕育巴格达木卡姆体系',
    narrative:
      '美索不达米亚泥板记载的七声音阶调弦法与横贯中亚绿洲的弹拨器乐传统，在阿拔斯王朝的巴格达智慧宫汇流，由哲学家法拉比著成《音乐大书》，奠定了阿拉伯古典木卡姆与乌德琴的黄金律学。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-18',
    fromClusterId: 'c09',
    toClusterId: 'c14',
    label: '阿拉伯木卡姆辐射奥斯曼宫廷与维吾尔十二木卡姆',
    narrative:
      '巴格达与呼罗珊的木卡姆理论如星火般铺展欧亚腹地：向西在伊斯坦布尔成就华贵宏大的奥斯曼宫廷古典与乌苏勒长周期节奏，向东则在叶尔羌汗国阿曼尼莎汗主持下汇聚为传世的维吾尔《十二木卡姆》。',
    kind: 'lineage',
  },
  {
    id: 'inf-19',
    fromClusterId: 'c14',
    toClusterId: 'c44',
    toLocationId: 'c44-boston',
    label: '十二木卡姆与中东乌苏勒在丝路合奏团浴火重逢',
    narrative:
      '中亚与中东绵延百年的卡曼恰、乌德琴、奈伊笛与木卡姆微音程语汇，在马友友发起的丝绸之路合奏团中摆脱了博物馆标本式的陈列，重新成为当代跨国即兴创作的活水。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-20',
    fromClusterId: 'c04',
    toClusterId: 'c44',
    fromLocationId: 'c04-kucha',
    toLocationId: 'c44-boston',
    label: '跨越三千四百年的丝路回声：乌加里特至当代重逢',
    narrative:
      '从距今三千四百年叙利亚乌加里特的赫里安泥板赞歌、龟兹石窟壁画中的胡乐琵琶，到当代波士顿与全球巡演的丝路合奏团，欧亚商道从未停止过用弦歌彼此翻译的古老奇迹。',
    kind: 'cross-cultural',
  },

  // =========================================================================
  // 西方古典主脉：从古希腊、圣咏复调、巴洛克巅峰到维也纳与浪漫史诗
  // =========================================================================
  {
    id: 'inf-21',
    fromClusterId: 'c02',
    toClusterId: 'c07',
    label: '古希腊四音列与毕达哥拉斯律奠基中世纪圣咏',
    narrative:
      '罗马帝国覆灭后，波爱修斯将古希腊毕达哥拉斯数学律学与多利亚、弗里吉亚等调式名目译介给中世纪修道院，虽然名实几经移位，却直接塑成了统治欧洲千年的格里高利圣咏与教会调式体系。',
    kind: 'lineage',
  },
  {
    id: 'inf-22',
    fromClusterId: 'c07',
    toClusterId: 'c10',
    label: '圣母院奥尔加农演化为文艺复兴模仿复调',
    narrative:
      '从巴黎圣母院佩罗坦凛冽空旷的四声部奥尔加农出发，欧洲作曲家逐步解放了三度与六度的温暖协和，在法-佛兰德乐派与帕莱斯特里纳笔下臻于如天鹅绒般绵密平等的无伴奏模仿复调巅峰。',
    kind: 'lineage',
  },
  {
    id: 'inf-23',
    fromClusterId: 'c10',
    toClusterId: 'c11',
    label: '欧陆复调与牧歌渡海点燃伊丽莎白琉特歌',
    narrative:
      '意大利牧歌对诗意细微情绪的捕捉技术跨过英吉利海峡，与英格兰本土忧郁典雅的诗风结合，在莎士比亚时代的伦敦催生了约翰·道兰扣人心弦的琉特独唱哀歌与威廉·伯德的庄严圣乐。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-24',
    fromClusterId: 'c10',
    toClusterId: 'c15',
    label: '佛罗伦萨人文乐社反叛繁复复调，催生巴洛克歌剧',
    narrative:
      '16 世纪末，佛罗伦萨一批贵族文人与乐师痛斥多重人声复调把歌词搅得含混不清，毅然举起「通奏低音配单声朗诵调」的反叛大旗，直接催生了西方艺术史上最宏伟的综合体裁——歌剧。',
    kind: 'rebellion',
  },
  {
    id: 'inf-25',
    fromClusterId: 'c10',
    toClusterId: 'c16',
    toLocationId: 'c16-leipzig',
    label: '佛兰德复调工艺沿新教圣咏汇入德奥赋格殿堂',
    narrative:
      '宗教改革并没有抹去文艺复兴的精密对位传统，反而借路德宗德语众赞歌将其扎根于德奥教堂的管风琴楼座——经过许茨、布克斯特胡德代代打磨，终在莱比锡巴赫手中升华为神圣赋格大教堂。',
    kind: 'lineage',
  },
  {
    id: 'inf-26',
    fromClusterId: 'c02',
    toClusterId: 'c15',
    label: '复活古希腊悲剧合唱的理想点燃巴洛克歌剧革命',
    narrative:
      '蒙特威尔第与早期佛罗伦萨歌剧先驱原本以为自己只是在考古复原古希腊悲剧的“诗乐合一”，结果却在一场美丽的误会中打开了现代戏剧宣叙调、咏叹调与通奏低音的崭新纪元。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-27',
    fromClusterId: 'c15',
    toClusterId: 'c16',
    toLocationId: 'c16-leipzig',
    label: '巴赫抄谱研习维瓦尔第，融意大利明丽活力入德奥复调',
    narrative:
      '青年巴赫在魏玛如饥似渴地抄写并把维瓦尔第的小提琴协奏曲改编为羽管键琴与管风琴独奏，将意大利阳光般的回归曲式（Ritornello）与敏捷动机织入德奥深沉绵密的对位骨架，缔造了《勃兰登堡协奏曲》等不朽杰作。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-28',
    fromClusterId: 'c15',
    toClusterId: 'c17',
    label: '意大利歌剧风潮登陆凡尔赛，吕利锻造法式宫廷美学',
    narrative:
      '生于佛罗伦萨的吕利将意大利戏剧声乐带入路易十四的凡尔赛宫，但他并未照搬意式炫技，而是依循法语诗歌顿挫与宫廷芭蕾礼仪，创造出附点庄严的“法国序曲”与高贵典雅的法式抒情悲剧。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-29',
    fromClusterId: 'c17',
    toClusterId: 'c18',
    label: '凡尔赛宫廷弦乐气质渡海滋养珀塞尔与伦敦巴洛克',
    narrative:
      '复辟后的英王查理二世把凡尔赛“二十四把小提琴”的明快宫廷风尚带回伦敦，英格兰天才珀塞尔兼收法国附点舞曲与意大利固定低音悲歌，写下震撼人心的《狄多与埃涅阿斯》；随后亨德尔亦在伦敦缔造《弥赛亚》辉煌。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-30',
    fromClusterId: 'c16',
    toClusterId: 'c20',
    fromLocationId: 'c16-leipzig',
    label: '启蒙时代告别厚重复调，在维也纳开出明澈奏鸣曲式',
    narrative:
      '巴赫去世前后，市民音乐厅兴起，包括巴赫诸子在内的启蒙一代主动甩开过于严谨繁重的巴洛克复调，转向清澈歌唱的主调织体与戏剧化的奏鸣曲式——但莫扎特与晚年贝多芬又重新折返，把巴赫赋格之魂熔铸进维也纳古典巅峰。',
    kind: 'rebellion',
  },
  {
    id: 'inf-31',
    fromClusterId: 'c15',
    toClusterId: 'c25',
    label: '巴洛克意大利歌剧血脉奔涌至美声与威尔第史诗舞台',
    narrative:
      '从威尼斯第一座公共歌剧院启航，意大利人把对人类嗓音戏剧张力的狂热爱恋一路传至 19 世纪：罗西尼的机智、贝利尼丝绸般的美声长线，最终在威尔第手中燃成席卷亚平宁民族觉醒的歌剧烈火。',
    kind: 'lineage',
  },
  {
    id: 'inf-32',
    fromClusterId: 'c20',
    toClusterId: 'c23',
    label: '贝多芬震碎古典边界，引领德奥浪漫派步入激情深渊',
    narrative:
      '晚年贝多芬以《第九交响曲》与晚期弦乐四重奏冲破了一切形式天花板，为后世矗立起一座敬畏又焦灼的丰碑：舒伯特走入流浪诗意，勃拉姆斯守护交响正统，瓦格纳则宣称唯有用乐剧才能继承贝多芬的火焰。',
    kind: 'lineage',
  },
  {
    id: 'inf-33',
    fromClusterId: 'c20',
    toClusterId: 'c24',
    label: '维也纳钢琴与交响架构在巴黎沙龙绽放肖邦与柏辽兹',
    narrative:
      '发源于维也纳的现代铸铁架钢琴与大型交响乐队，在浪漫主义之都巴黎激发出截然不同的感性光芒：肖邦在沙龙柔光里用自由速度写尽流亡夜曲，柏辽兹则借「固定乐思」把交响曲推向炽烈的文学狂想。',
    kind: 'lineage',
  },

  // =========================================================================
  // 巴赫与维瓦尔第的跨世纪现代回响
  // =========================================================================
  {
    id: 'inf-34',
    fromClusterId: 'c16',
    toClusterId: 'c33',
    fromLocationId: 'c16-leipzig',
    toLocationId: 'c33-leningrad',
    label: '莱比锡赋格之光穿越两百年照亮肖斯塔科维奇悲剧对位',
    narrative:
      '1950 年肖斯塔科维奇赴莱比锡纪念巴赫逝世二百周年，被年轻钢琴家演绎的平均律深深震动，归国后挥笔写就《24 首前奏曲与赋格》；更深层处，巴赫严峻的帕萨卡利亚与复调逻辑早已是他《第五交响曲》与《第八四重奏》对抗时代苦难的精神脊梁。',
    kind: 'lineage',
  },
  {
    id: 'inf-35',
    fromClusterId: 'c16',
    toClusterId: 'c34',
    fromLocationId: 'c16-leipzig',
    toLocationId: 'c34-vienna',
    label: '巴赫倒影与逆行对位逻辑启迪勋伯格十二音序列',
    narrative:
      '看似最激进的颠覆者勋伯格，始终自视为巴赫最虔诚的门徒：十二音序列里的原形、逆行、倒影与逆行倒影四种精密变形，正是从巴赫《赋格的艺术》与卡农镜像中脱胎而出的现代继承。',
    kind: 'lineage',
  },
  {
    id: 'inf-36',
    fromClusterId: 'c16',
    toClusterId: 'c37',
    fromLocationId: 'c16-leipzig',
    toLocationId: 'c37-rio',
    label: '维拉-罗伯斯《巴西巴赫风》令巴洛克复调与热带民谣合流',
    narrative:
      '巴西作曲家维拉-罗伯斯惊奇地发现，巴赫如泉水奔涌的低音对位竟与里约热内卢街头流浪吉他手即兴的肖罗（Choro）滑行低音惊人神似，于是写下九部《巴西巴赫风》，让八把大提琴托起热带夜空的无词女高音咏叹。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-37',
    fromClusterId: 'c16',
    toClusterId: 'c42',
    fromLocationId: 'c16-leipzig',
    toLocationId: 'c42-london',
    label: '巴赫固定低音与键盘冥想沉淀为当代新古典灵魂底色',
    narrative:
      '巴洛克键盘那种冷静循环的分解和弦与不断沉降的固定低音，剥离了繁复装饰后，竟与当代伦敦及北欧新古典主义不谋而合——马克斯·里希特等当代作曲家正是循着这份克制而深情的律动重构古老悲悯。',
    kind: 'lineage',
  },
  {
    id: 'inf-38',
    fromClusterId: 'c15',
    toClusterId: 'c37',
    toLocationId: 'c37-buenos-aires',
    label: '皮亚佐拉《布宜诺斯艾利斯四季》以探戈锋芒隔空对话维瓦尔第',
    narrative:
      '两百多年后，阿根廷新探戈之父皮亚佐拉在南半球呼应威尼斯“红发神父”维瓦尔第，写下《布宜诺斯艾利斯四季》：小提琴炫技弓法与大提琴咏叹里甚至悄悄嵌进了维瓦尔第的旋律碎片，却全部换上了炙热锋利的 3-3-2 探戈心跳。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-39',
    fromClusterId: 'c15',
    toClusterId: 'c42',
    toLocationId: 'c42-london',
    label: '马克斯·里希特以极简电子脉冲重构维瓦尔第《四季》',
    narrative:
      '面对这首因过度播放而沦为电梯背景音的巴洛克名作，马克斯·里希特在伦敦挥起“后极简手术刀”：舍弃原谱四分之三音符，将维瓦尔第璀璨的音型碎片放进现代极简循环与模拟合成器雾气中重新打磨，让三百年前的春雷再度震撼当代耳朵。',
    kind: 'rebellion',
  },

  // =========================================================================
  // 民族乐派觉醒、甘美兰东风与世纪末裂变
  // =========================================================================
  {
    id: 'inf-40',
    fromClusterId: 'c23',
    toClusterId: 'c27',
    label: '德奥浪漫交响文法东传俄国，激荡出柴可夫斯基与强力集团',
    narrative:
      '西欧浪漫主义的管弦色彩与交响叙事传至圣彼得堡与莫斯科后，与广袤的斯拉夫民歌、东正教钟声发生剧烈化合：柴可夫斯基写尽灵魂炽痛，穆索尔斯基与里姆斯基-科萨科夫则开辟出棱角分明的俄罗斯民族画卷。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-41',
    fromClusterId: 'c23',
    toClusterId: 'c28',
    label: '德奥交响传统启发波西米亚民族乐派抒写故土史诗',
    narrative:
      '在勃拉姆斯的倾力提携与李斯特交响诗的启发下，斯美塔那与德沃夏克将伏尔塔瓦河的浪花、捷克民间波尔卡与敦卡舞曲注入严谨的德奥交响框架，为波西米亚大地竖起灿烂的声音丰碑。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-42',
    fromClusterId: 'c23',
    toClusterId: 'c29',
    label: '浪漫自然诗意北上峡湾，化作北欧冰原交响回响',
    narrative:
      '莱比锡音乐学院的浪漫派熏陶与挪威、芬兰古老的哈当厄尔提琴调式和《卡勒瓦拉》神话相遇，孕育出格里格清冽灵动的抒情小品，以及西贝柳斯如北极苔原般沉郁凝练的交响诗篇。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-43',
    fromClusterId: 'c09',
    toClusterId: 'c30',
    label: '安达卢斯阿拉伯微音程与弗里吉亚调式深植西班牙乐派',
    narrative:
      '摩尔人统治伊比利亚半岛七百年留下的安达卢斯木卡姆曲调与乌德琴拨弦余韵，深深融进了弗拉门戈吉他与炙热的弗里吉亚下行终止，最终在 19 世纪末由阿尔贝尼斯与法雅升华为璀璨的西班牙民族乐派。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-44',
    fromClusterId: 'c26',
    toClusterId: 'c31',
    label: '1889 年巴黎世博会爪哇甘美兰震醒德彪西开创印象主义',
    narrative:
      '在埃菲尔铁塔落成的那届巴黎世博会上，年轻的德彪西整日痴迷驻足在爪哇馆前，听青铜甘美兰的五声拍频与多层互锁在暮色里摇曳——东方无须“和弦解决”的声响宇宙彻底助他挣脱瓦格纳阴影，催生了划时代的法国印象主义。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-45',
    fromClusterId: 'c23',
    toClusterId: 'c32',
    label: '瓦格纳半音渴望与庞大管弦在马勒手中走向世纪末黄昏',
    narrative:
      '瓦格纳的「特里斯坦和弦」与巨型乐队编制在维也纳世纪之交膨胀到了极致：古斯塔夫·马勒把整座世界的悲欢、民间号角与存在焦虑尽数装进百人交响曲里，在最辉煌的夕阳余晖中听见了浪漫时代的终章。',
    kind: 'lineage',
  },
  {
    id: 'inf-46',
    fromClusterId: 'c32',
    toClusterId: 'c34',
    toLocationId: 'c34-vienna',
    label: '世纪末半音张力在维也纳决堤，勋伯格开启无调性革命',
    narrative:
      '当马勒与早年勋伯格《升华之夜》把调性橡皮筋拉扯到即将崩断的极限，第二维也纳乐派干脆剪断了主音引力绳索：无调性与十二音序列横空出世，彻底改写了 20 世纪欧洲现代音乐的底层语法。',
    kind: 'rebellion',
  },

  // =========================================================================
  // 20 世纪跨界浪潮：先锋、爵士、极简与当代全球新声
  // =========================================================================
  {
    id: 'inf-47',
    fromClusterId: 'c31',
    toClusterId: 'c38',
    label: '德彪西色彩和声与东方直觉启迪梅西安、利盖蒂与武满彻',
    narrative:
      '德彪西解放了音色本身的独立审美价值，为战后先锋派敞开大门：梅西安在此之上雕琢出瑰丽的有限移位调式，利盖蒂织就流动的微复调星云，日本大师武满彻更循着德彪西的东方直觉把尺八与琵琶融进现代管弦乐。',
    kind: 'lineage',
  },
  {
    id: 'inf-48',
    fromClusterId: 'c31',
    toClusterId: 'c39',
    label: '印象派悬空九和弦与教会调式跨洋渗入纽约调式爵士',
    narrative:
      '钢琴诗人比尔·埃文斯与编曲家吉尔·埃文斯把德彪西、拉威尔晶莹透明的平行九和弦与多利亚调式色彩，悄悄编织进《Kind of Blue》的即兴夜色里，使纽约爵士乐绽放出前所未有的室内乐诗意。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-49',
    fromClusterId: 'c31',
    toClusterId: 'c40',
    label: '印象主义悬停声景与东方循环脉动通向美国极简主义',
    narrative:
      '由爪哇甘美兰经德彪西与萨蒂传出的“非目的性静观时间”观念，在 1960 年代与史蒂夫·莱希亲赴加纳、巴厘田野研习的循环节奏汇流，共同催生了以相位偏移与纯净脉动抚慰耳膜的极简主义浪潮。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-50',
    fromClusterId: 'c31',
    toClusterId: 'c43',
    label: '德彪西融合东方五声的光影键盘反哺东京跨界美学',
    narrative:
      '一场迷人的百年回旋：19 世纪末德彪西受葛饰北斋《神奈川冲浪里》与东亚五声启迪写就印象派经典；一百年后，坂本龙一与久石让又从德彪西透明的水色和弦中汲取养分，谱写出令全球着迷的东京现代键盘诗。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-51',
    fromClusterId: 'c35',
    toClusterId: 'c33',
    fromLocationId: 'c35-new-york',
    toLocationId: 'c33-paris',
    label: '美洲爵士切分音浪登陆巴黎，点燃欧洲现代派狂想',
    narrative:
      '一战后随美军乐队与黑胶唱片席卷巴黎的拉格泰姆与早期爵士切分律动，令厌倦了沙龙套路的欧洲作曲家如获至宝：斯特拉文斯基写下《拉格泰姆》与《乌木协奏曲》，拉威尔更把蓝调音融进了钢琴协奏曲的午夜叹息。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-52',
    fromClusterId: 'c35',
    toClusterId: 'c39',
    fromLocationId: 'c35-new-york',
    label: '从摇摆与比波普高速竞速反叛而出，迈入调式爵士沉思',
    narrative:
      '当查理·帕克领衔的比波普把和弦切换推向令人窒息的极限速度后，曾与他并肩作战的迈尔斯·戴维斯在纽约掀起了一场“做减法”的反叛——大刀阔斧删去繁密和弦进行，用《Kind of Blue》开辟出辽阔深邃的调式爵士纪元。',
    kind: 'rebellion',
  },
  {
    id: 'inf-53',
    fromClusterId: 'c35',
    toClusterId: 'c37',
    fromLocationId: 'c35-new-orleans',
    toLocationId: 'c37-buenos-aires',
    label: '南北美黑人切分律动与爵士即兴跨赤道融入新探戈',
    narrative:
      '新奥尔良铜管与纽约爵士俱乐部的即兴灵魂，在少年时期旅居纽约的皮亚佐拉心中埋下火种；日后他将爵士的扩展和弦与即兴锋芒注入拉普拉塔河畔的古老探戈，催生出令世界屏息的“新探戈”。',
    kind: 'cross-cultural',
  },
  {
    id: 'inf-54',
    fromClusterId: 'c23',
    toClusterId: 'c42',
    toLocationId: 'c42-hollywood',
    label: '瓦格纳主导动机与晚浪漫交响在好莱坞化作银幕史诗',
    narrative:
      '20 世纪流亡好莱坞的欧洲作曲家把瓦格纳的「主导动机」与辉煌铜管配器搬进了摄影棚，经约翰·威廉姆斯《星球大战》与汉斯·季默《星际穿越》的当代接力，银幕成为浪漫交响史诗在数字时代最庞大的新歌剧院。',
    kind: 'lineage',
  },
  {
    id: 'inf-55',
    fromClusterId: 'c25',
    toClusterId: 'c42',
    toLocationId: 'c42-rome',
    label: '意大利歌剧炽热咏叹血脉延续为罗马莫里康内银幕柔情',
    narrative:
      '流淌在亚平宁半岛数百年美声歌剧与普契尼咏叹里的悠长悲剧抒情，穿越时代在罗马电影城苏醒——埃尼奥·莫里康内以双簧管、弦乐与口哨写下《天堂电影院》的温柔泪光，让每一帧胶片都如歌剧终幕般刻骨铭心。',
    kind: 'lineage',
  },
];
