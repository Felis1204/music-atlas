import { copyText } from '../utils/copyText';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileJson,
  FileText,
  PenLine,
  Star,
  Upload,
  X,
  AlertCircle,
} from 'lucide-react';
import type { AtlasProgressApi } from '../hooks/useAtlasProgress';
import type { Cluster, Composer, Era, Work } from '../types/music';

export interface NotesExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  clusters: Cluster[];
  eras: Era[];
  progress: AtlasProgressApi;
}

type ModalTab = 'markdown' | 'archive' | 'backup';

function downloadTextFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function getDateStamp(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export const NotesExportModal: React.FC<NotesExportModalProps> = ({
  isOpen,
  onClose,
  clusters,
  eras,
  progress,
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('markdown');
  const [copyStatus, setCopiedMd] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copiedMd = copyStatus === 'copied';
  const [jsonInput, setJsonInput] = useState('');
  const [importFeedback, setImportFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const stats = useMemo(() => {
    let totalWorks = 0;
    let litClusters = 0;
    for (const c of clusters) {
      const comp = progress.getClusterCompletion(c);
      totalWorks += comp.total;
      if (comp.listened > 0) litClusters += 1;
    }
    const notesCount = Object.values(progress.state.notesByWorkId).filter(
      (v) => v.trim().length > 0
    ).length;

    return {
      totalWorks,
      listenedCount: progress.state.listenedWorkIds.length,
      favoriteCount: progress.state.favoriteWorkIds.length,
      litClusters,
      totalClusters: clusters.length,
      notesCount,
    };
  }, [clusters, progress]);

  const markdownPreview = useMemo(() => {
    if (!isOpen) return '';
    return progress.exportMarkdown(clusters, eras);
  }, [isOpen, progress, clusters, eras]);

  const recordedWorks = useMemo(() => {
    const items: {
      eraOrder: number;
      eraTitle: string;
      cluster: Cluster;
      composer: Composer;
      work: Work;
      listened: boolean;
      favorite: boolean;
      note: string;
    }[] = [];

    const eraMap = new Map(eras.map((e) => [e.id, e]));
    for (const cluster of clusters) {
      const era = eraMap.get(cluster.eraId);
      for (const composer of cluster.composers) {
        for (const work of composer.works) {
          const listened = progress.isListened(work.id);
          const favorite = progress.isFavorite(work.id);
          const note = progress.getNote(work.id);
          if (listened || favorite || note.trim().length > 0) {
            items.push({
              eraOrder: era?.order ?? 99,
              eraTitle: era?.shortTitle ?? '',
              cluster,
              composer,
              work,
              listened,
              favorite,
              note,
            });
          }
        }
      }
    }
    return items.sort((a, b) => a.eraOrder - b.eraOrder);
  }, [clusters, eras, progress]);

  if (!isOpen) return null;

  const handleCopyMarkdown = async () => {
    const success = await copyText(markdownPreview);
    setCopiedMd(success ? 'copied' : 'failed');
    if (success) window.setTimeout(() => setCopiedMd('idle'), 2000);
  };

  const handleDownloadMarkdown = () => {
    downloadTextFile(
      `声律舆图-聆听手记-${getDateStamp()}.md`,
      markdownPreview,
      'text/markdown;charset=utf-8'
    );
  };

  const handleDownloadJson = () => {
    downloadTextFile(
      `atlas-of-sound-backup-${getDateStamp()}.json`,
      progress.exportJson(),
      'application/json;charset=utf-8'
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const res = progress.importJson(text);
      setImportFeedback(res);
      if (res.ok) {
        setJsonInput('');
      }
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const handlePasteImport = () => {
    if (!jsonInput.trim()) {
      setImportFeedback({ ok: false, message: '请先粘贴 JSON 备份文本或选择备份文件。' });
      return;
    }
    const res = progress.importJson(jsonInput);
    setImportFeedback(res);
    if (res.ok) {
      setJsonInput('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1711]/55 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="个人聆听手记与档案导出"
      onClick={onClose}
    >
      <div
        className="antique-double-frame vellum-panel relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hidden JSON file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#DED2BC] bg-[#F4ECDC]/95 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#B68B3A]/50 bg-[#FBF4E2] text-[#8B5A2B]">
              <FileText className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-serif-editorial text-base font-bold text-[#231B15]">
                个人聆听手记与图鉴档案
              </h2>
              <p className="font-display-latin text-xs italic text-[#7A6A58]">
                Listening Chronicle, Markdown Export &amp; Local Backup
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭笔记导出窗口"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-[#57483B] transition-colors hover:border-[#D5C8B2] hover:bg-[#FAF6EE] hover:text-[#231B15] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Summary Stat Tiles */}
        <div className="grid grid-cols-2 gap-2 border-b border-[#E5DAC5] bg-[#FAF6EE]/80 px-5 py-3 sm:grid-cols-4">
          <div className="rounded-lg border border-[#E2D6C0] bg-[#FAF6EE] px-3 py-2">
            <div className="text-[10.5px] text-[#7A6A58]">已聆曲目</div>
            <div className="font-mono-catalog mt-0.5 text-base font-bold text-[#8B2624]">
              {stats.listenedCount}
              <span className="text-xs font-normal text-[#8E7D68]"> / {stats.totalWorks}</span>
            </div>
          </div>
          <div className="rounded-lg border border-[#E2D6C0] bg-[#FAF6EE] px-3 py-2">
            <div className="text-[10.5px] text-[#7A6A58]">点亮聚落</div>
            <div className="font-mono-catalog mt-0.5 text-base font-bold text-[#2C555B]">
              {stats.litClusters}
              <span className="text-xs font-normal text-[#8E7D68]"> / {stats.totalClusters}</span>
            </div>
          </div>
          <div className="rounded-lg border border-[#E2D6C0] bg-[#FAF6EE] px-3 py-2">
            <div className="text-[10.5px] text-[#7A6A58]">星标收藏</div>
            <div className="font-mono-catalog mt-0.5 text-base font-bold text-[#B68B3A]">
              {stats.favoriteCount}
            </div>
          </div>
          <div className="rounded-lg border border-[#E2D6C0] bg-[#FAF6EE] px-3 py-2">
            <div className="text-[10.5px] text-[#7A6A58]">聆听随笔</div>
            <div className="font-mono-catalog mt-0.5 text-base font-bold text-[#231B15]">
              {stats.notesCount}
            </div>
          </div>
        </div>

        {/* Feedback Banner for JSON Import */}
        {importFeedback && (
          <div
            className={`flex items-center justify-between gap-2 border-b px-5 py-2.5 text-xs ${
              importFeedback.ok
                ? 'border-[#2C555B]/30 bg-[#E6EFEF] text-[#1F4247]'
                : 'border-[#8B2624]/30 bg-[#F8ECEB] text-[#7A201E]'
            }`}
          >
            <div className="flex items-center gap-2">
              {importFeedback.ok ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{importFeedback.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setImportFeedback(null)}
              className="text-current opacity-70 hover:opacity-100 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="flex items-center gap-1 border-b border-[#E5DAC5] bg-[#F5EFE1]/70 px-5 pt-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('markdown')}
            className={`rounded-t-lg border-t border-r border-l px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'markdown'
                ? 'border-[#DED2BC] bg-[#FAF6EE] text-[#231B15]'
                : 'border-transparent text-[#7A6A58] hover:text-[#231B15]'
            }`}
          >
            Markdown 预览（Obsidian）
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('archive')}
            className={`rounded-t-lg border-t border-r border-l px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'archive'
                ? 'border-[#DED2BC] bg-[#FAF6EE] text-[#231B15]'
                : 'border-transparent text-[#7A6A58] hover:text-[#231B15]'
            }`}
          >
            足迹与随笔清单 ({recordedWorks.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('backup')}
            className={`rounded-t-lg border-t border-r border-l px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'backup'
                ? 'border-[#DED2BC] bg-[#FAF6EE] text-[#231B15]'
                : 'border-transparent text-[#7A6A58] hover:text-[#231B15]'
            }`}
          >
            JSON 备份与恢复
          </button>
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {activeTab === 'markdown' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E5D4C]">
                <span>已按时代与时空聚落整理为标准 Markdown，可直接拖入 Obsidian / Notion 收藏。</span>
              </div>
              <pre className="font-mono-catalog max-h-[42vh] overflow-auto rounded-lg border border-[#D8CBB3] bg-[#FDFBF6] p-4 text-[11.5px] leading-relaxed whitespace-pre-wrap text-[#2A211A]">
                {markdownPreview}
              </pre>
            </div>
          )}

          {activeTab === 'archive' && (
            <div className="space-y-2.5">
              {recordedWorks.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[#D8CBB3] bg-[#FAF6EE] px-4 py-10 text-center text-xs text-[#7A6A58]">
                  您尚未点亮已聆曲目、收藏作品或撰写随笔。点击地图上的时空聚落开始您的第一场世界听觉漫游吧！
                </div>
              ) : (
                recordedWorks.map((item) => (
                  <div
                    key={item.work.id}
                    className="rounded-lg border border-[#DED2BC] bg-[#FAF6EE] p-3 text-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-serif-editorial text-sm font-bold text-[#231B15]">
                            {item.work.title}
                          </span>
                          <span className="text-[11px] text-[#6E5D4C]">
                            — {item.composer.name}
                          </span>
                        </div>
                        <div className="mt-0.5 text-[10.5px] text-[#847463]">
                          {item.eraTitle} · {item.cluster.title} ({item.work.yearLabel})
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => progress.toggleListened(item.work.id)}
                          className={`rounded px-2 py-0.5 text-[10.5px] font-semibold cursor-pointer ${
                            item.listened
                              ? 'bg-[#8B2624] text-[#FAF6EE]'
                              : 'border border-[#D8CBB3] bg-[#F4ECDC] text-[#6E5D4C]'
                          }`}
                        >
                          {item.listened ? '✓ 已聆' : '未聆'}
                        </button>
                        <button
                          type="button"
                          onClick={() => progress.toggleFavorite(item.work.id)}
                          className={`inline-flex items-center gap-0.5 rounded px-2 py-0.5 text-[10.5px] cursor-pointer ${
                            item.favorite
                              ? 'border border-[#B68B3A] bg-[#FBF4E0] text-[#8B5A2B]'
                              : 'border border-[#D8CBB3] bg-[#F4ECDC] text-[#6E5D4C]'
                          }`}
                        >
                          <Star
                            className={`h-3 w-3 ${item.favorite ? 'fill-[#B68B3A]' : ''}`}
                          />
                          {item.favorite ? '收藏' : '加星'}
                        </button>
                      </div>
                    </div>

                    <div className="mt-2">
                      <label className="mb-1 flex items-center gap-1 text-[10.5px] font-medium text-[#7A6A58]">
                        <PenLine className="h-3 w-3" />
                        个人听后感：
                      </label>
                      <textarea
                        value={item.note}
                        onChange={(e) => progress.setNote(item.work.id, e.target.value)}
                        rows={2}
                        placeholder="补充这首曲子的听感随笔……"
                        className="w-full rounded border border-[#DDD0B8] bg-[#FDFBF5] p-2 text-xs text-[#231B15] placeholder:text-[#A39480] focus:border-[#2C555B] focus:outline-none"
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'backup' && (
            <div className="space-y-4">
              <div className="rounded-lg border border-[#DED2BC] bg-[#FAF6EE] p-4 text-xs">
                <div className="font-semibold text-[#231B15]">导出完整本地档案 (JSON)</div>
                <p className="mt-1 leading-relaxed text-[#57483B]">
                  您的打卡、收藏与全部随笔仅保存在当前浏览器的本地存储中。建议定期导出 JSON 备份文件，便于在多台设备间迁移恢复。
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#B68B3A] bg-[#FBF4E2] px-3 py-1.5 text-xs font-semibold text-[#7C4E12] hover:bg-[#F4E4BE] cursor-pointer"
                  >
                    <FileJson className="h-3.5 w-3.5" />
                    下载 JSON 备份文件
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#2C555B]/45 bg-[#E6EFEF] px-3 py-1.5 text-xs font-semibold text-[#21464B] hover:bg-[#D5E6E6] cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    从本地 .json 文件恢复
                  </button>
                </div>
              </div>

              <div className="rounded-lg border border-[#DED2BC] bg-[#FAF6EE] p-4 text-xs">
                <div className="font-semibold text-[#231B15]">或直接粘贴 JSON 文本恢复</div>
                <textarea
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  rows={5}
                  placeholder='{"listenedWorkIds": [...], "favoriteWorkIds": [...], "notesByWorkId": {...}}'
                  className="font-mono-catalog mt-2 w-full rounded-md border border-[#D8CBB3] bg-[#FDFBF5] p-2.5 text-[11px] text-[#231B15] placeholder:text-[#A39480] focus:border-[#2C555B] focus:outline-none"
                />
                <div className="mt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={handlePasteImport}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#2C555B] px-3 py-1.5 text-xs font-semibold text-[#FAF6EE] hover:bg-[#214247] cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    校验并导入恢复
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer Quick Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DED2BC] bg-[#F4ECDC]/95 px-5 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#8B2624] px-3.5 py-1.5 text-xs font-semibold text-[#FAF6EE] shadow-2xs transition-colors hover:bg-[#731F1D] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              下载 .md 笔记
            </button>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                copiedMd
                  ? 'border-[#2C555B] bg-[#2C555B] text-[#FAF6EE]'
                  : 'border-[#CBBBA0] bg-[#FAF6EE] text-[#231B15] hover:bg-[#EFE7D6]'
              }`}
            >
              {copiedMd ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  已复制 Markdown！
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {copyStatus === 'failed' ? '复制失败，可下载 Markdown' : '复制 Markdown'}
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1 rounded-md border border-[#D4C5AA] bg-[#FAF6EE] px-2.5 py-1.5 text-[11.5px] font-medium text-[#57483B] hover:bg-[#EFE7D6] hover:text-[#231B15] cursor-pointer"
            >
              <FileJson className="h-3.5 w-3.5 text-[#8B5A2B]" />
              导出 JSON 备份
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1 rounded-md border border-[#D4C5AA] bg-[#FAF6EE] px-2.5 py-1.5 text-[11.5px] font-medium text-[#57483B] hover:bg-[#EFE7D6] hover:text-[#231B15] cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5 text-[#2C555B]" />
              导入 JSON 恢复
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
