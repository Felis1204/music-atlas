<div align="center">
  <img src="docs/assets/atlas-emblem.svg" alt="声律舆图 · Atlas of Sound 印章徽标" width="96" height="96" />

  <h1>《声律舆图 · 世界音乐史鉴赏图鉴》</h1>
  <h3><em>Atlas of Sound — An Interactive Spatio-Temporal Map of World Music History</em></h3>

  <p>
    <strong>把四千年人类音乐史，从枯燥的线性编年表，摊开成一幅可交互的羊皮纸铜版画时空舆图。</strong><br/>
    以 <strong>时间（史学密度加权时间轴）× 空间（铜版画矢量世界地图）</strong> 为双轴，串联公元前 2000 年泥板古歌至 2020 年代当代跨界——既有人文故事的温度，也有一听就懂的乐理解码与私人听赏印记。
  </p>

  <p>
    <img src="https://img.shields.io/badge/Release-v1.0.0-8B2624?style=flat-square" alt="Release v1.0.0" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/Code-MIT-5A4634?style=flat-square" alt="Code License: MIT" /></a>
    <a href="LICENSE-CONTENT.md"><img src="https://img.shields.io/badge/Content-CC_BY--NC--SA_4.0-8B5A2B?style=flat-square" alt="Content License: CC BY-NC-SA 4.0" /></a>
    <img src="https://img.shields.io/badge/React-19-2C555B?style=flat-square&logo=react&logoColor=FAF6EE" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.8_Strict-3E3026?style=flat-square&logo=typescript&logoColor=FAF6EE" alt="TypeScript 5.8" />
    <img src="https://img.shields.io/badge/Vite-6-B68B3A?style=flat-square&logo=vite&logoColor=FAF6EE" alt="Vite 6" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-2C555B?style=flat-square&logo=tailwindcss&logoColor=FAF6EE" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Cartography-D3--Geo-8B5A2B?style=flat-square" alt="D3-Geo" />
  </p>

  <p>
    <img src="https://img.shields.io/badge/10_宏观时代-44_时空聚落-B68B3A?style=flat-square" alt="10 Eras 44 Clusters" />
    <img src="https://img.shields.io/badge/82_地理坐标-55_跨时空影响线-8B2624?style=flat-square" alt="82 Beacons 55 Influence Links" />
    <img src="https://img.shields.io/badge/156_名家流派-211_代表作品-2C555B?style=flat-square" alt="156 Composers 211 Works" />
    <img src="https://img.shields.io/badge/200+_本地典藏名画-离线即开即用-5A4634?style=flat-square" alt="200+ Offline Public Domain Artworks" />
  </p>

  <p>
    <a href="#为什么做声律舆图构思与设计理念">设计理念</a> ·
    <a href="#界面巡礼与核心特性">界面巡礼</a> ·
    <a href="#拒绝一刀切六类定制化音乐学导聆">六类定制导聆</a> ·
    <a href="#全景内容版图v10-全量交付">全景版图</a> ·
    <a href="#快速开始与使用指南">快速开始</a> ·
    <a href="#技术架构与目录结构">架构说明</a> ·
    <a href="#开源与内容许可">许可协议</a>
  </p>

  <br/>

  <img src="docs/screenshots/01-hero-atlas.png" alt="声律舆图全景主界面：铜版画矢量世界地图、避让标注与非线性十大时代时间轴" width="100%" />
  <p><sub>▲ 全史俯瞰：以古典典籍羊皮纸与铜版画风格重绘的世界音乐史坐标网络（零重叠动态标注 + 邻近自动聚合）</sub></p>
</div>

---

## 为什么做《声律舆图》？（构思与设计理念）

学音乐史，普通人最常踩进三个坑：**要么陷入干瘪的人名年代背诵，要么掉进满屏五线谱的乐理高墙，要么只看见“西方古典一条线”却不知同时代的东方与丝路正在发生什么。**

《声律舆图》正是为了打破这三堵墙而生的——它不是另一本百科辞典，也不是另一个炫技的数据大屏，而是一本**你可以“摸着地图去听”的精装人文图鉴**：

