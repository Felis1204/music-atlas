import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Map as MapIcon,
  MapPin,
  Route,
  Sparkles,
  X,
} from 'lucide-react';
import type { Cluster, Composer, CuratedPathway, EntryLevel, Work } from '../types/music';

export interface PathwayDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  pathways: CuratedPathway[];
  activePathwayId: string | null;
  onSelectPathway: (pathwayId: string | null) => void;
  clusters: Cluster[];
  listenedWorkIds: string[];
  onJumpToWork: (clusterId: string, workId: string) => void;
}

const DIFFICULTY_META: Record<EntryLevel, { label: string; className: string }> = {
  beginner: {
    label: '入门导览',
    className: 'border-[#2C555B]/35 bg-[#E6EFEF] text-[#21464B]',
  },
  intermediate: {
    label: '进阶纵深',
    className: 'border-[#B68B3A]/45 bg-[#FBF4E2] text-[#7C4E12]',
  },
  deep: {
    label: '殿堂专题',
    className: 'border-[#8B2624]/35 bg-[#F8ECEB] text-[#7A201E]',
  },
};

interface ResolvedWorkRef {
  cluster: Cluster;
  composer: Composer;
  work: Work;
}

export const PathwayDrawer: React.FC<PathwayDrawerProps> = ({
  isOpen,
  onClose,
  pathways,
  activePathwayId,
  onSelectPathway,
  clusters,
  listenedWorkIds,
  onJumpToWork,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setExpandedId((prev) => activePathwayId ?? prev ?? pathways[0]?.id ?? null);
  }, [isOpen, activePathwayId, pathways]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const listenedSet = useMemo(() => new Set(listenedWorkIds), [listenedWorkIds]);

  const workLookup = useMemo(() => {
    const map = new Map<string, ResolvedWorkRef>();
    for (const cluster of clusters) {
      for (const composer of cluster.composers) {
        for (const work of composer.works) {
          map.set(`${cluster.id}::${work.id}`, { cluster, composer, work });
          if (!map.has(work.id)) {
            map.set(work.id, { cluster, composer, work });
          }
        }
      }
    }
    return map;
  }, [clusters]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1F1711]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="主题寻声路线"
      onClick={onClose}
    >
      <aside
        className="vellum-panel relative flex h-full w-full max-w-xl flex-col border-l border-[#D5C8B2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#DED2BC] bg-[#F4ECDC]/95 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8B2624]/35 bg-[#F8ECEB] text-[#8B2624]">
              <Route className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2 className="font-serif-editorial text-base font-bold text-[#231B15]">
                策展寻声路线 · 专题漫游
              </h2>
              <p className="font-display-latin text-xs italic text-[#7A6A58]">
                Curated Listening Pathways across Civilizations
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭主题路线抽屉"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-[#57483B] transition-colors hover:border-[#D5C8B2] hover:bg-[#FAF6EE] hover:text-[#231B15] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Active Pathway Banner */}
        {activePathwayId && (
          <div className="flex items-center justify-between gap-2 border-b border-[#E5DAC5] bg-[#FBF4E2] px-5 py-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#7C4E12]">
              <Sparkles className="h-3.5 w-3.5 text-[#B68B3A]" />
              正在学习已选主题路线
            </span>
            <button
              type="button"
              onClick={() => onSelectPathway(null)}
              className="rounded border border-[#D4B475] bg-[#FAF6EE] px-2 py-0.5 text-[11px] font-medium text-[#7C4E12] hover:bg-[#F3E4BE] cursor-pointer"
            >
              退出路线模式
            </button>
          </div>
        )}

        {/* Pathways List */}
        <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4 sm:px-5">
          {pathways.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#D5C8B2] bg-[#FAF6EE] p-8 text-center text-xs text-[#7A6A58]">
              策展路线卷册正在编纂中。
            </div>
          ) : (
            pathways.map((pathway) => {
              const isActive = activePathwayId === pathway.id;
              const isExpanded = expandedId === pathway.id;
              const totalSteps = pathway.steps.length;
              const listenedSteps = pathway.steps.filter((s) => listenedSet.has(s.workId)).length;
              const ratio = totalSteps > 0 ? Math.round((listenedSteps / totalSteps) * 100) : 0;
              const diff = DIFFICULTY_META[pathway.difficulty];

              return (
                <div
                  key={pathway.id}
                  className={`overflow-hidden rounded-xl border transition-all ${
                    isActive
                      ? 'border-[#8B2624]/70 bg-[#FCF9F1] shadow-sm ring-1 ring-[#8B2624]/20'
                      : 'border-[#DED2BC] bg-[#FAF6EE]'
                  }`}
                >
                  {/* Accent Top Bar */}
                  <div className="h-1 w-full" style={{ backgroundColor: pathway.accentColor }} />

                  {/* Pathway Card Header */}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : pathway.id)}
                        className="min-w-0 flex-1 text-left cursor-pointer group"
                      >
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${diff.className}`}
                          >
                            {diff.label}
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-[11px] text-[#7A6A58]">
                            <Clock className="h-3 w-3" />
                            {pathway.estimatedTime}
                          </span>
                          <span className="text-[11px] text-[#847463]">
                            · {totalSteps} 站曲目
                          </span>
                        </div>

                        <h3 className="font-serif-editorial mt-1.5 text-base font-bold text-[#231B15] group-hover:text-[#8B2624] transition-colors">
                          {pathway.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#6E5D4C]">{pathway.subtitle}</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : pathway.id)}
                        aria-label={isExpanded ? '收起路线曲单' : '展开路线曲单'}
                        className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#DED2BC] bg-[#F4ECDC] text-[#57483B] hover:bg-[#EAE0CB] cursor-pointer"
                      >
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#4C3E32]">
                      {pathway.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="mt-3 flex items-center gap-2.5">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E8DEC9]">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${ratio}%`,
                            backgroundColor: pathway.accentColor,
                          }}
                        />
                      </div>
                      <span className="font-mono-catalog shrink-0 text-[11px] font-medium text-[#57483B]">
                        {listenedSteps} / {totalSteps} 已聆
                      </span>
                    </div>

                    {/* Activation & Expand Row */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#ECE2CE] pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectPathway(isActive ? null : pathway.id);
                          if (!isActive) setExpandedId(pathway.id);
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#8B2624] text-[#FAF6EE] shadow-xs hover:bg-[#731F1D]'
                            : 'border border-[#2C555B]/45 bg-[#E8F0F0] text-[#21464B] hover:bg-[#2C555B] hover:text-[#FAF6EE]'
                        }`}
                      >
                        <MapIcon className="h-3.5 w-3.5" />
                        <span>{isActive ? '已选此路线' : '选择此路线'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : pathway.id)}
                        className="text-xs font-medium text-[#6E5D4C] hover:text-[#231B15] cursor-pointer"
                      >
                        {isExpanded ? '收起站目 ↑' : '查看全程站目 ↓'}
                      </button>
                    </div>
                  </div>

                  {/* Step-by-Step Playlist */}
                  {isExpanded && (
                    <div className="border-t border-[#E4D9C4] bg-[#F7F1E4]/80 px-4 py-3.5">
                      <ol className="relative space-y-2.5 before:absolute before:top-3 before:bottom-3 before:left-[13px] before:w-px before:bg-[#D5C5A8]">
                        {pathway.steps.map((step, idx) => {
                          const resolved =
                            workLookup.get(`${step.clusterId}::${step.workId}`) ??
                            workLookup.get(step.workId);
                          const isListened = listenedSet.has(step.workId);

                          return (
                            <li key={`${step.clusterId}-${step.workId}-${idx}`} className="relative flex items-start gap-3">
                              <span
                                className={`relative z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[10.5px] font-bold ${
                                  isListened
                                    ? 'border-[#8B2624] bg-[#8B2624] text-[#FAF6EE]'
                                    : 'border-[#CBBBA0] bg-[#FAF6EE] text-[#57483B]'
                                }`}
                              >
                                {isListened ? (
                                  <Check className="h-3.5 w-3.5 stroke-[2.8]" />
                                ) : (
                                  String(idx + 1).padStart(2, '0')
                                )}
                              </span>

                              {resolved ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onJumpToWork(resolved.cluster.id, resolved.work.id);
                                    onClose();
                                  }}
                                  className="group min-w-0 flex-1 rounded-lg border border-[#E0D4BC] bg-[#FAF6EE] p-2.5 text-left transition-all hover:border-[#8B2624]/55 hover:shadow-2xs cursor-pointer"
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                      <div className="font-serif-editorial text-[13.5px] font-bold text-[#231B15] group-hover:text-[#8B2624] transition-colors">
                                        {resolved.work.title}
                                      </div>
                                      <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-[#7A6A58]">
                                        <span className="font-medium text-[#57483B]">
                                          {resolved.composer.name}
                                        </span>
                                        <span>·</span>
                                        <span className="inline-flex items-center gap-0.5">
                                          <MapPin className="h-2.5 w-2.5 text-[#8B2624]" />
                                          {resolved.cluster.title}
                                        </span>
                                      </div>
                                    </div>
                                    <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A8967F] transition-transform group-hover:translate-x-0.5 group-hover:text-[#8B2624]" />
                                  </div>

                                  <p className="mt-1.5 rounded bg-[#F3EBD9]/75 px-2 py-1 text-[13px] leading-relaxed text-[#4E3F31]">
                                    <Compass className="mr-1 inline h-3 w-3 text-[#B68B3A]" />
                                    {step.bridgeNote}
                                  </p>
                                </button>
                              ) : (
                                <div className="min-w-0 flex-1 rounded-lg border border-dashed border-[#D8CBB3] bg-[#FAF6EE]/65 p-2.5 text-xs text-[#847463]">
                                  <div className="font-medium text-[#6E5D4C]">
                                    即将上线曲目 · {step.workId}
                                  </div>
                                  <p className="mt-1 text-[11px] leading-relaxed">
                                    {step.bridgeNote}
                                  </p>
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
};
