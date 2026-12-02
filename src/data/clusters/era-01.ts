import type { Cluster } from '../../types/music';

export const ERA_01_CLUSTERS: Cluster[] = [
  {
    id: 'c01',
    eraId: 'era-01',
    title: '先秦两汉·钟磬雅乐与古琴源起',
    subtitle: '青铜礼乐的宇宙秩序与七弦孤桐的士人风骨',
    regionLabel: '先秦楚地与中原 · 随州 / 洛阳',
    regionGroup: 'east-asia',
    periodLabel: '约前 1046 – 公元 263',
    locations: [
      {
        id: 'c01-suizhou',
        name: '随州（古曾国）',
        nameEn: 'Suizhou (State of Zeng)',
        coordinates: [113.38, 31.69],
        role: '曾侯乙编钟出土与荆楚钟磬雅乐巅峰',
        primary: true,
      },
      {
        id: 'c01-luoyang',
        name: '洛阳（中原）',
        nameEn: 'Luoyang (Central Plains)',
        coordinates: [112.45, 34.62],
        role: '周代礼乐源流与汉魏文人古琴名曲重镇',
      },
    ],
    multiLocationNote:
      '中国早期音乐史由南北双轴共同塑形：以随州古曾国为代表的汉淮荆楚之地，将青铜铸钟工艺与礼乐音响推向极致，也孕育了伯牙子期“知音”佳话；以洛阳为核心的中原礼乐中枢，则在周汉魏晋之间定型了七弦古琴的形制、文字谱与士大夫孤傲高洁的精神传统。',
    historicalNarrative:
      '在礼崩乐坏与百家争鸣并行的千年里，声音在中国绝非单纯的感官消遣，而是丈量天地秩序的尺度。西周以“礼乐治国”，将青铜编钟与石磬悬于宗庙殿堂，用庄严的金石之声定分止争；公元前 433 年随州曾侯乙墓深埋地下的六十五件青铜编钟，以三千余字错金铭文向后世证明：早在战国初年，先民便已掌握跨五个八度、中音区十二半音齐备的精微律学。\n\n然而当青铜钟架随着春秋战国的战火渐渐沉寂，另一种更私密、更内省的声音却在文人的膝头苏醒。七弦古琴脱胎于先秦雅乐，历经两汉相和歌与魏晋名士的淬炼，完成了从“庙堂祭器”到“君子之器”的蜕变——伯牙鼓琴而逢钟子期，蔡文姬流离塞外而悲歌十八拍，嵇康临刑洛阳东市而顾影弹《广陵散》。金石的恢弘与丝桐的清微，一外一内，奠定了中华音乐三千年的精神基因。',
    culturalSoil:
      '宗法礼制与“天人合一”宇宙观使律历同源——十二律既对应十二个月份，也维系着度量衡标准；而道家“大音希声”与儒家“乐而不淫、哀而不伤”的双重滋养，则让古琴成为中国知识分子独处时安顿灵魂的“无声之诗”。',
    signatureInstruments: ['青铜双音编钟', '编磬', '七弦古琴（丝弦）', '瑟', '排箫与篪'],
    theorySpotlight: {
      title: '三分损益法与五声音阶',
      subtitle: '一把剪刀、一根琴弦，如何算出华夏三千年的十二律？',
      intuitiveAnalogy:
        '想象你手握一根发出“宫音”的竹管或琴弦：把它截去三分之一（乘以 2/3，谓之“三分损一”），声音立刻拔高一个纯五度，得到“徵音”；再把新长度拉长三分之一（乘以 4/3，谓之“三分益一”），便向下落一个纯四度，得到“商音”。如此一减一加往复推演，就像用最朴素的木匠尺规，一步步量出整片天空的星位。',
      coreMechanics:
        '《管子·地员篇》最早完整记载了这套「三分损益法」：连续四次生律即可得到协和通透的宫、商、角、徵、羽五声音阶；继续推演至十一次，便形成黄钟、大吕、太簇等「十二律」。更惊人的是，曾侯乙编钟在实用中还通过钟壁合瓦形结构实现了“一钟双音”（正鼓音与侧鼓音相差大小三度），使古人无需现代十二平均律也能在多调之间灵活「旋宫转调」。而在古琴上，除了律制计算，演奏者更直接借助琴弦的物理振动开发出散音、按音、泛音“三音美学”，将自然泛音列化为清越空灵的声景。',
      listeningTakeaway:
        '聆听这一时期的作品时，先留意音阶中少了半音牵引后的舒展与辽阔——那正是五声骨架带来的“留白感”；再对比编钟敲击后的金属长鸣与古琴按滑间的吟猱余韵，体会中国人对“单音内部生命力”的极致迷恋。',
      glossaryRefs: ['sanfen-sunyi', 'pentatonic-scale', 'xuangong-zhuandiao', 'guqin-three-tones'],
      diagramId: 'tuning-comparison',
    },
    mediaKey: 'cluster-c01',
    fallbackMotif: 'guqin',
    composers: [
      {
        id: 'zeng-court-musicians',
        name: '曾国宫廷乐官与铸钟匠师',
        originalName: 'Court Musicians & Bronze Founders of Zeng',
        lifespan: '约公元前 5 世纪（战国初期）',
        locationId: 'c01-suizhou',
        epithet: '铸刻青铜乐律百科全书的无名先贤',
        bio: '公元前 433 年左右，在江汉平原北缘的古曾国，一批技艺超绝的青铜匠师与乐官为曾侯乙铸造了重逾两吨半的六十五件编钟。他们不仅精通声学冶金，更在钟体上用错金铭文详尽标注了曾、楚、周、晋、齐、申诸国的律名对照表，将一部活生生的先秦比较音乐学辞典永远封印在地下宫殿中。',
        styleDNA: ['金石雅乐', '一钟双音', '十二半音完备', '多国律名对照'],
        mediaKey: 'composer-zenghouyi-bells',
        fallbackMotif: 'drum',
        works: [
          {
            id: 'zenghouyi-bianzhong-ritual',
            title: '曾侯乙编钟礼乐（仿古音响重构）',
            originalTitle: 'Ritual Music of the Marquis Yi of Zeng Bianzhong',
            yearLabel: '约公元前 433 年器物 / 当代考古重构',
            duration: '6–10 分钟（视礼乐套曲重构而定）',
            instrumentation: '65 件青铜双音编钟、32 件编磬、建鼓、瑟、笙、排箫',
            entryLevel: 'beginner',
            moodTags: ['庄严', '金石之声', '远古礼仪', '宏阔'],
            story:
              '1978 年湖北随州擂鼓墩古墓开启时，满室积水缓缓退去，六十五件青铜编钟竟在沉睡两千四百年后依然稳悬于铜人托举的三层曲尺形钟架上。更令世界音乐史学界震动的是，测音实验揭示每口甬钟竟能发出两个清晰独立的乐音——敲击正面“隧部”与侧面“鼓部”，音高精准相差大三度或小三度。当沉雄低音钟如雷霆滚过殿堂、清脆高音钮钟如星雨倾泻，我们听见的不再是想象中的原始敲打，而是足以自由转调的先秦交响王国。',
            theoryHighlight: {
              concept: '合瓦形“一钟双音”与旋宫转调实证',
              explanation:
                '与欧洲圆形教堂钟声久震难停不同，曾侯乙编钟的横截面呈杏仁般的“合瓦形”，并在内壁精细打磨出调音槽。这一几何构造使敲击正、侧两部时激发互不干扰的两种驻波模态，余音衰减迅速，从而能以清澈的旋律线条演奏快板并实现跨调「旋宫转调」，彻底推翻了西方曾认为中国古代仅有五声无半音的偏见。',
              glossaryRefs: ['sanfen-sunyi', 'xuangong-zhuandiao', 'pentatonic-scale'],
            },
            listeningGuide: {
              mode: 'reconstruction',
              sourceArtifact:
                '1978 年随州曾侯乙墓出土 65 件青铜编钟（现藏湖北省博物馆）、32 件编磬及钟体 3755 字错金乐律铭文；先秦并无传世编钟旋律总谱。',
              reconstructionNote:
                '编钟的“音高与音色”是 100% 真实的物理考古遗产，但当年演奏的“具体旋律与节奏”已经失传。因此今天听到的编钟乐曲均为当代学者依据先秦《诗经》《楚辞》韵律及战国乐律文献进行的礼乐意象重构。',
              competingEditions: [
                {
                  scholarOrPerformer: '湖北省博物馆编钟乐团（原件测音与复制件礼乐套曲）',
                  approach: '采用 1:1 声学复制编钟，结合《楚商》《国殇》等拟古曲目，强调八音合奏与礼仪威仪。',
                  sonicCharacter: '铜磬交辉、低音钟共鸣深沉厚重，极富剧场与宗庙空间感。',
                },
                {
                  scholarOrPerformer: '中央音乐学院 / 黄翔鹏等音乐考古测音文献（1978–1984）',
                  approach: '直接录制原件单音、双音敲击与音阶测试，不加现代和声润色。',
                  sonicCharacter: '干脆冷峻、原汁原味，最能直听“正鼓音—侧鼓音”三度跳动的物理奇迹。',
                },
                {
                  scholarOrPerformer: '谭盾《1997：天·地·人》交响曲中的编钟段落',
                  approach: '借用曾侯乙原件或高仿编钟与现代交响乐团、童声合唱对话。',
                  sonicCharacter: '跨越古今的当代戏剧张力，但属于现代创作而非古代复原。',
                },
              ],
              crossVersionAnchors: [
                {
                  focus: '辨认“一钟双音”的短促颗粒感',
                  cue: '注意编钟发声后并不像西方大钟那样嗡嗡混成一片，而是清脆收束，所以能接连奏出明快的旋律线。',
                },
                {
                  focus: '三层音区的分工层次',
                  cue: '上层钮钟清亮如铃担纲主旋律，中层甬钟浑厚织就骨架，下层巨钟以极低沉的金属轰鸣标定乐段起讫。',
                },
              ],
              anchoredRecommendation: {
                edition: '湖北省博物馆编钟乐团《楚商》或《编钟古乐》（配合原件测音片段对照聆听）',
                searchTip: '搜索 "曾侯乙编钟 楚商 湖北省博物馆" 听拟古套曲；搜索 "曾侯乙编钟 原件 测音 一钟双音" 听真实文物音色。',
              },
            },
            searchQuery: '曾侯乙编钟 楚商 湖北省博物馆 原件测音',
          },
        ],
      },
      {
        id: 'boya',
        name: '伯牙（传）',
        originalName: 'Bo Ya (Attributed)',
        lifespan: '约公元前 6–前 5 世纪（春秋战国）',
        locationId: 'c01-suizhou',
        epithet: '山水入弦的“知音”鼻祖',
        bio: '相传为春秋晋国大夫，出使楚国途经汉阳江畔时对月鼓琴，唯有樵夫钟子期能从琴声中听出“巍巍乎若泰山”“洋洋乎若江河”。子期病逝后，伯牙破琴绝弦，终身不复鼓。这则流传两千五百年的传说，确立了中国音乐美学中“听者即共创者”的至高理想。',
        styleDNA: ['知音美学', '山水写意', '滚拂流水', '川派与管派交辉'],
        mediaKey: 'composer-boya',
        fallbackMotif: 'guqin',
        works: [
          {
            id: 'gaoshan-liushui',
            title: '高山流水（传世琴曲《流水》）',
            originalTitle: 'High Mountains and Flowing Water (Liushui)',
            yearLabel: '先秦托名 / 1425 年《神奇秘谱》定本 / 1876 年川派增补',
            duration: '约 7 分 30 秒',
            instrumentation: '七弦古琴独奏',
            entryLevel: 'beginner',
            moodTags: ['空灵', '奔涌', '知音', '山水画卷'],
            story:
              '传说伯牙与钟子期相遇的《高山流水》，至唐代分衍为《高山》与《流水》两曲，现存最早琴谱见于明初朱权《神奇秘谱》。清代道光年间，四川琴家张孔山在传统版本中妙手增入“七十二滚拂”一段，以骤雨般的左右手轮拂与大跨度滑音，将山间细流渐汇为惊涛裂岸的奇观。1977 年，美国宇航局发射“旅行者号”深空探测器，所携镀金铜唱片上唯一收录的中国乐曲，正是古琴大师管平湖演奏的《流水》——两千多年前江畔寻觅知音的丝弦余韵，如今正飘向太阳系之外的茫茫星海。',
            theoryHighlight: {
              concept: '古琴“三音”层次与写意音画',
              explanation:
                '全曲充分利用古琴「散、按、泛」三种截然不同的声学音色塑造水之百态：开篇以晶莹剔透的「泛音」如山泉滴石，中段以扎实浑厚的「散音」与吟猱婉转的「按音」写溪流曲折，至高潮“滚拂”段则以大拇指在多弦间疾速扫拂配合左手大幅度「绰注」滑音，在纯五声框架下幻化出惊心动魄的声响瀑布。',
              glossaryRefs: ['guqin-three-tones', 'pentatonic-scale', 'jianzipu'],
            },
            listeningGuide: {
              mode: 'living-tradition',
              notationAndTransmission:
                '传世版本皆以唐宋定型的「减字谱」记录指法而非固定节拍，故每一代琴家均须通过“打谱”（解读古谱并赋予节奏气口）与口传心授令乐曲重生。',
              schoolComparisons: [
                {
                  schoolOrMaster: '管平湖（九嶷派融会川派，1950s 录音 / 旅行者号版本）',
                  character: '刚健雄浑、铁画银钩，滚拂段落气势磅礴而不失古朴苍劲，节拍张弛极具大师法度。',
                },
                {
                  schoolOrMaster: '卫仲乐 / 吴文光（今虞及虞山吴派演绎）',
                  character: '线条流畅润泽、文雅灵动，水势起伏更偏向江南水墨的清透与抒情。',
                },
                {
                  schoolOrMaster: '曾成伟 / 喻绍泽（蜀派 / 川派原脉）',
                  character: '躁急奔放、大开大合，左手滑音与滚拂凌厉痛快，尽显巴蜀峡江激流之险。',
                },
              ],
              aestheticAnchors: [
                {
                  dimension: '开篇泛音（约 0:00–1:10）',
                  cue: '仔细听清澈如玉珠落盘的泛音列，感受“山高水冷、涓滴初发”的空明意境。',
                },
                {
                  dimension: '七十二滚拂高潮（全曲中后段）',
                  cue: '左手大幅上下滑动叠加右手连绵扫拂，声音由涓涓细流陡变为飞瀑轰鸣，听丝弦摩擦木面的“走手音”质感。',
                },
                {
                  dimension: '尾声复归泛音',
                  cue: '惊涛骇浪倏然平息，琴声重新沉回辽阔平稳的江面，留下“大江东去”的悠长余白。',
                },
              ],
              referenceMasters: [
                {
                  performer: '管平湖（丝弦古琴）',
                  year: '1950s（1977 年入选旅行者号金唱片）',
                  note: '二十世纪最具历史标志性的版本，丝弦苍古雄劲，音韵穿透时空。',
                },
                {
                  performer: '曾成伟（川派传人）',
                  year: '1990s',
                  note: '原汁原味的张孔山川派脉络，滚拂段极具戏剧爆发力。',
                },
              ],
            },
            searchQuery: '管平湖 古琴 流水 旅行者号',
          },
        ],
      },
      {
        id: 'cai-wenji',
        name: '蔡文姬（传）',
        originalName: 'Cai Wenji (Cai Yan)',
        lifespan: '约 177 – 约 249（东汉末年）',
        locationId: 'c01-luoyang',
        epithet: '乱世弦歌的悲情女琴家',
        bio: '东汉大儒兼琴律学家蔡邕之女，自幼能听声辨弦（“蔡女辨琴”）。董卓乱政时被掳入南匈奴十二载，育有二子；后得曹操以重金赎归中原，归途与幼子生离死别。她以身世之痛写就流传千古的骚体长诗与琴歌题材，将胡地芦笳的凄厉之音化入中原七弦丝桐。',
        styleDNA: ['琴歌抒情', '胡汉交融', '长篇套曲结构', '沉郁悲慨'],
        mediaKey: 'composer-cai-wenji',
        fallbackMotif: 'guqin',
        works: [
          {
            id: 'hujia-shibapai',
            title: '胡笳十八拍（《大胡笳》/ 琴歌传本）',
            originalTitle: 'Eighteen Songs of a Nomad Flute',
            yearLabel: '东汉末年题材 / 明《风宣玄品》《琴学心声》传谱',
            duration: '约 14–18 分钟',
            instrumentation: '七弦古琴独奏（或古琴自弹自唱琴歌）',
            entryLevel: 'intermediate',
            moodTags: ['悲怆', '苍茫', '思乡', '母爱离愁'],
            story:
              '汉末中原板荡，才女蔡文姬在胡尘大漠中度过十二个春秋，最终在“归汉则弃子、留胡则断乡”的撕裂抉择中踏上南归之路。后世将这份动人肺腑的乱世哀歌谱为大型古琴套曲，分为《大胡笳》《小胡笳》及十八段琴歌《胡笳十八拍》。琴声刻意模仿塞外游牧民族吹奏的卷叶芦笛“胡笳”——那种苍凉呜咽的大跳滑音与高亢悲鸣，成为汉代中原雅乐与草原音响跨文化交融的最早情感丰碑。',
            theoryHighlight: {
              concept: '紧五弦调式与拟声滑音叙事',
              explanation:
                '传世《大胡笳》与《胡笳十八拍》常采用非正调的「慢三弦」或「紧五弦」定弦法，借由弦间音程关系的微妙偏移制造黯淡凄清的调式色彩；演奏中大量运用左手「吟」「猱」「撞」「逗」与高把位大跨度滑音，直接以丝弦模拟游牧民族吹管乐器胡笳的苍劲啸鸣。',
              glossaryRefs: ['guqin-three-tones', 'xuangong-zhuandiao', 'jianzipu'],
            },
            listeningGuide: {
              mode: 'living-tradition',
              notationAndTransmission:
                '分为纯器乐大曲（明《神奇秘谱》所录《大胡笳》《小胡笳》）与带词琴歌（明清《琴学心声》《五知斋琴谱》所录《胡笳十八拍》）两大传承支脉。',
              schoolComparisons: [
                {
                  schoolOrMaster: '吴景略（虞山吴派《胡笳十八拍》纯器乐打谱）',
                  character: '跌宕起伏、情感炽烈而克制，善以细腻的左手吟猱呈现“悲而不失其雅”的悲剧美。',
                },
                {
                  schoolOrMaster: '管平湖 / 姚丙炎（《大胡笳》古谱打谱）',
                  character: '古拙苍凉、骨力遒劲，更凸显边塞荒漠的辽阔苍茫与汉唐古调的沉厚气质。',
                },
                {
                  schoolOrMaster: '陈雷激 / 龚一等当代琴歌合作版',
                  character: '将古琴伴奏与低回沧桑的人声吟唱结合，逐拍直听“生离死别”的叙事推进。',
                },
              ],
              aestheticAnchors: [
                {
                  dimension: '胡笳拟声的高音滑啸',
                  cue: '注意左手滑向高音徽位时的尖锐长滑音，犹如塞北朔风中呜咽的芦笛声划破长空。',
                },
                {
                  dimension: '十八拍的回环与推进',
                  cue: '全曲篇幅宏大，留意主题动机如何在不同音区反复变奏——由初离故土的惊惶，步步沉淀为与子诀别时的撕心裂肺，最终归于苍茫叹息。',
                },
              ],
              referenceMasters: [
                {
                  performer: '吴景略（古琴独奏《胡笳十八拍》）',
                  year: '1956 / 1979',
                  note: '现代古琴史上极具感染力的经典标杆，刚柔并济、如泣如诉。',
                },
                {
                  performer: '管平湖（古琴独奏《大胡笳》）',
                  year: '1950s',
                  note: '苍劲浑厚，展现早期器乐大曲的雄浑骨骼。',
                },
              ],
            },
            searchQuery: '吴景略 古琴 胡笳十八拍',
          },
        ],
      },
      {
        id: 'ji-kang',
        name: '嵇康',
        originalName: 'Ji Kang',
        lifespan: '224 – 263（三国曹魏）',
        locationId: 'c01-luoyang',
        epithet: '洛阳东市绝响千古的竹林名士',
        bio: '“竹林七贤”的精神领袖，身高七尺八寸、风姿龙章凤姿，既是精研声律美学的思想家（著有《声无哀乐论》），更是魏晋最负盛名的古琴大师。因不屈于司马氏权贵遭构陷下狱，公元 263 年临刑洛阳东市，三千太学生请愿免死未果。嵇康索琴一曲《广陵散》，叹曰“广陵散于今绝矣”，从容就义。',
        styleDNA: ['金戈铁马', '慢商奇调', '反抗风骨', '鸿篇巨制'],
        mediaKey: 'composer-ji-kang',
        fallbackMotif: 'guqin',
        works: [
          {
            id: 'guangling-san',
            title: '广陵散',
            originalTitle: 'Guangling San (Melody of Guangling)',
            yearLabel: '汉魏古曲 / 1425 年《神奇秘谱》存录 45 段',
            duration: '约 22 分钟（全本）',
            instrumentation: '七弦古琴独奏',
            entryLevel: 'intermediate',
            moodTags: ['慷慨', '悲壮', '冷峻', '锋芒毕露'],
            story:
              '很少有一首器乐曲像《广陵散》这样，与一位思想家的生死血肉相连。公元 263 年洛阳东市刑场上，日影西斜，嵇康顾视日影，坦然抚完此曲而叹“绝矣”。幸而此曲并未真正断绝，历经千年秘传，最终以四十五段惊人篇幅保存于明初《神奇秘谱》中。它一反古琴“和平中正”的常规审美，全曲讲述战国义士聂政刺杀韩王复仇的壮烈故事——从“井里”磨剑的潜伏压抑，到“正声”大段中的刀剑铿锵与血战突围，堪称中国古代最具史诗杀伐气的器乐交响。',
            theoryHighlight: {
              concept: '“慢商调”同音双弦与激烈拨刺技法',
              explanation:
                '《广陵散》采用罕见的“慢商调”（将第二弦调低大二度，与第一弦同音），借由两根最低沉的粗弦共振轰鸣，打破传统文人琴曲温润含蓄的平衡；右手更密集使用「拨刺」「泼刺」「滚拂」等强烈双弦撞击技法，以及尖锐的不协和切分重音，构筑出古代器乐罕见的戏剧冲突张力。',
              glossaryRefs: ['guqin-three-tones', 'xuangong-zhuandiao', 'jianzipu'],
            },
            listeningGuide: {
              mode: 'living-tradition',
              notationAndTransmission:
                '明朱权《神奇秘谱·太古神品》完整保存了 45 段减字谱，分开指、小序、大序、正声、乱声、后序六大部分；二十世纪由管平湖、吴景略等大师分别打谱复活。',
              schoolComparisons: [
                {
                  schoolOrMaster: '管平湖（全本或节本打谱，1950s）',
                  character: '疾风骤雨、杀气腾腾，极具战国侠客赴死的凛冽英雄气概，是后世最广泛传习的蓝本。',
                },
                {
                  schoolOrMaster: '吴景略 / 李祥霆（虞山吴派及当代名家）',
                  character: '在刚烈锋芒之中融入更多节奏呼吸与戏剧明暗对比，情绪层层蓄势爆发。',
                },
                {
                  schoolOrMaster: '陈长林（闽派科学考据打谱）',
                  character: '严守《神奇秘谱》原谱字法并补全少弹段落，结构严密、古意深醇。',
                },
              ],
              aestheticAnchors: [
                {
                  dimension: '双低音弦的“雷霆底色”',
                  cue: '一开篇就能感到与《流水》截然不同的厚重暗涌——同音一、二弦齐拨时有如战鼓擂动。',
                },
                {
                  dimension: '“正声”与“乱声”的激斗节奏',
                  cue: '留意右手强烈下劈的「泼刺」声响和反复逼近的短促动机，仿佛刺客殿前拔剑、兵刃交锋的瞬间定格。',
                },
                {
                  dimension: '尾声的凛然归寂',
                  cue: '激烈冲突之后并未落入软弱悲泣，而是昂首收束，余韵中透出嵇康“非汤武而薄周孔”的孤高骨气。',
                },
              ],
              referenceMasters: [
                {
                  performer: '管平湖（丝弦古琴）',
                  year: '1956',
                  note: '公认的现代打谱开山之作，金石铿锵、撼人心魄。',
                },
                {
                  performer: '林友仁 / 丁承运（全本演绎）',
                  year: '1990s–2000s',
                  note: '完整呈现 22 分钟宏大架构，层次清晰、古韵苍茫。',
                },
              ],
            },
            searchQuery: '管平湖 古琴 广陵散',
          },
        ],
      },
      {
        id: 'qiu-ming',
        name: '丘明（传谱）',
        originalName: 'Qiu Ming (Transmitter)',
        lifespan: '494 – 590（南北朝梁陈）',
        locationId: 'c01-luoyang',
        epithet: '以文字谱封存六朝琴音的隐逸禅师',
        bio: '会稽人，南朝梁代末年隐居九嶷山修道，专精古琴《幽兰》一曲，据称源出汉魏旧调（旧题孔子作）。其弟子以繁复详尽的文字记下全曲每一个左右手指法，唐代写本东渡日本并秘藏于京都神护寺千年，成为人类现存最古老的古琴曲谱实物。',
        styleDNA: ['世界现存最古琴谱', '文字谱记谱', '古朴散漫', '六朝遗音'],
        mediaKey: 'composer-qiu-ming',
        fallbackMotif: 'scroll',
        works: [
          {
            id: 'jieshi-diao-youlan',
            title: '碣石调·幽兰',
            originalTitle: 'Jieshi Diao Youlan (Solitary Orchid)',
            yearLabel: '六朝传谱 / 唐代写卷（现藏东京国立博物馆）',
            duration: '约 8–12 分钟（因打谱节奏而异）',
            instrumentation: '七弦古琴独奏',
            entryLevel: 'deep',
            moodTags: ['幽微', '苍古', '孤芳自赏', '时间化石'],
            story:
              '在唐代曹柔发明简明“减字谱”之前，古人如何记录一首复杂的古琴曲？答案就藏在日本京都神护寺珍藏千年的《碣石调·幽兰》唐写卷中。这卷长逾四米的黄麻纸古抄本，竟用整整四千九百多个汉字，逐字逐句描述“耶卧中指，十徽上半寸许按商……”般的指法细节，被称为“文字谱”。清末学者黎庶昌与杨守敬在日本访得并影刻回国，让这朵深埋谷底的“六朝幽兰”在一千三百年后重见天日。它宛如一块声音的琥珀，定格了减字谱时代以前最真实的汉魏六朝琴学面貌。',
            theoryHighlight: {
              concept: '文字谱（减字谱前身）与清商调古音阶',
              explanation:
                '文字谱详细记录了弦位、徽位与指法动作，却完全不标示节拍与时值；同时《幽兰》频繁使用传统五声之外的偏音（清角、变宫），呈现出介于汉代清商乐与六朝文人琴调之间的奇异古雅音色，为研究唐以前「减字谱」诞生史与古音阶演变提供了独一无二的实物坐标。',
              glossaryRefs: ['jianzipu', 'guqin-three-tones', 'pentatonic-scale'],
            },
            listeningGuide: {
              mode: 'reconstruction',
              sourceArtifact:
                '唐代写本《碣石调·幽兰》第五卷文字谱（原藏京都神护寺，现藏日本东京国立博物馆，日本国宝），无节拍记号，仅存指法与分段提示。',
              reconstructionNote:
                '因为文字谱对节奏留白极大，且若干六朝古指法（如“半扶”“耶卧”）已失传，当代不同琴家的“打谱”并非同一乐曲的微调，而是近乎重塑不同性格的古调解读——同一份文字谱，既能弹出苍劲峻拔的魏晋风骨，也能弹出低回绵密的幽谷叹息。',
              competingEditions: [
                {
                  scholarOrPerformer: '管平湖（1954 年打谱）',
                  approach: '参照古籍体例，注重乐句的骨力与节拍顿挫，气韵苍古挺拔。',
                  sonicCharacter: '厚重端庄、古风凛然，宛若幽兰挺立寒岩，最具历史厚重感。',
                },
                {
                  scholarOrPerformer: '姚丙炎（浙派节奏重构打谱）',
                  approach: '深挖六朝拍节规律，以清晰而富有弹性的三拍/散板交替重塑旋律律动。',
                  sonicCharacter: '跌宕灵动、清越疏朗，大大降低了普通听众听古曲的晦涩感。',
                },
                {
                  scholarOrPerformer: '徐立孙 / 成公亮 / 陈长林等打谱本',
                  approach: '徐立孙偏梅庵清润，成公亮融文人散淡与现代呼吸感，陈长林则逐字考订古指法细节。',
                  sonicCharacter: '细腻绵长、幽微含蓄，突出“无人自芳”的深沉内省。',
                },
              ],
              crossVersionAnchors: [
                {
                  focus: '开篇低沉幽微的“入谷”意象',
                  cue: '无论哪个打谱版本，前段都在中低音区盘桓吟咏，仔细听那些不同于常规五声的“幽暗半音”色彩。',
                },
                {
                  focus: '第四段泛音华彩的“豁然开朗”',
                  cue: '全曲压抑盘旋许久后，尾段突然绽放大片清澈晶莹的泛音列，如同拨开幽谷迷雾得见清风朗月。',
                },
              ],
              anchoredRecommendation: {
                edition: '入门首推姚丙炎或成公亮打谱版，进阶强烈建议对照聆听管平湖丝弦版',
                searchTip: '分别搜索 "管平湖 碣石调 幽兰" 与 "成公亮 幽兰" 对照同一份唐代文字谱如何长出截然不同的呼吸节奏。',
              },
            },
            searchQuery: '管平湖 碣石调 幽兰 古琴',
          },
        ],
      },
    ],
  },
  {
    id: 'c02',
    eraId: 'era-01',
    title: '古希腊与地中海·毕达哥拉斯音律与悲剧颂歌',
    subtitle: '天体和谐的数学法则、酒神剧场合唱与石碑上的生命箴言',
    regionLabel: '古希腊与爱琴海 · 德尔菲 / 特拉勒斯',
    regionGroup: 'europe',
    periodLabel: '约前 600 – 公元 200',
    locations: [
      {
        id: 'c02-delphi',
        name: '雅典与德尔菲',
        nameEn: 'Athens & Delphi',
        coordinates: [22.50, 38.48],
        role: '悲剧合唱、阿波罗神殿祭歌与乐理哲学中枢',
        primary: true,
      },
      {
        id: 'c02-tralles',
        name: '特拉勒斯（小亚细亚）',
        nameEn: 'Tralles (Asia Minor)',
        coordinates: [27.84, 37.84],
        role: '希腊化爱琴海东岸重镇，《塞基洛斯墓志铭》出土地',
      },
    ],
    multiLocationNote:
      '古希腊音乐文化（Mousikē）横跨整个爱琴海盆地：雅典的狄俄尼索斯剧场与德尔菲阿波罗圣殿奠定了悲剧合唱、宗教颂歌与乐律哲学，而小亚细亚西岸的特拉勒斯（今土耳其艾登附近）则保存了人类历史上最早带完整音高与节奏记谱的独立歌曲石碑。两地共享同一套希腊字母记谱体系与调式理论。',
    historicalNarrative:
      '在古希腊人眼中，“音乐”（Mousikē）一词涵盖诗歌、旋律、舞蹈与哲学教化——它不仅是缪斯女神赐予人类的礼赞，更是宇宙数学秩序的听觉显影。约公元前六世纪，毕达哥拉斯在单弦琴上揭示了弦长整数比与协和音程的奥秘，使音乐正式跻身与算术、几何、天文并列的“自由七艺”核心；柏拉图与亚里士多德甚至在《理想国》《政治学》中严肃争论：究竟该让少年聆听刚毅的多利亚调式，还是禁止令人柔靡的吕底亚调式？\n\n从雅典露天石阶剧场里伴随双管奥洛斯笛起舞的悲剧合唱队，到德尔菲高山圣殿石墙上铭刻的阿波罗赞歌，再到小亚细亚一座小小大理石墓柱上的《塞基洛斯墓志铭》，古希腊音乐虽因历史沧桑仅存数十件残碑与莎草纸碎片，却以一套精密的字母记谱法和四音列理论，悄然塑造了此后两千年西方音乐的全部基石。',
    culturalSoil:
      '城邦公民的公共节庆（酒神节悲剧竞赛、皮提亚竞技会）让音乐成为集体伦理与宗教仪式的中心；太阳神阿波罗的基萨拉竖琴象征理性节制，酒神狄俄尼索斯的奥洛斯双管笛则代表狂喜宣泄——这两种张力后来被尼采升华为西方艺术永恒的“日神与酒神精神”。',
    signatureInstruments: ['基萨拉琴（Kithara）', '里拉琴（Lyre）', '奥洛斯双管笛（Aulos）', '水压管风琴（Hydraulis）', '帧鼓（Tympanon）'],
    theorySpotlight: {
      title: '泛音列、毕达哥拉斯音律与四音列',
      subtitle: '为什么古希腊人相信，一根绷紧的琴弦藏着星辰运转的密码？',
      intuitiveAnalogy:
        '把一根琴弦按在正中 1/2 处拨动，声音陡然升高一个纯八度；按在 2/3 处，奏出宽广明亮的纯五度；按在 3/4 处，得到安稳的纯四度。对古希腊哲人而言，1:2:3:4 这组被称为“四元数（Tetractys）”的完美比例竟然正好对应人耳最感和谐的音程，这绝非巧合，而是宇宙本身按数字谱曲的铁证。',
      coreMechanics:
        '古希腊乐理以四个音构成的「四音列（Tetrachord）」为积木——两端固定为纯四度框架，中间两个活动音的位置决定了三大“音类”：自然音类（全全半）、半音类（小三+半+半）以及惊人的微分音“等音类”（大三+四分之一音+四分之一音）。将两个四音列拼接便组成八度音阶与各具伦理性格的调式（多利亚、弗里吉亚、吕底亚等）。尽管中世纪拉丁学者在转译时阴差阳错地把希腊调式名称张冠李戴，但「教会调式」与「毕达哥拉斯五度相生律」依然直接流淌着古希腊乐理的血液。',
      listeningTakeaway:
        '聆听古希腊复原音乐时，请放下现代钢琴和声的习惯——它是高度透明的单旋律（或伴以微妙异音装饰的里拉琴），节奏紧贴希腊语诗律的长短音节，甚至常出现五拍子与微分音的冷峻色彩。',
      glossaryRefs: ['pythagorean-tuning', 'overtone-series', 'church-modes'],
    },
    mediaKey: 'cluster-c02',
    fallbackMotif: 'lyre',
    composers: [
      {
        id: 'seikilos',
        name: '塞基洛斯',
        originalName: 'Seikilos',
        lifespan: '约公元 1 – 2 世纪（希腊化罗马时期）',
        locationId: 'c02-tralles',
        epithet: '将生命短歌刻进大理石永恒的旅人',
        bio: '关于塞基洛斯的生平，历史仅在土耳其特拉勒斯出土的一截圆柱形大理石墓碑上留下只言片语：他为亡妻（或挚亲）欧忒耳珀立碑，刻下“我是铭石，亦是影像；塞基洛斯将我置于此地，作为不朽回忆的永恒标志”，并亲手附上一首仅四句歌词却音高、节拍毫厘不差的哀悼短歌。',
        styleDNA: ['完整古希腊记谱', '明澈哀而不伤', '伊阿斯提亚调式', '短诗箴言'],
        mediaKey: 'composer-seikilos',
        fallbackMotif: 'lyre',
        works: [
          {
            id: 'seikilos-epitaph',
            title: '塞基洛斯墓志铭',
            originalTitle: 'Epitaph of Seikilos (Σείκιλος)',
            yearLabel: '约公元 1 – 2 世纪',
            duration: '约 1 分 30 秒 – 3 分钟（依反复与器乐间奏而定）',
            instrumentation: '人声独唱，现代复原常配古里拉琴、基萨拉琴或双管笛',
            entryLevel: 'beginner',
            moodTags: ['旷达', '淡淡忧伤', '晶莹', '千年回响'],
            story:
              '1883 年，工人在土耳其艾登（古特拉勒斯）修筑铁路时挖出一截不起眼的大理石柱。柱身一段优美的希腊文诗行上方，密密麻麻刻着奇特的字母与横杠点画。学者破译后惊喜地发现，这是全人类迄今发现的最早一首“首尾完整、既有精确音高又有明确节奏”的乐谱！短短四句歌词写道：“趁你活着，便尽情闪耀吧；切莫为任何事忧伤。生命不过须臾片刻，时间终将索回一切。”跨越近两千年光阴，这首小调竟奇迹般地流畅上口，毫无晦涩之感，宛如一位微笑着与死亡和解的古人隔空轻唱。',
            theoryHighlight: {
              concept: '古希腊字母音高记谱与节奏长短符',
              explanation:
                '石碑在歌词每个音节上方刻有古希腊声乐字母（如 C、Z、K、I）精确标示绝对音高，并在字母之上附加横线（代表两拍）、折角线（代表三拍）与重音点。全曲落于古希腊命名中的「伊阿斯提亚调/弗里吉亚八度类」（按现代调式听感类似带有清朗大六度的混合利底亚/多利亚明暗交织色彩），开头一个干脆利落的纯五度上行跳进，立刻奠定了既光明又怅惘的动人气质。',
              glossaryRefs: ['pythagorean-tuning', 'church-modes', 'phrygian-mode'],
            },
            listeningGuide: {
              mode: 'reconstruction',
              sourceArtifact:
                '公元 1–2 世纪小亚细亚特拉勒斯大理石墓柱（现藏丹麦哥本哈根国家博物馆）。音高与节奏记号几乎无争议，唯一不确定处在于伴奏乐器、演奏速度与古希腊语发音细节。',
              reconstructionNote:
                '相比其他高度残缺的远古乐谱，《塞基洛斯墓志铭》的旋律本身已 95% 确定；各现代版本的巨大听觉差异，主要来自编配取向——究竟是朴素清唱、中东/爱琴海民间风味合奏，还是静谧的独奏里拉琴？',
              competingEditions: [
                {
                  scholarOrPerformer: '马德里古乐团 Atrium Musicae de Madrid（Gregorio Paniagua 指挥，1979）',
                  approach: '以丰富艳丽的古乐器复原组合（里拉琴、双管笛、打击乐）配以戏剧化的情绪渲染。',
                  sonicCharacter: '色彩斑斓、略带忧郁神秘的地中海古风，传播最广、极易入耳。',
                },
                {
                  scholarOrPerformer: '佩特罗斯·塔布里斯 Petros Tabouris / 希腊古乐复兴学派',
                  approach: '遵循现代与古典希腊歌谣语韵，采用复原基萨拉琴、潘杜拉鲁特琴与朴素男声吟唱。',
                  sonicCharacter: '温暖质朴、极具爱琴海乡愁与诗朗诵般的自然律动。',
                },
                {
                  scholarOrPerformer: '迈克尔·利维 Michael Levy（独奏里拉琴版）与 Kérylos 古乐团（Annie Bélis）',
                  approach: 'Levy 以极简古里拉琴纯器乐弹拨突出旋律清澈感；Annie Bélis 则严格依据古希腊语音学与学术复原器乐演奏。',
                  sonicCharacter: '清冷纯净、无现代混响干扰，最接近两千年前墓园献祭时的私密静谧。',
                },
              ],
              crossVersionAnchors: [
                {
                  focus: '开篇标志性的纯五度上行（"Ho-son zes"）',
                  cue: '不管听哪个版本，前两个音干净利落的纯五度仰望感就是整首歌的灵魂密码——瞬间打开通透豁达的情绪。',
                },
                {
                  focus: '句尾缓缓下行的叹息收束',
                  cue: '第四句唱到“时间终将索回一切”时，旋律在细碎的下行级进中轻轻落地，像暮色慢慢漫过石碑。',
                },
              ],
              anchoredRecommendation: {
                edition: '推荐先听 Ensemble Kérylos（学术还原）再对照 Petros Tabouris 或 Atrium Musicae de Madrid',
                searchTip: '搜索 "Seikilos Epitaph Ensemble Kerylos" 或 "Seikilos Epitaph Petros Tabouris"；纯器乐版搜 "Michael Levy Seikilos"。',
              },
            },
            searchQuery: 'Seikilos Epitaph Ensemble Kerylos ancient Greek music',
          },
        ],
      },
      {
        id: 'athenaeus-limenius',
        name: '阿特纳俄斯与利梅尼俄斯',
        originalName: 'Athenaeus & Limenius of Athens',
        lifespan: '活跃于公元前 128 年（希腊化雅典）',
        locationId: 'c02-delphi',
        epithet: '在德尔菲圣殿铭刻太阳神史诗的双璧',
        bio: '公元前 128 年，雅典城邦组织浩荡的宗教朝圣团“皮提亚祭礼（Pythaïs）”奔赴德尔菲阿波罗圣殿。雅典作曲家阿特纳俄斯与基萨拉琴师利梅尼俄斯分别创作了两首宏伟的《阿波罗颂歌》，获颁公民荣誉并被永久镌刻于雅典人宝库的石壁之上，成为古希腊现存最长的成篇乐谱。',
        styleDNA: ['圣殿祭歌', '五拍子节律', '半音阶戏剧转调', '声乐与器乐双记谱法'],
        mediaKey: 'composer-delphic-hymns',
        fallbackMotif: 'lyre',
        works: [
          {
            id: 'delphic-hymns-apollo',
            title: '德尔菲太阳神阿波罗颂歌（第一、二首）',
            originalTitle: 'First and Second Delphic Hymns to Apollo',
            yearLabel: '公元前 128 / 127 年',
            duration: '约 7–10 分钟（两首合奏或分奏）',
            instrumentation: '男声合唱、基萨拉琴、奥洛斯双管笛',
            entryLevel: 'intermediate',
            moodTags: ['神圣', '奇诡', '节庆游行', '戏剧性'],
            story:
              '1893 年，法国考古队在希腊德尔菲圣殿废墟中清理雅典人宝库外墙时，惊奇地发现二十余块布满古希腊音乐符号的大理石刻板。这两首公元前 128 年献给阿波罗的圣殿颂歌，描绘了雅典朝圣队伍穿行阿提卡山岭、礼赞阿波罗诞于提洛岛并射杀巨蟒皮同的英雄伟业。更神奇的是，第一首使用“声乐记谱法”，第二首则使用“器乐记谱法”——同一面石墙仿佛一块音乐界的罗塞塔石碑，让现代学者得以相互印证古希腊两套记谱体系的精确对应关系。',
            theoryHighlight: {
              concept: '五拍子“阿波罗祭歌律”与半音类惊险转调',
              explanation:
                '不同于后世欧洲习以为常的二拍或三拍，《德尔菲颂歌》通篇以极具动感的五拍子（5/8 拍，称作 Paeonic / Cretic 律，强-弱-弱-次强-弱）推进；更令现代听众意外的是，当歌词唱到巨蟒皮同嘶鸣翻腾的段落时，作曲家大胆切入紧密狭小的半音音程（Chromatic genus），以突兀扭曲的旋律线条直接刻画神话中的惊悚画卷，堪称两千年前的“标题音乐”奇观。',
              glossaryRefs: ['pythagorean-tuning', 'church-modes', 'overtone-series'],
            },
            listeningGuide: {
              mode: 'reconstruction',
              sourceArtifact:
                '公元前 128 年德尔菲雅典人宝库南墙铭文石板（现藏德尔菲考古博物馆）。两首颂歌均有局部石面风化缺损，其中第一首保存较完整，第二首后半段缺口较多。',
              reconstructionNote:
                '学者已根据阿波罗颂歌严格的对仗诗律补全了部分残缺音符，但对于合唱是纯齐唱还是带八度/五度器乐支声、以及双管笛应如何吹奏持续低音，各古乐复原团队给出了风格迥异的听觉方案。',
              competingEditions: [
                {
                  scholarOrPerformer: 'Ensemble Kérylos（Annie Bélis 指导）',
                  approach: '忠实呈现石碑现存乐句，缺损处谨慎留白或按古希腊语重音轻补，音色清澈肃穆。',
                  sonicCharacter: '庄重典雅、节奏紧扣 5/8 诗步，仿佛真实置身于山风拂面的德尔菲露天石殿。',
                },
                {
                  scholarOrPerformer: 'Ensemble De Organographia（Philip Neuman 等）',
                  approach: '注重双管奥洛斯笛的粗砺簧片音色与古代基萨拉琴的明快拨奏对话。',
                  sonicCharacter: '苍劲古朴、充满地中海古代祭祀的原始生命力。',
                },
                {
                  scholarOrPerformer: 'Daemonia Nymphe / 希腊当代重构乐团',
                  approach: '融入打击乐与强烈戏剧吟诵，将残片连缀为宏大仪式场域。',
                  sonicCharacter: '富有史诗气势与剧场感染力，但现代艺术再创作成分较高。',
                },
              ],
              crossVersionAnchors: [
                {
                  focus: '不对称的五拍子（5/8）舞步脉动',
                  cue: '试着在心里默数“1-2-3, 1-2”或“1-2, 1-2-3”——这种略带倾斜与推进感的节拍正是阿波罗祭歌最独特的标志。',
                },
                {
                  focus: '音高贴合希腊词调的“音乐朗诵感”',
                  cue: '你会发现词曲起伏非常贴合语言的声调抑扬；进入中段半音游走处，色彩陡然变得幽暗诡谲，那正是巨蟒皮同现身之时。',
                },
              ],
              anchoredRecommendation: {
                edition: '推荐 Ensemble Kérylos 的《Musiques de l\'Antiquité Grecque》专辑版或 Ensemble De Organographia 版',
                searchTip: '搜索 "First Delphic Hymn to Apollo Ensemble Kerylos" 或 "Delphic Hymn De Organographia"。',
              },
            },
            searchQuery: 'First Delphic Hymn to Apollo Ensemble Kerylos',
          },
        ],
      },
      {
        id: 'euripides',
        name: '欧里庇得斯',
        originalName: 'Euripides (Εὐριπίδης)',
        lifespan: '约公元前 480 – 前 406（古典雅典）',
        locationId: 'c02-delphi',
        epithet: '打破古典庄重、为悲剧注入心理狂澜的剧作家',
        bio: '古希腊三大悲剧大师中最年轻也最具争议的一位。与埃斯库罗斯和索福克勒斯不同，欧里庇得斯痴迷于剖析人性的撕裂、癫狂与激情，在音乐上更是大胆拥抱“新音乐”运动——引入曲折华丽的声乐花腔与惊心动魄的微分音转折，令保守派喜剧作家阿里斯托芬大呼惊骇。',
        styleDNA: ['雅典悲剧合唱', '微分音等音类', '癫狂多克米亚律', '心理戏剧先锋'],
        mediaKey: 'composer-euripides',
        fallbackMotif: 'scroll',
        works: [
          {
            id: 'euripides-orestes-stasimon',
            title: '《俄瑞斯忒斯》第一合唱曲残片',
            originalTitle: 'Stasimon Chorus from Orestes (Papyrus Vienna G 2315)',
            yearLabel: '公元前 408 年首演 / 约公元前 200 年莎草纸抄本',
            duration: '约 2–4 分钟',
            instrumentation: '悲剧合唱队、奥洛斯双管笛（Aulos）',
            entryLevel: 'deep',
            moodTags: ['惊悚', '狂乱', '悲剧宿命', '异色微分音'],
            story:
              '公元前 408 年雅典酒神节上，欧里庇得斯推出了心理惊悚巨作《俄瑞斯忒斯》：弑母复仇后的王子在复仇三女神（厄里倪厄斯）的追猎下陷入癫狂，合唱队在舞台中央发出惊惧哀呼。幸运的是，1892 年学者在埃及发现的一张公元前 200 年左右的莎草纸碎片，竟奇迹般保存了该剧第 338 至 344 行歌词及其原始乐谱！虽然短短七行字迹斑驳残缺，但它让我们在两千四百年后第一次真正听见了雅典古典悲剧的声音——原来它绝不是大理石雕像般冰冷的肃穆，而是充斥着刺耳双管笛声与微分音战栗的心理风暴。',
            theoryHighlight: {
              concept: '等音类（四分之一音）与狂乱多克米亚节拍',
              explanation:
                '残片最震撼学界的发现，是乐谱中清晰标示出紧密挤在半音范围内的微小音程（古希腊“等音类”中的「微分音」或窄半音集群），配合高度不规则、宛如急促喘息的「多克米亚（Dochmiac）」诗律，以及歌词间隙穿插的器乐休止符与呼喊符号（表明奥洛斯双管笛在句间骤然嘶鸣），以纯粹的声学焦灼外化主人公被复仇女神吞噬的神经崩溃。',
              glossaryRefs: ['quarter-tone', 'pythagorean-tuning', 'church-modes'],
            },
            listeningGuide: {
              mode: 'reconstruction',
              sourceArtifact:
                '奥地利国家图书馆藏维也纳莎草纸 G 2315（约公元前 200 年抄本），残存 7 行歌词、声乐字母音符及部分器乐间奏记号，纸片左右边缘均已损毁。',
              reconstructionNote:
                '该残片可能是唯一源自公元前 5 世纪古典悲剧黄金期的真迹乐谱（部分学者谨慎认为也可能是希腊化时期重演时的配乐）。由于左右残缺且涉及等音类四分之一音与半音类两种读法，不同学者的重构在音准微调与戏剧化程度上差异极大。',
              competingEditions: [
                {
                  scholarOrPerformer: 'Armand D\'Angour & Barnaby Brown（牛津大学古希腊音乐复原项目，2017–2018）',
                  approach: '牛津古典学者与古双管笛演奏家联合实证复原，精准吹奏等音类微分音与多克米亚急促诗步。',
                  sonicCharacter: '锋利刺骨、双管笛尖啸与合唱颤音交织，极具颠覆性的剧场紧张感。',
                },
                {
                  scholarOrPerformer: 'Ensemble Kérylos（Annie Bélis）与 Atrium Musicae de Madrid',
                  approach: 'Bélis 严谨保留残片边界并强调哀恸叙事；Paniagua 则以更饱满的戏剧氛围烘托残缺乐句。',
                  sonicCharacter: '庄悲深沉，突出悲剧合唱的宿命叹息而非极端尖锐。',
                },
              ],
              crossVersionAnchors: [
                {
                  focus: '如喘息与踉跄般的急促节拍',
                  cue: '听合唱队唱到“复仇女神啊，哭嚎吧”时那种失去重心的切分节奏——这正是古希腊剧场专门用来表现极度恐慌的节拍密码。',
                },
                {
                  focus: '双管笛刺破人声的“间奏尖鸣”',
                  cue: '留意乐句之间突然插进来的器乐短音（krousis），犹如复仇女神在暗处挥舞的鞭影。',
                },
              ],
              anchoredRecommendation: {
                edition: '强烈推荐牛津大学 Armand D\'Angour & Barnaby Brown 2018 年声学复原录音（配有清晰解说）',
                searchTip: '搜索 "Euripides Orestes papyrus Armand D\'Angour Barnaby Brown" 聆听震撼的微分音双管笛复原版。',
              },
            },
            searchQuery: 'Euripides Orestes chorus papyrus Armand D\'Angour',
          },
        ],
      },
      {
        id: 'mesomedes',
        name: '梅索梅德斯',
        originalName: 'Mesomedes of Crete (Μεσομήδης)',
        lifespan: '活跃于公元 2 世纪初（罗马哈德良时期）',
        locationId: 'c02-delphi',
        epithet: '跨越古典希腊与文艺复兴的宫廷琴歌大师',
        bio: '生于克里特岛，曾为罗马帝国嗜好希腊文化的皇帝哈德良身边的自由民与宫廷乐师。幸运的是，他的数首赞歌并非深埋地下，而是经由拜占庭中世纪手抄本代代抄录流传下来；1581 年，伽利略之父文森佐·伽利莱将其首次刊印，直接点燃了佛罗伦萨文人复兴古希腊歌剧的梦想。',
        styleDNA: ['罗马帝国希腊化雅乐', '基萨拉独唱颂歌', '清晰自然音阶', '连接古代与文艺复兴'],
        mediaKey: 'composer-mesomedes',
        fallbackMotif: 'lyre',
        works: [
          {
            id: 'mesomedes-hymn-to-the-muse',
            title: '致缪斯与太阳神颂歌',
            originalTitle: 'Hymn to the Muse & Hymn to Helios',
            yearLabel: '约公元 130 年',
            duration: '约 4 分钟',
            instrumentation: '独唱人声、基萨拉琴（Kithara）',
            entryLevel: 'beginner',
            moodTags: ['明朗', '古典雅致', '颂赞', '如沐晨光'],
            story:
              '如果说《俄瑞斯忒斯》残片展示了古希腊音乐惊骇诡谲的一面，那么克里特诗人梅索梅德斯在罗马哈德良宫廷写下的《致缪斯颂歌》与《致太阳神颂歌》，则如地中海清晨的海风般澄澈优雅。公元 1581 年，音乐理论家文森佐·伽利莱在佛罗伦萨第一次将这些经拜占庭修道院幸存下来的希腊乐谱付梓印刷——虽然当时欧洲人尚未完全破译其记谱法，但正是对梅索梅德斯“一字一音、词乐合一”理想的追慕，催生了二十年后蒙特威尔第笔下西方歌剧的诞生。',
            theoryHighlight: {
              concept: '自然音阶吕底亚调与一字一音朗诵美',
              explanation:
                '梅索梅德斯摒弃了早期晦涩的微分音，回到清澈平衡的自然音阶（古希腊吕底亚调，听感接近现代白键自然大/小调转换），旋律紧扣古希腊长短诗律行进，句式方整呼应，清晰展示了古代希腊单声歌谣如何一步步过渡到早期基督教「教会调式」圣咏的审美土壤。',
              glossaryRefs: ['church-modes', 'pythagorean-tuning', 'overtone-series'],
            },
            listeningGuide: {
              mode: 'reconstruction',
              sourceArtifact:
                '经由中世纪拜占庭乐论手抄本（如威尼斯圣马可图书馆抄本）流传至今，1581 年由文森佐·伽利莱首次公开刊行，旋律线完整保存。',
              reconstructionNote:
                '中世纪手抄本对音高保留甚佳，但偶尔省略部分节奏符，且未写明基萨拉琴的具体伴奏织体；现代复原通常依据古希腊扬抑格（Iambic / Anapestic）诗律还原节拍，并以拨弦轻托人声。',
              competingEditions: [
                {
                  scholarOrPerformer: 'Ensemble Kérylos（《致缪斯颂歌》&《致太阳神颂歌》）',
                  approach: '以明净的女高音/男中音搭配轻盈的复原基萨拉琴，忠实恪守古典诗律重音。',
                  sonicCharacter: '阳光明媚、线条流畅如雕塑，毫无古老残片的晦涩距离感。',
                },
                {
                  scholarOrPerformer: 'Petros Tabouris / Christodoulos Halaris',
                  approach: '融入希腊东正教拜占庭圣咏的绵长气息与丰富拨弦共鸣。',
                  sonicCharacter: '恢弘华丽、历史纵深感强，凸显希腊化晚期向拜占庭过渡的音响桥梁。',
                },
              ],
              crossVersionAnchors: [
                {
                  focus: '祈请缪斯降临的平和拱形旋律',
                  cue: '留意乐句大多呈舒缓的“拱形”升降——先轻快扬起呼唤神名，再从容落回主音，极富古典理性之美。',
                },
                {
                  focus: '从神秘过渡到“似曾相识”的听觉瞬间',
                  cue: '对比《俄瑞斯忒斯》的怪诞紧张，你会惊讶于梅索梅德斯的曲调已隐隐透出后世欧洲圣咏与民歌的亲切轮廓。',
                },
              ],
              anchoredRecommendation: {
                edition: '推荐 Ensemble Kérylos 的《Hymn to the Muse》或 Petros Tabouris 复原录音',
                searchTip: '搜索 "Mesomedes Hymn to the Muse Ensemble Kerylos" 或 "Mesomedes Hymn to Helios"。',
              },
            },
            searchQuery: 'Mesomedes Hymn to the Muse Ensemble Kerylos',
          },
        ],
      },
    ],
  },
  {
    id: 'c03',
    eraId: 'era-01',
    title: '古印度吠陀至笈多·萨摩吠陀与拉格美学渊源',
    subtitle: '恒河畔不绝三千年的圣咏余韵、二十二微音与“味”的心灵哲学',
    regionLabel: '北印度恒河流域 · 瓦拉纳西',
    regionGroup: 'south-asia',
    periodLabel: '约前 1500 – 公元 500',
    locations: [
      {
        id: 'c03-varanasi',
        name: '瓦拉纳西与恒河流域',
        nameEn: 'Varanasi & Gangetic Plain',
        coordinates: [82.97, 25.31],
        role: '吠陀圣咏活态传承圣地与印度古典乐舞美学源头',
        primary: true,
      },
    ],
    historicalNarrative:
      '如果说古希腊音乐化作了需要考古破译的大理石断碑，那么在恒河之滨，上古的声音却以令人敬畏的“口传心授”活到了今天。约公元前十五世纪至前十世纪编定成型的《萨摩吠陀》（意为“歌咏之智”），将最古老的雅利安祭祀赞诗谱成严谨的吟诵曲调；三千余年来，婆罗门祭司家族凭借严苛的师徒口耳相传与手印记音法，将那套仅由三音渐次扩展至七音的古老声韵一字不差地守望至今。\n\n到了约公元前二世纪至公元二世纪，百科全书式的鸿篇巨著《乐舞论》（Natyashastra，托名圣哲婆罗多牟尼）横空出世。它不仅用精巧的双维纳琴声学实验将八度细分为二十二个微音程“什鲁蒂（Shruti）”，更首次系统建构了“味（Rasa）”的情感美学体系。正是这片从吠陀圣咏到《乐舞论》的深厚沃土，孕育出了后来冠绝南亚、绵延千载的“德鲁帕德（Dhrupad）”庄严声乐与“拉格（Raga）”即兴艺术宇宙。',
    culturalSoil:
      '印度哲学视声音为宇宙创生的原初震动（Nada Brahma，“声即梵”）。音乐因此既是通往解脱的瑜伽修持，也是调动听者内在九种纯粹情感体验（九味 Navarasa）的精密心灵科学；严密的“师徒相承（Guru-Shishya Parampara）”制度使微音程与即兴语法在无须五线谱的情况下跨越千年而不失真。',
    signatureInstruments: ['人声吠陀吟诵', '鲁德拉维纳琴（Rudra Veena）', '坦布拉持续音琴（Tanpura）', '帕卡瓦吉双面桶鼓（Pakhawaj）', '古竖琴维纳（Ancient Harp-Vina）'],
    theorySpotlight: {
      title: '什鲁蒂微音程与“味（Rasa）”美学',
      subtitle: '为什么印度音乐家能在一个八度里听出二十二种细微的“心灵表情”？',
      intuitiveAnalogy:
        '现代钢琴把一个八度切成了十二块大小完全相等的方糖；而古印度《乐舞论》里的乐圣却觉得这远远不够精细——他们把一个八度细分成了 22 个微妙的音高阶梯，称为「什鲁蒂（Shruti）」（意为“耳所能辨之微音”）。就像品茶或尝佳肴时舌尖能分辨出清苦、甘冽与微涩的细微层次，不同的微音偏移正是为了在听众心中酿出独一无二的“情绪之味（Rasa）”。',
      coreMechanics:
        '《乐舞论》记载了著名的“双维纳琴实验”：将两张同样定弦的维纳琴逐次微调，精准测算出大、中、小三种不同宽度的音程差，从而奠定 22 什鲁蒂理论与早期调式原型（Jati）。这一体系后来演化出「拉格（Raga，意为“染色心神之旋律框架”）」与「塔拉（Tala，循环往复的节拍轮回）」的双核架构：演奏者在永不停歇的坦布拉持续低音（Drone）衬托下，循着特定拉格的上下行音阶、主干音与滑音装饰（Meend），缓慢唤起悲悯、英勇、静谧或爱恋等纯粹的「味（Rasa）」。',
      listeningTakeaway:
        '初次聆听古印度圣咏与德鲁帕德时，请忘掉西方和弦进行带来的“前进推力”，转而把自己浸泡在永不改变的持续背景音里，细细品味歌者或琴弦在一个音符周围如水墨洇开般的微音程滑行——静下来，让音乐的“味”慢慢浸润感官。',
      glossaryRefs: ['shruti', 'rasa', 'raga', 'tala'],
      diagramId: 'raga-tala-cycle',
    },
    mediaKey: 'cluster-c03',
    fallbackMotif: 'lute',
    composers: [
      {
        id: 'vedic-chanters',
        name: '萨摩吠陀祭司口传谱系',
        originalName: 'Samaveda Oral Chant Lineages (Kauthuma / Jaiminiya)',
        lifespan: '约公元前 1500 – 活态延续至今',
        locationId: 'c03-varanasi',
        epithet: '以肉身记忆守护三千年上古声波的吟诵者',
        bio: '在文字书写尚未普及的上古印度，婆罗门祭司以惊人的听觉纪律创立了考图玛（Kauthuma）、杰弥尼（Jaiminiya）与拉纳亚尼（Ranayaniya）三大《萨摩吠陀》口传支派。每一个元音的拉长、每一次下沉的音高折转都配合手指触碰关节的手印动作精准传承，被联合国教科文组织列入人类口头和非物质文化遗产。',
        styleDNA: ['三音至七音下行古阶', '严苛口传心授', '手印标音', '梵音冥想'],
        mediaKey: 'composer-vedic-chanters',
        fallbackMotif: 'scroll',
        works: [
          {
            id: 'samaveda-chant',
            title: '《萨摩吠陀》圣咏吟诵',
            originalTitle: 'Samaveda Samagana (Vedic Liturgical Chant)',
            yearLabel: '约公元前 1200–800 年定型 / 活态传承',
            duration: '约 5–12 分钟（按祭祀章节而定）',
            instrumentation: '无伴奏男声独诵或祭司齐诵',
            entryLevel: 'deep',
            moodTags: ['肃穆', '催眠', '远古神性', '纯净'],
            story:
              '每当瓦拉纳西恒河河坛在黎明薄雾中苏醒，空气中便会浮起一阵低沉、起伏如波浪般的梵文吟诵——那就是《萨摩吠陀》的“萨摩歌咏（Samagana）”。相比其他三部仅用高、中、低三个声调（Udatta, Svarita, Anudatta）朗诵的吠陀经文，《萨摩吠陀》是全印度第一部将经文彻底音乐化的圣典：祭司把诗句拆解拉长，穿插进神秘的“斯托巴（Stobha）”无意义神圣衬词（如 hau, hoyi, om），让神圣的音节在五至七个下行音阶间庄严盘旋，化为沟通凡尘与诸神的声波天梯。',
            theoryHighlight: {
              concept: '从三声调朗诵到七声下行音阶的起源',
              explanation:
                '音乐史学家在《萨摩吠陀》中清晰见证了印度音阶的诞生过程：早期围绕中心音上下游移的三音吟诵，逐步扩展成由高到低排列的五声乃至七声「萨摩音阶」（从最高音 Krushta 到最低音 Atisvarya），并且自然孕育出细微的音高抖动与滑音，成为日后印度七音阶（Saptasvara）与 22 个「什鲁蒂」微音程的直接母体。',
              glossaryRefs: ['shruti', 'raga', 'rasa'],
            },
            listeningGuide: {
              mode: 'living-tradition',
              notationAndTransmission:
                '虽然中世纪后出现以梵文数字 1–7 标示音高的手稿，但核心传承始终依赖口耳相授；吟诵者右手不断以拇指点触其余四指关节（手印 Mudra），将音高走势牢牢刻入身体肌肉记忆。',
              schoolComparisons: [
                {
                  schoolOrMaster: '考图玛支派（Kauthuma Shakha，北印度与泰米尔纳德主流）',
                  character: '节律庄重沉稳、元音拉长浑厚，旋律线条如大河缓缓沉降，最易体味肃穆威仪。',
                },
                {
                  schoolOrMaster: '杰弥尼支派（Jaiminiya Shakha，喀拉拉邦古老秘传）',
                  character: '保留极繁复的喉音震颤与微音程摆动，音色粗砺神秘，极具上古巫祭仪式的穿透力。',
                },
              ],
              aestheticAnchors: [
                {
                  dimension: '由高向低的“沉降式”音阶走势',
                  cue: '留意吟诵总是倾向于从较高音出发，一步步稳重地下沉归于低音，仿佛神恩自苍穹降临大地。',
                },
                {
                  dimension: '神秘的延长衬词（Stobha）',
                  cue: '当长音拉出“hoyi—”“au-ho-va—”等起伏波动的嗡鸣时，感受喉腔共鸣如何把语言转化为纯粹的声波冥想。',
                },
              ],
              referenceMasters: [
                {
                  performer: '南印度与瓦拉纳西吠陀祭司团（UNESCO Collection: Vedic Recitation and Chant）',
                  year: '1970s–1990s 田野录音',
                  note: '权威民族音乐学田野珍录，完整对比 Kauthuma 与 Jaiminiya 两大古老支派。',
                },
                {
                  performer: 'Pandit Sri Ramachandra Ghanapathi 诵经团',
                  year: '1990s',
                  note: '发音清晰、气韵醇正，适合初次静心体验吠陀声韵结构。',
                },
              ],
            },
            searchQuery: 'Samaveda Chant Kauthuma UNESCO Vedic Recitation',
          },
        ],
      },
      {
        id: 'bharata-dhrupad-lineage',
        name: '《乐舞论》美学与达加尔德鲁帕德传系',
        originalName: 'Bharata Muni Tradition & Dagarvani Dhrupad',
        lifespan: '约公元前 2 世纪奠基 / 20 代师承活态流传',
        locationId: 'c03-varanasi',
        epithet: '以无伴奏慢板唤醒“九味”心境的古典圣歌宗师',
        bio: '圣哲婆罗多牟尼所撰《乐舞论》奠定了印度古典音乐、戏剧与舞蹈的美学宪章，而北印度最古老、最庄严的声乐体裁“德鲁帕德（Dhrupad）”正是其一脉相承的活态结晶。跨越二十代人的达加尔（Dagar）家族将德鲁帕德的宗教肃穆与微音程艺术推至炉火纯青，使千年古美学至今仍在音乐厅里熠熠生辉。',
        styleDNA: ['九味 Rasa 哲学', 'Nom-Tom 无词序唱', '十二拍 Chautaal', '超凡微音控声'],
        mediaKey: 'composer-bharata-muni',
        fallbackMotif: 'drum',
        works: [
          {
            id: 'natyashastra-dhrupad-alap',
            title: '《乐舞论》味（Rasa）美学与古典德鲁帕德声乐（拉格拜拉夫 / 达巴里）',
            originalTitle: 'Dhrupad Vocal Tradition: Raga Bhairav / Darbari Kanada (Alap & Bandish)',
            yearLabel: '美学奠基于约前 200 – 公元 200 / 达加尔学派活态经典',
            duration: '约 25–45 分钟（完整演出）；入门可先听前 12 分钟 Alap',
            instrumentation: '德鲁帕德人声（独唱或双声）、坦布拉琴（Tanpura）、帕卡瓦吉鼓（Pakhawaj）',
            entryLevel: 'intermediate',
            moodTags: ['深邃', '敬畏', '宁静悲悯', '精神升华'],
            story:
              '两千年前，婆罗多牟尼在《乐舞论》里写下一个迷人的比喻：一位杰出的艺术家就像精通调味的厨师，借由音高、节奏与情感的精确配比，让听众品尝到超越日常悲喜的纯粹精神之“味（Rasa）”。今天，若想亲耳触摸《乐舞论》笔下的庄严圣乐，最直接的入口便是北印度最古老的古典声乐——德鲁帕德（Dhrupad）。演出伊始没有鼓点、甚至没有具体歌词，歌者只凭“Nom、Tom、Ta、Na”等源自梵文咒语的古老音节，在坦布拉琴绵绵不绝的嗡鸣上，一寸寸雕琢出黎明时分拉格拜拉夫（Bhairav）的敬畏与宁静，宛如在黑暗殿堂里缓缓点亮一盏油灯。',
            theoryHighlight: {
              concept: '由微音滑行酿造“味（Rasa）”与十二拍循环',
              explanation:
                '德鲁帕德完美诠释了印度古典乐的两大支柱：前半场无节拍的 Alap 段落不借外力，全凭歌者对「什鲁蒂」微音程的极致拿捏——比如拉格拜拉夫中略微压低并带有沉重颤音（Andolan）的小二度与小六度——把听众带入庄严的“宁静味（Shanta Rasa）”或“悲悯味（Karuna Rasa）”；后半场帕卡瓦吉双面鼓加入，引入十二拍的「塔拉（Chautaal）」节拍轮回，歌者在严丝合缝的数学节奏中展露倍速变奏（Layakari）的惊人技艺。',
              glossaryRefs: ['rasa', 'raga', 'shruti', 'tala'],
            },
            listeningGuide: {
              mode: 'modal-improvisation',
              modalFramework:
                '以经典黎明拉格 Raga Bhairav（含降二、降六度并带深沉微音颤动）或深夜肃穆拉格 Raga Darbari Kanada 为框架，恪守极严格的上下行音阶路径与主干音（Vadi）停留法则。',
              rhythmicCycle:
                '前段 Alap 完全自由无拍（按呼吸与能量自然流动），中段 Jor/Jhala 涌现隐形脉动；后段带词曲目（Bandish）进入经典的 12 拍 Chautaal（4+4+2+2 律动），由帕卡瓦吉双面鼓以深沉低音共鸣推动。',
              improvisationArc: [
                {
                  stage: '一、Alap（无拍冥想展开）',
                  description: '伴随坦布拉琴持续音，歌者以极慢速度逐个“揭示”拉格的音符，像水墨在宣纸上层层晕染，奠定全曲的“味（Rasa）”。',
                },
                {
                  stage: '二、Jor 与 Jhala（脉动觉醒与加速）',
                  description: '依然没有鼓声，但歌者开始用清晰的音节顿挫建立内在脉动，并层层提速至气势如虹的波涛翻涌。',
                },
                {
                  stage: '三、Bandish 与 Layakari（入拍圣歌与节奏炫技）',
                  description: '帕卡瓦吉鼓浑厚切入，歌者唱出简短古老的赞诗，随后将同一句词灵活压缩为双倍、三倍、四倍速，在 12 拍终点“Sam（第一拍）”与鼓手严丝合缝地击掌重逢。',
                },
              ],
              anchoredRecordings: [
                {
                  performer: '老达加尔兄弟 Senior Dagar Brothers（Nasir Moinuddin & Nasir Aminuddin Dagar）',
                  albumOrConcert: 'Raga Darbari Kanada / Raga Kambhoji（1964 柏林现场 / UNESCO 系列录音）',
                  year: '1964',
                  cue: '双声部彼此无缝接力与八度叠影，被乐史公认为二十世纪德鲁帕德声乐的绝世巅峰；听他们如何把一个低音延展得如青铜钟鸣般厚重。',
                },
                {
                  performer: '冈德查兄弟 Gundecha Brothers 或 Uday Bhawalkar',
                  albumOrConcert: 'Raga Bhairav（Dhrupad Vocal）',
                  year: '1990s–2000s',
                  cue: '现代高保真录音，最适合清晰辨识拉格拜拉夫标志性的微音颤音（Andolan）与帕卡瓦吉鼓的 12 拍落点。',
                },
              ],
            },
            searchQuery: 'Senior Dagar Brothers Dhrupad Raga Darbari Kanada',
          },
        ],
      },
      {
        id: 'rudra-veena-lineage',
        name: '鲁德拉维纳古琴传统（Beenkar 传系）',
        originalName: 'Rudra Veena / Beenkar Tradition',
        lifespan: '源自《乐舞论》古维纳实验 / 近世由齐亚·莫希乌丁·达加尔发扬',
        locationId: 'c03-varanasi',
        epithet: '以巨葫芦与长弦奏响湿婆沉思的器乐宗师',
        bio: '在印度神话中，鲁德拉维纳琴是湿婆神以爱妻帕尔瓦蒂的曼妙身姿为灵感创制的圣器；在乐理史上，维纳（Vina）正是《乐舞论》用以实测二十二什鲁蒂微音程的实验母琴。二十世纪巨匠齐亚·莫希乌丁·达加尔（Ustad Zia Mohiuddin Dagar）改良了它的低音共鸣，使这件濒临失传的古老重器重新成为深沉冥想的代名词。',
        styleDNA: ['低沉大共鸣', '长距离推弦滑音', '神圣内省', '什鲁蒂听觉教科书'],
        mediaKey: 'composer-rudra-veena',
        fallbackMotif: 'lute',
        works: [
          {
            id: 'rudra-veena-dhrupad-alap',
            title: '鲁德拉维纳琴《德鲁帕德无伴奏序曲》（拉格亚曼）',
            originalTitle: 'Rudra Veena: Raga Yaman (Alap, Jor & Jhala)',
            yearLabel: '古典维纳脉络 / 1960s–1980s 标志性大师录音',
            duration: '约 25–40 分钟（可先品味前 10 分钟 Alap）',
            instrumentation: '鲁德拉维纳琴（Rudra Veena）独奏、坦布拉琴持续音',
            entryLevel: 'intermediate',
            moodTags: ['深沉', '空旷', '神圣静谧', '微音幻境'],
            story:
              '第一次看见鲁德拉维纳琴的人无不心生敬畏：一根长逾一米的竹木琴杆下悬挂着两只巨大的干葫芦共鸣箱，二十四枚高耸的铜品如阶梯般排开。它绝不像现代西塔琴那样追求华丽喧闹的炫技，而是低沉得如同大地深处的脉搏。当演奏家左手横推钢弦——仅凭一次拨弦，靠着漫长的余音与细腻的拉力，便能在一根弦上平滑滑过五个以上的音符——《乐舞论》中关于二十二个微音程的抽象文字，瞬间变成了能让你屏息听见的真实物理震颤。',
            theoryHighlight: {
              concept: '一弦推滑（Meend）呈现连续微音光谱',
              explanation:
                '如果说键盘乐器把音高割裂成一个个孤立的台阶，鲁德拉维纳琴则让声音回归水流般的连续光谱。演奏家在高品格上横向拉弦（Meend），能够极其精确地停留在某个「什鲁蒂」微音刻度上数秒之久，使「拉格」中那些无法用五线谱写出的微妙音准张力（如拉格亚曼中略微偏高的升四度 Tivra Ma）清澈如镜地浮现出来。',
              glossaryRefs: ['shruti', 'raga', 'rasa', 'overtone-series'],
            },
            listeningGuide: {
              mode: 'modal-improvisation',
              modalFramework:
                '经典傍晚拉格 Raga Yaman（Kalyan Thaat，带有清朗明亮的升第四级音 Tivra Ma，传递宁静、虔诚与暮色初临的祥和之味）。',
              rhythmicCycle:
                '全曲以无鼓伴奏的 Alap—Jor—Jhala 三步器乐即兴为主体，依靠右手在主弦与高音副弦（Chikari）间的交替拨动自然建构内在节拍与高潮。',
              improvisationArc: [
                {
                  stage: '一、深潜低音区的 Alap',
                  description: '巨型双葫芦释放出近乎大提琴般的雄浑低频，每个音符都留出长达数秒的余震与呼吸空间，宛如宇宙初开。',
                },
                {
                  stage: '二、中音区推弦歌唱（Meend）',
                  description: '单一拨弦引出绵延婉转的滑音曲线，丝丝入扣地勾勒出拉格亚曼升四度音的发光质感。',
                },
                {
                  stage: '三、Jhala 副弦星雨',
                  description: '右手交替急拨高音 Chikari 副弦与主弦，金属泛音如繁星炸裂，将冥想推向狂喜而庄严的顶点。',
                },
              ],
              anchoredRecordings: [
                {
                  performer: '齐亚·莫希乌丁·达加尔 Ustad Zia Mohiuddin Dagar',
                  albumOrConcert: 'Raga Yaman（Nimbus Records / 1988 经典独奏专辑）',
                  year: '1988',
                  cue: '鲁德拉维纳琴录音史上的圣经级唱片；闭上眼睛静听开篇前三分钟，你能清晰听见泛音在两个大葫芦共鸣腔里层层绽放的物理奇迹。',
                },
                {
                  performer: '阿萨德·阿里·汗 Ustad Asad Ali Khan',
                  albumOrConcert: 'Raga Darbari / Raga Bihag（Khandarbani 流派）',
                  year: '1990s',
                  cue: '较达加尔派更具凛冽锋芒与节律动感，展现另一种阳刚雄健的古维纳美学。',
                },
              ],
            },
            searchQuery: 'Zia Mohiuddin Dagar Rudra Veena Raga Yaman',
          },
        ],
      },
    ],
  },
  {
    id: 'c04',
    eraId: 'era-01',
    title: '两河流域与早期丝路·赫里安赞歌与龟兹乐萌芽',
    subtitle: '三千四百年前的楔形泥板乐谱与跨越葱岭的七声弦音',
    regionLabel: '两河西缘至塔里木北道 · 乌加里特 / 龟兹',
    regionGroup: 'middle-east-central-asia',
    periodLabel: '约前 2500 – 公元 568',
    locations: [
      {
        id: 'c04-ugarit',
        name: '乌加里特（两河西缘）',
        nameEn: 'Ugarit (Levant / Mesopotamia)',
        coordinates: [35.78, 35.60],
        role: '人类现存最古老成篇乐谱《赫里安第6号赞美诗》泥板出土地',
        primary: true,
      },
      {
        id: 'c04-kucha',
        name: '龟兹（新疆库车）',
        nameEn: 'Kucha (Tarim Basin)',
        coordinates: [82.96, 41.72],
        role: '早期丝路乐舞重镇、曲项琵琶与苏祇婆“五旦七声”东传源头',
      },
    ],
    multiLocationNote:
      '乌加里特与龟兹相隔万里，却位于同一条欧亚弦乐律学大动脉的两端：公元前二千纪两河—叙利亚地区便已在楔形泥板上确立了以七声自然音阶为核心的九弦里拉琴定弦体系；两千年后，同样秉承西域—印度七声循环调式思维的龟兹乐师苏祇婆怀抱曲项琵琶东入长安，将“五旦七声”注入华夏音乐血脉，直接催生了辉煌的隋唐燕乐二十八调。',
    historicalNarrative:
      '人类现存最古老的一首歌，并非刻在希腊大理石上，而是深埋在叙利亚地中海畔乌加里特王宫的灰烬里。二十世纪五十年代，考古学家在那里发掘出一批公元前 1400 年前后的泥板，其中编号 h.6 的《赫里安第6号赞美诗》竟在胡里安语祈祷词下方，用古巴比伦乐学术语和数字写下了完整的伴奏与旋律指示！再往前追溯一千年，美索不达米亚乌尔王陵里出土的黄金牛头里拉琴，早已见证了苏美尔城邦神庙的庄严弦音。\n\n当两河流域的七声定弦法与弹拨乐器传统沿着绿洲与商队向东绵延，天山南麓的绿洲古国“龟兹”（今新疆库车）成了早期丝绸之路最璀璨的音乐枢纽。克孜尔石窟壁画里漫天飞舞的曲项琵琶、箜篌、筚篥与羯鼓，无声诉说着胡汉梵乐的交融盛景；公元 568 年，龟兹大师苏祇婆随突厥公主入主长安，他拨动琵琶向中原学者演示的“五旦七声”调式体系，像一道跨越千年的闪电，照亮了整个盛唐乐坛的诞生。',
    culturalSoil:
      '两河城邦神庙的祭祀书吏文化催生了世界上最早的文字与乐律泥板文献；而塔里木盆地北道的绿洲商路与佛教石窟文化，则使龟兹成为吸纳波斯、印度与中原乐器调式的天然“混音台”。',
    signatureInstruments: ['苏美尔牛头里拉琴（Lyre of Ur）', '乌加里特九弦萨穆竖琴（Sammû）', '四弦曲项琵琶', '竖箜篌', '筚篥与羯鼓'],
    theorySpotlight: {
      title: '最古老的泥板乐理与丝路七声调式源流',
      subtitle: '三千四百年前的古巴比伦人，竟然已经用“纯五度循环”调出了七声音阶？',
      intuitiveAnalogy:
        '许多人以为今天熟悉的“Do-Re-Mi-Fa-Sol-La-Si”七声音阶是中世纪欧洲才发明的。但当考古学家破译古巴比伦楔形文字调音泥板（UET VII 74）时却惊掉了下巴：早在公元前 1800 年，美索不达米亚乐师就懂得用连续的纯五度与纯四度（类似后世的五度相生律）依次拧紧或放松九根琴弦，从而在七种不同色彩的自然七声调式之间来回切换——这比毕达哥拉斯早了整整一千二百年！',
      coreMechanics:
        '古巴比伦泥板给七种调式赋予了充满诗意的名字（如 išartu、kitmu、nid qabli 等），每次只微调一根弦的半音就能像转动魔方一样步入下一个调式。这种“以七声自然音阶为基、多均多调循环旋宫”的弦乐思维，与两千年后龟兹大师苏祇婆传入中国的“五旦七声”（以五种宫音配七种调式）异曲同工。苏祇婆的七声体系融汇了印度梵乐音阶，经隋代郑译等人与中原十二律嫁接，最终在唐代结出「燕乐二十八调」的璀璨硕果。',
      listeningTakeaway:
        '聆听这一板块的古乐重构时，不必期待原始晦涩的怪声——无论是三千四百年前的赫里安泥板赞歌，还是丝路龟兹乐意象，你反而会惊讶于其中澄澈熟悉的七声自然音阶骨架，并学会从不同学者的破译版本中，听出人类填补历史空白的想象与敬畏。',
      glossaryRefs: ['pythagorean-tuning', 'yanyue-28', 'overtone-series'],
    },
    mediaKey: 'cluster-c04',
    fallbackMotif: 'lyre',
    composers: [
      {
        id: 'ugarit-hurrian-scribes',
        name: '乌加里特宫廷乐官（胡里安传统）',
        originalName: 'Hurrian Court Scribes of Ugarit',
        lifespan: '约公元前 1400 年（晚青铜时代）',
        locationId: 'c04-ugarit',
        epithet: '将人类第一份完整乐谱压入泥板的青铜时代书吏',
        bio: '公元前 1400 年左右，地中海东岸繁华的港口王国乌加里特汇聚了胡里安人、巴比伦人与迦南人的多元文化。王宫中的书吏用胡里安语写下献给月神之妻尼卡尔（Nikkal）的祷词，并在泥板下半截以阿卡德语巴比伦乐学术语记下音程组合与数字——这件编号 h.6 的泥板由此成为迄今已知最古老的成篇乐谱。',
        styleDNA: ['世界最古成篇乐谱', 'nid qabli 七声定弦', '多义楔形乐谱', '青铜时代神庙祷歌'],
        mediaKey: 'composer-hurrian-hymn',
        fallbackMotif: 'lyre',
        works: [
          {
            id: 'hurrian-hymn-6',
            title: '赫里安第6号赞美诗（致月神之妻尼卡尔）',
            originalTitle: 'Hurrian Hymn to Nikkal (h.6 / RS 15.30+15.49+17.387)',
            yearLabel: '约公元前 1400 年',
            duration: '约 2–5 分钟（因破译节奏与反复方案差异悬殊）',
            instrumentation: '九弦古里拉琴 / 萨穆竖琴（Sammû），可配人声吟唱',
            entryLevel: 'beginner',
            moodTags: ['远古神秘', '虔诚祷告', '澄澈拨弦', '文明曙光'],
            story:
              '这方巴掌大小的灰褐色泥板，是全人类音乐史当之无愧的“一号文物”。约公元前 1400 年，乌加里特王宫的乐官在泥板上划出一道横线：横线上方是残缺的胡里安语圣诗，祈求掌管果园与生育的女神尼卡尔赐福；横线下方则是密密麻麻的巴比伦音程术语（如 qablītu、kitmu、išartu）与数字，末尾甚至标明了所用音阶调式“nid qabli”及乐官署名“Ammurabi”。历经三千四百年战火与掩埋，1974 年加州大学伯克利分校的亚述学家安妮·基尔默首次将其复原发声，让现代人得以侧耳聆听青铜时代的星夜祈祷。',
            theoryHighlight: {
              concept: 'nid qabli 七声定弦与“音程对+数字”的多义破译困境',
              explanation:
                '借助同期出土的古巴比伦调音泥板，学界已确证 h.6 使用的是由五度相生推演出的七声自然音阶（nid qabli，听感近于今天的大调或利底亚/多利亚七声音阶）。然而真正的千古谜题在于记谱语法：泥板只写明了“哪两根弦的音程组合 + 一个数字（如 1、2、3、4）”，却完全没有写明节拍时值、哪个音归人声哪个音归琴弦，甚至连“数字”究竟指重复次数、节拍长短还是拖腔音数都众说纷纭——正是这层留白，造就了当代截然不同的诸多破译版本。',
              glossaryRefs: ['pythagorean-tuning', 'overtone-series'],
            },
            listeningGuide: {
              mode: 'reconstruction',
              sourceArtifact:
                '叙利亚拉斯沙姆拉（古乌加里特）出土晚青铜时代楔形文字泥板 h.6（RS 15.30 + 15.49 + 17.387，现藏大马士革国家博物馆），配合古巴比伦调音泥板 CBS 10996 与 UET VII 74 共同破译。',
              reconstructionNote:
                '请务必怀着“科学诚实”的态度聆听此曲：目前学术界对 h.6 的确切旋律尚无唯一公认答案！不同学者对弦序方向（由高到低还是由低到高）、音程对是“同时奏出的和声”还是“旋律起止音”、以及数字代表拍数还是叠音次数的判断不同，导致听起来仿佛几首不同的乐曲。对比聆听这些版本，本身就是一场激动人心的音乐考古之旅。',
              competingEditions: [
                {
                  scholarOrPerformer: '安妮·基尔默与理查德·克罗克 Anne Draffkorn Kilmer & Richard Crocker（1974，《Sounds from Silence》）',
                  approach: '史上首次完整破译；将巴比伦音程术语读作“人声与竖琴同时构成的两声部和声双音”，节奏沉稳庄重。',
                  sonicCharacter: '仪式感极强、步伐缓慢而带有一丝意想不到的双声部古朴和声感，女声吟唱配银色复原里拉琴，如深殿晨祷。',
                },
                {
                  scholarOrPerformer: '拉乌尔·维塔莱 Raoul Gregory Vitale（1982）与 理查德·邓布里尔 Richard Dumbrill（1998/2005）',
                  approach: '维塔莱将数字解读为节拍数并构建流畅单旋律；邓布里尔则重新校准巴比伦琴弦的降序编号与音程映射，提出更贴近古代近东调式习惯的解析。',
                  sonicCharacter: '维塔莱版抒情连贯、歌唱性极佳；邓布里尔版则带有更鲜明的中东古老调式张力与宗教神秘气息。',
                },
                {
                  scholarOrPerformer: '迈克尔·利维 Michael Levy（独奏古里拉琴版，2012 起广泛流传）',
                  approach: '主要采纳邓布里尔与马丁·韦斯特（M. L. West）的学术读法，删去人声，改以复原九弦/十弦古里拉琴的流动分解和弦与开放空弦泛音呈现。',
                  sonicCharacter: '空灵、清澈、如流水般富有冥想节奏——这也是互联网上点击量最高、最广为大众熟知的“赫里安赞歌”听觉形象。',
                },
              ],
              crossVersionAnchors: [
                {
                  focus: '惊人的“熟悉感”：完整的七声自然音阶',
                  cue: '无论听基尔默、邓布里尔还是迈克尔·利维，你都会发现它并不“怪异刺耳”——三千四百年前的古人已经在使用高度协和的七声自然音阶。',
                },
                {
                  focus: '节制盘旋的祷告式乐句与下行终止',
                  cue: '所有版本都没有大开大合的宽广音域跳跃，旋律始终在有限的弦距内反复回环吟咏、轻柔下落，呼应泥板上反复出现的关键音程对。',
                },
                {
                  focus: '辨别“有词和声版”与“纯里拉冥想版”',
                  cue: '若听到缓慢庄严的女声与双音拨弦，那是 1974 年基尔默的学术初译；若听到清亮连绵的独奏古里拉琶音，则多为迈克尔·利维基于邓布里尔谱的演绎。',
                },
              ],
              anchoredRecommendation: {
                edition: '强烈建议将 Michael Levy（独奏里拉琴版）与 Kilmer / Crocker 1974 原始录音及 Ensemble De Organographia（Martin West 译本）三版对照聆听',
                searchTip: '搜 "Hurrian Hymn No. 6 Michael Levy" 听最流行纯净的独奏里拉版；搜 "Sounds from Silence Kilmer 1974" 听史上首次带人声破译版；搜 "Hurrian Hymn Richard Dumbrill" 听近东调式学派解读。',
              },
            },
            searchQuery: 'Hurrian Hymn No 6 Michael Levy Kilmer Dumbrill',
          },
        ],
      },
      {
        id: 'ur-royal-lyre-tradition',
        name: '苏美尔乌尔王陵乐师（古里拉琴器乐传统）',
        originalName: 'Sumerian Royal Musicians of Ur',
        lifespan: '约公元前 2550 年（早王朝第三期）',
        locationId: 'c04-ugarit',
        epithet: '在黄金牛头里拉琴上拨响人类城市文明晨钟的先民',
        bio: '在比《赫里安赞美诗》还要早上一千一百年的苏美尔城邦乌尔，王陵壁画与“乌尔军旗”镶嵌画描绘了宴饮与葬礼上乐师怀抱硕大牛头里拉琴伴唱的场景。虽然公元前 2550 年尚未发明乐谱，但王陵中完整出土的黄金与白银牛头里拉琴，为我们留下了两河流域最璀璨的乐器考古实物。',
        styleDNA: ['黄金牛头里拉琴', '苏美尔史诗吟诵', '古巴比伦七调重构', '青铜时代神庙低音'],
        mediaKey: 'composer-ur-lyre',
        fallbackMotif: 'lyre',
        works: [
          {
            id: 'ur-silver-lyre-invocation',
            title: '乌尔王陵牛头里拉琴古调重构（苏美尔祈祷与史诗意象）',
            originalTitle: 'Reconstructed Sumerian Invocations on the Gold & Silver Lyres of Ur',
            yearLabel: '约公元前 2550 年乐器实物 / 当代声学与文献重构',
            duration: '约 5–8 分钟',
            instrumentation: '11 弦复原乌尔黄金/白银牛头里拉琴、苏美尔语古诗吟诵',
            entryLevel: 'intermediate',
            moodTags: ['苍凉', '洪荒神性', '木石共鸣', '史诗吟咏'],
            story:
              '1929 年，英国考古学家伦纳德·伍利在伊拉克南部的乌尔王陵揭开了震惊世界的奇迹：在距今四千五百多年的皇家墓室里，一具女乐师的骸骨手指依然轻轻搭在一件饰有青金石胡须与纯金牛头的巨大里拉琴琴弦位置上。由于木质音箱早已腐朽成空腔，伍利巧妙注入石膏倒模，竟完整复原了这件十一弦重型竖琴的精确尺寸。当代乐器学家与亚述学者按原尺寸重铸了“乌尔黄金里拉琴”，将苏美尔泥板上的《吉尔伽美什》与《大洪水》古诗配以古巴比伦七声定弦，让四千五百年前幼发拉底河畔的低沉牛鸣重新震颤空气。',
            theoryHighlight: {
              concept: '长弦巨箱的低音泛音与古巴比伦循环调式',
              explanation:
                '乌尔牛头里拉琴高逾一米、配备十一根肠衣长弦，声学测试表明它绝非轻巧的高音竖琴，而是音区接近大提琴、泛音浑厚苍凉的低音共鸣圣器——古苏美尔文献将其音色比喻为“公牛之吼”。当代重构将其按稍晚出土的古巴比伦五度相生七声调式（如 išartu / kitmu）定弦，直观展现了两河流域从苏美尔到巴比伦一脉相承的声学传统。',
              glossaryRefs: ['overtone-series', 'pythagorean-tuning'],
            },
            listeningGuide: {
              mode: 'reconstruction',
              sourceArtifact:
                '1929 年伊拉克乌尔王陵出土四件公元前 2550 年牛头里拉琴（现分藏大英博物馆、宾大博物馆及巴格达伊拉克国家博物馆）；结合古苏美尔史诗泥板与公元前 1800 年古巴比伦调音文献重构。',
              reconstructionNote:
                '必须诚实说明：公元前 2550 年的苏美尔并无任何记谱留存！因此这里“真实还原”的是乐器的物理形制、肠衣弦音色与古苏美尔语诗律，而具体旋律则是当代音乐考古学者依据两河调音体系所作的合理推演与艺术重构。',
              competingEditions: [
                {
                  scholarOrPerformer: '乌尔里拉琴复原计划 Lyre of Ur Project（Andy Lowings & Stef Conner《The Flood》）',
                  approach: '耗资多年按原尺寸以雪松、青金石与肠衣弦重造黄金里拉琴，结合苏美尔语学者逐字复原《大洪水》泥板唱词。',
                  sonicCharacter: '音色低沉温润如古木叹息，肠衣弦微微的沙哑泛音极具远古荒原的沉浸感。',
                },
                {
                  scholarOrPerformer: '彼得·普林格尔 Peter Pringle（苏美尔史诗独唱与古里拉重构）',
                  approach: '以古老游吟诗人（Nar）口吻自弹自唱《吉尔伽美什》苏美尔语选段，注重叙事节奏与拨弦持续低音。',
                  sonicCharacter: '苍凉雄浑、富有讲故事般的现场温度，能瞬间把人拉回神庙篝火旁。',
                },
              ],
              crossVersionAnchors: [
                {
                  focus: '倾听“公牛之吼”般的肠衣低频质感',
                  cue: '留意这种古代大里拉琴不同于现代竖琴的清脆，而是一种略带嗡鸣摩擦感的宽厚低音共鸣。',
                },
                {
                  focus: '古诗音节与空弦拨奏的简朴呼应',
                  cue: '体会极简的几根开放琴弦如何为悠远的苏美尔语吟诵托起苍茫的时间空间。',
                },
              ],
              anchoredRecommendation: {
                edition: '推荐 Stef Conner & Andy Lowings 的《The Flood》专辑或 Peter Pringle 的《Epic of Gilgamesh in Sumerian》',
                searchTip: '搜索 "Lyre of Ur Stef Conner The Flood" 或 "Peter Pringle Epic of Gilgamesh Sumerian"。',
              },
            },
            searchQuery: 'Lyre of Ur Stef Conner Andy Lowings Sumerian',
          },
        ],
      },
      {
        id: 'sujiva-kucha-ensemble',
        name: '苏祇婆与龟兹乐团',
        originalName: 'Sujiva & the Musical Guild of Kucha',
        lifespan: '活跃于公元 6 世纪中叶（南北朝北周—隋初）',
        locationId: 'c04-kucha',
        epithet: '怀抱曲项琵琶改写中国乐律版图的丝路乐圣',
        bio: '出身西域龟兹音乐世家，父子相传七声调式绝学。公元 568 年，北周武帝迎娶突厥阿史那皇后，苏祇婆随行入长安，以精湛的四弦曲项琵琶技艺轰动朝野。他向中原乐官郑译口传“五旦七声”之法，成为《隋书·音乐志》永垂青史的丝路音乐使者。',
        styleDNA: ['五旦七声', '曲项琵琶东传', '梵胡汉乐融汇', '隋唐燕乐源头'],
        mediaKey: 'composer-kucha-sujiva',
        fallbackMotif: 'lute',
        works: [
          {
            id: 'kucha-wudan-qisheng',
            title: '龟兹乐与苏祇婆“五旦七声”东传意象',
            originalTitle: 'Music of Ancient Kucha & Sujiva\'s Seven-Tone Modal System',
            yearLabel: '约公元 568 年入华记述 / 克孜尔石窟壁画与当代丝路重构',
            duration: '约 6–9 分钟',
            instrumentation: '四弦曲项琵琶、五弦琵琶、竖箜篌、筚篥、羯鼓、答腊鼓',
            entryLevel: 'beginner',
            moodTags: ['绚烂', '热烈奔放', '异域商路', '盛唐先声'],
            story:
              '公元 568 年的长安宫廷里，一位来自天山南麓龟兹国的乐师怀抱梨形曲项琵琶，指尖翻飞间流淌出中原从未听过的绚丽七声旋律。面对惊叹不已的北周与隋代乐官郑译，这位名叫苏祇婆的西域大师娓娓道来父传的“七调”秘法——娑陀力、鸡识、沙识、沙侯加滥、沙腊、般赡、俟利箑。近代学者破译发现，这七个神秘译音竟与古印度梵语七音阶高度对应！正是苏祇婆的琵琶弦音，冲破了先秦雅乐的矜持框架，让胡旋急鼓、高亢筚篥与七声旋宫在丝路东端绽放出后来盛唐燕乐的万丈光芒。',
            theoryHighlight: {
              concept: '“五旦七声”到“燕乐二十八调”的跨文明裂变',
              explanation:
                '苏祇婆传授的“旦”即调高（华言“均”），“七声”即七种调式音阶：五旦乘以七声可得三十五调，再结合中原十二律体系（七声乘十二律得八十四调），直接奠定了隋唐宫廷音乐「燕乐二十八调」的理论蓝图。在听觉上，它以清亮穿透的筚篥、颗粒滚珠般的曲项琵琶拨片扫弦和切分灵动的羯鼓节奏，构成了丝绸之路早期最具辨识度的热辣音响景观。',
              glossaryRefs: ['yanyue-28', 'pythagorean-tuning', 'pentatonic-scale'],
            },
            listeningGuide: {
              mode: 'reconstruction',
              sourceArtifact:
                '《隋书·音乐志》详载苏祇婆“五旦七声”调名；新疆库车克孜尔石窟公元 3–8 世纪乐舞壁画留存完整乐器编制（曲项琵琶、五弦、箜篌、筚篥、羯鼓）；现存并无苏祇婆本人曲谱实物。',
              reconstructionNote:
                '因龟兹乐原始乐谱未见存世，今日听到的“龟兹乐”重构主要依靠三条线索拼合：一是敦煌莫高窟琵琶古谱与日本正仓院留存的唐代传世龟兹系曲调（如《倾杯乐》《急曲子》）；二是新疆库车一带活态流传的木卡姆韵律与传统鼓点；三是克孜尔石窟仿古乐器的音色复原。',
              competingEditions: [
                {
                  scholarOrPerformer: '上海音乐学院 / 中央民族乐团仿古丝路龟兹乐团（克孜尔复原乐器系列）',
                  approach: '依据克孜尔壁画复原曲项琵琶、五弦、竖箜篌与筚篥，结合唐代传世胡乐谱（敦煌谱/日本雅乐唐乐）进行编创复原。',
                  sonicCharacter: '金碧辉煌、拨片颗粒分明、筚篥悠扬苍劲，最具盛唐前夜长安胡乐的宏阔画面感。',
                },
                {
                  scholarOrPerformer: '新疆龟兹乐舞活态传承与木卡姆学者重构（如周吉等研究脉络）',
                  approach: '强调天山南麓库车本土延续至今的木卡姆调式韵味与不对称切分鼓点。',
                  sonicCharacter: '炽烈鲜活、充满沙漠绿洲的舞蹈生命力与浓郁中亚律动。',
                },
              ],
              crossVersionAnchors: [
                {
                  focus: '琵琶“拨片扫弦”与筚篥的尖锐呼啸',
                  cue: '不同于后世江南细琵琶的指弹温婉，古龟兹曲项琵琶多用大木拨横向扫击，配以双簧筚篥高亢略带鼻音的旋律线，极具大漠穿透力。',
                },
                {
                  focus: '七声调式的流动色泽与鼓点切分',
                  cue: '仔细听旋律中频频闪现的升四度或降七度西域偏音——那正是后来被盛唐诗人反复咏叹的“胡音”魅力所在。',
                },
              ],
              anchoredRecommendation: {
                edition: '推荐结合聆听仿古乐器重构曲《龟兹古韵》与敦煌琵琶谱《倾杯乐》（丝路古乐复兴系列）',
                searchTip: '搜索 "龟兹古乐 复原 克孜尔" 或 "敦煌古谱 倾杯乐 仿古琵琶" 体会丝路七声弦音向盛唐过渡的真实音响。',
              },
            },
            searchQuery: '龟兹古乐 复原 丝路 敦煌琵琶谱 倾杯乐',
          },
        ],
      },
    ],
  },
];