### 1. 时间 × 空间 = 「时空聚落」（拒绝单线编年）
- 音乐从不在真空里诞生，它长在**特定时代的特定土壤**里。在这里，**底部时间轴决定“何时”，地图坐标决定“何地”，两者交汇即构成一个「时空聚落」**。
- **史学密度加权时间轴**：公元前 2000 年到 1600 年跨度三千六百年，而 1800 到 1950 年短短一百五十年却星河璀璨。如果按物理年份均匀切分，浪漫与现代全会挤成一团——因此底部时间轴采用**史学密度非线性加权**，让每个时代都能舒展呼吸。
- **东西方共时视野**：点开任意时代的「时代导读」，你会同时看到莱比锡的巴赫与江户的尺八、盛唐长安燕乐与欧洲格里高利圣咏在同一个时间切面上隔空对照。

### 2. 音乐文明不是孤岛：多城联动 × 55 条跨时空影响航线
- 历史上的伟大乐派常常跨越国界——例如肖邦与李斯特穿梭于巴黎与中欧，斯特拉文斯基与肖斯塔科维奇分处**巴黎与列宁格勒**却共写俄苏现代主义的双面镜。为此，**35 个聚落采用双城/三城联动建模**，地图上以朱砂虚线串联，悬停或点击任意一端同步点亮。
- 更进一步，全库手绘策展了 **55 条跨时代/跨地域的「历史联系」弧线**——你可以直观看见巴赫在莱比锡写下的赋格如何穿越两百年照亮列宁格勒围城中的肖斯塔科维奇，或丝绸之路上的乌德琴如何一路东行化作盛唐敦煌的琵琶。

### 3. 古典典籍与人文图鉴美学（拒绝冷冰冰的黑底霓虹大屏）
- 市面上太多地图可视化偏向赛博霓虹或冷灰仪表盘，但音乐史更像一部值得摊在木桌灯下慢慢翻阅的珍本古籍。
- 全站以**泛黄宣纸与羊皮纸 (`#F6F0E4`)** 为底、**古籍墨色 (`#231B15`)** 排版、**朱砂印泥 (`#8B2624`)** 点睛、**鎏金 (`#B68B3A`)** 与**石青 (`#2C555B`)** 分层，并随项目本地打包了 **200+ 幅经核验的 Wikimedia Commons 公有领域/CC 历史名画与肖像**（另备 11 种原创古典铜版雕花 SVG 离线降级框），无论网络如何，开卷即见画意。

### 4. 双层阅读深度：先讲好听的故事，再拆一点“一听就懂”的乐理
- 面向真正想听懂门道的爱好者，每个聚落和曲目都严格遵守<strong>「故事先行 → 直觉类比 → 核心机制 → 听觉抓手」</strong>的双层设计。
- 什么是十二平均律？为什么赋格像圆桌辩论？古琴散音/泛音/按音怎么分辨？拉格的塔拉节拍怎么循环？全站内置 **60 条点击即弹的石青色乐理词条** 与 **10 幅手绘教学 SVG 示意图**，不吓人、不敷衍。

### 5. 零版权焦虑的「伴读式听赏」+ 真正属于你的听记
- 《声律舆图》不强绑任何流媒体播放器，而是为全部 **211 部代表作** 配备权威参考录音版本、一键复制检索词及多平台直达检索入口（B站 / 网易云 / QQ音乐 / YouTube / Spotify），**把声音还给你最趁手的播放器**。
- 听完一首，亲手盖下一枚**朱砂「已聆」印章**，写下只属于你的几行听后感——所有数据保存在浏览器本地，支持随时一键导出为 **Obsidian Markdown 笔记** 或 **JSON 备份**。

---

## 界面巡礼与核心特性

### 1. 6 步实时交互聚光灯导览 & 跨时空影响弧线
陌生访客第一次打开地图，不再面对一堆按钮一头雾水：内置的 **6 步交互式聚光灯新手导览** 会真正联动地图、时间轴与典籍卷轴，甚至允许你在导览卡片里当场点亮一条「巴赫（莱比锡）→ 肖斯塔科维奇（列宁格勒）」的跨时空弧线亲手体验。

<div align="center">
  <img src="docs/screenshots/02-spotlight-tour.png" alt="交互式聚光灯导览第 3 步：演示巴赫莱比锡到肖斯塔科维奇列宁格勒的跨时空影响弧线" width="96%" />
  <p><sub>▲ 交互式聚光灯导览：实时联动真实页面状态，第 3 步内置可点击演示的跨时空「历史联系」弧线</sub></p>
