import React from 'react';
import type { DiagramId } from '../types/music';

interface TheoryDiagramProps {
  diagramId: DiagramId;
  className?: string;
}

interface DiagramMeta {
  plateNo: string;
  title: string;
  titleEn: string;
  caption: string;
}

const DIAGRAM_META: Record<DiagramId, DiagramMeta> = {
  'tuning-comparison': {
    plateNo: '图版 I',
    title: '三分损益五度相生律 vs 十二平均律',
    titleEn: 'Pythagorean / Sanfen-Sunyi Fifths vs. Equal Temperament',
    caption:
      '连续十二次纯五度（3:2）相生后，终点比七个纯八度高出约 23.46 音分，无法严丝合缝闭合；十二平均律将八度按 2^(1/12) 等比均分，令二十四个大小调得以自由转调。',
  },
  'pentatonic-modes': {
    plateNo: '图版 II',
    title: '五声音阶音程结构与旋宫移调',
    titleEn: 'Pentatonic Intervals & Modal Rotation (Xuangong)',
    caption:
      '宫商角徵羽五音天然避开尖锐的半音撞击，以大二度与小三度构筑空灵和谐；改变其中任一音为主音（旋宫），即可在明朗、昂扬与幽婉之间切换调性情绪。',
  },
  'fugue-voices': {
    plateNo: '图版 III',
    title: '四声部赋格交织时间轴',
    titleEn: 'Four-Voice Fugue Polyphonic Architecture',
    caption:
      '赋格如同一场井然有序的声部辩论：主题（Subject）与移高五度的答题（Answer）依次进场，伴随对题（Countersubject）织密织体，终在密接和应（Stretto）中层层追逐推向高潮。',
  },
  'sonata-form': {
    plateNo: '图版 IV',
    title: '奏鸣曲式三幕戏剧张力曲线',
    titleEn: 'Sonata Form Dramatic Tension Arc',
    caption:
      '纯器乐的三幕无词戏剧：呈示部埋下主调（I）与属调（V）的调性矛盾，展开部通过离调与碎裂引爆冲突，再现部令副部回归主调完成高位和解。',
  },
  'guqin-harmonics': {
    plateNo: '图版 V',
    title: '古琴七弦十三徽与散·按·泛三音',
    titleEn: 'Guqin Seven Strings, Thirteen Hui & Three Tonal Colors',
    caption:
      '十三枚螺钿徽位精准对应琴弦自然泛音节点（七徽恰居弦长二分之一）。一琴兼具散音（浑厚如地）、按音（宛转如人）、泛音（清越如天）三重音色宇宙。',
  },
  'raga-tala-cycle': {
    plateNo: '图版 VI',
    title: '印度拉格音阶路径与塔拉十六拍循环',
    titleEn: 'Raga Arohana/Avarohana & Teental 16-Beat Cycle',
    caption:
      '拉格（Raga）以独特的上下行音阶与滑音赋予旋律情绪；塔拉（Tala）以闭合拍轮运转——即兴纵横千里，最终必在第一拍重音 Sam 与鼓点精准重逢。',
  },
  'whole-tone-scale': {
    plateNo: '图版 VII',
    title: '全音阶对称圆环与无重力色彩',
    titleEn: 'Whole-Tone Scale Symmetry & Floating Harmony',
    caption:
      '传统大调依靠不对称的半音导音产生“回家”引力；全音阶由六个完全等距的全音组成正六边形，消除一切主音重力，令德彪西笔下的水影与梦境悬停空中。',
  },
  'twelve-tone-row': {
    plateNo: '图版 VIII',
    title: '十二音序列：原型（P）· 倒影（I）· 逆行（R）',
    titleEn: 'Twelve-Tone Row Permutations: Prime, Inversion & Retrograde',
    caption:
      '十二个半音按选定次序各现一次，取消主音统治。将原型音列（P₀）沿水平中轴上下镜像翻转即得倒影（I₀），由右向左倒读即得逆行（R₀）。',
  },
  'jazz-ii-v-i': {
    plateNo: '图版 IX',
    title: '布鲁斯蓝调音与爵士 ii⁷ → V⁷ → Iᵐᵃʲ⁷ 和声流动',
    titleEn: 'Blue Notes & Jazz ii⁷–V⁷–Iᵐᵃʲ⁷ Voice Leading',
    caption:
      '降三、降五、降七三个蓝调音在大小调缝隙间注入人声叹息；ii⁷–V⁷–Iᵐᵃʲ⁷ 则依靠导向音（F→E、C→B）的平滑半音下行，将三全音张力化作丝绒般的温暖归宿。',
  },
  'minimalist-phasing': {
    plateNo: '图版 X',
    title: '极简主义相位偏移与浮现复合节奏',
    titleEn: 'Minimalist Phasing & Emergent Resultant Pattern',
    caption:
      '两条完全相同的短小乐句最初严丝合缝，随着声部 B 极其缓慢地加速错开 1/8 拍乃至整步，声波干涉竟在听觉中自动“生长”出未曾单独演奏的全新复合旋律。',
  },
};

