import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Compass,
  Headphones,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { GLOSSARY, GLOSSARY_LIST } from '../data/glossary';
import type { GlossaryId } from '../data/glossary-ids';
import type { GlossaryTerm } from '../types/music';
import { TheoryDiagram } from './TheoryDiagram';

export interface GlossaryChipProps {
  termId: GlossaryId;
  onOpen: (termId: GlossaryId) => void;
  className?: string;
}

const CATEGORY_META: Record<
  GlossaryTerm['category'],
  { label: string; colorClass: string; badgeClass: string }
> = {
  tuning: {
    label: '律学与音阶',
    colorClass: 'text-[#2C555B]',
    badgeClass: 'bg-[#E6EFEF] text-[#23484D] border-[#2C555B]/30',
  },
  form: {
    label: '曲式与结构',
    colorClass: 'text-[#8B5A2B]',
    badgeClass: 'bg-[#FBF3E0] text-[#7A4D18] border-[#B68B3A]/40',
  },
  texture: {
    label: '织体与和声',
    colorClass: 'text-[#5B3E63]',
    badgeClass: 'bg-[#F2ECF5] text-[#4C3254] border-[#5B3E63]/30',
  },
  rhythm: {
    label: '节奏与律动',
    colorClass: 'text-[#8B2624]',
    badgeClass: 'bg-[#F8ECEB] text-[#7A201E] border-[#8B2624]/30',
  },
  notation: {
    label: '古谱与记谱',
    colorClass: 'text-[#4D5D3B]',
    badgeClass: 'bg-[#EEF2E8] text-[#3F4D30] border-[#4D5D3B]/30',
  },
  instrument: {
    label: '乐器与技法',
    colorClass: 'text-[#7A4A2E]',
    badgeClass: 'bg-[#F9EFE8] text-[#693D24] border-[#9E603B]/35',
  },
  aesthetic: {
    label: '声乐与美学',
    colorClass: 'text-[#2F4F64]',
    badgeClass: 'bg-[#EBF1F5] text-[#264152] border-[#2F4F64]/30',
  },
};

export const GlossaryChip: React.FC<GlossaryChipProps> = ({
  termId,
  onOpen,
  className = '',
}) => {
  const entry = GLOSSARY[termId];
  const label = entry?.term ?? termId;
  const tooltip = entry?.oneLiner ?? '点击查看乐理词条释义';

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onOpen(termId);
      }}
      title={tooltip}
      className={`group inline-flex items-center gap-1 rounded-full border border-[#2C555B]/35 bg-[#E8F0F0]/80 px-2.5 py-0.5 text-[11.5px] font-medium text-[#21464B] transition-all hover:border-[#2C555B] hover:bg-[#2C555B] hover:text-[#FAF6EE] cursor-pointer font-serif-editorial ${className}`}
    >
      <BookOpen className="h-3 w-3 shrink-0 opacity-75 group-hover:opacity-100" />
      <span className="underline decoration-dotted decoration-[#2C555B]/60 underline-offset-3 group-hover:decoration-[#FAF6EE]/80">
        {label}
      </span>
    </button>
  );
};

