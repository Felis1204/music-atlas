# AGENTS.md — 架构说明与智能体交接指南

本文档面向准备审查、优化或扩展 `/Users/jintong/music-atlas`（《声律舆图 · 世界音乐史鉴赏图鉴》）的 AI 智能体与协作者，列出核心产品决策、不可违背的设计约束、状态流向与验收命令。

---

## 一、核心设计原则与不可违背的约束（Invariants）

在提出修改方案或改动代码前，请务必尊重用户已明确拍板的以下 6 项核心要求：

1. **视觉审美基调（古典典籍与人文图鉴风）**
   - 色板定义位于 `src/index.css`：羊皮纸底 `#F6F0E4`、古卷面板 `#FAF6EE / #EFE7D6`、古卷海域 `#E4DDD0`、深墨棕正文 `#231B15 / #57483B`、朱砂印泥 `#8B2624`、烫金赭黄 `#B68B3A`、石青松绿 `#2C555B`（乐理与词条专用）。
   - 排版以中文衬线体（`Noto Serif SC` / `Songti SC`）+ 古典拉丁衬线（`Cormorant Garamond`）为主，辅以无衬线微标签与等宽作品号。
   - **禁止**在未经用户要求的情况下将其改成现代暗黑 SaaS 风格或高饱和霓虹配色。

2. **多地点时空聚落同步（Multi-Location Clusters）**
   - 数据契约：`Cluster.locations: ClusterLocation[]`（位于 `src/types/music.ts`），不再是单点坐标。
   - 凡跨越多个地理重心的聚落（例如 `c33` 巴黎 × 列宁格勒/莫斯科、`c04` 乌加里特 × 龟兹、`c16` 莱比锡 × 伦敦、`c35` 新奥尔良 × 纽约、`c42` 好莱坞 × 罗马 × 伦敦等）：
     - 地图（`src/components/MapCanvas.tsx`）必须在**所有相关地点都渲染独立信标**，并用虚线拱弧联结同聚落地点；
     - 悬停或点击其中**任意一个地点**时，同聚落的**所有关联地点必须同步点亮**；
     - 点击特定城市应把 `locationId` 透传到 `App.tsx` → `ReadingFolio.tsx`，自动高亮/聚焦该城市对应的作曲家（通过 `Composer.locationId` 关联）。

3. **六类定制化导聆模式（6 Tailored ListeningGuide Modes）**
   - `Work.listeningGuide` 是一个 **6 分支判别联合类型**（`src/types/music.ts`），由 `src/components/ListeningGuideCard.tsx` 分别渲染为差异化版式：
     - `scored-classical`：定谱器乐与管弦曲式（作品号、乐章脉络、总谱听点、经典指挥/演绎）
     - `reconstruction`：古谱破译与历史重建（**必须**保留文物存世形态、学界译谱分歧提示、多学派重建版本对比、跨版本共性听点与锚定检索建议，防止把单一重建误当成定谱真迹，典型代表如《赫里安第 6 号赞美诗》《塞基洛斯墓志铭》）
     - `living-tradition`：打谱流派与活态传统（古琴/昆曲/京剧/雅乐/尺八/甘美兰；突出记谱传承与流派打谱对比、音色气韵）
     - `modal-improvisation`：调式即兴与节奏循环（印度拉格/木卡姆/爵士；突出调式框架、节奏循环、即兴阶段推进弧线与具名录音锚定）
     - `stage-vocal`：歌剧、剧场与诗乐（剧情处境、声部编制、词曲咬合与关键唱词意象）
     - `soundscape-studio`：声景、先锋与银幕录音室（音响命题、推荐聆听姿势、声场层次与原声母带）
   - **禁止**为了简化代码把这 6 类导聆重新合并回单一通用模板。

4. **双层写作深度（先讲活故事，再讲透乐理）**
   - 每个聚落都有人文历史叙事 + 石青色「声律与乐理解码」专栏（`theorySpotlight`，可挂载 10 幅 SVG 示意图之一 `DiagramId`）。
   - 每首曲目都有故事背景（`story`）+ 乐理小课堂（`theoryHighlight`）+ 指向 `GLOSSARY_IDS` 的互动术语芯片。

