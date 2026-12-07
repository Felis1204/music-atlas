import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Compass,
  Download,
  ChevronDown,
  MapPin,
  Music,
  Route,
  Search,
  User,
  X,
} from 'lucide-react';
import type { Cluster, CuratedPathway, EntryLevel, Era } from '../types/music';

export interface SearchFilterBarProps {
  clusters: Cluster[];
  eras: Era[];
  activePathway: CuratedPathway | null;
  entryFilter: EntryLevel | 'all';
  onChangeEntryFilter: (level: EntryLevel | 'all') => void;
  onSelectWork: (clusterId: string, workId: string, locationId?: string) => void;
  onSelectCluster: (clusterId: string, locationId?: string) => void;
  onOpenPathways: () => void;
  onOpenGlossaryIndex: () => void;
  onOpenNotesExport: () => void;
  onOpenWelcomeGuide: () => void;
  autoShowGuide: boolean;
  onToggleAutoShowGuide: (enabled: boolean) => void;
  onClearPathway: () => void;
  listenedCount: number;
}

type SearchHit =
  | {
      kind: 'work';
      key: string;
      title: string;
      subtitle: string;
      meta: string;
      clusterId: string;
      workId: string;
      locationId?: string;
      entryLevel: EntryLevel;
      eraLabel: string;
    }
  | {
      kind: 'composer';
      key: string;
      title: string;
      subtitle: string;
      meta: string;
      clusterId: string;
      locationId?: string;
      eraLabel: string;
    }
  | {
      kind: 'cluster';
      key: string;
      title: string;
      subtitle: string;
      meta: string;
      clusterId: string;
      locationId?: string;
      eraLabel: string;
    };

const ENTRY_PILLS: { value: EntryLevel | 'all'; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'beginner', label: '入门' },
  { value: 'intermediate', label: '进阶' },
  { value: 'deep', label: '殿堂' },
];