function TuningComparisonSvg() {
  const leftCx = 132;
  const leftCy = 114;
  const rightCx = 406;
  const rightCy = 114;
  const radius = 60;

  const fifthLabels = [
    '黄钟',
    '林钟',
    '太簇',
    '南吕',
    '姑洗',
    '应钟',
    '蕤宾',
    '大吕',
    '夷则',
    '夹钟',
    '无射',
    '仲吕',
  ];

  // Spiral points showing 12 fifths slightly overshooting the closed circle (Pythagorean comma)
  const spiralPoints = Array.from({ length: 13 }, (_, i) => {
    const angleDeg = -90 + i * 31.15; // 12 * 31.15 = 373.8° -> visible 13.8° overshoot
    const rad = (angleDeg * Math.PI) / 180;
    const r = radius - 4 + i * 0.95;
    return {
      x: leftCx + r * Math.cos(rad),
      y: leftCy + r * Math.sin(rad),
      angleDeg,
      label: i < 12 ? fifthLabels[i] : '清黄钟′',
    };
  });

  const spiralPath = spiralPoints
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const eqNotes = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  const eqPoints = eqNotes.map((note, i) => {
    const angleDeg = -90 + i * 30;
    const rad = (angleDeg * Math.PI) / 180;
    return {
      note,
      x: rightCx + radius * Math.cos(rad),
      y: rightCy + radius * Math.sin(rad),
      lx: rightCx + (radius + 16) * Math.cos(rad),
      ly: rightCy + (radius + 16) * Math.sin(rad),
    };
  });
  const dodecagon = eqPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <svg
      viewBox="0 0 540 218"
      className="w-full h-auto block"
      role="img"
      aria-label="三分损益五度相生律与十二平均律对比图"
    >
      {/* Left title */}
      <text x={leftCx} y="20" textAnchor="middle" fill="#231B15" fontSize="11.5" fontWeight="600">
        五度相生 / 三分损益律 (3:2)
      </text>
      <text x={leftCx} y="34" textAnchor="middle" fill="#7A6A58" fontSize="9">
        12次纯五度 ≠ 7个纯八度（螺旋不闭合）
      </text>

      {/* Reference dashed circle */}
      <circle
        cx={leftCx}
        cy={leftCy}
        r={radius}
        fill="none"
        stroke="#D8CBB3"
        strokeWidth="1"
        strokeDasharray="3 3"
      />

      {/* Spiral path */}
      <path d={spiralPath} fill="none" stroke="#2C555B" strokeWidth="1.8" />

      {/* Comma overshoot highlight */}
      <line
        x1={spiralPoints[0].x}
        y1={spiralPoints[0].y}
        x2={spiralPoints[12].x}
        y2={spiralPoints[12].y}
        stroke="#8B2624"
        strokeWidth="2.2"
      />

      {/* Nodes */}
      {spiralPoints.map((p, idx) => (
        <g key={idx}>
          <circle
            cx={p.x}
            cy={p.y}
            r={idx === 0 || idx === 12 ? 4.2 : 2.6}
            fill={idx === 12 ? '#8B2624' : idx === 0 ? '#2C555B' : '#FAF6EE'}
            stroke={idx === 12 ? '#8B2624' : '#2C555B'}
            strokeWidth="1.4"
          />
          {(idx === 0 || idx === 3 || idx === 6 || idx === 9) && (
            <text
              x={
                idx === 0
                  ? p.x - 20
                  : idx === 3
                    ? p.x + 17
                    : idx === 6
                      ? p.x
                      : p.x - 19
              }
              y={idx === 0 ? p.y - 6 : idx === 6 ? p.y + 15 : p.y + 3}
              textAnchor="middle"
              fill="#57483B"
              fontSize="8.5"
            >
              {p.label}
            </text>
          )}
        </g>
      ))}

      {/* Comma callout */}
      <rect x={leftCx + 16} y="41" width="90" height="22" rx="3" fill="#F8ECEB" stroke="#8B2624" strokeWidth="0.9" />
      <text x={leftCx + 61} y="55" textAnchor="middle" fill="#8B2624" fontSize="8.5" fontWeight="600">
        音差 +23.46 音分
      </text>
      <path
        d={`M ${leftCx + 16} 53 L ${(spiralPoints[0].x + spiralPoints[12].x) / 2 + 2} ${(spiralPoints[0].y + spiralPoints[12].y) / 2}`}
        stroke="#8B2624"
        strokeWidth="0.9"
        strokeDasharray="2 2"
      />

      {/* Center stamp left */}
      <text x={leftCx} y={leftCy - 4} textAnchor="middle" fill="#57483B" fontSize="9.5" fontWeight="600">
        (3/2)¹² ÷ 2⁷
      </text>
      <text x={leftCx} y={leftCy + 10} textAnchor="middle" fill="#8B2624" fontSize="9">
        ≈ 1.0136 ≠ 1
      </text>
      <text x={leftCx} y="203" textAnchor="middle" fill="#7A6A58" fontSize="9">
        五度极协和 · 但难以十二律旋宫闭环
      </text>

      {/* Center vertical ornamental divider */}
      <line x1="270" y1="22" x2="270" y2="198" stroke="#D8CBB3" strokeWidth="1" />
      <polygon points="270,108 275,114 270,120 265,114" fill="#B68B3A" />

      {/* Right title */}
      <text x={rightCx} y="20" textAnchor="middle" fill="#231B15" fontSize="11.5" fontWeight="600">
        十二平均律 (2¹/¹²)
      </text>
      <text x={rightCx} y="34" textAnchor="middle" fill="#7A6A58" fontSize="9">
        朱载堉《律学新说》· 巴赫键盘实践
      </text>

      {/* Closed golden circle + dodecagon */}
      <circle cx={rightCx} cy={rightCy} r={radius} fill="#FBF5E6" fillOpacity="0.65" stroke="#B68B3A" strokeWidth="1.6" />
      <polygon points={dodecagon} fill="none" stroke="#B68B3A" strokeWidth="1" strokeDasharray="2 2" />

      {eqPoints.map((p, i) => (
        <g key={p.note}>
          <circle cx={p.x} cy={p.y} r={i === 0 ? 4 : 2.8} fill={i === 0 ? '#B68B3A' : '#FAF6EE'} stroke="#B68B3A" strokeWidth="1.4" />
          <text
            x={p.lx}
            y={p.ly + 3}
            textAnchor="middle"
            fill={i === 0 ? '#8B2624' : '#57483B'}
            fontSize="8.5"
            fontWeight={i === 0 ? '700' : '500'}
          >
            {p.note}
          </text>
        </g>
      ))}

      {/* Center stamp right */}
      <text x={rightCx} y={rightCy - 5} textAnchor="middle" fill="#231B15" fontSize="10.5" fontWeight="700">
        等比闭环
      </text>
      <text x={rightCx} y={rightCy + 9} textAnchor="middle" fill="#2C555B" fontSize="9">
        每半音 = 100 音分
      </text>
      <text x={rightCx} y="203" textAnchor="middle" fill="#2C555B" fontSize="9">
        各调音程均等 · 自由转调与复调交织
      </text>
    </svg>
  );
}