export interface GlossaryModalProps {
  activeTermId: GlossaryId | null;
  isIndexOpen: boolean;
  onSelectTerm: (termId: GlossaryId | null) => void;
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({
  activeTermId,
  isIndexOpen,
  onSelectTerm,
  onClose,
}) => {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GlossaryTerm['category'] | 'all'>('all');
  const [onlyWithDiagram, setOnlyWithDiagram] = useState(false);
  const [browseIndexOverride, setBrowseIndexOverride] = useState(false);

  const isVisible = isIndexOpen || activeTermId !== null;

  useEffect(() => {
    if (activeTermId !== null) {
      setBrowseIndexOverride(false);
    }
  }, [activeTermId]);

  useEffect(() => {
    if (!isVisible) {
      setBrowseIndexOverride(false);
    }
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isVisible, onClose]);

  const activeTerm: GlossaryTerm | null = useMemo(() => {
    if (!activeTermId || browseIndexOverride) return null;
    return GLOSSARY[activeTermId] ?? null;
  }, [activeTermId, browseIndexOverride]);

  const filteredTerms = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return GLOSSARY_LIST.filter((item) => {
      if (!item) return false;
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (onlyWithDiagram && !item.diagramId) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        (item.termEn?.toLowerCase().includes(q) ?? false) ||
        item.oneLiner.toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q) ||
        item.listeningExample.toLowerCase().includes(q)
      );
    });
  }, [searchText, selectedCategory, onlyWithDiagram]);

  const relatedTerms = useMemo(() => {
    if (!activeTerm) return [];
    return GLOSSARY_LIST.filter(
      (item) => item && item.category === activeTerm.category && item.id !== activeTerm.id
    ).slice(0, 8);
  }, [activeTerm]);

  if (!isVisible) return null;

  const handleOpenIndex = () => {
    if (isIndexOpen) {
      onSelectTerm(null);
    } else {
      setBrowseIndexOverride(true);
    }
  };

  const handlePickTerm = (id: GlossaryId) => {
    setBrowseIndexOverride(false);
    onSelectTerm(id);
  };

  const categories = Object.keys(CATEGORY_META) as GlossaryTerm['category'][];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1711]/55 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="声律舆图乐理词典"
      onClick={onClose}
    >
      <div
        className="antique-double-frame vellum-panel relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#DED2BC] bg-[#F4ECDC]/90 px-5 py-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            {activeTerm ? (
              <button
                type="button"
                onClick={handleOpenIndex}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#CBBBA0] bg-[#FAF6EE] px-2.5 py-1 text-xs font-medium text-[#2C555B] transition-colors hover:bg-[#E6EFEF] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>浏览全部 {GLOSSARY_LIST.length} 词条</span>
              </button>
            ) : (
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2C555B]/35 bg-[#E6EFEF] text-[#2C555B]">
                  <BookOpen className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-serif-editorial text-base font-bold text-[#231B15]">
                    乐理小词典 · 声律辞海
                  </h2>
                  <p className="font-display-latin text-xs italic text-[#7A6A58]">
                    Encyclopedia of Global Music Theory ({GLOSSARY_LIST.length} Entries)
                  </p>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭词典"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-[#57483B] transition-colors hover:border-[#D5C8B2] hover:bg-[#FAF6EE] hover:text-[#231B15] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        {activeTerm ? (
          /* ===================== SINGLE TERM DETAIL VIEW ===================== */
          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7">
            <div className="space-y-5">
              {/* Term Title & Category */}
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${CATEGORY_META[activeTerm.category].badgeClass}`}
                  >
                    {CATEGORY_META[activeTerm.category].label}
                  </span>
                  {activeTerm.diagramId && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#B68B3A]/45 bg-[#FBF5E6] px-2 py-0.5 text-[10.5px] font-semibold text-[#8B5A2B]">
                      <Sparkles className="h-3 w-3" />
                      附 SVG 教学图版
                    </span>
                  )}
                </div>

                <h3 className="font-serif-editorial text-2xl font-bold tracking-tight text-[#231B15]">
                  {activeTerm.term}
                </h3>
                {activeTerm.termEn && (
                  <p className="font-display-latin mt-0.5 text-base italic text-[#6E5D4C]">
                    {activeTerm.termEn}
                  </p>
                )}
              </div>

              {/* One-liner intuitive takeaway */}
              <div className="rounded-lg border-l-4 border-[#2C555B] bg-[#E8F0F0]/75 px-4 py-3">
                <div className="mb-1 text-[10.5px] font-semibold tracking-wider text-[#2C555B] uppercase">
                  一句话直觉理解
                </div>
                <p className="font-serif-editorial text-sm font-medium leading-relaxed text-[#1F3A3E]">
                  {activeTerm.oneLiner}
                </p>
              </div>

              {/* Full explanation */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-semibold tracking-wider text-[#7A6A58]">
                  乐理机制与历史源流
                </h4>
                <p className="text-[13.5px] leading-[1.85] text-[#2F251D]">
                  {activeTerm.explanation}
                </p>
              </div>

              {/* Embedded SVG Teaching Diagram if available */}
              {activeTerm.diagramId && <TheoryDiagram diagramId={activeTerm.diagramId} />}

              {/* Listening Example */}
              <div className="rounded-lg border border-[#DCCEB5] bg-[#FAF6EE] p-4">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#8B2624]">
                  <Headphones className="h-4 w-4" />
                  <span>从哪里听见它？（经典听觉实例）</span>
                </div>
                <p className="text-[13px] leading-relaxed text-[#3B3026]">
                  {activeTerm.listeningExample}
                </p>
              </div>

              {/* Related Terms */}
              {relatedTerms.length > 0 && (
                <div className="border-t border-[#E5DAC5] pt-4">
                  <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#7A6A58]">
                    <Compass className="h-3.5 w-3.5 text-[#2C555B]" />
                    <span>同类词条延展阅读</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {relatedTerms.map((rt) => (
                      <button
                        key={rt.id}
                        type="button"
                        onClick={() => handlePickTerm(rt.id)}
                        className="rounded-full border border-[#D4C5AA] bg-[#FAF6EE] px-3 py-1 text-xs font-medium text-[#3B3026] transition-colors hover:border-[#2C555B] hover:bg-[#E6EFEF] hover:text-[#23484D] cursor-pointer font-serif-editorial"
                      >
                        {rt.term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* ===================== 60-TERM ENCYCLOPEDIA INDEX VIEW ===================== */
          <div className="flex min-h-0 flex-1 flex-col">
            {/* Search & Category Filter Controls */}
            <div className="space-y-3 border-b border-[#E5DAC5] bg-[#FAF6EE]/80 px-5 py-3.5">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#847463]" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="检索词条名称、英文术语、听觉实例（如：赋格、五声音阶、Raga、三全音…）"
                  className="w-full rounded-lg border border-[#D5C8B2] bg-[#FAF6EE] py-2 pr-9 pl-9 text-xs text-[#231B15] placeholder:text-[#9A8A76] focus:border-[#2C555B] focus:outline-none"
                />
                {searchText && (
                  <button
                    type="button"
                    onClick={() => setSearchText('')}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#847463] hover:text-[#231B15] cursor-pointer"
                    aria-label="清除搜索"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-[#231B15] text-[#FAF6EE]'
                      : 'border border-[#D8CBB3] bg-[#FAF6EE] text-[#57483B] hover:bg-[#EFE7D6]'
                  }`}
                >
                  全部 ({GLOSSARY_LIST.length})
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#2C555B] text-[#FAF6EE]'
                        : 'border border-[#D8CBB3] bg-[#FAF6EE] text-[#57483B] hover:bg-[#EFE7D6]'
                    }`}
                  >
                    {CATEGORY_META[cat].label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setOnlyWithDiagram((v) => !v)}
                  className={`ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    onlyWithDiagram
                      ? 'bg-[#B68B3A] text-[#FAF6EE]'
                      : 'border border-[#D4B982] bg-[#FBF5E6] text-[#8B5A2B] hover:bg-[#F5E8C8]'
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  仅看含图版
                </button>
              </div>
            </div>

            {/* Index Grid */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {filteredTerms.length === 0 ? (
                <div className="py-12 text-center text-xs text-[#7A6A58]">
                  未检索到匹配「{searchText}」的乐理词条，请换个关键词试试。
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {filteredTerms.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handlePickTerm(item.id)}
                      className="group flex flex-col rounded-lg border border-[#DED2BC] bg-[#FAF6EE] p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-[#2C555B]/60 hover:shadow-sm cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="font-serif-editorial text-sm font-bold text-[#231B15] group-hover:text-[#2C555B]">
                            {item.term}
                          </div>
                          {item.termEn && (
                            <div className="font-display-latin truncate text-xs italic text-[#847463]">
                              {item.termEn}
                            </div>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          {item.diagramId && (
                            <span
                              title="含 SVG 教学图版"
                              className="rounded bg-[#FBF3E0] px-1.5 py-0.5 text-[10px] font-semibold text-[#8B5A2B]"
                            >
                              图版
                            </span>
                          )}
                          <span
                            className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${CATEGORY_META[item.category].badgeClass}`}
                          >
                            {CATEGORY_META[item.category].label}
                          </span>
                        </div>
                      </div>
                      <p className="mt-2 line-clamp-2 text-[11.5px] leading-relaxed text-[#57483B]">
                        {item.oneLiner}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
