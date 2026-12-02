import { copyText } from '../utils/copyText';
import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Disc3,
  ExternalLink,
  Headphones,
  Layers,
  Music2,
  Radio,
  ScrollText,
  Sparkles,
  Theater,
  Waves,
} from 'lucide-react';
import type { ListeningGuide, ReferenceRecording } from '../types/music';

interface ListeningGuideCardProps {
  guide: ListeningGuide;
  searchQuery: string;
}

const ReferenceList: React.FC<{
  title: string;
  items: ReferenceRecording[];
  accentBorder?: string;
}> = ({ title, items, accentBorder = 'border-[#D8CBB3]' }) => {
  if (!items.length) return null;
  return (
    <div className={`rounded-md border ${accentBorder} bg-[#FAF6EE]/80 p-3`}>
      <div className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold tracking-wider text-[#57483B] uppercase">
        <Disc3 className="h-3.5 w-3.5 text-[#B68B3A]" />
        <span>{title}</span>
      </div>
      <ul className="space-y-2">
        {items.map((rec, idx) => (
          <li key={idx} className="text-[15px] leading-relaxed text-[#3B3026]">
            <div className="flex flex-wrap items-baseline gap-1.5">
              <span className="font-semibold text-[#231B15]">{rec.performer}</span>
              {rec.year && (
                <span className="rounded bg-[#EFE7D6] px-1.5 py-0.5 text-[13px] font-medium text-[#6C5B49] [font-family:'JetBrains_Mono',monospace]">
                  {rec.year}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-[14px] text-[#57483B]">{rec.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const ListeningGuideCard: React.FC<ListeningGuideCardProps> = ({ guide, searchQuery }) => {
  const [copyStatus, setCopied] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copied = copyStatus === 'copied';

  const handleCopy = async () => {
    const success = await copyText(searchQuery);
    setCopied(success ? 'copied' : 'failed');
    if (success) window.setTimeout(() => setCopied('idle'), 2000);
  };

  const encoded = encodeURIComponent(searchQuery);
  const platformLinks = [
    { label: 'B站', href: `https://search.bilibili.com/all?keyword=${encoded}` },
    { label: '网易云', href: `https://music.163.com/#/search/m/?s=${encoded}` },
    { label: 'QQ音乐', href: `https://y.qq.com/n/ryqq/search?w=${encoded}` },
    { label: 'YouTube', href: `https://www.youtube.com/results?search_query=${encoded}` },
    { label: 'Spotify', href: `https://open.spotify.com/search/${encoded}` },
  ];

  const renderModeBody = () => {
    switch (guide.mode) {
      /* ================================================================
       * 1. RECONSTRUCTION — 古谱破译与历史重建
       * ================================================================ */
      case 'reconstruction':
        return (
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A05B] bg-[#FBF2DC] px-2.5 py-0.5 text-[13px] font-semibold text-[#7C4E12]">
                <ScrollText className="h-3.5 w-3.5" />
                古谱破译与历史重建
              </span>
              <span className="text-[13px] italic text-[#8A755B] [font-family:'Cormorant_Garamond',Georgia,serif]">
                Historical Reconstruction Guide
              </span>
            </div>

            {/* Scholarly Warning / Artifact Notice */}
            <div className="rounded-md border border-[#C99A4E]/80 bg-gradient-to-br from-[#FBF4E2] to-[#F5E8CC]/70 p-3 shadow-xs">
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#9B5E14]" />
                <div className="space-y-1.5 text-[15px]">
                  <div className="font-semibold text-[#6F4109]">
                    学界提示 · 为何不同录音听起来截然不同？
                  </div>
                  <div className="rounded bg-[#FAF6EE]/80 px-2 py-1 text-[13px] text-[#4C3B2A]">
                    <span className="font-semibold text-[#7C4E12]">传世原件：</span>
                    {guide.sourceArtifact}
                  </div>
                  <p className="leading-relaxed text-[#4C3B2A]">{guide.reconstructionNote}</p>
                </div>
              </div>
            </div>

            {/* Competing Editions Table / Cards */}
            {guide.competingEditions.length > 0 && (
              <div>
                <div className="mb-1.5 text-[13px] font-semibold tracking-wider text-[#6F4109]">
                  多学派重建版本对比
                </div>
                <div className="overflow-hidden rounded-md border border-[#DEC9A2] bg-[#FAF6EE]">
                  <div className="hidden grid-cols-12 border-b border-[#DEC9A2] bg-[#F3E9D4] px-3 py-1.5 text-[13px] font-semibold text-[#6E532B] @min-[420px]:grid">
                    <div className="col-span-3">学者 / 演奏者</div>
                    <div className="col-span-4">破译与重建路径</div>
                    <div className="col-span-5">实际听感特征</div>
                  </div>
                  <div className="divide-y divide-[#EAE0CB]">
                    {guide.competingEditions.map((ed, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-1 gap-1 px-3 py-2.5 text-[15px] @min-[420px]:grid-cols-12 @min-[420px]:gap-2.5"
                      >
                        <div className="font-semibold text-[#231B15] @min-[420px]:col-span-3">
                          {ed.scholarOrPerformer}
                        </div>
                        <div className="text-[14px] leading-relaxed text-[#57483B] @min-[420px]:col-span-4">
                          <span className="font-medium text-[#8B5A2B] @min-[420px]:hidden">路径：</span>
                          {ed.approach}
                        </div>
                        <div className="text-[14px] leading-relaxed text-[#3B3026] @min-[420px]:col-span-5">
                          <span className="font-medium text-[#2C555B] @min-[420px]:hidden">听感：</span>
                          {ed.sonicCharacter}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Cross-version Anchors */}
            {guide.crossVersionAnchors.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[13px] font-semibold tracking-wider text-[#57483B]">
                  跨版本共性听点（无论搜到哪一版都能听见）
                </div>
                <div className="space-y-1.5">
                  {guide.crossVersionAnchors.map((anchor, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 rounded-md border border-[#E5DAC5] bg-[#FAF6EE] px-3 py-2 text-[15px]"
                    >
                      <span className="mt-0.5 shrink-0 rounded bg-[#EFE7D6] px-1.5 py-0.5 text-[13px] font-semibold text-[#7C4E12]">
                        {anchor.focus}
                      </span>
                      <p className="leading-relaxed text-[#3B3026]">{anchor.cue}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Anchored Recommendation Box */}
            <div className="rounded-md border border-dashed border-[#B68B3A] bg-[#FBF6E8] p-3 text-[15px]">
              <div className="flex items-center gap-1.5 font-semibold text-[#7C4E12]">
                <Sparkles className="h-3.5 w-3.5 text-[#B68B3A]" />
                <span>首听锚定建议 · {guide.anchoredRecommendation.edition}</span>
              </div>
              <p className="mt-1 text-[14px] leading-relaxed text-[#57483B]">
                {guide.anchoredRecommendation.searchTip}
              </p>
            </div>
          </div>
        );

      /* ================================================================
       * 2. LIVING TRADITION — 打谱流派与活态传统
       * ================================================================ */
      case 'living-tradition':
        return (
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2C555B]/40 bg-[#E6EFEF] px-2.5 py-0.5 text-[13px] font-semibold text-[#23484D]">
                <Waves className="h-3.5 w-3.5" />
                打谱流派与活态传统
              </span>
              <span className="text-[13px] italic text-[#5B7A7E] [font-family:'Cormorant_Garamond',Georgia,serif]">
                Living Lineage &amp; Dapǔ Guide
              </span>
            </div>

            {/* Notation & Transmission */}
            <div className="rounded-md border-l-2 border-[#2C555B] bg-[#EEF4F3]/80 px-3 py-2.5 text-[15px]">
              <div className="mb-0.5 text-[13px] font-semibold text-[#2C555B]">记谱与活态传承</div>
              <p className="leading-relaxed text-[#2F3F40]">{guide.notationAndTransmission}</p>
            </div>

            {/* School Comparisons */}
            {guide.schoolComparisons.length > 0 && (
              <div>
                <div className="mb-1.5 text-[13px] font-semibold tracking-wider text-[#2C555B]">
                  流派与名家打谱风貌对比
                </div>
                <div className="grid grid-cols-1 gap-2 @min-[420px]:grid-cols-2">
                  {guide.schoolComparisons.map((sc, idx) => (
                    <div
                      key={idx}
                      className="rounded-md border border-[#C6D8D7] bg-[#FAF6EE] p-2.5 text-[15px]"
                    >
                      <div className="font-serif font-semibold text-[#23484D] [font-family:'Noto_Serif_SC','Songti_SC',serif]">
                        {sc.schoolOrMaster}
                      </div>
                      <p className="mt-1 text-[14px] leading-relaxed text-[#4C3E32]">
                        {sc.character}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Aesthetic Anchors */}
            {guide.aestheticAnchors.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[13px] font-semibold tracking-wider text-[#57483B]">
                  音色、指法与气韵听觉锚点
                </div>
                <div className="space-y-1.5">
                  {guide.aestheticAnchors.map((a, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 rounded-md border border-[#DCE6E4] bg-[#FAF6EE] px-3 py-2 text-[15px]"
                    >
                      <span className="mt-0.5 shrink-0 rounded bg-[#E6EFEF] px-1.5 py-0.5 text-[13px] font-semibold text-[#2C555B]">
                        {a.dimension}
                      </span>
                      <p className="leading-relaxed text-[#3B3026]">{a.cue}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <ReferenceList
              title="传世名家打谱 / 录音参考"
              items={guide.referenceMasters}
              accentBorder="border-[#C6D8D7]"
            />
          </div>
        );

      /* ================================================================
       * 3. MODAL IMPROVISATION — 调式即兴与节奏循环
       * ================================================================ */
      case 'modal-improvisation':
        return (
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B86A3B]/50 bg-[#FBF0E4] px-2.5 py-0.5 text-[13px] font-semibold text-[#8C4319]">
                <Radio className="h-3.5 w-3.5" />
                调式即兴与节奏循环
              </span>
              <span className="text-[13px] italic text-[#9A6A4B] [font-family:'Cormorant_Garamond',Georgia,serif]">
                Modal &amp; Improvisational Architecture
              </span>
            </div>

            {/* Dual Pillar Box: Modal Framework & Rhythmic Cycle */}
            <div className="grid grid-cols-1 gap-2 @min-[420px]:grid-cols-2">
              <div className="rounded-md border border-[#DFC1A3] bg-[#FCF6EE] p-2.5 text-[15px]">
                <div className="text-[13px] font-semibold tracking-wider text-[#9A4B20]">
                  调式骨架 · MODAL FRAMEWORK
                </div>
                <p className="mt-1 leading-relaxed text-[#3B3026]">{guide.modalFramework}</p>
              </div>
              <div className="rounded-md border border-[#DFC1A3] bg-[#FCF6EE] p-2.5 text-[15px]">
                <div className="text-[13px] font-semibold tracking-wider text-[#8B5A2B]">
                  节奏循环 · RHYTHMIC CYCLE
                </div>
                <p className="mt-1 leading-relaxed text-[#3B3026]">{guide.rhythmicCycle}</p>
              </div>
            </div>

            {/* Improvisation Arc Stepper */}
            {guide.improvisationArc.length > 0 && (
              <div>
                <div className="mb-2 text-[13px] font-semibold tracking-wider text-[#8C4319]">
                  即兴推进弧线（演进阶段）
                </div>
                <div className="relative space-y-2 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-px before:bg-[#D8B490]">
                  {guide.improvisationArc.map((step, idx) => (
                    <div key={idx} className="relative flex items-start gap-3 pl-1">
                      <span className="relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#B86A3B] bg-[#FAF6EE] text-[13px] font-bold text-[#8C4319]">
                        {idx + 1}
                      </span>
                      <div className="flex-1 rounded-md border border-[#E7D5C1] bg-[#FAF6EE] px-3 py-2 text-[15px]">
                        <div className="font-semibold text-[#7A3815]">{step.stage}</div>
                        <p className="mt-0.5 text-[14px] leading-relaxed text-[#4C3B2A]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Anchored Recordings */}
            {guide.anchoredRecordings.length > 0 && (
              <div className="rounded-md border border-[#DFC1A3] bg-[#FAF6EE]/90 p-3">
                <div className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold tracking-wider text-[#8C4319]">
                  <Disc3 className="h-3.5 w-3.5 text-[#B68B3A]" />
                  <span>具名唱片 / 现场锚定听点</span>
                </div>
                <ul className="space-y-2.5">
                  {guide.anchoredRecordings.map((rec, idx) => (
                    <li key={idx} className="border-l-2 border-[#D49D6A] pl-2.5 text-[15px]">
                      <div className="flex flex-wrap items-baseline gap-1.5">
                        <span className="font-semibold text-[#231B15]">{rec.performer}</span>
                        <span className="text-[13px] text-[#7A3815]">《{rec.albumOrConcert}》</span>
                        {rec.year && (
                          <span className="rounded bg-[#EFE7D6] px-1.5 py-0.5 text-[13px] text-[#6C5B49] [font-family:'JetBrains_Mono',monospace]">
                            {rec.year}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[14px] leading-relaxed text-[#57483B]">
                        {rec.cue}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );

      /* ================================================================
       * 4. SCORED CLASSICAL — 定谱器乐与管弦曲式
       * ================================================================ */
      case 'scored-classical':
        return (
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B68B3A]/60 bg-[#F4ECDC] px-2.5 py-0.5 text-[13px] font-semibold text-[#3B2E1E]">
                <Music2 className="h-3.5 w-3.5 text-[#8B5A2B]" />
                定谱器乐导聆
              </span>
              {guide.catalogNo && (
                <span className="rounded border border-[#C9B694] bg-[#FAF6EE] px-2 py-0.5 text-[13px] font-semibold tracking-wider text-[#6E532B] [font-family:'JetBrains_Mono',monospace]">
                  {guide.catalogNo}
                </span>
              )}
            </div>

            {/* Form Overview */}
            <div className="rounded-md border border-[#DFD2BA] bg-[#FAF6EE] p-3 text-[15px]">
              <div className="mb-1 text-[13px] font-semibold tracking-wider text-[#8B5A2B]">
                曲式与乐章建筑总览
              </div>
              <p className="leading-relaxed text-[#3B3026]">{guide.formOverview}</p>
            </div>

            {/* Numbered Listening Cues */}
            {guide.listeningCues.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[13px] font-semibold tracking-wider text-[#57483B]">
                  分节听觉锚点
                </div>
                <ol className="space-y-1.5">
                  {guide.listeningCues.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-md border border-[#E5DAC5] bg-[#FAF6EE] px-3 py-2 text-[15px]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#231B15] text-[13px] font-semibold text-[#FAF6EE]">
                        {idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-[#231B15]">{item.section}</div>
                        <p className="mt-0.5 text-[14px] leading-relaxed text-[#57483B]">
                          {item.cue}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <ReferenceList title="经典指挥 / 独奏版本参考" items={guide.referenceRecordings} />
          </div>
        );

      /* ================================================================
       * 5. STAGE VOCAL — 歌剧、剧场与诗乐
       * ================================================================ */
      case 'stage-vocal':
        return (
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B2624]/45 bg-[#F8ECEB] px-2.5 py-0.5 text-[13px] font-semibold text-[#8B2624]">
                <Theater className="h-3.5 w-3.5" />
                歌剧 · 剧场与诗乐
              </span>
              <span className="text-[13px] italic text-[#9C5C5B] [font-family:'Cormorant_Garamond',Georgia,serif]">
                Stage, Voice &amp; Poetic Drama
              </span>
            </div>

            {/* Dramatic Setting & Vocal Forces */}
            <div className="rounded-md border border-[#DFBABA] bg-[#FBF4F3] p-3 text-[15px] space-y-2">
              <div>
                <span className="font-semibold text-[#8B2624]">戏剧处境：</span>
                <span className="leading-relaxed text-[#3B2A29]">{guide.dramaticSetting}</span>
              </div>
              <div className="border-t border-[#EAD3D2] pt-2 text-[14px]">
                <span className="font-semibold text-[#6F2D2B]">声部与编制：</span>
                <span className="text-[#574240]">{guide.vocalForces}</span>
              </div>
            </div>

            {/* Text & Music Cues */}
            {guide.textAndMusicCues.length > 0 && (
              <div className="space-y-2">
                <div className="text-[13px] font-semibold tracking-wider text-[#8B2624]">
                  词曲咬合与戏剧瞬间
                </div>
                {guide.textAndMusicCues.map((tm, idx) => (
                  <div
                    key={idx}
                    className="rounded-md border border-[#E5D3D2] bg-[#FAF6EE] p-3 text-[15px]"
                  >
                    <div className="font-semibold text-[#231B15]">{tm.moment}</div>
                    {tm.lyricEssence && (
                      <blockquote className="my-1.5 border-l-2 border-[#8B2624]/70 bg-[#F8ECEB]/60 py-1 pl-2.5 pr-2 font-serif text-[14px] italic text-[#6E1F1D] [font-family:'Noto_Serif_SC','Songti_SC',serif]">
                        「{tm.lyricEssence}」
                      </blockquote>
                    )}
                    <p className="mt-1 text-[14px] leading-relaxed text-[#4E3E37]">{tm.cue}</p>
                  </div>
                ))}
              </div>
            )}

            <ReferenceList
              title="经典制作与名家演唱参考"
              items={guide.referenceProductions}
              accentBorder="border-[#DFBABA]"
            />
          </div>
        );

      /* ================================================================
       * 6. SOUNDSCAPE STUDIO — 音响雕塑、先锋与银幕录音室
       * ================================================================ */
      case 'soundscape-studio':
        return (
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#445675]/45 bg-[#EBEEF4] px-2.5 py-0.5 text-[13px] font-semibold text-[#2E3C57]">
                <Layers className="h-3.5 w-3.5" />
                声景 · 先锋与银幕录音室
              </span>
              <span className="text-[13px] italic text-[#5B6B88] [font-family:'Cormorant_Garamond',Georgia,serif]">
                Sonic Architecture &amp; Studio Space
              </span>
            </div>

            {/* Sonic Concept */}
            <div className="rounded-md border border-[#CBD3E0] bg-[#F5F7FA] p-3 text-[15px]">
              <div className="mb-0.5 text-[13px] font-semibold tracking-wider text-[#3A4966]">
                核心音响命题
              </div>
              <p className="leading-relaxed text-[#2C3545]">{guide.sonicConcept}</p>
            </div>

            {/* Listening Posture Strip */}
            <div className="flex items-start gap-2.5 rounded-md border border-[#3A4966]/35 bg-[#2E3C57] px-3 py-2.5 text-[15px] text-[#F4F2EC]">
              <Headphones className="mt-0.5 h-4 w-4 shrink-0 text-[#E0C382]" />
              <div>
                <span className="font-semibold text-[#E8CFA0]">推荐聆听姿势：</span>
                <span className="leading-relaxed text-[#EDF0F5]">{guide.listeningPosture}</span>
              </div>
            </div>

            {/* Soundscape Layers */}
            {guide.soundscapeCues.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[13px] font-semibold tracking-wider text-[#3A4966]">
                  声场层次与空间织体解码
                </div>
                <div className="space-y-1.5">
                  {guide.soundscapeCues.map((sc, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 rounded-md border border-[#D4DCE8] bg-[#FAF6EE] px-3 py-2 text-[15px]"
                    >
                      <span className="mt-0.5 shrink-0 rounded bg-[#E7ECF4] px-1.5 py-0.5 text-[13px] font-semibold text-[#2E3C57]">
                        {sc.layer}
                      </span>
                      <p className="leading-relaxed text-[#3B3026]">{sc.cue}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <ReferenceList
              title="原声母带 / 精选版本参考"
              items={guide.referenceEditions}
              accentBorder="border-[#CBD3E0]"
            />
          </div>
        );
    }
  };

  return (
    <div className="@container rounded-lg border border-[#D8CBB3] bg-[#F6F0E4]/65 p-3.5">
      {renderModeBody()}

      {/* Universal Self-Listening Search Bar */}
      <div className="mt-4 rounded-md border border-[#D5C6AB] bg-[#FAF6EE] p-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[13px] font-semibold tracking-wider text-[#6C5B49]">
            自助聆听检索词
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[13px] font-medium transition-colors cursor-pointer ${
              copied
                ? 'bg-[#2C555B] text-[#FAF6EE]'
                : 'border border-[#D0C1A5] bg-[#F4ECDC] text-[#3B3026] hover:bg-[#EAE0CB]'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3 w-3" />
                <span>已复制！</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>{copyStatus === 'failed' ? '复制失败，请手动复制' : '一键复制检索词'}</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-1.5 overflow-x-auto rounded bg-[#EFE7D6]/85 px-2.5 py-1.5 text-[14px] text-[#231B15] select-all [font-family:'JetBrains_Mono',monospace]">
          {searchQuery}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#7A6A58]">
          <span className="text-[13px] text-[#8E7D68]">直达检索：</span>
          {platformLinks.map((pl) => (
            <a
              key={pl.label}
              href={pl.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-[#2C555B] underline decoration-[#2C555B]/30 underline-offset-2 transition-colors hover:text-[#8B2624] hover:decoration-[#8B2624]"
            >
              <span>{pl.label}</span>
              <ExternalLink className="h-2.5 w-2.5 opacity-70" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