5. **音频与配图边界**
   - **音频**：用户会自行寻找音源聆听，**无需**抓取或硬编码脆弱的音频流/嵌入式播放器；只需保证曲名、原文名、作品号、推荐经典演绎版本及 `searchQuery` 一键复制/搜索链接准确易用。
   - **配图**：禁止用 AI 生图填充美术装饰；历史名画、肖像与古乐器通过 `scripts/fetch-wikimedia-assets.mjs` 从 Wikimedia Commons API 核验写入 `src/data/media-manifest.json`，并由 `AntiqueImage.tsx` 提供 11 种古典雕版 SVG 优雅降级，绝不出现裂图。

6. **全量数据边界（10 时代全完备）**
   - 全部 10 个时代文件（`era-01.ts` – `era-10.ts`）均已完整填装（44 聚落、82 坐标、156 名家、211 曲目、60 词条、55 影响连线、7 条主题路线共 78 站）。后续若继续增补曲目，请保持 `npm run validate` 0 错误 0 警告。

---

## 二、核心模块职责与数据流

```text
App.tsx (全局状态中枢)
├── selectedEraId ('all' | EraId)
├── selectedClusterId / activeLocationId / focusWorkId
├── isFolioOpen / isFolioExpanded
├── entryFilter ('all' | EntryLevel) / showGhostLayers / activePathwayId
├── modals: isPathwayDrawerOpen / activeGlossaryTermId / isGlossaryIndexOpen / isNotesExportOpen
└── progress: useAtlasProgress()  <-- LocalStorage 持久化（已聆/收藏/笔记/导出）
     ├── SearchFilterBar.tsx      (顶栏搜索、难度筛选、进度统计、工具入口)
     ├── MapCanvas.tsx            (d3-geo 世界地图、平移缩放、多地信标同步、碰撞避让标注、影响弧线、路线航迹)
     ├── ReadingFolio.tsx         (Level 1 时代总览 / Level 2-4 聚落→作曲家→曲目阅读抽屉)
     │    ├── AntiqueImage.tsx
     │    ├── TheoryDiagram.tsx   (10 幅手绘乐理 SVG 示意图)
     │    ├── GlossaryPopover.tsx (GlossaryChip)
     │    └── ListeningGuideCard.tsx (6 类导聆模式渲染)
     ├── TimelineScrubber.tsx     (底部 10 时代加权非线性时间轴 + 游标拖动)
     ├── PathwayDrawer.tsx        (策展主题路线与步骤跳转)
     ├── GlossaryModal            (单条乐理解析 + 60 词条检索百科)
     └── NotesExportModal.tsx     (听后感归档、Obsidian Markdown 导出、JSON 导入导出)
```

### 重点排查/改造热点文件速查
- **地图视觉、投影、缩放手感、标签防重叠、多地连线、悬停浮卡**：`src/components/MapCanvas.tsx`（1542 行，内含 `REGION_PRESETS`、投影 `geoNaturalEarth1`、碰撞避让标注算法、贝塞尔影响弧线与路径航迹）。
- **右侧阅读排版、信息层级、多城市筛选、抽屉宽度/全屏体验**：`src/components/ReadingFolio.tsx` 与 `src/components/ListeningGuideCard.tsx`。
- **时间轴比例、交互与时代切换**：`src/components/TimelineScrubber.tsx`。
- **顶栏布局、搜索匹配与筛选体验**：`src/components/SearchFilterBar.tsx`。
- **整体配色、字号、边框肌理与滚动条**：`src/index.css`。
- **SVG 乐理示意图精细度与可读性**：`src/components/TheoryDiagram.tsx`。

---

## 三、修改后的强制验证清单

任何智能体在完成修改后，请在 `/Users/jintong/music-atlas` 下执行以下全部检查，确保 **0 报错**：

```bash
npm run typecheck   # tsc -b --noEmit，严格模式（含 noUnusedLocals / noUnusedParameters）
npm run validate    # 校验全部数据 ID、经纬度、6 类导聆字段、词典与路线引用完整性
npm run build       # Vite 生产构建验证
```

若修改涉及交互、地图缩放、抽屉布局或视觉细节，请启动 `npm run dev` 在浏览器实测确认无控制台报错及布局遮挡。
