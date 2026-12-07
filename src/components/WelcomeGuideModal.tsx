import React, { useId, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Headphones,
  Layers,
  MapPin,
  Network,
  Route,
  Sparkles,
  Stamp,
  Wrench,
  X,
} from 'lucide-react';

export interface WelcomeGuideModalProps {
  stepIndex: number;
  onChangeStep: (nextIndex: number) => void;
  onClose: (suppressAutoShow: boolean) => void;
  onStartStarterPathway?: (suppressAutoShow: boolean) => void;
  suppressAutoShowByDefault: boolean;
  canShowInfluenceDemo: boolean;
  isInfluenceDemoActive: boolean;
  onToggleInfluenceDemo: () => void;
  stats: {
    eraCount: number;
    clusterCount: number;
    locationCount: number;
    composerCount: number;
    workCount: number;
    glossaryCount: number;
    pathwayCount: number;
    influenceCount: number;
  };
}

interface SpotlightRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface TourStepMeta {
  id: 'welcome' | 'timeline' | 'connections' | 'folio' | 'work' | 'dlc';
  kicker: string;
  title: string;
  targets: { selector: string; clipToSelector?: string; padding?: number }[];
  placement: 'center' | 'above-timeline' | 'map-corner' | 'left-of-folio' | 'below-header';
}

export const TOUR_STEPS: TourStepMeta[] = [
  {
    id: 'welcome',
    kicker: '认识《声律舆图》',
    title: '用「时间 × 空间」直观听懂世界音乐史',
    targets: [],
    placement: 'center',
  },
  {
    id: 'timeline',
    kicker: '第一步 · 时间与空间',
    title: '按时代切分：时间轴 × 时代导读 = 时空聚落',
    targets: [
      { selector: '[data-tour="timeline"]', padding: 4 },
      { selector: '[data-tour="era-overview-btn"]', padding: 5 },
    ],
    placement: 'above-timeline',
  },
  {
    id: 'connections',
    kicker: '第二步 · 地图与跨地联结',
    title: '多城同步点亮，跨时空脉络彼此呼应',
    targets: [{ selector: '[data-tour="map"]', padding: 0 }],
    placement: 'map-corner',
  },
  {
    id: 'folio',
    kicker: '第三步 · 打开聚落卷轴',
    title: '卷轴里有什么？总览、乐理、作曲家与历史联系',
    targets: [{ selector: '[data-tour="folio"]', padding: 0 }],
    placement: 'left-of-folio',
  },
  {
    id: 'work',
    kicker: '第四步 · 展开一首代表作',
    title: '分级、六类定制导聆、已聆打卡与个人笔记',
    targets: [
      {
        selector: '[data-tour="focused-work"]',
        clipToSelector: '.atlas-folio-body',
        padding: 5,
      },
    ],
    placement: 'left-of-folio',
  },
  {
    id: 'dlc',
    kicker: '第五步 · 额外 DLC 玩法',
    title: '主题策展路线、全局检索与实用工具箱',
    targets: [
      { selector: '[data-tour="search-box"]', padding: 5 },
      { selector: '[data-tour="header-tools"]', padding: 5 },
    ],
    placement: 'below-header',
  },
];

function measureStepRects(step: TourStepMeta): SpotlightRect[] {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const results: SpotlightRect[] = [];

  for (const target of step.targets) {
    const el = findVisibleTarget(target.selector);
    if (!el) continue;
    const raw = el.getBoundingClientRect();
    if (raw.width < 4 || raw.height < 4) continue;

    let left = raw.left;
    let top = raw.top;
    let right = raw.right;
    let bottom = raw.bottom;

    if (target.clipToSelector) {
      const clipEl = el.closest(target.clipToSelector);
      if (clipEl) {
        const clip = clipEl.getBoundingClientRect();
        left = Math.max(left, clip.left);
        top = Math.max(top, clip.top);
        right = Math.min(right, clip.right);
        bottom = Math.min(bottom, clip.bottom);
      }
    }

    if (right <= left || bottom <= top) continue;
    const pad = target.padding ?? 6;
    const x = Math.max(2, left - pad);
    const y = Math.max(2, top - pad);
    const x2 = Math.min(vw - 2, right + pad);
    const y2 = Math.min(vh - 2, bottom + pad);
    const width = x2 - x;
    const height = y2 - y;

    if (width > 12 && height > 12) {
      results.push({ x, y, width, height });
    }
  }

  return results;
}