</div>

### 2. 典籍卷轴：历史土壤 × 声律乐理 × 名家肖像
点击地图坐标，旁侧平滑展开**典籍卷轴**（自动避让当前所点地理坐标，亦可一键切入纸书式「专注阅读」全屏）。卷轴内依次呈现时代土壤、历史画作、带直觉类比与手绘 SVG 图解的「乐理解码」、按城市筛选的作曲家档案，以及文末可飞跃跳转的「历史联系」。

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/03-reading-folio.png" alt="巴洛克德奥时空聚落卷轴：莱比锡圣托马斯教堂管风琴与地图双城高亮" width="100%" />
      <sub><b>典籍卷轴开篇</b>：左图右书智能停靠，历史实景与地理脉络同屏对照</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/04-listening-guide.png" alt="名家与代表曲目视图：按城市筛选、巴赫典藏肖像与风格 DNA 标签" width="100%" />
      <sub><b>多城名家档案</b>：支持按聚落子城市筛选，配公有领域名画肖像与风格 DNA</sub>
    </td>
  </tr>
</table>

### 3. 7 条策展主题路线（进阶 DLC）与个人听记工具箱
如果你不知道从哪一首开始听，打开顶栏的<strong>「主题路线」</strong>即可开启策展听单——地图上会实时点亮沿线鎏金信标，顶部浮现专属进度条，带串联导读（Bridge Notes）牵着你一路穿越文明。

<div align="center">
  <img src="docs/screenshots/05-curated-pathways.png" alt="策展主题路线面板：零基础入门穿越三千年的 14 个声音坐标与已聆进度条" width="96%" />
  <p><sub>▲ 策展主题路线：内置 7 条横跨东西方的专题听单（共 78 站），支持进度追踪与沿线坐标联动</sub></p>
</div>

---

## 拒绝“一刀切”：六类定制化音乐学导聆

把《贝多芬第五交响曲》、先秦古琴《流水》、公元前 1400 年的两河泥板古歌、印度西塔尔拉格、莫扎特歌剧和汉斯·季默电影配乐塞进同一个“曲式分析表格”，是对音乐史的粗暴简化。

因此，《声律舆图》在 TypeScript 数据契约层为 **211 部作品** 严格区分了 **6 种定制化导聆原型（Discriminated Union）**：

| 导聆原型 (`mode`) | 适用传统与体裁 | 专属呈现维度 | 代表曲目示例 |
| :--- | :--- | :--- | :--- |
| **`scored-classical`**<br/>定谱器乐 / 交响 | 巴洛克至现代西方定谱作品、当代室内乐 | 作品编号、曲式鸟瞰、分段落听觉抓手、权威录音版本 | 巴赫《哥德堡变奏曲》、贝多芬《命运》、斯特拉文斯基《春之祭》 |
| **`reconstruction`**<br/>古谱破译 / 考古复原 | 泥板乐谱、古希腊残篇、敦煌琵琶谱等无录音遗存 | 出土文献、学术复原说明、不同流派译谱对比、跨版本锚点 | 《赫里安第6号赞美诗》、敦煌《倾杯乐》 |
| **`living-tradition`**<br/>口传心授 / 活态传承 | 古琴打谱、昆曲、雅乐、尺八、中国民间器乐 | 记谱与传承脉络、不同流派/琴派风格对照、核心审美维度 | 《高山流水》《广陵散》、阿炳《二泉映月》、平安《越天乐》 |
| **`modal-improvisation`**<br/>调式即兴体系 | 印度拉格、阿拉伯木卡姆、波斯达斯特加赫、爵士乐 | 调式音阶框架、节拍循环（Tala/Iqa）、即兴演进弧线、标杆现场 | 迈尔斯·戴维斯《Kind of Blue》、拉维·香卡《Raga Bhairavi》 |
| **`stage-vocal`**<br/>舞台戏剧 / 声乐套曲 | 歌剧、清唱剧、艺术歌曲、戏曲折子戏 | 戏剧场景、声部编制、关键唱段词曲对照与唱词精粹 | 莫扎特《唐璜》、汤显祖昆曲《牡丹亭·游园》、舒伯特《冬之旅》 |
| **`soundscape-studio`**<br/>录音室美学 / 当代声景 | 电子先锋、极简相位、环境音乐、银幕电影配乐 | 核心声音观念、推荐聆听姿态、分层声景拆解、母带/银幕版本 | 汉斯·季默《星际穿越》、史蒂夫·赖希《18位乐手的音乐》、坂本龙一 |

