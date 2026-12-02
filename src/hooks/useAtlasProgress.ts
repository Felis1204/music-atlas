import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Cluster, Era, UserProgressState } from '../types/music';

const STORAGE_KEY = 'atlas-of-sound-progress-v1';

export interface AtlasProgressApi {
  state: UserProgressState;
  isListened: (workId: string) => boolean;
  isFavorite: (workId: string) => boolean;
  getNote: (workId: string) => string;
  toggleListened: (workId: string) => void;
  toggleFavorite: (workId: string) => void;
  setNote: (workId: string, note: string) => void;
  getClusterCompletion: (cluster: Cluster) => { listened: number; total: number; ratio: number };
  exportMarkdown: (clusters: Cluster[], eras: Era[]) => string;
  exportJson: () => string;
  importJson: (raw: string) => { ok: boolean; message: string };
}

function createEmptyState(): UserProgressState {
  return {
    listenedWorkIds: [],
    favoriteWorkIds: [],
    notesByWorkId: {},
    updatedAt: new Date().toISOString(),
  };
}

function sanitizeProgressState(input: unknown): UserProgressState | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return null;
  }

  const record = input as Record<string, unknown>;
  const rawListened = record.listenedWorkIds;
  const rawFavorites = record.favoriteWorkIds;
  const rawNotes = record.notesByWorkId;

  if (
    !Array.isArray(rawListened) ||
    !rawListened.every((item) => typeof item === 'string') ||
    !Array.isArray(rawFavorites) ||
    !rawFavorites.every((item) => typeof item === 'string') ||
    !rawNotes ||
    typeof rawNotes !== 'object' ||
    Array.isArray(rawNotes)
  ) {
    return null;
  }

  const notesByWorkId: Record<string, string> = {};
  for (const [key, value] of Object.entries(rawNotes as Record<string, unknown>)) {
    if (typeof value !== 'string') {
      return null;
    }
    if (value.length > 0) {
      notesByWorkId[key] = value;
    }
  }

  const listenedWorkIds = Array.from(new Set(rawListened.filter((id) => id.trim().length > 0)));
  const favoriteWorkIds = Array.from(new Set(rawFavorites.filter((id) => id.trim().length > 0)));
  const updatedAt =
    typeof record.updatedAt === 'string' && !Number.isNaN(Date.parse(record.updatedAt))
      ? record.updatedAt
      : new Date().toISOString();

  return {
    listenedWorkIds,
    favoriteWorkIds,
    notesByWorkId,
    updatedAt,
  };
}

function loadInitialState(): UserProgressState {
  if (typeof window === 'undefined') {
    return createEmptyState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createEmptyState();
    }
    const parsed: unknown = JSON.parse(raw);
    return sanitizeProgressState(parsed) ?? createEmptyState();
  } catch {
    return createEmptyState();
  }
}