function findVisibleTarget(selector: string) {
  return Array.from(document.querySelectorAll(selector)).find((element) => element.getClientRects().length > 0);
}

export const WelcomeGuideModal: React.FC<WelcomeGuideModalProps> = ({
  stepIndex,
  onChangeStep,
  onClose,
  onStartStarterPathway,
  suppressAutoShowByDefault,
  canShowInfluenceDemo,
  isInfluenceDemoActive,
  onToggleInfluenceDemo,
  stats,
}) => {
  const maskId = useId();
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [dontAutoShowAgain, setDontAutoShowAgain] = useState(suppressAutoShowByDefault);
  const [layout, setLayout] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
    rects: [] as SpotlightRect[],
    folioLeft: null as number | null,
  }));

  const step = TOUR_STEPS[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === TOUR_STEPS.length - 1;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useLayoutEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [stepIndex]);

  useLayoutEffect(() => {
    const folio = findVisibleTarget('[data-tour="folio"]');
    const measure = () => setLayout({
      width: window.innerWidth,
      height: window.innerHeight,
      rects: measureStepRects(step),
      folioLeft: folio?.getBoundingClientRect().left ?? null,
    });
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(schedule);
    if (folio) observer.observe(folio);
    for (const { selector, clipToSelector } of step.targets) {
      const element = findVisibleTarget(selector);
      if (!element) continue;
      observer.observe(element);
      const clippingAncestor = clipToSelector && element.closest(clipToSelector);
      if (clippingAncestor) observer.observe(clippingAncestor);
    }

    measure();
    window.addEventListener('resize', schedule);
    window.addEventListener('scroll', schedule, true);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', schedule);
      window.removeEventListener('scroll', schedule, true);
    };
  }, [step, isInfluenceDemoActive]);

  const { width: viewportWidth, height: viewportHeight, rects, folioLeft } = layout;
  const margin = 12;
  const isWide = viewportWidth >= 960;
  const cardWidth = Math.min(isFirst ? 540 : 430, viewportWidth - 2 * margin);
  const maxHeight = viewportHeight - 2 * margin;

  const cardStyle = (): React.CSSProperties => {
    if (step.placement === 'center') {
      return { width: cardWidth, maxHeight, left: '50%', top: '50%', transform: 'translate(-50%, -50%)' };
    }

    if (step.placement === 'above-timeline') {
      const timeline = rects[0];
      const bottom = timeline ? Math.min(viewportHeight - timeline.y + margin, viewportHeight / 3) : margin;
      return {
        width: cardWidth, maxHeight: viewportHeight - bottom - margin,
        bottom, left: '50%', transform: 'translateX(-50%)',
      };
    }

    if (step.placement === 'left-of-folio' && isWide && folioLeft) {
      const width = Math.min(cardWidth, folioLeft - 2 * margin);
      return {
        width, maxHeight, left: (folioLeft - width) / 2,
        top: '50%', transform: 'translateY(-50%)',
      };
    }

    if (step.placement === 'below-header') {
      const belowHeader = rects.reduce((bottom, rect) => Math.max(bottom, rect.y + rect.height), 0) + margin;
      const top = Math.min(belowHeader, Math.max(margin, viewportHeight - 250));
      return { width: cardWidth, maxHeight: viewportHeight - top - margin, top, right: margin };
    }

    const besideMap = step.placement === 'map-corner' && viewportWidth >= 620;
    const bottom = besideMap ? 24 : margin;
    const compactHeight = Math.min(viewportHeight - bottom - margin, Math.max(230, viewportHeight * 0.46));
    return besideMap
      ? { width: Math.min(cardWidth, viewportWidth * 0.42), maxHeight: compactHeight, bottom, left: margin }
      : { width: cardWidth, maxHeight: compactHeight, bottom, left: '50%', transform: 'translateX(-50%)' };
  };

  const renderStepBody = () => {
    switch (step.id) {
      case 'welcome':
        return (
          <div className="space-y-3.5">
            <div className="flex items-center gap-3">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded border-[3px] border-double border-[#F5D9B9] bg-[#8B2624] font-serif-editorial text-2xl font-bold text-[#FAF6EE] shadow-xs"
                aria-hidden="true"
              >
                声
              </span>
              <div>
                <div className="font-serif-editorial text-lg font-bold text-[#231B15]">
                  声律舆图 · 世界音乐史鉴赏图鉴
                </div>
                <div className="font-display-latin text-xs italic text-[#715D48]">
                  Atlas of Sound · Spatial-Temporal Music History
                </div>
              </div>
            </div>

            <p className="font-serif-editorial text-[15px] leading-[1.82] text-[#2B221A]">
              这是一个帮你用<strong>「时间 + 空间」双重视角</strong>系统学习世界音乐史并鉴赏代表作的交互图鉴。它不局限于文艺复兴后的西方古典，而是跨越三千余年，收录欧亚美非{' '}
              <strong className="text-[#8B2624]">{stats.eraCount} 大时代 · {stats.clusterCount} 个时空聚落 · {stats.workCount} 首代表曲目</strong>。
            </p>

            <div className="flex items-start gap-2 rounded-lg border border-[#2C555B]/30 bg-[#EBF2F1]/85 px-3 py-2.5 text-[13px] leading-relaxed text-[#263C3F]">
              <Headphones className="mt-0.5 h-4 w-4 shrink-0 text-[#2C555B]" />
              <span>
                <strong>关于听歌：</strong>本站专注「导聆、乐理与权威版本指路」，不内嵌第三方音频流；每首曲目都备有精准检索词，方便去 B站 / 网易云 / QQ音乐 / Spotify / YouTube 边听边读。
              </span>
            </div>

            <p className="text-[13px] text-[#6E5D4C]">
              接下来用 <strong>5 步交互式演示</strong>（约 40 秒），带你直接操作一遍真实界面——每点一步，页面会同步为你展示对应区域！
            </p>
          </div>
        );

      case 'timeline':
        return (
          <div className="space-y-3">
            <p className="text-[14.5px] leading-[1.78] text-[#2B221A]">
              我们把三千年音乐史切分为 <strong>{stats.eraCount} 个核心时代</strong>。现在界面已为你切到<strong>「现代革命（1900–1950）」</strong>：
            </p>
            <ul className="space-y-2 text-[13.5px] leading-relaxed text-[#4C3E32]">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B2624]" />
                <span>
                  <strong>看底部高亮的时间轴</strong>：点击时代名称或拖动菱形滑块切换时期，也可点最左侧「全史」回到全球总览。
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B2624]" />
                <span>
                  <strong>看右上角高亮的「阅读时代导读」</strong>：每个时代都有宏观综述、东西方共时对照与时代乐理突破。
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2C555B]" />
                <span>
                  <strong>时空聚落</strong>：地图上只点亮该时期真正诞生代表作的地区——<strong>特定时间 × 特定地点</strong>，即是一个「时空聚落」。
                </span>
              </li>
            </ul>
          </div>
        );

      case 'connections':
        return (
          <div className="space-y-3">
            <p className="text-[14.5px] leading-[1.78] text-[#2B221A]">
              看地图中央此刻被点亮的朱砂虚线——音乐文明从来不是孤岛，地图呈现<strong>两重空间联结</strong>：
            </p>
            <ul className="space-y-2 text-[13.5px] leading-relaxed text-[#4C3E32]">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B2624]" />
                <span>
                  <strong>同聚落多城联动（虚线相连）</strong>：如「巴黎 × 列宁格勒」共属俄苏现代先锋聚落，悬停或点击任意一端都会<strong>同步点亮</strong>；滚轮可放大（密集区会自动聚合为数字气泡）。
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Network className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2C555B]" />
                <span>
                  <strong>跨时代/跨地域「历史联系」（共 {stats.influenceCount} 条）</strong>：不同聚落之间存在师承、交融与反叛脉络，点开聚落后可随时拉出弧线查看。
                </span>
              </li>
            </ul>

            {canShowInfluenceDemo && <button
              type="button"
              aria-pressed={isInfluenceDemoActive}
              onClick={onToggleInfluenceDemo}
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                isInfluenceDemoActive
                  ? 'border-[#8B2624] bg-[#8B2624] text-[#FAF6EE]'
                  : 'border-[#2C555B]/45 bg-[#E8F0F0] text-[#21464B] hover:bg-[#2C555B] hover:text-[#FAF6EE]'
              }`}
            >
              <Network className="h-3.5 w-3.5 shrink-0" />
              {isInfluenceDemoActive
                ? '演示中：巴赫 → 肖斯塔科维奇（点此切回双城视图）'
                : '点我试看一条跨时空「历史联系」弧线'}
            </button>}
          </div>
        );

      case 'folio':
        return (
          <div className="space-y-3">
            <p className="text-[14.5px] leading-[1.78] text-[#2B221A]">
              点击地图坐标后，旁侧会展开该聚落的<strong>典籍卷轴</strong>（已为你展开卷轴，支持顶部「专注阅读」全屏）：
            </p>
            <div className="grid grid-cols-1 gap-2 text-[13px] text-[#3B3026]">
              <div className="rounded-md border border-[#E2D6C0] bg-[#FAF6EE] px-2.5 py-2">
                <strong className="text-[#8B2624]">① 总览与土壤：</strong>讲清为何此时此地爆发这种音乐，配以历史图像与代表乐器。
              </div>
              <div className="rounded-md border border-[#2C555B]/30 bg-[#EEF4F3] px-2.5 py-2">
                <strong className="text-[#2C555B]">② 声律与乐理解码：</strong>先讲故事再讲乐理，文内<strong>石青色词条</strong>均可点击弹出 60 词条辞海与 10 幅手绘 SVG 图解。
              </div>
              <div className="rounded-md border border-[#E2D6C0] bg-[#FAF6EE] px-2.5 py-2">
                <strong className="text-[#231B15]">③ 名家与曲目：</strong>多城聚落支持按城市筛选作曲家（如单看巴黎或列宁格勒），名下收录代表作。
              </div>
              <div className="rounded-md border border-[#D4B982] bg-[#FBF5E6] px-2.5 py-2">
                <strong className="text-[#7C4E12]">④ 历史联系：</strong>卷轴底部展示「渊源」与「后世回响」，可一键在地图查看弧线或直跳关联聚落。
              </div>
            </div>
          </div>
        );

      case 'work':
        return (
          <div className="space-y-3">
            <p className="text-[14.5px] leading-[1.78] text-[#2B221A]">
              卷轴里已为你展开斯特拉文斯基的<strong>《春之祭》</strong>，每首作品卡片都集合了完整学习工具：
            </p>
            <ul className="space-y-2 text-[13.5px] leading-relaxed text-[#4C3E32]">
              <li className="flex items-start gap-2">
                <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2C555B]" />
                <span>
                  <strong>鉴赏难度分级 + 六类定制导聆</strong>：标明「入门 / 进阶 / 殿堂」；针对古谱破译、古琴打谱、拉格/爵士即兴、定谱交响、歌剧与银幕声景分别定制听法，不搞一刀切。
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Stamp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B2624]" />
                <span>
                  <strong>已聆打卡、收藏与笔记</strong>：听完盖上<strong>「已聆」朱砂印章</strong>、点星标收藏，并在下方写<strong>个人听后感随笔</strong>（全部保存在你的浏览器本地）。
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Headphones className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B5A2B]" />
                <span>
                  <strong>版本指路与检索</strong>：附权威参考版本与一键复制检索词，方便随时去音乐软件找来听。
                </span>
              </li>
            </ul>
          </div>
        );

      case 'dlc':
        return (
          <div className="space-y-3">
            <p className="text-[14.5px] leading-[1.78] text-[#2B221A]">
              除了自由漫游时空地图，上方高亮区还藏着几项实用<strong>「进阶 DLC」</strong>：
            </p>
            <ul className="space-y-2 text-[13.5px] leading-relaxed text-[#4C3E32]">
              <li className="flex items-start gap-2">
                <Route className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B2624]" />
                <span>
                  <strong>「主题路线」策展听单（{stats.pathwayCount} 条）</strong>：如《零基础 14 曲》《古琴与巴赫对话》《丝绸之路声景》，开启后顶部出现进度条并在地图点亮鎏金信标。
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2C555B]" />
                <span>
                  <strong>「工具」菜单</strong>：内置<strong>曲目难度筛选</strong>、<strong>{stats.glossaryCount} 词条乐理辞海</strong>、<strong>Markdown / JSON 听记导出</strong>，以及本导览的随时重开与开关。
                </span>
              </li>
              <li className="flex items-start gap-2">
                <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B5A2B]" />
                <span>
                  <strong>搜索框 & 聚落目录</strong>：按 <kbd className="rounded border border-[#CBBBA0] bg-[#EFE7D6] px-1 py-0.5 font-mono-catalog text-[11px]">/</kbd> 搜任意曲名/作曲家/乐器/城市，或点「聚落目录」按时代速览。
                </span>
              </li>
            </ul>

            {onStartStarterPathway && <button
              type="button"
              onClick={() => onStartStarterPathway(dontAutoShowAgain)}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#B68B3A] bg-[#FBF4E2] px-3 py-2 text-xs font-semibold text-[#7C4E12] transition-colors hover:bg-[#F3E4BE] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#B68B3A]" />
              直接开启「零基础 14 曲穿越三千年」主题路线 →
            </button>}
          </div>
        );
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 text-inherit backdrop:bg-transparent"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose(dontAutoShowAgain);
      }}
      onKeyDown={(event) => {
        event.stopPropagation();
        if (event.key === 'ArrowRight' && !isLast) {
          event.preventDefault();
          onChangeStep(stepIndex + 1);
        } else if (event.key === 'ArrowLeft' && !isFirst) {
          event.preventDefault();
          onChangeStep(stepIndex - 1);
        }
      }}
    >
      {/* Full-viewport dim scrim with exact live SVG spotlight cutouts */}
      <svg
        className="fixed inset-0 h-full w-full"
        width={viewportWidth}
        height={viewportHeight}
        aria-hidden="true"
      >
        <defs>
          <mask id={maskId}>
            <rect x="0" y="0" width={viewportWidth} height={viewportHeight} fill="white" />
            {rects.map((r, i) => (
              <rect
                key={i}
                x={r.x}
                y={r.y}
                width={r.width}
                height={r.height}
                rx={10}
                ry={10}
                fill="black"
              />
            ))}
          </mask>
        </defs>
        <rect
          x="0"
          y="0"
          width={viewportWidth}
          height={viewportHeight}
          fill={step.id === 'welcome' ? 'rgba(28, 21, 15, 0.50)' : 'rgba(24, 18, 13, 0.56)'}
          mask={`url(#${maskId})`}
        />
        {rects.map((r, i) => (
          <g key={i}>
            <rect
              x={r.x}
              y={r.y}
              width={r.width}
              height={r.height}
              rx={10}
              ry={10}
              fill="none"
              stroke="#FBF4E2"
              strokeWidth="2.5"
              opacity="0.92"
            />
            <rect
              x={r.x - 2}
              y={r.y - 2}
              width={r.width + 4}
              height={r.height + 4}
              rx={12}
              ry={12}
              fill="none"
              stroke="#B68B3A"
              strokeWidth="1.8"
              strokeDasharray="6 4"
            />
          </g>
        ))}
      </svg>

      {/* Floating Antique Guide Popover Card */}
      <div
        style={cardStyle()}
        className="antique-double-frame vellum-panel fixed z-10 flex flex-col overflow-hidden rounded-xl shadow-2xl"
      >
        {/* Card Header */}
        <div className="flex shrink-0 items-start justify-between gap-2 border-b border-[#DED2BC] bg-[#F4ECDC]/95 px-4 py-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#B68B3A]/55 bg-[#FBF4E2] px-2 py-0.5 text-[11px] font-semibold text-[#7C4E12]">
                <Compass className="h-3 w-3" />
                {step.kicker}
              </span>
              <span className="font-mono-catalog text-[11px] font-semibold text-[#7A6A58]">
                {stepIndex + 1} / {TOUR_STEPS.length}
              </span>
            </div>
            <h2 ref={headingRef} id={titleId} tabIndex={-1} className="font-serif-editorial mt-1 text-base font-bold leading-snug text-[#231B15]">
              {step.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onClose(dontAutoShowAgain)}
            aria-label="关闭引导"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#57483B] transition-colors hover:bg-[#EAE0CB] hover:text-[#231B15] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Card Body */}
        <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3.5">{renderStepBody()}</div>

        {/* Card Footer */}
        <div className="shrink-0 space-y-1.5 border-t border-[#DED2BC] bg-[#F4ECDC]/95 px-4 py-3">
          {/* Progress Dots + Dont Show Again */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center" role="group" aria-label="导览进度">
              {TOUR_STEPS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeStep(idx)}
                  aria-label={`跳至第 ${idx + 1} 步：${item.title}`}
                  aria-current={idx === stepIndex ? 'step' : undefined}
                  className="grid h-7 w-7 cursor-pointer place-items-center rounded-full hover:bg-[#EAE0CB]"
                >
                  <span className={`h-2 rounded-full ${
                    idx === stepIndex ? 'w-5 bg-[#8B2624]' : idx < stepIndex ? 'w-2 bg-[#B68B3A]' : 'w-2 bg-[#D0C1A5]'
                  }`} />
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-1.5 text-[11.5px] text-[#57483B] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={dontAutoShowAgain}
                onChange={(event) => setDontAutoShowAgain(event.target.checked)}
                className="h-3.5 w-3.5 accent-[#8B2624] cursor-pointer"
              />
              <span>下次不再自动弹出</span>
            </label>
          </div>

          {/* Step Navigation Buttons */}
          <div className="flex items-center justify-between gap-2">
            {isFirst ? (
              <button
                type="button"
                onClick={() => onClose(dontAutoShowAgain)}
                className="text-xs font-medium text-[#6E5D4C] underline decoration-[#B5A387] underline-offset-3 hover:text-[#231B15] cursor-pointer"
              >
                跳过，直接自由探索
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onChangeStep(stepIndex - 1)}
                className="atlas-button !min-h-[34px] !px-3 !text-xs"
              >
                <ArrowLeft size={14} /> 上一步
              </button>
            )}

            <div className="flex items-center gap-2">
              {!isFirst && !isLast && (
                <button
                  type="button"
                  onClick={() => onClose(dontAutoShowAgain)}
                  className="text-xs font-medium text-[#7A6A58] hover:text-[#231B15] cursor-pointer px-1"
                >
                  跳过
                </button>
              )}

              {isLast ? (
                <button
                  type="button"
                  onClick={() => onClose(dontAutoShowAgain)}
                  className="atlas-button atlas-button-primary !min-h-[36px] !px-4 !text-xs"
                >
                  完成导览，开始探索 <ArrowRight size={14} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onChangeStep(stepIndex + 1)}
                  className="atlas-button atlas-button-primary !min-h-[36px] !px-4 !text-xs"
                >
                  {isFirst ? '开始交互导览' : '下一步'} <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
};
