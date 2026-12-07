import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Feather,
  Globe2,
  Headphones,
  Lightbulb,
  MapPin,
  Maximize2,
  Minimize2,
  Music,
  PenLine,
  Star,
} from 'lucide-react';
import type { GlossaryId } from '../data/glossary-ids';
import type { AtlasProgressApi } from '../hooks/useAtlasProgress';
import type {
  Cluster,
  Composer,
  EntryLevel,
  Era,
  InfluenceLink,
  Work,
} from '../types/music';
import { AntiqueImage } from './AntiqueImage';
import { GlossaryChip } from './GlossaryPopover';
import { ListeningGuideCard } from './ListeningGuideCard';
import { TheoryDiagram } from './TheoryDiagram';

export interface ReadingFolioProps {
  era: Era | null;
  cluster: Cluster | null;
  activeLocationId: string | null;
  onSelectLocationId: (locationId: string | null) => void;
  focusWork: { id: string } | null;
  allClusters: Cluster[];
  eras: Era[];
  influences: InfluenceLink[];
  activeInfluence: InfluenceLink | null;
  onShowInfluence: (link: InfluenceLink) => void;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onClose: () => void;
  onSelectCluster: (clusterId: string, locationId?: string, workId?: string) => void;
  onOpenGlossary: (termId: GlossaryId) => void;
  progress: AtlasProgressApi;
}

const ENTRY_LEVEL_META: Record<
  EntryLevel,
  { label: string; className: string }
> = {
  beginner: {
    label: '入门必听',
    className: 'border-[#2C555B]/40 bg-[#E6EFEF] text-[#21464B]',
  },
  intermediate: {
    label: '进阶深化',
    className: 'border-[#B68B3A]/50 bg-[#FBF4E2] text-[#7C4E12]',
  },
  deep: {
    label: '殿堂探索',
    className: 'border-[#8B2624]/40 bg-[#F8ECEB] text-[#7A201E]',
  },
};

const INFLUENCE_KIND_META: Record<
  InfluenceLink['kind'],
  { label: string; badgeClass: string }
> = {
  lineage: {
    label: '一脉相承',
    badgeClass: 'border-[#B68B3A]/50 bg-[#FBF4E2] text-[#7C4E12]',
  },
  'cross-cultural': {
    label: '跨文明交融',
    badgeClass: 'border-[#2C555B]/40 bg-[#E6EFEF] text-[#21464B]',
  },
  rebellion: {
    label: '先锋反叛',
    badgeClass: 'border-[#8B2624]/40 bg-[#F8ECEB] text-[#8B2624]',
  },
};

interface WorkAccordionItemProps {
  work: Work;
  isExpanded: boolean;
  isFocused: boolean;
  onToggle: () => void;
  onOpenGlossary: (termId: GlossaryId) => void;
  progress: AtlasProgressApi;
  registerRef: (el: HTMLDivElement | null) => void;
}