const ENTRY_SHORT_TAG: Record<EntryLevel, string> = {
  beginner: '入门',
  intermediate: '进阶',
  deep: '殿堂',
};

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  clusters,
  eras,
  activePathway,
  entryFilter,
  onChangeEntryFilter,
  onSelectWork,
  onSelectCluster,
  onOpenPathways,
  onOpenGlossaryIndex,
  onOpenNotesExport,
  onOpenWelcomeGuide,
  autoShowGuide,
  onToggleAutoShowGuide,
  onClearPathway,
  listenedCount,
}) => {
  const [query, setQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const toolsRef = useRef<HTMLDetailsElement>(null);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const eraById = useMemo(() => {
    const map = new Map<string, Era>();
    for (const era of eras) map.set(era.id, era);
    return map;
  }, [eras]);

  // Close dropdown on click outside
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) toolsRef.current.open = false;
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    return () => window.removeEventListener('mousedown', onPointerDown);
  }, []);

  // Slash shortcut to focus search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        inputRef.current?.offsetParent &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        inputRef.current?.focus();
        setIsDropdownOpen(true);
      }
      if (e.key === 'Escape' && toolsRef.current?.open) toolsRef.current.open = false;
      if (e.key === 'Escape' && isDropdownOpen) {
        setIsDropdownOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDropdownOpen]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { works: [] as SearchHit[], composers: [] as SearchHit[], clusters: [] as SearchHit[] };

    const works: SearchHit[] = [];
    const composers: SearchHit[] = [];
    const clusterHits: SearchHit[] = [];

    for (const cluster of clusters) {
      const eraLabel = eraById.get(cluster.eraId)?.shortTitle ?? '';
      const matchedLoc = cluster.locations.find(
        (loc) =>
          loc.name.toLowerCase().includes(q) ||
          loc.nameEn.toLowerCase().includes(q) ||
          (loc.role?.toLowerCase().includes(q) ?? false)
      );

      const clusterMatches =
        cluster.title.toLowerCase().includes(q) ||
        cluster.subtitle.toLowerCase().includes(q) ||
        cluster.regionLabel.toLowerCase().includes(q) ||
        cluster.signatureInstruments.some((inst) => inst.toLowerCase().includes(q)) ||
        Boolean(matchedLoc);

      if (clusterMatches && clusterHits.length < 6) {
        clusterHits.push({
          kind: 'cluster',
          key: `cl-${cluster.id}`,
          title: cluster.title,
          subtitle: matchedLoc ? `匹配坐标：${matchedLoc.name} · ${cluster.subtitle}` : cluster.subtitle,
          meta: `${cluster.regionLabel} · ${cluster.periodLabel}`,
          clusterId: cluster.id,
          locationId: matchedLoc?.id,
          eraLabel,
        });
      }

      for (const composer of cluster.composers) {
        const composerMatches =
          composer.name.toLowerCase().includes(q) ||
          (composer.originalName?.toLowerCase().includes(q) ?? false) ||
          composer.epithet.toLowerCase().includes(q) ||
          composer.styleDNA.some((d) => d.toLowerCase().includes(q));

        if (composerMatches && composers.length < 6) {
          composers.push({
            kind: 'composer',
            key: `cp-${cluster.id}-${composer.id}`,
            title: composer.name,
            subtitle: composer.originalName
              ? `${composer.originalName} · ${composer.epithet}`
              : composer.epithet,
            meta: `${cluster.title} (${composer.lifespan})`,
            clusterId: cluster.id,
            locationId: composer.locationId,
            eraLabel,
          });
        }

        for (const work of composer.works) {
          if (entryFilter !== 'all' && work.entryLevel !== entryFilter) continue;
          const workMatches =
            work.title.toLowerCase().includes(q) ||
            (work.originalTitle?.toLowerCase().includes(q) ?? false) ||
            work.instrumentation.toLowerCase().includes(q) ||
            work.moodTags.some((t) => t.toLowerCase().includes(q)) ||
            work.searchQuery.toLowerCase().includes(q) ||
            composer.name.toLowerCase().includes(q);

          if (workMatches && works.length < 10) {
            works.push({
              kind: 'work',
              key: `wk-${cluster.id}-${work.id}`,
              title: work.title,
              subtitle: `${composer.name} · ${work.instrumentation}`,
              meta: `${cluster.title} · ${work.yearLabel}`,
              clusterId: cluster.id,
              workId: work.id,
              locationId: composer.locationId,
              entryLevel: work.entryLevel,
              eraLabel,
            });
          }
        }
      }
    }

    return { works, composers, clusters: clusterHits };
  }, [query, clusters, eraById, entryFilter]);

  const totalHits =
    searchResults.works.length +
    searchResults.composers.length +
    searchResults.clusters.length;

  return (
    <header className="atlas-header">
      <div className="atlas-brand">
        <span className="atlas-brand-seal" aria-hidden="true">声</span>
        <div><strong>声律舆图</strong><span>Atlas of Sound</span></div>
      </div>
      <div className="atlas-search" data-tour="search-box">
          <div ref={searchBoxRef} className="relative min-w-0 flex-1">
            <Search className="atlas-search-icon" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onFocus={() => setIsDropdownOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsDropdownOpen(true);
              }}
              placeholder="搜索曲目、作曲家或地点"
              aria-label="搜索曲目、作曲家或地点"
              className="atlas-search-input"
              onKeyDown={(event) => {
                if (event.key !== 'Enter' || event.nativeEvent.isComposing || !isDropdownOpen) return;
                const hit = searchResults.works[0] ?? searchResults.composers[0] ?? searchResults.clusters[0];
                if (!hit) return;
                if (hit.kind === 'work') onSelectWork(hit.clusterId, hit.workId, hit.locationId);
                else onSelectCluster(hit.clusterId, hit.locationId);
                setIsDropdownOpen(false);
              }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="清空搜索"
                className="absolute top-1/2 right-2 -translate-y-1/2 text-[#847463] hover:text-[#231B15] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            {/* Instant Search Dropdown */}
            {isDropdownOpen && query.trim().length > 0 && (
              <div className="atlas-search-results">
                {totalHits === 0 ? (
                  <div className="px-3 py-6 text-center text-sm text-[#7A6A58]">
                    未找到与「{query}」匹配的曲目、名家或聚落。
                    {entryFilter !== 'all' && (
                      <div className="mt-1 text-[13px] text-[#8B2624]">
                        提示：当前已开启「{ENTRY_SHORT_TAG[entryFilter]}」难度筛选，可切换回「全部」。
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {searchResults.works.length > 0 && (
                      <div>
                        <div className="px-2 py-1 text-xs font-semibold tracking-wider text-[#847463]">
                          代表曲目 ({searchResults.works.length})
                        </div>
                        <div className="space-y-0.5">
                          {searchResults.works.map((hit) => {
                            if (hit.kind !== 'work') return null;
                            return (
                              <button
                                key={hit.key}
                                type="button"
                                onClick={() => {
                                  onSelectWork(hit.clusterId, hit.workId, hit.locationId);
                                  setIsDropdownOpen(false);
                                }}
                                className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[#EFE7D6] cursor-pointer"
                              >
                                <Music className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B2624]" />
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-serif-editorial text-[15px] font-bold text-[#231B15]">
                                      {hit.title}
                                    </span>
                                    <span className="shrink-0 rounded bg-[#E6EFEF] px-1.5 py-0.5 text-xs font-semibold text-[#2C555B]">
                                      {ENTRY_SHORT_TAG[hit.entryLevel]}
                                    </span>
                                  </div>
                                  <div className="text-[13px] text-[#57483B]">
                                    {hit.subtitle}
                                  </div>
                                  <div className="text-xs text-[#847463]">
                                    {hit.eraLabel} · {hit.meta}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {searchResults.composers.length > 0 && (
                      <div className="border-t border-[#EAE0CC] pt-1.5">
                        <div className="px-2 py-1 text-xs font-semibold tracking-wider text-[#847463]">
                          音乐名家 ({searchResults.composers.length})
                        </div>
                        <div className="space-y-0.5">
                          {searchResults.composers.map((hit) => (
                            <button
                              key={hit.key}
                              type="button"
                              onClick={() => {
                                onSelectCluster(hit.clusterId, hit.locationId);
                                setIsDropdownOpen(false);
                              }}
                              className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[#EFE7D6] cursor-pointer"
                            >
                              <User className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B68B3A]" />
                              <div className="min-w-0 flex-1">
                                <div className="font-serif-editorial text-[15px] font-bold text-[#231B15]">
                                  {hit.title}
                                </div>
                                <div className="text-[13px] text-[#57483B]">
                                  {hit.subtitle}
                                </div>
                                <div className="text-xs text-[#847463]">
                                  {hit.eraLabel} · {hit.meta}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {searchResults.clusters.length > 0 && (
                      <div className="border-t border-[#EAE0CC] pt-1.5">
                        <div className="px-2 py-1 text-xs font-semibold tracking-wider text-[#847463]">
                          时空聚落与城市 ({searchResults.clusters.length})
                        </div>
                        <div className="space-y-0.5">
                          {searchResults.clusters.map((hit) => (
                            <button
                              key={hit.key}
                              type="button"
                              onClick={() => {
                                onSelectCluster(hit.clusterId, hit.locationId);
                                setIsDropdownOpen(false);
                              }}
                              className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[#EFE7D6] cursor-pointer"
                            >
                              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2C555B]" />
                              <div className="min-w-0 flex-1">
                                <div className="font-serif-editorial text-[15px] font-bold text-[#231B15]">
                                  {hit.title}
                                </div>
                                <div className="text-[13px] text-[#57483B]">
                                  {hit.subtitle}
                                </div>
                                <div className="text-xs text-[#847463]">
                                  {hit.eraLabel} · {hit.meta}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

      </div>
      <nav className="atlas-header-actions" data-tour="header-tools" aria-label="学习工具">
        <button
          type="button"
          className="atlas-button atlas-pathway-button"
          aria-pressed={Boolean(activePathway)}
          onClick={onOpenPathways}
        >
          <Route size={17} /> <span>主题路线</span>
          {activePathway && <span className="atlas-tool-indicator" aria-hidden="true" />}
        </button>
        <details ref={toolsRef} className="atlas-tools">
          <summary className="atlas-button">
            工具 <ChevronDown size={16} />
            {(activePathway || entryFilter !== 'all') && <span className="atlas-tool-indicator" />}
          </summary>
          <div className="atlas-tools-menu">
            <label>
              <span>曲目难度</span>
              <select value={entryFilter} onChange={(event) => {
                onChangeEntryFilter(event.target.value as EntryLevel | 'all');
                if (toolsRef.current) toolsRef.current.open = false;
              }}>
                {ENTRY_PILLS.map((pill) => <option key={pill.value} value={pill.value}>{pill.label}</option>)}
              </select>
            </label>
            <button type="button" onClick={() => {
              if (toolsRef.current) toolsRef.current.open = false;
              onOpenGlossaryIndex();
            }}><BookOpen size={17} /> 乐理词典</button>
            <button type="button" onClick={() => {
              if (toolsRef.current) toolsRef.current.open = false;
              onOpenNotesExport();
            }}><Download size={17} /> 听记与导出 {listenedCount > 0 && <small>已聆 {listenedCount} 首</small>}</button>
            <button type="button" onClick={() => {
              const tools = toolsRef.current;
              if (tools) {
                tools.open = false;
                tools.querySelector('summary')?.focus({ preventScroll: true });
              }
              onOpenWelcomeGuide();
            }}><Compass size={17} /> 交互式新手导览</button>
            <label className="cursor-pointer border-t border-[#E2D7C5] !border-b-0 pt-1">
              <span className="text-[13px] text-[#57483B]">下次访问自动弹出导览</span>
              <input
                type="checkbox"
                checked={autoShowGuide}
                onChange={(event) => onToggleAutoShowGuide(event.target.checked)}
                className="h-3.5 w-3.5 accent-[#8B2624] cursor-pointer"
              />
            </label>
            {activePathway && (
              <button type="button" onClick={() => {
                if (toolsRef.current) toolsRef.current.open = false;
                onClearPathway();
              }}><X size={17} /> 退出主题路线</button>
            )}
          </div>
        </details>
      </nav>
    </header>
  );
};