每首作品同时标注 **鉴赏难度分级**（`入门必听` / `进阶赏析` / `殿堂探索`），支持顶栏一键按难度过滤，让零基础新手与资深乐迷各取所需。

---

## 全景内容版图（V1.0 全量交付）

> 数据集已通过严格的自动化脚本校验（`npm run validate`：0 errors / 0 warnings），覆盖全球 7 大文化区域。

<details>
<summary><b>🕰️ 点击展开：全部 10 大宏观时代（公元前 2000 – 2020s）与核心乐理突破</b></summary>

| 序号 | 宏观时代 | 时间跨度 | 时代核心乐理突破 |
| :-: | :--- | :--- | :--- |
| 01 | **上古礼乐与轴心文明** | 约前 2000 – 公元 500 | 从自然泛音到最早的律学计算（三分损益 / 毕达哥拉斯律） |
| 02 | **中世纪圣咏、盛唐燕乐与东方雅集** | 500 – 1400 | 记谱法革命（四线谱/减字谱）与早期复调的诞生 |
| 03 | **文艺复兴复调、明清戏曲与古典世界体系** | 1400 – 1600 | 模仿复调黄金期与东方古典套曲定型（昆曲水磨腔 / 木卡姆） |
| 04 | **巴洛克辉煌与东亚器乐成熟** | 1600 – 1750 | 大小调功能体系、通奏低音与平均律革命 |
| 05 | **古典主义理性之光与东方器乐巅峰** | 1750 – 1827 | 奏鸣曲式的戏剧辩证法与现代管弦乐队定型 |
| 06 | **浪漫主义：激情、诗意与歌剧狂潮** | 1815 – 1890 | 半音化和声扩张、主导动机与标题叙事 |
| 07 | **民族乐派觉醒与世纪末转折** | 1850 – 1920 | 和声从“功能推进”转向“色彩绘画”（印象派与民族调式） |
| 08 | **现代主义革命与东方新声** | 1900 – 1950 | 调性解体、节拍解放、十二音序列与布鲁斯即兴语法 |
| 09 | **战后先锋、调式爵士与极简浪潮** | 1950 – 1990 | 从“音高旋律”走向“音色纹理、调式与过程” |
| 10 | **当代跨界、银幕史诗与全球新古典** | 1980 – 2020s | 混合声景、银幕主导动机与跨文明音律对话 |

</details>

<details>
<summary><b>🧭 点击展开：全部 7 条策展主题学习路线（共 78 站）</b></summary>

1. **零基础入门：穿越三千年的 14 个声音坐标**（入门 · 14 站）——从泥板古歌、先秦山水到星际管风琴
2. **弦上春秋：中国古琴、琵琶、二胡与巴赫的跨时空对话**（进阶）——东方“一音韵味”与西方“隐形复调”的隔空共振
3. **听懂西方曲式：从圣咏、赋格、奏鸣曲到交响诗**（进阶）——听见西方音乐一千年间“时间建筑”的底层骨架
4. **丝绸之路声景：乌加里特、长安、巴格达、喀什与印度的律动回响**（进阶）——调式、弹拨乐与复合节拍的欧亚迁徙
5. **情绪地图：浪漫主义的深情、狂飙、孤寂与世纪末黄昏**（入门）——沿着心跳曲线漫游 19 世纪欧洲
6. **打破秩序：20 世纪的节奏革命、无调性、爵士与新探戈**（深潜）——听懂现代世界为何如此锋利
7. **银幕、极简与留白：通往当代的沉浸之声**（入门）——从古禅尺八、家具音乐到极简脉冲与电影银幕

</details>

---

## 快速开始与使用指南

### 环境要求
- **Node.js** `>= 20`（推荐 LTS）与 `npm`