const WorkAccordionItem: React.FC<WorkAccordionItemProps> = ({
  work,
  isExpanded,
  isFocused,
  onToggle,
  onOpenGlossary,
  progress,
  registerRef,
}) => {
  const listened = progress.isListened(work.id);
  const favorite = progress.isFavorite(work.id);
  const noteText = progress.getNote(work.id);
  const [notesOpen, setNotesOpen] = useState(() => noteText.trim().length > 0);
  const entryMeta = ENTRY_LEVEL_META[work.entryLevel];

  useEffect(() => {
    if (noteText.trim().length > 0) {
      setNotesOpen(true);
    }
  }, [work.id, noteText]);

  return (
    <div
      ref={registerRef}
      data-tour={isFocused ? 'focused-work' : undefined}
      className={`overflow-hidden rounded-lg border transition-all ${
        isFocused
          ? 'border-[#8B2624] bg-[#FCF9F2] ring-2 ring-[#8B2624]/20'
          : listened
            ? 'border-[#CBB898] bg-[#FAF6EE]'
            : 'border-[#DED2BC] bg-[#FAF6EE]/90'
      }`}
    >
      {/* Work Header */}
      <div className="p-3.5">
        <div className="flex items-start justify-between gap-2.5">
          <button
            type="button"
            onClick={onToggle}
            className="min-w-0 flex-1 text-left cursor-pointer group"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`rounded-full border px-2 py-0.5 text-[13px] font-semibold ${entryMeta.className}`}
              >
                {entryMeta.label}
              </span>
              <span className="font-mono-catalog text-[13px] text-[#7A6A58]">
                {work.yearLabel}
              </span>
              <span className="inline-flex items-center gap-0.5 text-[13px] text-[#7A6A58]">
                <Clock className="h-3 w-3" />
                {work.duration}
              </span>
            </div>

            <h5 className="font-serif-editorial mt-1.5 text-[15px] font-bold leading-snug text-[#231B15] group-hover:text-[#8B2624] transition-colors">
              {work.title}
            </h5>
            {work.originalTitle && (
              <p className="font-display-latin mt-0.5 text-xs italic text-[#7A6A58]">
                {work.originalTitle}
              </p>
            )}
          </button>

          <button
            type="button"
            onClick={onToggle}
            aria-label={isExpanded ? '收起作品详情' : '展开作品详情'}
            className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#DED2BC] bg-[#F4ECDC] text-[#57483B] transition-colors hover:bg-[#EAE0CB] hover:text-[#231B15] cursor-pointer"
          >
            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {/* Instrumentation & Mood Tags */}
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[13px] text-[#57483B]">
          <span className="inline-flex items-center gap-1 rounded bg-[#EFE7D6]/85 px-2 py-0.5 text-[#4A3C2F]">
            <Music className="h-3 w-3 text-[#8B5A2B]" />
            {work.instrumentation}
          </span>
          {work.moodTags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-[#E2D6C0] bg-[#FAF6EE] px-1.5 py-0.5 text-[13px] text-[#6E5D4C]"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Action Strip: Cinnabar Seal Stamp + Favorite + Expand cue */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE0CC] pt-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => progress.toggleListened(work.id)}
              className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[13px] font-semibold transition-all cursor-pointer ${
                listened
                  ? 'border border-[#8B2624] bg-[#8B2624] text-[#FAF6EE] shadow-xs'
                  : 'border border-[#8B2624]/45 bg-[#F8ECEB]/70 text-[#8B2624] hover:bg-[#8B2624]/15'
              }`}
            >
              <span
                className={`flex h-3.5 w-3.5 items-center justify-center rounded-xs border text-[13px] font-serif-editorial ${
                  listened
                    ? 'border-[#FAF6EE]/80 bg-[#FAF6EE]/15 text-[#FAF6EE]'
                    : 'border-[#8B2624]/60 text-[#8B2624]'
                }`}
              >
                {listened ? <Check className="h-2.5 w-2.5 stroke-[3]" /> : '印'}
              </span>
              <span>{listened ? '已聆 · 印记点亮' : '打卡已聆'}</span>
            </button>

            <button
              type="button"
              onClick={() => progress.toggleFavorite(work.id)}
              className={`inline-flex items-center gap-1 rounded border px-2 py-1 text-[13px] font-medium transition-colors cursor-pointer ${
                favorite
                  ? 'border-[#B68B3A] bg-[#FBF4E0] text-[#8B5A2B]'
                  : 'border-[#D8CBB3] bg-[#FAF6EE] text-[#6E5D4C] hover:bg-[#F2EBD9]'
              }`}
            >
              <Star
                className={`h-3.5 w-3.5 ${favorite ? 'fill-[#B68B3A] text-[#B68B3A]' : ''}`}
              />
              <span>{favorite ? '已收藏' : '收藏'}</span>
            </button>

            {noteText.trim().length > 0 && (
              <span className="inline-flex items-center gap-1 rounded bg-[#E6EFEF] px-2 py-0.5 text-[13px] font-medium text-[#2C555B]">
                <PenLine className="h-3 w-3" />
                有听后感
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onToggle}
            className="text-[13px] font-medium text-[#2C555B] hover:text-[#8B2624] cursor-pointer"
          >
            {isExpanded ? '收起导聆 ↑' : '展开故事与定制导聆 ↓'}
          </button>
        </div>
      </div>

      {/* Expanded 3-Layer Appreciation Body + Personal Notes */}
      {isExpanded && (
        <div className="space-y-4 border-t border-[#E2D6C0] bg-[#F9F4E8]/75 px-3.5 py-4">
          {/* Layer 1: Story */}
          <div>
            <div className="mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold tracking-wider text-[#7A6A58]">
              <Feather className="h-3.5 w-3.5 text-[#8B2624]" />
              <span>故事与创作背景</span>
            </div>
            <p className="text-base leading-[1.82] text-[#2E241C]">{work.story}</p>
          </div>

          {/* Layer 2: Work Theory Highlight */}
          <div className="rounded-lg border border-[#2C555B]/30 bg-[#EBF2F1]/75 p-3">
            <div className="flex items-center gap-1.5 text-[13px] font-semibold tracking-wider text-[#23484D]">
              <Lightbulb className="h-3.5 w-3.5 text-[#2C555B]" />
              <span>本曲乐理小课堂 · {work.theoryHighlight.concept}</span>
            </div>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[#293D40]">
              {work.theoryHighlight.explanation}
            </p>
            {work.theoryHighlight.glossaryRefs.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {work.theoryHighlight.glossaryRefs.map((refId) => (
                  <GlossaryChip key={refId} termId={refId} onOpen={onOpenGlossary} />
                ))}
              </div>
            )}
          </div>

          {/* Layer 3: Tailored Listening Guide Card (6 Discriminated Union Modes!) */}
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold tracking-wider text-[#7A6A58]">
              <Headphones className="h-3.5 w-3.5 text-[#B68B3A]" />
              <span>定制赏析导聆与版本指南</span>
            </div>
            <ListeningGuideCard guide={work.listeningGuide} searchQuery={work.searchQuery} />
          </div>

          {/* Layer 4: Collapsible Personal Listening Note */}
          <div className="rounded-lg border border-[#DCD0B8] bg-[#FAF6EE]">
            <button
              type="button"
              onClick={() => setNotesOpen((v) => !v)}
              className="flex w-full items-center justify-between px-3 py-2 text-left text-xs font-semibold text-[#57483B] hover:bg-[#F3EBD9]/70 cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <PenLine className="h-3.5 w-3.5 text-[#8B5A2B]" />
                个人听后感随笔
                {noteText.trim().length > 0 && (
                  <span className="font-normal text-[#847463]">
                    （{noteText.trim().length} 字）
                  </span>
                )}
              </span>
              <span className="text-[13px] text-[#847463]">{notesOpen ? '收起' : '写一笔'}</span>
            </button>
            {notesOpen && (
              <div className="border-t border-[#EAE0CC] p-3">
                <textarea
                  value={noteText}
                  onChange={(e) => progress.setNote(work.id, e.target.value)}
                  rows={3}
                  placeholder="记下此刻听见的版本、触动你的瞬间、音色联想或重听提醒……（自动保存在浏览器本地，可随时导出为 Markdown）"
                  className="w-full resize-y rounded-md border border-[#D8CBB3] bg-[#FDFBF5] p-2.5 text-[15px] leading-relaxed text-[#231B15] placeholder:text-[#9D8E7A] focus:border-[#2C555B] focus:outline-none"
                />
                <div className="mt-1 flex items-center justify-between text-[13px] text-[#847463]">
                  <span>自动保存至本地图鉴档案</span>
                  {noteText.trim().length > 0 && (
                    <span className="text-[#2C555B]">✓ 已记录，可于顶部「工具 → 听记与导出」汇整</span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const ReadingFolio: React.FC<ReadingFolioProps> = ({
  era,
  cluster,
  activeLocationId,
  onSelectLocationId,
  focusWork,
  allClusters,
  eras,
  influences,
  activeInfluence,
  onShowInfluence,
  isExpanded,
  onToggleExpand,
  onClose,
  onSelectCluster,
  onOpenGlossary,
  progress,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const workRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const jumpRefs = useRef<Record<string, HTMLElement | null>>({});
  const lastInfluenceButton = useRef<HTMLButtonElement | null>(null);
  const [expandedWorkIds, setExpandedWorkIds] = useState<Set<string>>(new Set());

  const clusterEra = useMemo(() => {
    if (!cluster) return era;
    return eras.find((item) => item.id === cluster.eraId) ?? era;
  }, [cluster, era, eras]);
  const clustersById = useMemo(() => new Map(allClusters.map((item) => [item.id, item])), [allClusters]);

  function scrollToNode(node?: HTMLElement | null, smooth = true) {
    const container = scrollContainerRef.current;
    if (!node || !container) return;
    const top = node.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop;
    container.scrollTo({ top: top - 18, behavior: smooth && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' });
  }

  const focusWorkId = focusWork?.id;
  useEffect(() => {
    setExpandedWorkIds(new Set(focusWorkId ? [focusWorkId] : []));
    if (!focusWorkId) {
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const frame = requestAnimationFrame(() => scrollToNode(workRefs.current[focusWorkId], false));
    return () => cancelAnimationFrame(frame);
  }, [cluster?.id, era?.id, focusWork, focusWorkId]);

  useEffect(() => {
    if (!activeInfluence && lastInfluenceButton.current) {
      lastInfluenceButton.current.focus({ preventScroll: true });
      lastInfluenceButton.current = null;
    }
  }, [activeInfluence]);

  const toggleWorkExpanded = (workId: string) => {
    setExpandedWorkIds((prev) => {
      const next = new Set(prev);
      if (next.has(workId)) {
        next.delete(workId);
      } else {
        next.add(workId);
      }
      return next;
    });
  };

  if (!cluster && !era) {
    return null;
  }

  const relatedLinks = cluster ? influences.filter(
    (link) => link.toClusterId === cluster.id || link.fromClusterId === cluster.id,
  ) : [];

  // Multi-location hub filtering for composers
  const isMultiLocation = (cluster?.locations.length ?? 0) > 1;
  const locationMap = new Map((cluster?.locations ?? []).map((loc) => [loc.id, loc]));

  const visibleComposers: Composer[] = (() => {
    if (!cluster) return [];
    if (!activeLocationId || !isMultiLocation) return cluster.composers;
    const matched = cluster.composers.filter((c) => c.locationId === activeLocationId);
    return matched.length > 0 ? matched : cluster.composers;
  })();

  const hasHubMismatch =
    cluster !== null &&
    isMultiLocation &&
    activeLocationId !== null &&
    cluster.composers.every((c) => c.locationId !== activeLocationId);

  const eraClusters = era ? allClusters.filter((c) => c.eraId === era.id) : [];
  const [openingParagraph, ...followingParagraphs] = cluster?.historicalNarrative.split(/\n{2,}/) ?? [];

  return (
    <aside className="atlas-folio vellum-panel" aria-label={cluster ? `聚落卷轴 · ${cluster.title}` : `时代导读 · ${era?.title}`}>
      <div className="atlas-folio-header">
        <button type="button" className="atlas-button atlas-folio-back" onClick={onClose}>
          <ArrowLeft size={18} /> 返回地图
        </button>
        <span className="atlas-folio-breadcrumb">{cluster ? clusterEra?.shortTitle : '时代导读'}
          {activeLocationId && locationMap.has(activeLocationId) ? ` · ${locationMap.get(activeLocationId)?.name}` : ''}
        </span>
        <button type="button" className="atlas-button atlas-expand-folio" onClick={onToggleExpand}>
          {isExpanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          {isExpanded ? '退出专注' : '专注阅读'}
        </button>
      </div>
      <div ref={scrollContainerRef} className="atlas-folio-body">
        {cluster === null && era !== null ? (
          /* ================================================================
           * LEVEL 1: ERA OVERVIEW FOLIO
           * ================================================================ */
          <div className="mx-auto max-w-4xl space-y-6">
            {/* Era Title Block */}
            <header className="relative border-b border-[#DED2BC] pb-5">
              <div
                className="mb-3 h-1 w-16 rounded-full"
                style={{ backgroundColor: era.accentColor }}
              />
              <p className="font-display-latin text-xs font-semibold tracking-[0.18em] text-[#847463] uppercase">
                ERA {String(era.order).padStart(2, '0')} · {era.titleEn}
              </p>
              <h1 className="font-serif-editorial mt-1.5 text-2xl font-bold tracking-tight text-[#231B15] sm:text-3xl">
                {era.title}
              </h1>
              <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#D8CBB3] bg-[#FAF6EE] px-3 py-0.5 text-xs text-[#6E5D4C]">
                <Clock className="h-3.5 w-3.5 text-[#B68B3A]" />
                <span className="font-mono-catalog">{era.periodLabel}</span>
              </div>

              <p className="font-serif-editorial mt-4 text-[15px] leading-[1.85] text-[#2B221A]">
                {era.summary}
              </p>
              {eraClusters.length > 0 && (
                <button type="button" className="atlas-button atlas-button-primary mt-3"
                  onClick={() => scrollToNode(jumpRefs.current.eraClusters)}>
                  查看本时代聚落 <ArrowRight size={17} />
                </button>
              )}
              <blockquote className="mt-3 rounded-r-lg border-l-3 border-[#B68B3A] bg-[#F4ECDC]/70 py-2.5 pr-3.5 pl-4 text-base leading-[1.8] text-[#4C3E32]">
                {era.zeitgeist}
              </blockquote>
            </header>

            {/* East-West Global Parallels */}
            <section>
              <div className="mb-3 flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-[#8B2624]" />
                <h2 className="font-serif-editorial text-base font-bold text-[#231B15]">
                  东西方共时对照 · 同代文明声景
                </h2>
              </div>
              <div
                className={`grid grid-cols-1 gap-3 ${isExpanded ? 'md:grid-cols-3' : 'sm:grid-cols-1'}`}
              >
                {era.globalParallels.map((ev, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[#DED2BC] bg-[#FAF6EE] p-3.5 shadow-2xs"
                  >
                    <div className="text-[13px] font-semibold tracking-wider text-[#8B2624]">
                      {ev.region}
                    </div>
                    <h3 className="font-serif-editorial mt-1 text-sm font-bold text-[#231B15]">
                      {ev.headline}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[#57483B]">{ev.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Core Era Theory Breakthrough */}
            <section className="rounded-xl border border-[#2C555B]/35 bg-gradient-to-br from-[#EAF2F1] via-[#F2F6F5] to-[#FAF6EE] p-4 sm:p-5">
              <div className="flex items-center gap-2 text-[13px] font-semibold tracking-wider text-[#2C555B]">
                <BookOpen className="h-4 w-4" />
                <span>本时代核心乐理突破 · THEORY MILESTONE</span>
              </div>
              <h2 className="font-serif-editorial mt-1.5 text-lg font-bold text-[#1E3B3F]">
                {era.theoryBreakthrough.title}
              </h2>
              <p className="mt-2 text-base leading-[1.82] text-[#293D40]">
                {era.theoryBreakthrough.explanation}
              </p>
              {era.theoryBreakthrough.glossaryRefs.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="text-[13px] font-medium text-[#4D6D72]">核心术语：</span>
                  {era.theoryBreakthrough.glossaryRefs.map((refId) => (
                    <GlossaryChip key={refId} termId={refId} onOpen={onOpenGlossary} />
                  ))}
                </div>
              )}
            </section>

            <section ref={(node) => { jumpRefs.current.eraClusters = node; }}>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4 text-[#B68B3A]" />
                  <h2 className="font-serif-editorial text-lg font-bold text-[#231B15]">
                    本时代聚落（{eraClusters.length}）
                  </h2>
                </div>
              </div>

              {eraClusters.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[#D5C8B2] bg-[#FAF6EE]/80 px-4 py-8 text-center text-xs text-[#7A6A58]">
                  本纪时空聚落图鉴卷册正在编纂整理中，敬请先探索其他已点亮的时代坐标。
                </div>
              ) : (
                <div
                  className={`grid grid-cols-1 gap-3 ${isExpanded ? 'md:grid-cols-2' : ''}`}
                >
                  {eraClusters.map((c) => {
                    const comp = progress.getClusterCompletion(c);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => onSelectCluster(c.id)}
                        className="group flex flex-col rounded-xl border border-[#DED2BC] bg-[#FAF6EE] p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[#8B2624]/50 hover:shadow-sm cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5 text-[13px] text-[#7A6A58]">
                              <span className="font-medium text-[#8B2624]">{c.regionLabel}</span>
                              <span>·</span>
                              <span className="font-mono-catalog">{c.periodLabel}</span>
                            </div>
                            <h3 className="font-serif-editorial mt-1 text-base font-bold text-[#231B15] group-hover:text-[#8B2624] transition-colors">
                              {c.title}
                            </h3>
                            <p className="mt-0.5 text-xs text-[#6E5D4C]">{c.subtitle}</p>
                          </div>
                          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#A08E77] transition-transform group-hover:translate-x-0.5 group-hover:text-[#8B2624]" />
                        </div>

                        {/* Multi-location hubs summary */}
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[13px]">
                          {c.locations.map((loc) => (
                            <span
                              key={loc.id}
                              className="inline-flex items-center gap-0.5 rounded bg-[#EFE7D6] px-1.5 py-0.5 text-[#57483B]"
                            >
                              <MapPin className="h-2.5 w-2.5 text-[#8B2624]" />
                              {loc.name}
                            </span>
                          ))}
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-[#ECE2CE] pt-2 text-[13px] text-[#7A6A58]">
                          <span>
                            {c.composers.length} 位名家 · {comp.total} 首代表作
                          </span>
                          <span
                            className={`font-semibold ${
                              comp.listened > 0 ? 'text-[#8B2624]' : 'text-[#8E7D68]'
                            }`}
                          >
                            已聆 {comp.listened}/{comp.total}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        ) : (
          /* ================================================================
           * LEVEL 2 -> 3 -> 4: CLUSTER -> COMPOSERS -> WORKS FOLIO
           * ================================================================ */
          cluster && (
            <div className="mx-auto max-w-4xl space-y-6">
              <header className="atlas-reading-intro">
                <p className="atlas-reading-meta">{cluster.regionLabel} · {cluster.periodLabel}</p>
                <h1>{cluster.title}</h1>
                <p className="atlas-reading-deck">{cluster.subtitle}</p>

                <nav className="atlas-reading-jumps" aria-label="卷轴目录">
                  <button type="button" onClick={() => scrollToNode(jumpRefs.current.theory)}>乐理解码</button>
                  <button type="button" onClick={() => scrollToNode(jumpRefs.current.works)}>名家与曲目 <ArrowRight size={16} /></button>
                  {relatedLinks.length > 0 && <button type="button" onClick={() => scrollToNode(jumpRefs.current.connections)}>历史联系</button>}
                </nav>

                <div className="atlas-reading-story">
                  <p>{openingParagraph}</p>
                  <AntiqueImage
                    mediaKey={cluster.mediaKey}
                    fallbackMotif={cluster.fallbackMotif}
                    alt={cluster.title}
                    aspectClass="aspect-[4/3] max-h-[22rem]"
                  />
                  {followingParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                  <div className="rounded-lg border-l-3 border-[#B68B3A] bg-[#F3EBD9]/80 px-3.5 py-2.5 text-xs">
                    <div className="mb-1 font-semibold tracking-wider text-[#7C4E12]">
                      文化土壤与社会场域
                    </div>
                    <p className="text-base leading-relaxed text-[#4A3B2E]">{cluster.culturalSoil}</p>
                  </div>
                </div>

                {/* Signature Instruments */}
                {cluster.signatureInstruments.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="mr-1 text-[13px] font-semibold text-[#7A6A58]">
                      标志性乐器：
                    </span>
                    {cluster.signatureInstruments.map((inst) => (
                      <span
                        key={inst}
                        className="inline-flex items-center gap-1 rounded-full border border-[#D8CBB3] bg-[#FAF6EE] px-2.5 py-0.5 text-[13px] text-[#3B3026]"
                      >
                        <Music className="h-3 w-3 text-[#B68B3A]" />
                        {inst}
                      </span>
                    ))}
                  </div>
                )}
              </header>

              {/* 2. Verdigris Rare-Book Theory Spotlight */}
              <section ref={(node) => { jumpRefs.current.theory = node; }} className="relative rounded-lg border border-[#2C555B]/35 bg-gradient-to-br from-[#E9F1F0] via-[#F2F6F5] to-[#FAF6EE] p-4 shadow-xs sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2C555B]/20 pb-2.5">
                  <div className="flex items-center gap-1.5 text-[13px] font-semibold tracking-wider text-[#23484D]">
                    <BookOpen className="h-4 w-4" />
                    <span>声律与乐理解码</span>
                  </div>
                </div>

                <h2 className="font-serif-editorial mt-3 text-lg font-bold text-[#1B373B]">
                  {cluster.theorySpotlight.title}
                </h2>
                <p className="font-serif-editorial mt-0.5 text-xs italic text-[#46696E]">
                  {cluster.theorySpotlight.subtitle}
                </p>

                <div className="mt-3.5 space-y-3 text-xs">
                  <div className="rounded-lg border border-[#2C555B]/25 bg-[#FAF6EE]/85 p-3">
                    <div className="mb-1 text-[13px] font-semibold tracking-wider text-[#2C555B]">
                      直觉类比 · 一听就懂
                    </div>
                    <p className="text-base leading-relaxed text-[#263C3F]">
                      {cluster.theorySpotlight.intuitiveAnalogy}
                    </p>
                  </div>

                  <div>
                    <div className="mb-1 text-[13px] font-semibold tracking-wider text-[#46696E]">
                      核心机制
                    </div>
                    <p className="text-base leading-[1.82] text-[#283B3E]">
                      {cluster.theorySpotlight.coreMechanics}
                    </p>
                  </div>

                  <div className="flex items-start gap-2 rounded-lg bg-[#2C555B] px-3.5 py-2.5 text-[#F4F7F7]">
                    <Headphones className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C989]" />
                    <div>
                      <span className="font-semibold text-[#F0D9A3]">聆听抓手：</span>
                      <span className="text-[15px] leading-relaxed">
                        {cluster.theorySpotlight.listeningTakeaway}
                      </span>
                    </div>
                  </div>
                </div>

                {cluster.theorySpotlight.diagramId && (
                  <div className="mt-4">
                    <TheoryDiagram diagramId={cluster.theorySpotlight.diagramId} />
                  </div>
                )}

                {cluster.theorySpotlight.glossaryRefs.length > 0 && (
                  <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[#2C555B]/15 pt-3">
                    <span className="text-[13px] font-medium text-[#46696E]">相关词条：</span>
                    {cluster.theorySpotlight.glossaryRefs.map((refId) => (
                      <GlossaryChip key={refId} termId={refId} onOpen={onOpenGlossary} />
                    ))}
                  </div>
                )}
              </section>

              <section ref={(node) => { jumpRefs.current.works = node; }} className="space-y-4">
                <h2 className="atlas-reading-heading">名家与代表曲目</h2>
                {isMultiLocation && (
                  <div className="atlas-location-filter">
                    <div aria-label="按作曲家地点筛选" role="group">
                      <button type="button" aria-pressed={activeLocationId === null}
                        onClick={() => onSelectLocationId(null)}>全部地点</button>
                      {cluster.locations.map((loc) => (
                        <button key={loc.id} type="button" aria-pressed={activeLocationId === loc.id}
                          onClick={() => onSelectLocationId(loc.id)}><MapPin size={15} />{loc.name}</button>
                      ))}
                    </div>
                    {cluster.multiLocationNote && <p>{cluster.multiLocationNote}</p>}
                  </div>
                )}

                {hasHubMismatch && (
                  <div className="rounded-md border border-[#DFC99D] bg-[#FBF4E2] px-3 py-2 text-xs text-[#7C4E12]">
                    本聚落作曲家跨城活动，以下为您呈现全部名家与代表曲目。
                  </div>
                )}

                <div className="space-y-5">
                  {visibleComposers.map((composer) => {
                    const composerLoc = composer.locationId
                      ? locationMap.get(composer.locationId)
                      : undefined;
                    return (
                      <article
                        key={composer.id}
                        className="rounded-xl border border-[#D8CBB3] bg-[#FAF6EE]/95 p-4 shadow-2xs"
                      >
                        {/* Composer Identity Dossier */}
                        <div className="flex flex-col gap-3.5 sm:flex-row sm:items-start">
                          <AntiqueImage
                            mediaKey={composer.mediaKey}
                            fallbackMotif={composer.fallbackMotif ?? cluster.fallbackMotif}
                            alt={composer.name}
                            aspectClass="aspect-square"
                            compact
                            className="w-24 shrink-0 sm:w-28"
                          />

                          <div className="min-w-0 flex-1 space-y-1.5">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                              <h3 className="font-serif-editorial text-lg font-bold text-[#231B15]">
                                {composer.name}
                              </h3>
                              {composer.originalName && (
                                <span className="font-display-latin text-sm italic text-[#7A6A58]">
                                  {composer.originalName}
                                </span>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2 text-[13px]">
                              <span className="font-mono-catalog rounded bg-[#EFE7D6] px-2 py-0.5 text-[#57483B]">
                                {composer.lifespan}
                              </span>
                              {composerLoc && (
                                <button
                                  type="button"
                                  onClick={() => onSelectLocationId(composerLoc.id)}
                                  className="inline-flex items-center gap-0.5 rounded border border-[#8B2624]/35 bg-[#F8ECEB] px-2 py-0.5 font-medium text-[#8B2624] hover:bg-[#8B2624] hover:text-[#FAF6EE] transition-colors cursor-pointer"
                                  title="在地图上高亮此乐都坐标"
                                >
                                  <MapPin className="h-3 w-3" />
                                  {composerLoc.name}
                                </button>
                              )}
                            </div>

                            <p className="font-serif-editorial text-xs font-medium italic text-[#8B5A2B]">
                              「{composer.epithet}」
                            </p>

                            {composer.styleDNA.length > 0 && (
                              <div className="flex flex-wrap gap-1 pt-0.5">
                                {composer.styleDNA.map((dna) => (
                                  <span
                                    key={dna}
                                    className="rounded border border-[#DED2BC] bg-[#F5EFE1] px-1.5 py-0.5 text-[13px] text-[#57483B]"
                                  >
                                    {dna}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        <p className="mt-3 text-base leading-[1.8] text-[#332920]">
                          {composer.bio}
                        </p>

                        {/* Representative Works List */}
                        <div className="mt-4 space-y-2.5">
                          <div className="text-[13px] font-semibold tracking-wider text-[#7A6A58]">
                            代表曲目（{composer.works.length} 首）
                          </div>
                          {composer.works.map((work) => (
                            <WorkAccordionItem
                              key={work.id}
                              work={work}
                              isExpanded={expandedWorkIds.has(work.id)}
                              isFocused={focusWorkId === work.id}
                              onToggle={() => toggleWorkExpanded(work.id)}
                              onOpenGlossary={onOpenGlossary}
                              progress={progress}
                              registerRef={(el) => {
                                workRefs.current[work.id] = el;
                              }}
                            />
                          ))}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
              {relatedLinks.length > 0 && (
                <section ref={(node) => { jumpRefs.current.connections = node; }} className="atlas-reading-connections">
                  <h2 className="atlas-reading-heading">历史联系</h2>
                  {relatedLinks.map((link) => {
                    const outgoing = link.fromClusterId === cluster.id;
                    const target = clustersById.get(outgoing ? link.toClusterId : link.fromClusterId);
                    const locationId = outgoing ? link.toLocationId : link.fromLocationId;
                    const meta = INFLUENCE_KIND_META[link.kind];
                    return (
                      <article key={link.id}>
                        <small>{outgoing ? '后世回响' : '渊源'} · {meta.label}</small>
                        <h3>{link.label}</h3>
                        <p>{link.narrative}</p>
                        {target ? (
                          <div>
                            <button type="button" className="atlas-button atlas-preview-link"
                              aria-label={`在地图上查看：${link.label}`}
                              onClick={(event) => {
                                lastInfluenceButton.current = event.currentTarget;
                                onShowInfluence(link);
                              }}><Compass size={16} /> 在地图上查看</button>
                            <button type="button" className="atlas-related-destination"
                              onClick={() => onSelectCluster(target.id, locationId)}>阅读 {target.title} <ArrowRight size={15} /></button>
                          </div>
                        ) : <small>关联聚落卷册筹备中</small>}
                      </article>
                    );
                  })}
                </section>
              )}
            </div>
          )
        )}
      </div>
    </aside>
  );

};
