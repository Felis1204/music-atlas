# 《声律舆图 · 世界音乐史鉴赏图鉴》 (Atlas of Sound)

一本可交互的精装音乐史舆图与学习路线图：以 **铜版画交互世界地图（空间）× 史学密度加权时间轴（时间）** 为双轴骨架，贯通公元前两千年至当代跨界的宏观音乐文明史，兼顾生动人文叙事、通俗乐理科普与个人鉴赏进度追踪。

---

## 快速启动与常用命令

```bash
cd /Users/jintong/music-atlas

# 安装依赖（如需国内镜像可追加 --registry=https://registry.npmmirror.com）
npm install

# 启动本地开发预览服务器（默认 http://127.0.0.1:5173/）
npm run dev

# TypeScript 严格类型检查
npm run typecheck

# 数据集全量完整性校验（校验 ID、坐标、六类导聆结构、词典与路线引用）
npm run validate

# 生产构建
npm run build

# 联网核验并拉取 Wikimedia Commons 公有领域历史名画/肖像到 src/data/media-manifest.json
npm run fetch-media
```

---

## 当前完成度（全量 V1 交付）

全部 **10 大宏观时代**、**44 个时空聚落** 与 **完整交互舆图前端** 已全面落地：

- **全景内容规模**：
  - **10 / 10 个宏观时代**（上古礼乐、中世盛唐、文艺复兴、巴洛克、古典主义、浪漫主义、民族与印象、现代革命、战后极简、当代跨界）
  - **44 个精选时空聚落**（含多地联结双城/三城聚落）、**82 个交互地图坐标信标**
  - **156 位作曲家与传统流派**、**211 首代表曲目**（全量覆盖 6 类定制化导聆模板）
  - **60 词条互动乐理与乐器词典**（`src/data/glossary.ts`）+ **10 幅手绘 SVG 乐理教学示意图**（`src/components/TheoryDiagram.tsx`）
  - **55 条跨时空影响连线**（全部激活，支持地图单弧线预览与飞跃跳转）
  - **7 条策展主题学习路线**（共 78 站，覆盖全部 10 个时代）
- **交互与体验特性**：
  - `d3-geo` 铜版画矢量世界地图 + 屏幕像素级 HTML 信标与标签、邻近坐标自动聚合与深缩放星散（Spiderfy）、Canvas 实测 8 方向避让标注
  - 多地点聚落虚线联结与同步点亮、点击自动左右智能停靠（`left` / `right`）、居中纸书式「专注阅读」模式
  - 6 类差异化音乐学导聆卡片（`@container` 自适应宽窄抽屉）、聚落目录、主题路线进度条与沿线鎏金信标高亮
  - 本地持久化打卡印章、听后感随笔、Obsidian Markdown 笔记导出与 JSON 备份恢复
  - Wikimedia Commons 公有领域/CC 历史名画与肖像核验清单（`src/data/media-manifest.json`）+ 11 种古典雕版 SVG 离线降级框

---

## 目录结构

```text
music-atlas/
├── AGENTS.md                        # 面向接手修改的智能体架构说明与硬约束
├── README.md                        # 项目总览与常用命令
├── index.html                       # 入口 HTML 与衬线字体加载
├── package.json                     # 依赖与脚本定义
├── vite.config.ts                   # Vite + React + Tailwind v4 配置
├── scripts/
│   ├── validate-dataset.ts          # 数据完整性校验脚本（npm run validate）
│   └── fetch-wikimedia-assets.mjs   # Wikimedia Commons 公有领域图源核验脚本
└── src/
    ├── main.tsx                     # React 19 挂载入口
    ├── index.css                    # 古典典籍羊皮纸色彩变量、字体与地图动画
    ├── App.tsx                      # 全局状态协调（时代/聚落/城市/路线/抽屉/弹窗）
    ├── types/
    │   └── music.ts                 # 全局锁定 TypeScript 数据契约（含 6 类导聆联合类型）
    ├── hooks/
    │   └── useAtlasProgress.ts      # LocalStorage 进度打卡、收藏、听后感与 MD/JSON 导出
    ├── components/
    │   ├── MapCanvas.tsx            # d3-geo 铜版画交互地图、缩放平移、多地联结同步、影响航线
    │   ├── TimelineScrubber.tsx     # 史学密度加权非线性时间轴与时代切换栏
    │   ├── ReadingFolio.tsx         # 右侧典籍卷轴抽屉（4 级渐进阅读 + 全屏沉浸态）
    │   ├── ListeningGuideCard.tsx   # 六类定制化导聆卡片渲染 + 自助检索栏
    │   ├── TheoryDiagram.tsx        # 10 幅手绘 SVG 乐理教学示意图
    │   ├── GlossaryPopover.tsx      # 文内术语高亮芯片 + 60 词条百科弹窗
    │   ├── PathwayDrawer.tsx        # 策展主题路线面板与进度追踪
    │   ├── SearchFilterBar.tsx      # 顶栏实时全文检索、难度筛选与工具入口
    │   ├── NotesExportModal.tsx     # 听后感管理、Obsidian Markdown 导出与 JSON 备份恢复
    │   └── AntiqueImage.tsx         # 核验图源加载 + 11 种古典雕版 SVG 降级占位框
    └── data/
        ├── eras.ts                  # 10 大宏观时代元数据与东西方共时对照
        ├── glossary-ids.ts          # 60 个规范术语 ID 联合类型定义
        ├── glossary.ts              # 60 条乐理与乐器科普词条
        ├── influences.ts            # 55 条跨时空影响连线
        ├── pathways.ts              # 策展主题学习路线
        ├── media-manifest.json      # Wikimedia Commons 核验图源映射表
        └── clusters/
            ├── index.ts             # 聚合导出 ALL_CLUSTERS
            └── era-01.ts ... era-10.ts # 按时代拆分的时空聚落与曲目数据
```

---

## 技术栈

- **框架**：React 19 + TypeScript 5.8（`strict: true`）+ Vite 6 + Tailwind CSS v4
- **地图引擎**：`d3-geo`（`geoNaturalEarth1` 投影）+ `topojson-client` + `world-atlas/countries-110m.json`
- **图标**：`lucide-react` + 定制手绘铜版画/乐理矢量 SVG
- **持久化**：纯前端 `localStorage`（Key: `atlas-of-sound-progress-v1`）