### 1. 本地运行

```bash
# 克隆仓库
git clone https://github.com/Felis1204/music-atlas.git
cd music-atlas

# 安装依赖
npm install

# 启动本地开发服务器（默认 http://127.0.0.1:5173/）
npm run dev
```

### 2. 校验、构建与预览

```bash
# TypeScript 严格类型检查
npm run typecheck

# 全量数据集完整性校验（ID 引用、坐标、六类导聆契约、词典、影响线、路线与本地图源）
npm run validate

# 构建生产静态包（输出至 dist/）
npm run build

# 本地预览生产构建
npm run preview
```

### 3. 交互式新手导览的 3 种控制方式

项目面向陌生访客默认首次弹出「6 步交互式聚光灯导览」，同时也为开发者与老用户保留了极简的开关设计：

| 控制方式 | 用法说明 | 适用场景 |
| :--- | :--- | :--- |
| **界面内开关** | 右上角 `工具 → 交互式新手导览` 随时重放；勾选/取消 `下次访问自动弹出导览` | 日常使用、给朋友现场演示 |
| **环境变量** | 复制 `.env.example` 为 `.env.development.local` 并设置 `VITE_ENABLE_ONBOARDING=false` | 本地高频维护开发时保持静默（线上构建仍默认开启） |
| **URL 参数** | 链接末尾追加 `?guide=1` 强制启动导览，追加 `?guide=0` 跳过自动弹出 | 分享给朋友的“带导游直达链接”或自动化测试 |

> **小贴士 · 个人听记与 Obsidian 联动**
> 点击右上角 `工具 → 听记与导出`，可将你的所有「已聆」曲目、收藏星标与听后感随笔导出为带 YAML Frontmatter 与结构化标题的 **Markdown 文件**（开箱适配 Obsidian / Notion / Logseq），也可导出/导入 JSON 备份在多设备间迁移。

---

## 技术架构与目录结构

- **前端框架**：React 19 + TypeScript 5.8（`strict: true`）+ Vite 6 + Tailwind CSS v4
- **地图引擎**：`d3-geo`（`geoNaturalEarth1` 自然地球投影）+ `topojson-client` + `world-atlas/countries-110m.json`
- **自研交互细节**：
  - 屏幕像素级 HTML 信标与坐标标注、动态距离聚合（Clustering）与深缩放星散（Spiderfy）、Canvas 实测 8 方向避让标注算法
  - `@container` 响应式容器查询，确保导聆卡片在窄侧栏抽屉与全屏「专注阅读」模式下均保持书页级排版
  - 10 幅原生手绘 SVG 乐理原理图（`TheoryDiagram.tsx`）+ 11 套铜版画风格离线降级画框（`AntiqueImage.tsx`）
- **本地持久化**：零账号体系，纯浏览器 `localStorage`（进度 Key: `atlas-of-sound-progress-v1`，导览偏好 Key: `atlas-of-sound-onboarding-v1`）

<details>
<summary><b>📂 点击展开：完整项目目录结构</b></summary>