function PentatonicModesSvg() {
  const startX = 48;
  const step = 37;
  const barY = 92;

  const pentatonicSteps: { semitone: number; cn: string; western: string }[] = [
    { semitone: 0, cn: '宫', western: 'do / C' },
    { semitone: 2, cn: '商', western: 're / D' },
    { semitone: 4, cn: '角', western: 'mi / E' },
    { semitone: 7, cn: '徵', western: 'sol / G' },
    { semitone: 9, cn: '羽', western: 'la / A' },
    { semitone: 12, cn: '高宫', western: "do' / C'" },
  ];

  const intervals: { from: number; to: number; label: string; accent: boolean }[] = [
    { from: 0, to: 2, label: '全音 (2)', accent: false },
    { from: 2, to: 4, label: '全音 (2)', accent: false },
    { from: 4, to: 7, label: '小三度 (3)', accent: true },
    { from: 7, to: 9, label: '全音 (2)', accent: false },
    { from: 9, to: 12, label: '小三度 (3)', accent: true },
  ];

  const modes = [
    { name: '宫调式', order: ['宫', '商', '角', '徵', '羽'], mood: '宽广端庄', color: '#B68B3A' },
    { name: '徵调式', order: ['徵', '羽', '宫', '商', '角'], mood: '昂扬明快', color: '#8B2624' },
    { name: '羽调式', order: ['羽', '宫', '商', '角', '徵'], mood: '幽婉清远', color: '#2C555B' },
  ];

  return (
    <svg
      viewBox="0 0 540 218"
      className="w-full h-auto block"
      role="img"
      aria-label="五声音阶宫商角徵羽音程与旋宫转调示意图"
    >
      <text x="270" y="19" textAnchor="middle" fill="#231B15" fontSize="11.5" fontWeight="600">
        十二半音标尺上的五声正音分布（无尖锐半音冲突）
      </text>

      {/* Chromatic rail */}
      <line x1={startX} y1={barY} x2={startX + 12 * step} y2={barY} stroke="#C9B89B" strokeWidth="2" />

      {/* All 12 semitone ticks */}
      {Array.from({ length: 13 }, (_, s) => {
        const x = startX + s * step;
        const isPent = pentatonicSteps.some((p) => p.semitone === s);
        return (
          <g key={s}>
            <line
              x1={x}
              y1={barY - (isPent ? 9 : 4)}
              x2={x}
              y2={barY + (isPent ? 9 : 4)}
              stroke={isPent ? '#2C555B' : '#C9B89B'}
              strokeWidth={isPent ? 1.8 : 1}
            />
            {s === 5 && (
              <text x={x} y={barY + 21} textAnchor="middle" fill="#A0907C" fontSize="7.5">
                (清角)
              </text>
            )}
            {s === 11 && (
              <text x={x} y={barY + 21} textAnchor="middle" fill="#A0907C" fontSize="7.5">
                (变宫)
              </text>
            )}
          </g>
        );
      })}

      {/* Interval arcs */}
      {intervals.map((iv) => {
        const x1 = startX + iv.from * step;
        const x2 = startX + iv.to * step;
        const mid = (x1 + x2) / 2;
        const peakY = iv.accent ? 44 : 55;
        return (
          <g key={`${iv.from}-${iv.to}`}>
            <path
              d={`M ${x1 + 5} ${barY - 12} Q ${mid} ${peakY} ${x2 - 5} ${barY - 12}`}
              fill="none"
              stroke={iv.accent ? '#B68B3A' : '#2C555B'}
              strokeWidth={iv.accent ? 1.5 : 1.1}
              strokeDasharray={iv.accent ? undefined : '3 2'}
            />
            <text
              x={mid}
              y={peakY - 2}
              textAnchor="middle"
              fill={iv.accent ? '#8B5A2B' : '#2C555B'}
              fontSize="8.5"
              fontWeight={iv.accent ? '600' : '500'}
            >
              {iv.label}
            </text>
          </g>
        );
      })}

      {/* Pentatonic nodes */}
      {pentatonicSteps.map((p) => {
        const x = startX + p.semitone * step;
        const isRoot = p.semitone === 0 || p.semitone === 12;
        return (
          <g key={p.semitone}>
            <circle
              cx={x}
              cy={barY}
              r={isRoot ? 13 : 11}
              fill={isRoot ? '#8B2624' : '#2C555B'}
              stroke="#FAF6EE"
              strokeWidth="2"
            />
            <text x={x} y={barY + 3.5} textAnchor="middle" fill="#FAF6EE" fontSize={isRoot ? '9.5' : '10'} fontWeight="600">
              {p.cn}
            </text>
            <text x={x} y={barY + 25} textAnchor="middle" fill="#57483B" fontSize="8.5">
              {p.western}
            </text>
          </g>
        );
      })}

      {/* Bottom Xuangong modal rotation cards */}
      <line x1="28" y1="134" x2="512" y2="134" stroke="#E2D6C0" strokeWidth="1" />
      <text x="270" y="150" textAnchor="middle" fill="#57483B" fontSize="9.5" fontWeight="600">
        「旋宫移调」：同组五音，移换核心主音即变色
      </text>

      {modes.map((m, idx) => {
        const cardX = 24 + idx * 168;
        return (
          <g key={m.name}>
            <rect
              x={cardX}
              y="160"
              width="156"
              height="46"
              rx="4"
              fill="#FAF6EE"
              stroke="#D8CBB3"
              strokeWidth="1"
            />
            <rect x={cardX} y="160" width="4" height="46" rx="2" fill={m.color} />
            <text x={cardX + 14} y="177" fill={m.color} fontSize="10" fontWeight="700">
              {m.name}
            </text>
            <text x={cardX + 146} y="177" textAnchor="end" fill="#7A6A58" fontSize="8.5">
              {m.mood}
            </text>
            {m.order.map((note, nIdx) => (
              <g key={`${m.name}-${note}`}>
                <circle
                  cx={cardX + 24 + nIdx * 28}
                  cy="194"
                  r={nIdx === 0 ? 8.5 : 7}
                  fill={nIdx === 0 ? m.color : '#EFE7D6'}
                />
                <text
                  x={cardX + 24 + nIdx * 28}
                  y="197"
                  textAnchor="middle"
                  fill={nIdx === 0 ? '#FAF6EE' : '#57483B'}
                  fontSize="8.5"
                  fontWeight={nIdx === 0 ? '700' : '500'}
                >
                  {note}
                </text>
              </g>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function FugueVoicesSvg() {
  const lanes = [
    { name: '高音声部', sub: 'Soprano', y: 52 },
    { name: '中音声部', sub: 'Alto', y: 88 },
    { name: '次中音', sub: 'Tenor', y: 124 },
    { name: '低音声部', sub: 'Bass', y: 160 },
  ];

  type BlockKind = 'S' | 'A' | 'CS' | 'FREE';
  const blocks: { lane: number; x: number; w: number; kind: BlockKind; label?: string }[] = [
    // Exposition
    { lane: 0, x: 86, w: 62, kind: 'S', label: '主题 S' },
    { lane: 0, x: 150, w: 62, kind: 'CS', label: '对题 CS' },
    { lane: 0, x: 214, w: 166, kind: 'FREE', label: '自由对位 / 间插模进' },

    { lane: 1, x: 150, w: 62, kind: 'A', label: '答题 A (+5度)' },
    { lane: 1, x: 214, w: 62, kind: 'CS', label: '对题 CS' },
    { lane: 1, x: 278, w: 122, kind: 'FREE', label: '间插段模进' },

    { lane: 2, x: 214, w: 62, kind: 'S', label: '主题 S' },
    { lane: 2, x: 278, w: 62, kind: 'CS', label: '对题 CS' },
    { lane: 2, x: 342, w: 78, kind: 'FREE', label: '转调过渡' },

    { lane: 3, x: 278, w: 62, kind: 'A', label: '答题 A' },
    { lane: 3, x: 342, w: 98, kind: 'FREE', label: '低音支撑模进' },

    // Stretto (overlapping entries!)
    { lane: 0, x: 386, w: 60, kind: 'S', label: '密接 S' },
    { lane: 1, x: 406, w: 60, kind: 'A', label: '密接 A' },
    { lane: 2, x: 426, w: 60, kind: 'S', label: '密接 S' },
    { lane: 3, x: 446, w: 64, kind: 'A', label: '密接 A' },
  ];

  const palette: Record<BlockKind, { fill: string; stroke: string; text: string }> = {
    S: { fill: '#8B2624', stroke: '#6E1D1B', text: '#FAF6EE' },
    A: { fill: '#B68B3A', stroke: '#8F6A26', text: '#FAF6EE' },
    CS: { fill: '#2C555B', stroke: '#1F3F44', text: '#FAF6EE' },
    FREE: { fill: '#EFE7D6', stroke: '#C8B89D', text: '#57483B' },
  };

  return (
    <svg
      viewBox="0 0 540 218"
      className="w-full h-auto block"
      role="img"
      aria-label="四声部赋格主题答题对题与密接和应时间轴"
    >
      {/* Section column shading */}
      <rect x="84" y="34" width="258" height="154" fill="#FAF6EE" stroke="#E2D6C0" strokeWidth="0.8" />
      <rect x="342" y="34" width="42" height="154" fill="#F2EBD9" stroke="#E2D6C0" strokeWidth="0.8" />
      <rect x="384" y="34" width="132" height="154" fill="#F8ECEB" fillOpacity="0.65" stroke="#D9ABA9" strokeWidth="0.8" />

      {/* Section headers */}
      <text x="213" y="23" textAnchor="middle" fill="#231B15" fontSize="10.5" fontWeight="600">
        呈示部 (Exposition) · 声部逐一登场
      </text>
      <text x="363" y="23" textAnchor="middle" fill="#7A6A58" fontSize="9.5">
        间插
      </text>
      <text x="450" y="23" textAnchor="middle" fill="#8B2624" fontSize="10.5" fontWeight="700">
        密接和应 (Stretto)
      </text>

      {/* Voice lane labels & horizontal staff guide lines */}
      {lanes.map((lane) => (
        <g key={lane.sub}>
          <text x="76" y={lane.y + 11} textAnchor="end" fill="#231B15" fontSize="9.5" fontWeight="600">
            {lane.name}
          </text>
          <text x="76" y={lane.y + 22} textAnchor="end" fill="#8C7A65" fontSize="7.5">
            {lane.sub}
          </text>
          <line x1="84" y1={lane.y + 13} x2="516" y2={lane.y + 13} stroke="#E2D6C0" strokeWidth="0.8" strokeDasharray="2 3" />
        </g>
      ))}

      {/* Polyphonic blocks */}
      {blocks.map((b, i) => {
        const y = lanes[b.lane].y;
        const p = palette[b.kind];
        return (
          <g key={i}>
            <rect
              x={b.x}
              y={y}
              width={b.w}
              height="24"
              rx="3.5"
              fill={p.fill}
              stroke={p.stroke}
              strokeWidth="1"
            />
            {/* Tiny melodic contour inside subject/answer */}
            {(b.kind === 'S' || b.kind === 'A') && (
              <path
                d={`M ${b.x + 5} ${y + 18} L ${b.x + 14} ${y + 9} L ${b.x + 24} ${y + 14} L ${b.x + 36} ${y + 7} L ${b.x + b.w - 6} ${y + 16}`}
                fill="none"
                stroke="#FAF6EE"
                strokeOpacity="0.28"
                strokeWidth="1.4"
              />
            )}
            <text
              x={b.x + b.w / 2}
              y={y + 15}
              textAnchor="middle"
              fill={p.text}
              fontSize={b.w < 68 ? '8.2' : '8.5'}
              fontWeight={b.kind === 'FREE' ? '500' : '600'}
            >
              {b.label}
            </text>
          </g>
        );
      })}

      {/* Diagonal cascade highlight in Stretto */}
      <path
        d="M 386 50 L 446 160"
        stroke="#8B2624"
        strokeWidth="1.2"
        strokeDasharray="3 2"
        opacity="0.7"
      />

      {/* Bottom Legend */}
      <g transform="translate(84, 200)">
        <rect x="0" y="-7" width="10" height="10" rx="2" fill="#8B2624" />
        <text x="14" y="1" fill="#57483B" fontSize="8.5">主题 (Subject · 主调)</text>

        <rect x="112" y="-7" width="10" height="10" rx="2" fill="#B68B3A" />
        <text x="126" y="1" fill="#57483B" fontSize="8.5">答题 (Answer · 属调移高)</text>

        <rect x="242" y="-7" width="10" height="10" rx="2" fill="#2C555B" />
        <text x="256" y="1" fill="#57483B" fontSize="8.5">对题 (Countersubject)</text>

        <rect x="358" y="-7" width="10" height="10" rx="2" fill="#EFE7D6" stroke="#C8B89D" />
        <text x="372" y="1" fill="#57483B" fontSize="8.5">自由对位</text>
      </g>
    </svg>
  );
}

function SonataFormSvg() {
  return (
    <svg
      viewBox="0 0 540 218"
      className="w-full h-auto block"
      role="img"
      aria-label="奏鸣曲式呈示部展开部再现部尾声三幕戏剧张力曲线"
    >
      {/* Background Act columns */}
      <rect x="22" y="28" width="178" height="148" fill="#FAF6EE" stroke="#E2D6C0" />
      <rect x="200" y="28" width="136" height="148" fill="#F8ECEB" fillOpacity="0.65" stroke="#DFB4B2" />
      <rect x="336" y="28" width="136" height="148" fill="#E6EFEF" fillOpacity="0.55" stroke="#B9CECE" />
      <rect x="472" y="28" width="48" height="148" fill="#FBF5E6" fillOpacity="0.7" stroke="#DFD0A9" />

      {/* Headers */}
      <text x="111" y="20" textAnchor="middle" fill="#231B15" fontSize="10.5" fontWeight="700">
        第一幕 · 呈示部
      </text>
      <text x="268" y="20" textAnchor="middle" fill="#8B2624" fontSize="10.5" fontWeight="700">
        第二幕 · 展开部
      </text>
      <text x="404" y="20" textAnchor="middle" fill="#2C555B" fontSize="10.5" fontWeight="700">
        第三幕 · 再现部
      </text>
      <text x="496" y="20" textAnchor="middle" fill="#8B5A2B" fontSize="10" fontWeight="600">
        尾声
      </text>

      {/* Baseline tonic grid */}
      <line x1="22" y1="146" x2="520" y2="146" stroke="#D8CBB3" strokeWidth="1" strokeDasharray="3 3" />
      <text x="26" y="42" fill="#8C7A65" fontSize="8">戏剧张力 ↑</text>

      {/* Tension fill under curve */}
      <path
        d="M 30 146 C 54 144, 62 118, 82 118 C 102 118, 114 134, 134 126 C 154 118, 168 100, 196 102 C 224 104, 240 50, 268 48 C 296 46, 314 82, 336 112 C 358 134, 376 116, 404 128 C 430 138, 450 146, 472 144 C 488 142, 496 126, 512 142 L 512 176 L 30 176 Z"
        fill="url(#sonataGrad)"
        opacity="0.35"
      />
      <defs>
        <linearGradient id="sonataGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B68B3A" />
          <stop offset="48%" stopColor="#8B2624" />
          <stop offset="82%" stopColor="#2C555B" />
          <stop offset="100%" stopColor="#B68B3A" />
        </linearGradient>
      </defs>

      {/* Main dramatic curve */}
      <path
        d="M 30 146 C 54 144, 62 118, 82 118 C 102 118, 114 134, 134 126 C 154 118, 168 100, 196 102 C 224 104, 240 50, 268 48 C 296 46, 314 82, 336 112 C 358 134, 376 116, 404 128 C 430 138, 450 146, 472 144 C 488 142, 496 126, 512 142"
        fill="none"
        stroke="#231B15"
        strokeWidth="2.2"
      />

      {/* Key drama milestones */}
      <circle cx="72" cy="120" r="4.5" fill="#2C555B" stroke="#FAF6EE" strokeWidth="1.5" />
      <text x="72" y="106" textAnchor="middle" fill="#231B15" fontSize="9" fontWeight="600">主部主题</text>
      <text x="72" y="136" textAnchor="middle" fill="#2C555B" fontSize="8">果断 · 主调 I</text>

      <circle cx="158" cy="112" r="4.5" fill="#B68B3A" stroke="#FAF6EE" strokeWidth="1.5" />
      <text x="158" y="96" textAnchor="middle" fill="#231B15" fontSize="9" fontWeight="600">副部主题</text>
      <text x="158" y="130" textAnchor="middle" fill="#8B5A2B" fontSize="8">歌唱 · 属调 V</text>

      {/* Climax star */}
      <circle cx="268" cy="48" r="5.5" fill="#8B2624" stroke="#FAF6EE" strokeWidth="1.8" />
      <text x="268" y="70" textAnchor="middle" fill="#8B2624" fontSize="9.2" fontWeight="700">冲突顶点</text>
      <text x="268" y="83" textAnchor="middle" fill="#6E3B39" fontSize="8">动机碎裂 · 远关系转调</text>

      {/* Reconciliation */}
      <circle cx="372" cy="124" r="4" fill="#2C555B" stroke="#FAF6EE" strokeWidth="1.5" />
      <text x="366" y="110" textAnchor="middle" fill="#231B15" fontSize="8.5" fontWeight="600">主部 I</text>

      <circle cx="436" cy="140" r="4.5" fill="#2C555B" stroke="#FAF6EE" strokeWidth="1.5" />
      <text x="436" y="114" textAnchor="middle" fill="#2C555B" fontSize="9" fontWeight="700">副部回归主调 I</text>
      <text x="436" y="126" textAnchor="middle" fill="#46696E" fontSize="7.8">调性矛盾和解</text>

      <text x="496" y="116" textAnchor="middle" fill="#8B5A2B" fontSize="8">升华收束</text>

      {/* Bottom tonal roadmap bar */}
      <rect x="22" y="184" width="178" height="22" rx="3" fill="#EFE7D6" />
      <text x="111" y="198" textAnchor="middle" fill="#57483B" fontSize="8.8">
        调性：I → V（制造悬念）
      </text>

      <rect x="204" y="184" width="128" height="22" rx="3" fill="#F8ECEB" />
      <text x="268" y="198" textAnchor="middle" fill="#8B2624" fontSize="8.8" fontWeight="600">
        调性游移不定（风暴）
      </text>

      <rect x="336" y="184" width="184" height="22" rx="3" fill="#E6EFEF" />
      <text x="428" y="198" textAnchor="middle" fill="#2C555B" fontSize="8.8" fontWeight="600">
        全员回归主调 I（圆满落定）
      </text>
    </svg>
  );
}

function GuqinHarmonicsSvg() {
  const leftEnd = 62; // 龙龈 (left bridge)
  const rightEnd = 478; // 岳山 (right bridge)
  const span = rightEnd - leftEnd; // 416px

  // Authentic 13 Hui ratios measured from right bridge (岳山) going left (1徽 closest to 岳山, 13徽 closest to 龙龈)
  const huiRatios = [
    { num: '一', ratio: 1 / 8 },
    { num: '二', ratio: 1 / 6 },
    { num: '三', ratio: 1 / 5 },
    { num: '四', ratio: 1 / 4 },
    { num: '五', ratio: 1 / 3 },
    { num: '六', ratio: 2 / 5 },
    { num: '七', ratio: 1 / 2 },
    { num: '八', ratio: 3 / 5 },
    { num: '九', ratio: 2 / 3 },
    { num: '十', ratio: 3 / 4 },
    { num: '十一', ratio: 4 / 5 },
    { num: '十二', ratio: 5 / 6 },
    { num: '十三', ratio: 7 / 8 },
  ];

  const stringYs = [54, 65, 76, 87, 98, 109, 120];
  const hui7X = rightEnd - span * 0.5;

  return (
    <svg
      viewBox="0 0 540 220"
      className="w-full h-auto block"
      role="img"
      aria-label="古琴七弦十三徽与散音按音泛音示意图"
    >
      {/* Antique Guqin body silhouette */}
      <path
        d="M 42 44 L 494 36 C 504 36, 510 46, 510 86 C 510 126, 504 136, 494 136 L 42 128 C 34 128, 30 116, 30 86 C 30 56, 34 44, 42 44 Z"
        fill="#E9DEC7"
        stroke="#7A6246"
        strokeWidth="1.5"
      />
      {/* 龙龈 & 岳山 bridges */}
      <rect x={leftEnd - 3} y="47" width="5" height="79" rx="1.5" fill="#57483B" />
      <rect x={rightEnd - 2} y="42" width="6" height="88" rx="1.5" fill="#57483B" />
      <text x={leftEnd - 22} y="90" textAnchor="middle" fill="#57483B" fontSize="8.5" fontWeight="600">龙龈</text>
      <text x={rightEnd + 18} y="90" textAnchor="middle" fill="#57483B" fontSize="8.5" fontWeight="600">岳山</text>

      {/* 13 Hui inlay dots */}
      {huiRatios.map((h) => {
        const x = rightEnd - span * h.ratio;
        const isSeventh = h.num === '七';
        const showLabel = ['一', '四', '五', '七', '九', '十', '十三'].includes(h.num);
        return (
          <g key={h.num}>
            <circle
              cx={x}
              cy="45"
              r={isSeventh ? 3.5 : 2.2}
              fill={isSeventh ? '#B68B3A' : '#FAF6EE'}
              stroke="#57483B"
              strokeWidth="0.9"
            />
            {showLabel && (
              <text
                x={x}
                y="26"
                textAnchor="middle"
                fill={isSeventh ? '#8B2624' : '#7A6A58'}
                fontSize={isSeventh ? '9.5' : '8'}
                fontWeight={isSeventh ? '700' : '500'}
              >
                {h.num}徽
              </text>
            )}
          </g>
        );
      })}

      {/* 7 Strings */}
      {stringYs.map((y, idx) => (
        <g key={idx}>
          <line
            x1={leftEnd}
            y1={y}
            x2={rightEnd}
            y2={y}
            stroke={idx === 0 ? '#2C555B' : idx === 3 ? '#8B2624' : idx === 6 ? '#B68B3A' : '#6E5A44'}
            strokeWidth={2.0 - idx * 0.16}
            opacity={idx === 0 || idx === 3 || idx === 6 ? 0.95 : 0.5}
          />
          <text x={rightEnd + 12} y={y + 3} fill="#8C7A65" fontSize="7" opacity="0">
            {idx + 1}
          </text>
        </g>
      ))}

      {/* Harmonic standing wave (泛音) on String 1 with node at 7徽 */}
      <path
        d={`M ${leftEnd} 54 Q ${(leftEnd + hui7X) / 2} 41, ${hui7X} 54 Q ${(hui7X + rightEnd) / 2} 67, ${rightEnd} 54`}
        fill="none"
        stroke="#2C555B"
        strokeWidth="1.5"
        strokeDasharray="3 2"
      />
      <circle cx={hui7X} cy="54" r="4.2" fill="#2C555B" stroke="#FAF6EE" strokeWidth="1.3" />
      <text x={hui7X + 34} y="51" fill="#2C555B" fontSize="8.5" fontWeight="700">
        泛音节点 (1/2)
      </text>

      {/* Stopped sliding vibration (按音) on String 4 */}
      <circle cx={rightEnd - span * 0.62} cy="87" r="4.5" fill="#8B2624" stroke="#FAF6EE" strokeWidth="1.3" />
      <path
        d={`M ${rightEnd - span * 0.68} 87 C ${rightEnd - span * 0.65} 80, ${rightEnd - span * 0.59} 94, ${rightEnd - span * 0.56} 87`}
        fill="none"
        stroke="#8B2624"
        strokeWidth="1.4"
      />
      <text x={rightEnd - span * 0.62 + 48} y="84" fill="#8B2624" fontSize="8.5" fontWeight="700">
        按音滑韵 (吟猱绰注)
      </text>

      {/* Open string vibration (散音) on String 7 */}
      <path
        d={`M ${leftEnd} 120 Q ${hui7X} 134, ${rightEnd} 120`}
        fill="none"
        stroke="#B68B3A"
        strokeWidth="1.5"
        strokeDasharray="3 2"
      />
      <text x={hui7X} y="135" textAnchor="middle" fill="#8B5A2B" fontSize="8.5" fontWeight="700">
        散音 · 空弦全长共振
      </text>

      {/* Three acoustic summary cards */}
      <g transform="translate(24, 154)">
        <rect x="0" y="0" width="154" height="52" rx="4" fill="#E6EFEF" stroke="#2C555B" strokeWidth="1" />
        <text x="12" y="18" fill="#2C555B" fontSize="10" fontWeight="700">泛音 · 天音</text>
        <text x="12" y="33" fill="#3C585C" fontSize="8.5">左手轻点徽位即离</text>
        <text x="12" y="45" fill="#3C585C" fontSize="8.5">清越空灵如星辰玉磬</text>

        <rect x="169" y="0" width="154" height="52" rx="4" fill="#F8ECEB" stroke="#8B2624" strokeWidth="1" />
        <text x="181" y="18" fill="#8B2624" fontSize="10" fontWeight="700">按音 · 人音</text>
        <text x="181" y="33" fill="#6E3B39" fontSize="8.5">左手按实并滑揉走手</text>
        <text x="181" y="45" fill="#6E3B39" fontSize="8.5">如人语吟唱，韵味无穷</text>

        <rect x="338" y="0" width="154" height="52" rx="4" fill="#FBF5E6" stroke="#B68B3A" strokeWidth="1" />
        <text x="350" y="18" fill="#8B5A2B" fontSize="10" fontWeight="700">散音 · 地音</text>
        <text x="350" y="33" fill="#6B532B" fontSize="8.5">右手直弹空弦不按</text>
        <text x="350" y="45" fill="#6B532B" fontSize="8.5">深沉松透，稳如大地</text>
      </g>
    </svg>
  );
}

function RagaTalaCycleSvg() {
  const notes = ['Sa', 'Re', 'Ga', 'Ma', 'Pa', 'Dha', 'Ni', "Sa'"];
  const wheelCx = 408;
  const wheelCy = 114;
  const wheelR = 62;

  const beats = Array.from({ length: 16 }, (_, i) => {
    const beatNum = i + 1;
    const angleDeg = -90 + i * (360 / 16);
    const rad = (angleDeg * Math.PI) / 180;
    return {
      beatNum,
      x: wheelCx + wheelR * Math.cos(rad),
      y: wheelCy + wheelR * Math.sin(rad),
      lx: wheelCx + (wheelR + 15) * Math.cos(rad),
      ly: wheelCy + (wheelR + 15) * Math.sin(rad),
      isSam: beatNum === 1,
      isTali: beatNum === 5 || beatNum === 13,
      isKhali: beatNum === 9,
    };
  });

  return (
    <svg
      viewBox="0 0 540 218"
      className="w-full h-auto block"
      role="img"
      aria-label="印度拉格上下行音阶与塔拉十六拍循环图"
    >
      {/* Left: Raga staircase */}
      <text x="132" y="20" textAnchor="middle" fill="#231B15" fontSize="11.5" fontWeight="600">
        拉格 (Raga) · 上下行旋律路径
      </text>
      <text x="132" y="34" textAnchor="middle" fill="#7A6A58" fontSize="8.5">
        附微音程滑音 (Meend) 与核心主音 (Vadi)
      </text>

      {/* Ascending steps (Arohana) */}
      {notes.map((n, idx) => {
        const x = 34 + idx * 28;
        const y = 166 - idx * 16;
        const isVadi = n === 'Ga';
        return (
          <g key={n}>
            {idx < notes.length - 1 && (
              <path
                d={`M ${x + 7} ${y - 2} Q ${x + 15} ${y - 16}, ${x + 22} ${y - 14}`}
                fill="none"
                stroke="#2C555B"
                strokeWidth="1.5"
              />
            )}
            <circle
              cx={x}
              cy={y}
              r={isVadi ? 9.5 : 7.5}
              fill={isVadi ? '#8B2624' : '#2C555B'}
              stroke="#FAF6EE"
              strokeWidth="1.5"
            />
            <text x={x} y={y + 3} textAnchor="middle" fill="#FAF6EE" fontSize="8" fontWeight="600">
              {n}
            </text>
            {isVadi && (
              <text x={x} y={y + 20} textAnchor="middle" fill="#8B2624" fontSize="8" fontWeight="700">
                Vadi 核心音
              </text>
            )}
          </g>
        );
      })}

      {/* Descending curved return (Avarohana) */}
      <path
        d="M 230 62 C 236 112, 178 164, 52 175"
        fill="none"
        stroke="#B68B3A"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <polygon points="48,175 57,171 56,179" fill="#B68B3A" />
      <text x="192" y="156" fill="#8B5A2B" fontSize="8.5" fontWeight="600">
        Avarohana 下行
      </text>
      <text x="64" y="76" fill="#2C555B" fontSize="8.5" fontWeight="600">
        Arohana 上行 ↗
      </text>
      <text x="132" y="204" textAnchor="middle" fill="#7A6A58" fontSize="8.5">
        上行与下行可省略不同音阶，塑造独特风情
      </text>

      {/* Center divider */}
      <line x1="274" y1="22" x2="274" y2="198" stroke="#D8CBB3" strokeWidth="1" />

      {/* Right: Teental 16-beat Tala Wheel */}
      <text x={wheelCx} y="20" textAnchor="middle" fill="#231B15" fontSize="11.5" fontWeight="600">
        塔拉 (Teental) · 16 拍节奏圆环
      </text>
      <text x={wheelCx} y="34" textAnchor="middle" fill="#7A6A58" fontSize="8.5">
        4 + 4 + 4 + 4 拍循环运转
      </text>

      <circle cx={wheelCx} cy={wheelCy} r={wheelR} fill="#FAF6EE" stroke="#D8CBB3" strokeWidth="1.5" />

      {/* Quadrant axes */}
      <line x1={wheelCx} y1={wheelCy - wheelR} x2={wheelCx} y2={wheelCy + wheelR} stroke="#E2D6C0" strokeWidth="0.8" strokeDasharray="2 3" />
      <line x1={wheelCx - wheelR} y1={wheelCy} x2={wheelCx + wheelR} y2={wheelCy} stroke="#E2D6C0" strokeWidth="0.8" strokeDasharray="2 3" />

      {/* Beat dots */}
      {beats.map((b) => (
        <g key={b.beatNum}>
          <circle
            cx={b.x}
            cy={b.y}
            r={b.isSam ? 6 : b.isTali || b.isKhali ? 4.5 : 2.6}
            fill={
              b.isSam
                ? '#8B2624'
                : b.isTali
                  ? '#B68B3A'
                  : b.isKhali
                    ? '#FAF6EE'
                    : '#7A6A58'
            }
            stroke={b.isKhali ? '#2C555B' : '#FAF6EE'}
            strokeWidth={b.isKhali ? 2 : 1.2}
          />
          {(b.isSam || b.isTali || b.isKhali) && (
            <text
              x={b.lx}
              y={b.ly + 3}
              textAnchor="middle"
              fill={b.isSam ? '#8B2624' : b.isKhali ? '#2C555B' : '#8B5A2B'}
              fontSize="8.5"
              fontWeight="700"
            >
              {b.beatNum}
            </text>
          )}
        </g>
      ))}

      {/* Center text */}
      <text x={wheelCx} y={wheelCy - 5} textAnchor="middle" fill="#8B2624" fontSize="9.5" fontWeight="700">
        Sam (第1拍)
      </text>
      <text x={wheelCx} y={wheelCy + 9} textAnchor="middle" fill="#57483B" fontSize="8">
        即兴必归此点
      </text>

      {/* Callouts around wheel */}
      <text x={wheelCx + 58} y="54" fill="#8B2624" fontSize="8" fontWeight="600">★ 重拍 (拍掌)</text>
      <text x={wheelCx + 52} y="196" textAnchor="middle" fill="#2C555B" fontSize="8" fontWeight="600">
        ○ 第9拍 Khali (空拍挥手)
      </text>
      <text x={wheelCx - 72} y="204" fill="#8B5A2B" fontSize="8">
        ● 5/13 拍 Tali (拍掌)
      </text>
    </svg>
  );
}

function WholeToneScaleSvg() {
  const cx = 148;
  const cy = 112;
  const r = 68;
  const notes = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];

  const pts = notes.map((n, i) => {
    const angle = ((-90 + i * 30) * Math.PI) / 180;
    return {
      note: n,
      isWhole: i % 2 === 0,
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      lx: cx + (r + 17) * Math.cos(angle),
      ly: cy + (r + 17) * Math.sin(angle),
    };
  });

  const hexPoints = pts
    .filter((p) => p.isWhole)
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');

  return (
    <svg
      viewBox="0 0 540 218"
      className="w-full h-auto block"
      role="img"
      aria-label="全音阶六边形对称圆环与无导音漂浮感原理图"
    >
      <text x={cx} y="19" textAnchor="middle" fill="#231B15" fontSize="11.5" fontWeight="600">
        全音阶对称圆环 (6 × 全音)
      </text>

      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#D8CBB3" strokeWidth="1.2" strokeDasharray="3 3" />
      <polygon points={hexPoints} fill="#2C555B" fillOpacity="0.12" stroke="#2C555B" strokeWidth="2" />

      {pts.map((p) => (
        <g key={p.note}>
          <circle
            cx={p.x}
            cy={p.y}
            r={p.isWhole ? 4.8 : 2.3}
            fill={p.isWhole ? '#2C555B' : '#D5C7AE'}
            stroke="#FAF6EE"
            strokeWidth={p.isWhole ? 1.5 : 0.6}
          />
          <text
            x={p.lx}
            y={p.ly + 3}
            textAnchor="middle"
            fill={p.isWhole ? '#231B15' : '#A69680'}
            fontSize={p.isWhole ? '9' : '7.5'}
            fontWeight={p.isWhole ? '700' : '400'}
          >
            {p.note}
          </text>
        </g>
      ))}

      <text x={cx} y={cy - 4} textAnchor="middle" fill="#2C555B" fontSize="10" fontWeight="700">
        正六边形对称
      </text>
      <text x={cx} y={cy + 10} textAnchor="middle" fill="#57483B" fontSize="8.5">
        任一音皆等价 · 无主音
      </text>

      {/* Right comparison cards */}
      <g transform="translate(274, 24)">
        {/* Major scale contrast */}
        <rect x="0" y="0" width="244" height="78" rx="5" fill="#FAF6EE" stroke="#D8CBB3" strokeWidth="1" />
        <text x="14" y="19" fill="#8B2624" fontSize="10" fontWeight="700">
          对照：传统大调音阶（不对称 → 有引力）
        </text>
        <text x="14" y="36" fill="#57483B" fontSize="9">
          C — 全 — D — 全 — E ◡ F — 全 — G — 全 — A — 全 — B ◡ C
        </text>
        <rect x="14" y="46" width="216" height="22" rx="3" fill="#F8ECEB" />
        <text x="122" y="60" textAnchor="middle" fill="#8B2624" fontSize="8.5" fontWeight="600">
          第 7 音 (B) 仅距主音半音 → 强烈拉向“回家”
        </text>

        {/* Whole-tone character */}
        <rect x="0" y="92" width="244" height="82" rx="5" fill="#E6EFEF" stroke="#2C555B" strokeWidth="1" />
        <text x="14" y="111" fill="#2C555B" fontSize="10" fontWeight="700">
          全音阶（完全等距 → 失重漂浮）
        </text>
        <text x="14" y="128" fill="#231B15" fontSize="9" fontWeight="600">
          C — 全 — D — 全 — E — 全 — F♯ — 全 — G♯ — 全 — A♯
        </text>
        {/* Wavy water shimmer */}
        <path
          d="M 14 146 Q 44 139, 74 146 T 134 146 T 194 146 T 230 146"
          fill="none"
          stroke="#2C555B"
          strokeWidth="1.4"
          opacity="0.7"
        />
        <text x="14" y="164" fill="#32555A" fontSize="8.5">
          无导音、无五度属主引力 → 雾气、水影与梦境悬停感
        </text>
      </g>
    </svg>
  );
}

function TwelveToneRowSvg() {
  // Valid 12-tone row containing every pitch class 0..11 exactly once
  const prime = [6, 7, 11, 8, 9, 4, 5, 2, 1, 3, 10, 0];
  const inversion = prime.map((p) => 11 - p);

  const leftX = 56;
  const colW = 39;
  const topY = 38;
  const rowH = 11.5;
  const midY = topY + 5.5 * rowH;

  const toX = (idx: number) => leftX + idx * colW;
  const toY = (pitch: number) => topY + (11 - pitch) * rowH;

  const primePath = prime
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(p).toFixed(1)}`)
    .join(' ');
  const invPath = inversion
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(p).toFixed(1)}`)
    .join(' ');

  return (
    <svg
      viewBox="0 0 540 218"
      className="w-full h-auto block"
      role="img"
      aria-label="十二音序列原型倒影逆行轮廓折线图"
    >
      <text x="270" y="19" textAnchor="middle" fill="#231B15" fontSize="11.5" fontWeight="600">
        十二音音列几何变换：12 个半音绝对平等，各现一次
      </text>

      {/* Grid background */}
      {Array.from({ length: 12 }, (_, r) => (
        <line
          key={`r-${r}`}
          x1={leftX - 10}
          y1={topY + r * rowH}
          x2={leftX + 11 * colW + 10}
          y2={topY + r * rowH}
          stroke="#E9E0CE"
          strokeWidth="0.7"
        />
      ))}
      {Array.from({ length: 12 }, (_, c) => (
        <g key={`c-${c}`}>
          <line
            x1={toX(c)}
            y1={topY - 4}
            x2={toX(c)}
            y2={topY + 11 * rowH + 4}
            stroke="#ECE4D4"
            strokeWidth="0.7"
          />
          <text x={toX(c)} y={topY + 11 * rowH + 17} textAnchor="middle" fill="#8C7A65" fontSize="8">
            #{c + 1}
          </text>
        </g>
      ))}

      {/* Mirror axis */}
      <line
        x1={leftX - 14}
        y1={midY}
        x2={leftX + 11 * colW + 14}
        y2={midY}
        stroke="#B68B3A"
        strokeWidth="1.2"
        strokeDasharray="4 3"
      />
      <text x="16" y={midY + 3} fill="#8B5A2B" fontSize="8" fontWeight="600">镜像轴</text>

      {/* Inversion line (Verdigris dashed) */}
      <path d={invPath} fill="none" stroke="#2C555B" strokeWidth="1.8" strokeDasharray="4 2.5" />
      {inversion.map((p, i) => (
        <circle key={`i-${i}`} cx={toX(i)} cy={toY(p)} r="3" fill="#FAF6EE" stroke="#2C555B" strokeWidth="1.4" />
      ))}

      {/* Prime line (Cinnabar solid) */}
      <path d={primePath} fill="none" stroke="#8B2624" strokeWidth="2.1" />
      {prime.map((p, i) => (
        <circle key={`p-${i}`} cx={toX(i)} cy={toY(p)} r="3.6" fill="#8B2624" stroke="#FAF6EE" strokeWidth="1.2" />
      ))}

      {/* Direction arrows & legend at bottom */}
      <g transform="translate(46, 198)">
        <line x1="0" y1="-3" x2="22" y2="-3" stroke="#8B2624" strokeWidth="2.2" />
        <polygon points="24,-3 18,-6 18,0" fill="#8B2624" />
        <text x="30" y="0" fill="#231B15" fontSize="8.8" fontWeight="600">原型 P₀ (左→右)</text>

        <line x1="146" y1="-3" x2="168" y2="-3" stroke="#2C555B" strokeWidth="1.8" strokeDasharray="4 2" />
        <text x="174" y="0" fill="#2C555B" fontSize="8.8" fontWeight="600">倒影 I₀ (上下翻转)</text>

        <line x1="306" y1="-3" x2="328" y2="-3" stroke="#B68B3A" strokeWidth="2" />
        <polygon points="304,-3 310,-6 310,0" fill="#B68B3A" />
        <text x="334" y="0" fill="#8B5A2B" fontSize="8.8" fontWeight="600">逆行 R₀ (右←左倒读)</text>
      </g>
    </svg>
  );
}

function JazzIiVISvg() {
  // Mini 1-octave keyboard at top
  const kbX = 148;
  const kbY = 24;
  const whiteW = 30;
  const whiteH = 66;
  const whiteLabels = ['C', 'D', 'E', 'F', 'G', 'A', 'B', "C'"];
  const blackKeys = [
    { offset: 0.68, label: 'D♭', isBlue: false },
    { offset: 1.68, label: '♭3', isBlue: true },
    { offset: 3.68, label: '♭5', isBlue: true },
    { offset: 4.68, label: 'A♭', isBlue: false },
    { offset: 5.68, label: '♭7', isBlue: true },
  ];

  return (
    <svg
      viewBox="0 0 540 218"
      className="w-full h-auto block"
      role="img"
      aria-label="布鲁斯蓝调音与爵士二五一和声张力流动图"
    >
      <text x="270" y="16" textAnchor="middle" fill="#231B15" fontSize="11" fontWeight="600">
        蓝调音 (Blue Notes: ♭3 · ♭5 · ♭7) 与爵士 ii⁷ → V⁷ → Iᵐᵃʲ⁷ 声部导进
      </text>

      {/* Left/Right keyboard annotations */}
      <text x="78" y="54" textAnchor="middle" fill="#8B2624" fontSize="9.5" fontWeight="700">
        三大蓝调音
      </text>
      <text x="78" y="68" textAnchor="middle" fill="#7A6A58" fontSize="8.2">
        将三/五/七音微降
      </text>
      <text x="78" y="80" textAnchor="middle" fill="#7A6A58" fontSize="8.2">
        制造忧郁人声张力
      </text>

      {/* White keys */}
      {whiteLabels.map((lbl, i) => (
        <g key={`${lbl}-${i}`}>
          <rect
            x={kbX + i * whiteW}
            y={kbY}
            width={whiteW}
            height={whiteH}
            fill="#FAF6EE"
            stroke="#9C8B74"
            strokeWidth="1"
          />
          <text
            x={kbX + i * whiteW + whiteW / 2}
            y={kbY + whiteH - 6}
            textAnchor="middle"
            fill="#7A6A58"
            fontSize="8.5"
          >
            {lbl}
          </text>
        </g>
      ))}

      {/* Black keys */}
      {blackKeys.map((bk) => {
        const x = kbX + bk.offset * whiteW;
        return (
          <g key={bk.label}>
            <rect
              x={x}
              y={kbY}
              width="19"
              height="40"
              rx="1.5"
              fill={bk.isBlue ? '#8B2624' : '#3A3028'}
            />
            {bk.isBlue && (
              <text x={x + 9.5} y={kbY + 31} textAnchor="middle" fill="#FAF6EE" fontSize="8.5" fontWeight="700">
                {bk.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Right keyboard note */}
      <text x="462" y="54" textAnchor="middle" fill="#2C555B" fontSize="9.2" fontWeight="600">
        摇摆 (Swing)
      </text>
      <text x="462" y="68" textAnchor="middle" fill="#7A6A58" fontSize="8.2">
        八分音符呈 2:1 弹性
      </text>
      <text x="462" y="80" textAnchor="middle" fill="#7A6A58" fontSize="8.2">
        轻盈跃动的律动脉搏
      </text>

      {/* Divider */}
      <line x1="28" y1="104" x2="512" y2="104" stroke="#E2D6C0" strokeWidth="1" />

      {/* Bottom ii7 -> V7 -> Imaj7 Chord Flow */}
      {/* Chord 1: Dm7 */}
      <rect x="28" y="118" width="134" height="74" rx="5" fill="#FAF6EE" stroke="#2C555B" strokeWidth="1.2" />
      <text x="95" y="137" textAnchor="middle" fill="#2C555B" fontSize="12" fontWeight="700">Dm7 (ii⁷)</text>
      <text x="95" y="156" textAnchor="middle" fill="#231B15" fontSize="9.5" fontWeight="600">D · F · A · C</text>
      <text x="95" y="175" textAnchor="middle" fill="#57483B" fontSize="8.5">下属铺垫 · 积蓄动能</text>

      {/* Arrow 1 -> 2 */}
      <path d="M 164 150 L 198 150" stroke="#8B2624" strokeWidth="1.6" />
      <polygon points="201,150 194,146 194,154" fill="#8B2624" />
      <text x="182" y="142" textAnchor="middle" fill="#8B2624" fontSize="8" fontWeight="600">C→B</text>
      <text x="182" y="164" textAnchor="middle" fill="#7A6A58" fontSize="7.5">半音下行</text>

      {/* Chord 2: G7 */}
      <rect x="203" y="118" width="134" height="74" rx="5" fill="#F8ECEB" stroke="#8B2624" strokeWidth="1.5" />
      <text x="270" y="137" textAnchor="middle" fill="#8B2624" fontSize="12" fontWeight="700">G7 (V⁷)</text>
      <text x="270" y="156" textAnchor="middle" fill="#231B15" fontSize="9.5" fontWeight="600">G · B · D · F</text>
      <text x="270" y="175" textAnchor="middle" fill="#8B2624" fontSize="8.5" fontWeight="600">B↔F 三全音强烈张力</text>

      {/* Arrow 2 -> 3 */}
      <path d="M 339 150 L 373 150" stroke="#2C555B" strokeWidth="1.6" />
      <polygon points="376,150 369,146 369,154" fill="#2C555B" />
      <text x="357" y="142" textAnchor="middle" fill="#2C555B" fontSize="8" fontWeight="600">F→E</text>
      <text x="357" y="164" textAnchor="middle" fill="#7A6A58" fontSize="7.5">平滑解决</text>

      {/* Chord 3: Cmaj7 */}
      <rect x="378" y="118" width="134" height="74" rx="5" fill="#FBF5E6" stroke="#B68B3A" strokeWidth="1.4" />
      <text x="445" y="137" textAnchor="middle" fill="#8B5A2B" fontSize="12" fontWeight="700">Cmaj7 (Iᵐᵃʲ⁷)</text>
      <text x="445" y="156" textAnchor="middle" fill="#231B15" fontSize="9.5" fontWeight="600">C · E · G · B</text>
      <text x="445" y="175" textAnchor="middle" fill="#6B532B" fontSize="8.5">七度余韵 · 丝绒般归宿</text>

      <text x="270" y="210" textAnchor="middle" fill="#7A6A58" fontSize="8.5">
        七音→三音的半音导进（Guide Tones）是现代爵士流淌感的核心秘密
      </text>
    </svg>
  );
}

function MinimalistPhasingSvg() {
  // 8-pulse repeating motif (1 = accented beat, 0 = soft pulse)
  const motif = [1, 1, 0, 1, 0, 1, 1, 0];
  const baseX = 112;
  const stepW = 24;

  const renderRow = (
    y: number,
    stageTitle: string,
    stageSub: string,
    shiftPx: number,
    highlightResultant: boolean
  ) => {
    const pulses = [...motif, ...motif]; // 16 pulses
    return (
      <g>
        <text x="20" y={y + 15} fill="#231B15" fontSize="9.5" fontWeight="700">
          {stageTitle}
        </text>
        <text x="20" y={y + 29} fill="#7A6A58" fontSize="8">
          {stageSub}
        </text>

        <rect x={baseX - 6} y={y - 4} width="406" height="44" rx="4" fill="#FAF6EE" stroke="#E2D6C0" />

        {/* Voice A (steady verdigris) */}
        {pulses.map((amp, i) => {
          const x = baseX + i * stepW;
          return (
            <rect
              key={`a-${i}`}
              x={x}
              y={amp ? y + 2 : y + 9}
              width="9"
              height={amp ? 14 : 7}
              rx="2"
              fill={amp ? '#2C555B' : '#B9CECE'}
            />
          );
        })}

        {/* Voice B (shifting gold/cinnabar) */}
        {pulses.map((amp, i) => {
          const x = baseX + i * stepW + shiftPx;
          if (x > baseX + 388) return null;
          return (
            <rect
              key={`b-${i}`}
              x={x}
              y={amp ? y + 20 : y + 27}
              width="9"
              height={amp ? 14 : 7}
              rx="2"
              fill={amp ? '#B68B3A' : '#E3D2AE'}
            />
          );
        })}

        {/* Emergent resultant accents when locked +1 step out of phase */}
        {highlightResultant &&
          pulses.map((amp, i) => {
            const shiftedIdx = (i - 1 + pulses.length) % pulses.length;
            const bothActive = amp === 1 && pulses[shiftedIdx] === 1;
            if (!bothActive) return null;
            const cx = baseX + i * stepW + 4.5;
            return (
              <polygon
                key={`res-${i}`}
                points={`${cx},${y + 14} ${cx + 4.5},${y + 18.5} ${cx},${y + 23} ${cx - 4.5},${y + 18.5}`}
                fill="#8B2624"
              />
            );
          })}
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 540 218"
      className="w-full h-auto block"
      role="img"
      aria-label="极简主义相位偏移从同步到微错位再到浮现新复合节奏的示意图"
    >
      <text x="270" y="18" textAnchor="middle" fill="#231B15" fontSize="11.5" fontWeight="600">
        相同八拍乐句的双声部相位偏移过程 (Steve Reich · Phasing)
      </text>

      {renderRow(34, '阶段 1 · 同步', '相位差 0°', 0, false)}
      {renderRow(90, '阶段 2 · 微加速', '错开 +1/8 拍', 9, false)}
      {renderRow(146, '阶段 3 · 错拍锁定', '错开整 1 步', 24, true)}

      {/* Legend */}
      <g transform="translate(110, 206)">
        <rect x="0" y="-7" width="10" height="8" rx="1.5" fill="#2C555B" />
        <text x="14" y="0" fill="#57483B" fontSize="8.5">声部 A（恒速）</text>

        <rect x="104" y="-7" width="10" height="8" rx="1.5" fill="#B68B3A" />
        <text x="118" y="0" fill="#57483B" fontSize="8.5">声部 B（极缓加速偏移）</text>

        <polygon points="244,-7 248.5,-3 244,1 239.5,-3" fill="#8B2624" />
        <text x="254" y="0" fill="#8B2624" fontSize="8.5" fontWeight="600">浮现全新复合旋律焦点</text>
      </g>
    </svg>
  );
}

export const TheoryDiagram: React.FC<TheoryDiagramProps> = ({ diagramId, className = '' }) => {
  const meta = DIAGRAM_META[diagramId];

  const renderSvg = () => {
    switch (diagramId) {
      case 'tuning-comparison':
        return <TuningComparisonSvg />;
      case 'pentatonic-modes':
        return <PentatonicModesSvg />;
      case 'fugue-voices':
        return <FugueVoicesSvg />;
      case 'sonata-form':
        return <SonataFormSvg />;
      case 'guqin-harmonics':
        return <GuqinHarmonicsSvg />;
      case 'raga-tala-cycle':
        return <RagaTalaCycleSvg />;
      case 'whole-tone-scale':
        return <WholeToneScaleSvg />;
      case 'twelve-tone-row':
        return <TwelveToneRowSvg />;
      case 'jazz-ii-v-i':
        return <JazzIiVISvg />;
      case 'minimalist-phasing':
        return <MinimalistPhasingSvg />;
    }
  };

  return (
    <figure
      className={`relative rounded-lg border border-[#D8CBB3] bg-[#FAF6EE] p-3.5 shadow-[inset_0_0_0_1px_rgba(250,246,238,0.8)] ${className}`}
    >
      {/* Subtle antique corner ticks */}
      <span className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-[#B68B3A]/60" />
      <span className="pointer-events-none absolute top-1.5 right-1.5 h-2.5 w-2.5 border-t border-r border-[#B68B3A]/60" />
      <span className="pointer-events-none absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b border-l border-[#B68B3A]/60" />
      <span className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b border-r border-[#B68B3A]/60" />

      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5DAC5] pb-1.5">
        <div className="flex items-center gap-2">
          <span className="rounded bg-[#2C555B] px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#FAF6EE]">
            {meta.plateNo}
          </span>
          <span className="font-serif text-xs font-semibold text-[#231B15] [font-family:'Noto_Serif_SC','Songti_SC',serif]">
            {meta.title}
          </span>
        </div>
        <span className="text-[10.5px] italic text-[#7A6A58] [font-family:'Cormorant_Garamond',Georgia,serif]">
          {meta.titleEn}
        </span>
      </div>

      <div className="overflow-x-auto rounded bg-[#F5EFE2]/70 px-1 py-1.5">{renderSvg()}</div>

      <figcaption className="mt-2 text-[11.5px] leading-relaxed text-[#57483B]">
        {meta.caption}
      </figcaption>
    </figure>
  );
};