export function useAtlasProgress(): AtlasProgressApi {
  const [state, setState] = useState<UserProgressState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private-browsing persistence errors gracefully.
    }
  }, [state]);

  const listenedSet = useMemo(() => new Set(state.listenedWorkIds), [state.listenedWorkIds]);
  const favoriteSet = useMemo(() => new Set(state.favoriteWorkIds), [state.favoriteWorkIds]);

  const isListened = useCallback((workId: string) => listenedSet.has(workId), [listenedSet]);

  const isFavorite = useCallback((workId: string) => favoriteSet.has(workId), [favoriteSet]);

  const getNote = useCallback(
    (workId: string) => state.notesByWorkId[workId] ?? '',
    [state.notesByWorkId]
  );

  const toggleListened = useCallback((workId: string) => {
    setState((prev) => {
      const exists = prev.listenedWorkIds.includes(workId);
      const listenedWorkIds = exists
        ? prev.listenedWorkIds.filter((id) => id !== workId)
        : [...prev.listenedWorkIds, workId];
      return {
        ...prev,
        listenedWorkIds,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const toggleFavorite = useCallback((workId: string) => {
    setState((prev) => {
      const exists = prev.favoriteWorkIds.includes(workId);
      const favoriteWorkIds = exists
        ? prev.favoriteWorkIds.filter((id) => id !== workId)
        : [...prev.favoriteWorkIds, workId];
      return {
        ...prev,
        favoriteWorkIds,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const setNote = useCallback((workId: string, note: string) => {
    setState((prev) => {
      const nextNotes = { ...prev.notesByWorkId };
      if (note.length === 0) {
        delete nextNotes[workId];
      } else {
        nextNotes[workId] = note;
      }
      return {
        ...prev,
        notesByWorkId: nextNotes,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const getClusterCompletion = useCallback(
    (cluster: Cluster) => {
      let total = 0;
      let listened = 0;
      for (const composer of cluster.composers) {
        for (const work of composer.works) {
          total += 1;
          if (listenedSet.has(work.id)) {
            listened += 1;
          }
        }
      }
      return {
        listened,
        total,
        ratio: total > 0 ? listened / total : 0,
      };
    },
    [listenedSet]
  );

  const exportMarkdown = useCallback(
    (clusters: Cluster[], eras: Era[]) => {
      const eraMap = new Map<string, Era>(eras.map((era) => [era.id, era]));
      const totalWorks = clusters.reduce(
        (sum, cluster) => sum + cluster.composers.reduce((cSum, comp) => cSum + comp.works.length, 0),
        0
      );
      const litClusters = clusters.filter((cluster) => getClusterCompletion(cluster).listened > 0).length;
      const nonEmptyNotesCount = Object.values(state.notesByWorkId).filter((v) => v.trim().length > 0).length;

      const exportDate = new Date().toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });

      const lines: string[] = [
        '# 《声律舆图 · 世界音乐史鉴赏图鉴》个人聆听手记',
        '',
        `> 导出时间：${exportDate}`,
        `> 聆听足迹：已听 **${state.listenedWorkIds.length} / ${totalWorks}** 首作品 · 点亮 **${litClusters} / ${clusters.length}** 个时空聚落 · 收藏 **${state.favoriteWorkIds.length}** 首 · 手记 **${nonEmptyNotesCount}** 条`,
        '',
        '---',
        '',
      ];

      let exportedEntries = 0;

      const sortedEras = [...eras].sort((a, b) => a.order - b.order);
      for (const era of sortedEras) {
        const eraClusters = clusters.filter((c) => c.eraId === era.id);
        const eraLines: string[] = [];

        for (const cluster of eraClusters) {
          const clusterLines: string[] = [];
          const locationsLabel = cluster.locations.map((loc) => loc.name).join(' × ');

          for (const composer of cluster.composers) {
            for (const work of composer.works) {
              const listened = listenedSet.has(work.id);
              const favorite = favoriteSet.has(work.id);
              const note = (state.notesByWorkId[work.id] ?? '').trim();

              if (!listened && !favorite && !note) {
                continue;
              }

              exportedEntries += 1;
              const checkMark = listened ? '[x]' : '[ ]';
              const starMark = favorite ? ' ★收藏' : '';
              const originalTitle = work.originalTitle ? ` *(${work.originalTitle})*` : '';
              clusterLines.push(
                `- ${checkMark} **${work.title}**${originalTitle} — ${composer.name}（${work.yearLabel} · ${work.duration}）${starMark}`
              );
              clusterLines.push(`  - 编制：${work.instrumentation}`);
              if (note) {
                const indentedNote = note
                  .split('\n')
                  .map((line) => `  > ${line}`)
                  .join('\n');
                clusterLines.push(indentedNote);
              }
            }
          }

          if (clusterLines.length > 0) {
            const completion = getClusterCompletion(cluster);
            eraLines.push(
              `### ${cluster.title}（${locationsLabel} · ${cluster.periodLabel} · 已听 ${completion.listened}/${completion.total}）`
            );
            eraLines.push('');
            eraLines.push(...clusterLines);
            eraLines.push('');
          }
        }

        if (eraLines.length > 0) {
          const eraTitle = eraMap.get(era.id)?.title ?? era.title;
          lines.push(`## 第 ${era.order} 章 · ${eraTitle}（${era.periodLabel}）`);
          lines.push('');
          lines.push(...eraLines);
        }
      }

      if (exportedEntries === 0) {
        lines.push('当前尚未标记已听曲目、收藏或写下聆听手记。');
        lines.push('');
        lines.push('在舆图中点选任意时空聚落，为喜爱的作品点亮「已听」、加入「收藏」或写下即刻的听感，即可在此生成专属于你的世界音乐史聆听手记。');
      }

      return lines.join('\n');
    },
    [favoriteSet, getClusterCompletion, listenedSet, state.favoriteWorkIds.length, state.listenedWorkIds.length, state.notesByWorkId]
  );

  const exportJson = useCallback(() => JSON.stringify(state, null, 2), [state]);

  const importJson = useCallback((raw: string): { ok: boolean; message: string } => {
    try {
      const parsed: unknown = JSON.parse(raw);
      const sanitized = sanitizeProgressState(parsed);
      if (!sanitized) {
        return {
          ok: false,
          message: 'JSON 格式不符合《声律舆图》进度数据结构，请确认包含 listenedWorkIds、favoriteWorkIds 与 notesByWorkId。',
        };
      }
      const nextState: UserProgressState = {
        ...sanitized,
        updatedAt: new Date().toISOString(),
      };
      setState(nextState);
      const noteCount = Object.values(nextState.notesByWorkId).filter((n) => n.trim().length > 0).length;
      return {
        ok: true,
        message: `已成功导入 ${nextState.listenedWorkIds.length} 首已听记录、${nextState.favoriteWorkIds.length} 首收藏与 ${noteCount} 条聆听笔记。`,
      };
    } catch {
      return {
        ok: false,
        message: '无法解析 JSON 文本，请检查括号与引号格式是否完整。',
      };
    }
  }, []);

  return {
    state,
    isListened,
    isFavorite,
    getNote,
    toggleListened,
    toggleFavorite,
    setNote,
    getClusterCompletion,
    exportMarkdown,
    exportJson,
    importJson,
  };
}
