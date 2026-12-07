import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { Globe2 } from 'lucide-react';
import type { Cluster, Era, EraId } from '../types/music';

interface TimelineScrubberProps {
  eras: Era[];
  allClusters: Cluster[];
  selectedEraId: EraId | 'all';
  onSelectEra: (eraId: EraId | 'all') => void;
}

export function TimelineScrubber({ eras, allClusters, selectedEraId, onSelectEra }: TimelineScrubberProps) {
  const populated = useMemo(() => new Set(allClusters.map((cluster) => cluster.eraId)), [allClusters]);
  const spans = useMemo(() => {
    const weight = eras.reduce((total, era) => total + era.timelineWeight, 0);
    let end = 0;
    return eras.map((era) => {
      const start = end;
      end += era.timelineWeight / weight * 1000;
      return { era, start, end, middle: (start + end) / 2 };
    });
  }, [eras]);
  const [scrubValue, setScrubValue] = useState<number | null>(null);
  const active = spans.find((span) => span.era.id === selectedEraId);
  const columns = spans.map(({ era }) => `minmax(0, ${era.timelineWeight}fr)`).join(' ');
  const eraIds: (EraId | 'all')[] = ['all', ...eras.map((era) => era.id)];

  return (
    <footer className="atlas-timeline" data-tour="timeline" aria-label="音乐史时间轴">
      <button type="button" className="atlas-timeline-all" aria-pressed={selectedEraId === 'all'}
        onClick={() => onSelectEra('all')}><Globe2 size={17} /> 全史</button>
      <div className="atlas-timeline-desktop" style={{ '--timeline-columns': columns } as CSSProperties}>
        <div className="atlas-timeline-eras" aria-label="按时代浏览">
          {eras.map((era) => (
            <button type="button" key={era.id} aria-pressed={selectedEraId === era.id}
              className={populated.has(era.id) ? '' : 'is-unavailable'}
              title={`${era.title} · ${era.periodLabel}${populated.has(era.id) ? '' : ' · 卷册筹备中'}`}
              onClick={() => onSelectEra(era.id)}>
              {era.shortTitle}
            </button>
          ))}
        </div>
        <div className="atlas-timeline-track">
          <div className="atlas-timeline-spans" aria-hidden="true">
            {spans.map(({ era }) => (
              <span key={era.id} className={selectedEraId === era.id ? 'is-current' : undefined} />
            ))}
          </div>
          <input type="range" min={0} max={1000} step="any" value={scrubValue ?? active?.middle ?? 0}
            aria-label="拖动时间轴" aria-valuetext={active?.era.title ?? '全史'}
            className="atlas-range"
            data-all={selectedEraId === 'all' && scrubValue === null}
            onClick={() => {
              if (selectedEraId === 'all' && spans[0]) onSelectEra(spans[0].era.id);
            }}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              setScrubValue(Number(event.currentTarget.value));
            }}
            onPointerUp={() => setScrubValue(null)}
            onLostPointerCapture={() => setScrubValue(null)}
            onChange={(event) => {
              const value = Number(event.target.value);
              if (scrubValue !== null) setScrubValue(value);
              const match = spans.find(({ end }) => value <= end + 0.0001);
              if (match) onSelectEra(match.era.id);
            }}
            onKeyDown={(event) => {
              if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
              event.preventDefault();
              const index = eraIds.indexOf(selectedEraId);
              const direction = event.key === 'ArrowLeft' || event.key === 'ArrowDown' ? -1 : 1;
              const next = event.key === 'Home' ? 0 : event.key === 'End' ? eraIds.length - 1 :
                Math.max(0, Math.min(eraIds.length - 1, index + direction));
              onSelectEra(eraIds[next]);
            }}
          />
        </div>
      </div>
      <label className="atlas-timeline-mobile">
        <span>时间轴</span>
        <select value={selectedEraId} onChange={(event) => onSelectEra(event.target.value as EraId | 'all')}>
          <option value="all">全部时代</option>
          {eras.map((era) => (
            <option key={era.id} value={era.id}>{era.shortTitle}{populated.has(era.id) ? '' : '（筹备中）'}</option>
          ))}
        </select>
      </label>
    </footer>
  );
}