```text
music-atlas/
├── README.md                        # 项目总览、设计理念与使用指南
├── LICENSE                          # 源代码 MIT 开源许可协议
├── LICENSE-CONTENT.md               # 原创策展文本 CC BY-NC-SA 4.0 许可协议
├── AGENTS.md                        # 面向协作者与 AI 智能体的架构约定与硬约束
├── .env.example                     # 环境变量模板（新手导览默认开关）
├── index.html                       # 入口 HTML 与中英文衬线字体配置
├── package.json                     # 依赖与脚本（dev / build / typecheck / validate）
├── vite.config.ts                   # Vite + React + Tailwind v4 构建配置
├── docs/
│   ├── assets/atlas-emblem.svg      # 项目印章徽标 SVG
│   └── screenshots/                 # README 高清实机界面截图
├── public/
│   └── media/                       # 200+ 本地离线典藏历史名画与肖像（约 35 MB）
├── scripts/
│   ├── validate-dataset.ts          # 全量数据与图源完整性校验脚本
│   ├── fetch-wikimedia-assets.mjs   # Wikimedia Commons 公有领域图源拉取脚本
│   └── enrich-local-media.mjs       # 本地媒体缓存与元数据核验脚本
└── src/
    ├── main.tsx                     # React 19 入口
    ├── index.css                    # 羊皮纸色彩变量、古籍排版与地图动效样式
    ├── App.tsx                      # 全局状态协调（时代/聚落/城市/路线/卷轴/交互导览）
    ├── types/
    │   └── music.ts                 # 严格 TypeScript 数据契约（含 6 类导聆联合类型）
    ├── hooks/
    │   └── useAtlasProgress.ts      # 本地听赏打卡、收藏、笔记与 Obsidian MD / JSON 导出
    ├── components/
    │   ├── MapCanvas.tsx            # d3-geo 铜版画交互舆图、缩放平移、多城连线与影响弧线
    │   ├── TimelineScrubber.tsx     # 史学密度加权非线性时间轴与十大时代切换栏
    │   ├── ReadingFolio.tsx         # 典籍卷轴抽屉（智能左右停靠 + 纸书式专注阅读态）
    │   ├── ListeningGuideCard.tsx   # 六类定制化导聆渲染 + 多平台检索栏 + 个人笔记
    │   ├── WelcomeGuideModal.tsx    # 6 步实时联动 SVG 聚光灯交互新手导览
    │   ├── TheoryDiagram.tsx        # 10 幅手绘 SVG 乐理教学示意图
    │   ├── GlossaryPopover.tsx      # 文内石青色术语高亮芯片 + 60 词条百科弹窗
    │   ├── PathwayDrawer.tsx        # 7 条策展主题路线面板与进度追踪
    │   ├── SearchFilterBar.tsx      # 顶栏全文检索（/ 快捷键）、难度筛选与工具箱
    │   ├── NotesExportModal.tsx     # 听记管理、Obsidian Markdown 导出与 JSON 备份恢复
    │   └── AntiqueImage.tsx         # 本地名画加载与 11 种古典铜版画 SVG 离线降级框
    └── data/
        ├── eras.ts                  # 10 大宏观时代导读与东西方共时对照
        ├── glossary-ids.ts          # 60 个规范乐理术语 ID 联合类型
        ├── glossary.ts              # 60 条互动乐理与乐器科普词条
        ├── influences.ts            # 55 条跨时空历史影响连线
        ├── pathways.ts              # 7 条策展主题学习路线（78 站）
        ├── media-manifest.json      # 200+ 历史画作/肖像图源与版权署名清单
        └── clusters/
            ├── index.ts             # 聚合导出 44 个时空聚落
            └── era-01.ts ... era-10.ts
```

</details>

---

## 开源与内容许可

本项目采用**代码与内容分离的双重许可协议**：

- **源代码**：前端代码、交互舆图实现、组件与工具脚本基于 **[MIT License](LICENSE)** 开源，可自由使用、修改与分发。
- **原创文本与策展内容**：时代导读、时空聚落叙事、六类定制化作品导聆、乐理词典、跨时空脉络解说与主题学习路线等原创人文内容，采用 **[CC BY-NC-SA 4.0（署名-非商业性使用-相同方式共享）](LICENSE-CONTENT.md)** 许可协议。
- **第三方历史艺术品与底图**：`public/media/` 内的历史名画与肖像均来自 Wikimedia Commons，遵循各自原公有领域或开放许可（详见 [`src/data/media-manifest.json`](src/data/media-manifest.json)）。

---

## 数据来源与鸣谢

- **地理底图**：基于 [Natural Earth](https://www.naturalearthdata.com/) 与 [world-atlas](https://github.com/topojson/world-atlas) 矢量数据，由 `d3-geo` 实时投影渲染。
- **历史画作与音乐家肖像**：全部 200+ 幅插图均源自 [Wikimedia Commons](https://commons.wikimedia.org/) 的公有领域（Public Domain）或开放许可（CC BY / CC BY-SA）历史艺术品，每张图片均在界面内保留原作者、年份、许可协议与来源链接署名（清单详见 [`src/data/media-manifest.json`](src/data/media-manifest.json)）。
- **致敬所有热爱音乐与人文史的探索者**：愿这份舆图，成为你耳机里跨越四千年的第一张星图。

---

<div align="center">
  <sub>Made with curiosity, parchment ink, and four millennia of human sound.</sub>
</div>
