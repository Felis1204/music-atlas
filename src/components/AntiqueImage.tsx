import { useId, useState } from 'react';
import rawManifest from '../data/media-manifest.json';
import type { Cluster, MediaManifest } from '../types/music';

export type AntiqueMotif = Cluster['fallbackMotif'];

export interface AntiqueImageProps {
  mediaKey?: string;
  fallbackMotif?: AntiqueMotif;
  alt: string;
  className?: string;
  aspectClass?: string;
  compact?: boolean;
}

const manifest = rawManifest as MediaManifest;

const MOTIF_META: Record<AntiqueMotif, { latin: string; zh: string }> = {
  guqin: { latin: 'PLATE I · GUQIN', zh: '七弦古琴版画' },
  lyre: { latin: 'PLATE II · LYRA', zh: '古典里拉版画' },
  organ: { latin: 'PLATE III · ORGANUM', zh: '圣殿管风琴版画' },
  violin: { latin: 'PLATE IV · VIOLINO', zh: '弓弦提琴版画' },
  piano: { latin: 'PLATE V · PIANOFORTE', zh: '键盘钢琴版画' },
  baton: { latin: 'PLATE VI · SYMPHONIA', zh: '管弦乐谱版画' },
  brass: { latin: 'PLATE VII · CORNU', zh: '铜管号角版画' },
  lute: { latin: 'PLATE VIII · LUTE & PIPA', zh: '拨弦琵琶版画' },
  drum: { latin: 'PLATE IX · TYMPANUM', zh: '律动钟鼓版画' },
  synth: { latin: 'PLATE X · SONUS', zh: '声波声景版画' },
  scroll: { latin: 'PLATE XI · CODEX', zh: '古谱卷轴版画' },
};

function EngravedMotifSvg({ motif }: { motif: AntiqueMotif }) {
  const stroke = '#5C4A38';
  const accent = '#8B2624';
  const gold = '#B68B3A';

  switch (motif) {
    case 'guqin':
      return (
        <g stroke={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Zhongni-style Guqin silhouette */}
          <path
            d="M42 74 C60 66, 78 65, 90 67 C94 69, 98 69, 102 67 C134 64, 210 64, 258 67 C266 68, 272 72, 274 78 L274 86 C272 92, 266 96, 258 97 C210 100, 134 100, 102 97 C98 95, 94 95, 90 97 C78 99, 60 98, 42 90 Z"
            fill="#F3EBDC"
            strokeWidth="1.5"
          />
          {/* 7 Silk strings */}
          {[73, 76, 79, 82, 85, 88, 91].map((y, idx) => (
            <line
              key={y}
              x1="54"
              y1={y}
              x2="262"
              y2={y}
              stroke={idx === 3 ? gold : '#8B7761'}
              strokeWidth={idx === 3 ? '0.9' : '0.6'}
            />
          ))}
          {/* 13 Hui studs */}
          {[72, 86, 102, 118, 136, 154, 172, 190, 206, 220, 232, 243, 252].map((x, idx) => (
            <circle
              key={x}
              cx={x}
              cy="69.5"
              r={idx === 6 ? '1.8' : '1.15'}
              fill={idx === 6 ? accent : gold}
              stroke="none"
            />
          ))}
          {/* Harmonic waves */}
          <path d="M96 48 Q160 32 224 48" stroke={gold} strokeWidth="0.9" strokeDasharray="3 3" opacity="0.7" />
          <path d="M110 118 Q160 132 210 118" stroke={stroke} strokeWidth="0.8" opacity="0.45" />
        </g>
      );

    case 'lyre':
      return (
        <g stroke={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Curved arms */}
          <path d="M122 108 C100 84, 104 46, 128 36 C135 34, 138 40, 132 45" strokeWidth="2" />
          <path d="M198 108 C220 84, 216 46, 192 36 C185 34, 182 40, 188 45" strokeWidth="2" />
          {/* Crossbar */}
          <line x1="115" y1="48" x2="205" y2="48" strokeWidth="2.2" />
          {/* Soundbox */}
          <path d="M120 105 Q160 95 200 105 Q196 132 160 136 Q124 132 120 105 Z" fill="#F3EBDC" strokeWidth="1.6" />
          <circle cx="160" cy="116" r="8" stroke={gold} strokeWidth="1.1" />
          {/* Strings */}
          {[140, 148, 156, 164, 172, 180].map((x) => (
            <line key={x} x1={x} y1="48" x2={x} y2="112" stroke="#8B7761" strokeWidth="0.75" />
          ))}
          {/* Laurel wreath hints */}
          <path d="M84 118 Q72 82 94 50" stroke={gold} strokeWidth="1" opacity="0.6" strokeDasharray="2 3" />
          <path d="M236 118 Q248 82 226 50" stroke={gold} strokeWidth="1" opacity="0.6" strokeDasharray="2 3" />
        </g>
      );

    case 'organ':
      return (
        <g stroke={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Cathedral arch frame */}
          <path d="M86 134 L86 58 Q160 18 234 58 L234 134 Z" fill="#F3EBDC" strokeWidth="1.4" />
          {/* Stepped organ pipes */}
          {[
            { x: 100, h: 52 },
            { x: 112, h: 64 },
            { x: 124, h: 74 },
            { x: 136, h: 82 },
            { x: 148, h: 90 },
            { x: 160, h: 96 },
            { x: 172, h: 90 },
            { x: 184, h: 82 },
            { x: 196, h: 74 },
            { x: 208, h: 64 },
            { x: 220, h: 52 },
          ].map((pipe) => (
            <g key={pipe.x}>
              <rect
                x={pipe.x - 4}
                y={128 - pipe.h}
                width="8"
                height={pipe.h}
                fill="#FAF6EE"
                stroke={pipe.x === 160 ? accent : stroke}
                strokeWidth="1.1"
              />
              <path d={`M${pipe.x - 4} ${118} L${pipe.x} ${113} L${pipe.x + 4} ${118}`} stroke={gold} strokeWidth="0.9" />
            </g>
          ))}
          <line x1="76" y1="134" x2="244" y2="134" strokeWidth="1.8" />
        </g>
      );

    case 'violin':
      return (
        <g stroke={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Violin silhouette */}
          <path
            d="M160 36 C174 36, 184 48, 180 62 C176 70, 174 75, 182 82 C194 92, 194 120, 178 130 C168 136, 152 136, 142 130 C126 120, 126 92, 138 82 C146 75, 144 70, 140 62 C136 48, 146 36, 160 36 Z"
            fill="#F3EBDC"
            strokeWidth="1.6"
          />
          {/* Neck & scroll */}
          <rect x="156.5" y="18" width="7" height="32" fill="#E9DEC9" strokeWidth="1.1" />
          <circle cx="160" cy="16" r="4" strokeWidth="1.2" />
          {/* f-holes */}
          <path d="M148 84 C144 90, 150 98, 145 104" stroke={accent} strokeWidth="1.3" />
          <path d="M172 84 C176 90, 170 98, 175 104" stroke={accent} strokeWidth="1.3" />
          {/* Bridge & tailpiece */}
          <line x1="152" y1="95" x2="168" y2="95" stroke={gold} strokeWidth="1.4" />
          <path d="M155 110 L165 110 L162 128 L158 128 Z" fill="#5C4A38" stroke="none" opacity="0.8" />
          {/* Diagonal bow */}
          <line x1="88" y1="126" x2="232" y2="40" stroke={gold} strokeWidth="1.5" />
          <line x1="91" y1="129" x2="234" y2="44" stroke="#8B7761" strokeWidth="0.7" />
        </g>
      );

    case 'piano':
      return (
        <g stroke={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Grand piano top wing */}
          <path
            d="M90 120 L90 58 C90 36, 118 28, 148 34 C174 40, 182 62, 208 68 C226 72, 232 88, 228 106 L228 120 Z"
            fill="#F3EBDC"
            strokeWidth="1.6"
          />
          {/* Inner harp ribs */}
          <path d="M104 106 L128 46" stroke={gold} strokeWidth="0.9" opacity="0.8" />
          <path d="M118 106 L154 50" stroke={gold} strokeWidth="0.9" opacity="0.8" />
          <path d="M134 106 L180 68" stroke={gold} strokeWidth="0.9" opacity="0.8" />
          {/* Keyboard bed */}
          <rect x="90" y="114" width="138" height="20" fill="#FAF6EE" strokeWidth="1.3" />
          {Array.from({ length: 13 }).map((_, idx) => (
            <line key={idx} x1={100 + idx * 10} y1="114" x2={100 + idx * 10} y2="134" strokeWidth="0.75" />
          ))}
          {[107, 117, 137, 147, 157, 177, 187, 207, 217].map((x) => (
            <rect key={x} x={x} y="114" width="5.5" height="11" fill="#3B2E24" stroke="none" />
          ))}
        </g>
      );

    case 'baton':
      return (
        <g stroke={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Open orchestral folio */}
          <path d="M74 126 Q116 112 160 124 Q204 112 246 126 L238 56 Q200 46 160 58 Q120 46 82 56 Z" fill="#F3EBDC" strokeWidth="1.4" />
          <line x1="160" y1="58" x2="160" y2="124" strokeWidth="1" opacity="0.6" />
          {/* Staff lines */}
          {[70, 76, 82, 88, 94].map((y) => (
            <g key={y} opacity="0.55">
              <line x1="92" y1={y} x2="148" y2={y + 2} strokeWidth="0.7" />
              <line x1="172" y1={y + 2} x2="228" y2={y} strokeWidth="0.7" />
            </g>
          ))}
          {/* Conducting baton sweep */}
          <line x1="112" y1="114" x2="226" y2="34" stroke={accent} strokeWidth="2.1" />
          <circle cx="110" cy="115" r="4" fill={gold} stroke={stroke} strokeWidth="1" />
          <path d="M188 30 Q218 22 238 44" stroke={gold} strokeWidth="1" strokeDasharray="3 3" />
        </g>
      );

    case 'brass':
      return (
        <g stroke={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Trumpet / Horn tubing */}
          <path d="M74 84 L196 84 C214 84, 230 74, 244 60 L244 108 C230 94, 214 84, 196 84" fill="#F3EBDC" strokeWidth="1.6" />
          <path d="M106 84 L106 102 C106 112, 114 116, 124 116 L186 116 C196 116, 202 108, 202 98 L202 84" strokeWidth="1.5" />
          {/* Three valves */}
          {[138, 152, 166].map((x) => (
            <g key={x}>
              <rect x={x - 3} y="66" width="6" height="44" fill="#FAF6EE" strokeWidth="1.2" />
              <line x1={x - 5} y1="64" x2={x + 5} y2="64" stroke={gold} strokeWidth="1.8" />
            </g>
          ))}
          {/* Mouthpiece */}
          <path d="M64 78 L74 82 L74 86 L64 90 Z" fill={gold} strokeWidth="1" />
          {/* Sound waves */}
          <path d="M254 68 Q266 84 254 100" stroke={accent} strokeWidth="1.2" opacity="0.75" />
          <path d="M264 58 Q280 84 264 110" stroke={gold} strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
        </g>
      );

    case 'lute':
      return (
        <g stroke={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Pear-shaped body (Pipa / Oud / Lute) */}
          <path
            d="M160 54 C180 62, 196 84, 192 108 C189 125, 176 136, 160 136 C144 136, 131 125, 128 108 C124 84, 140 62, 160 54 Z"
            fill="#F3EBDC"
            strokeWidth="1.6"
          />
          {/* Neck & bent pegbox */}
          <path d="M155 56 L156 26 L164 26 L165 56" fill="#E9DEC9" strokeWidth="1.3" />
          <path d="M156 26 L146 18 L154 14 L164 24" fill="#F3EBDC" strokeWidth="1.3" />
          {/* Rosette sound hole */}
          <circle cx="160" cy="96" r="14" stroke={gold} strokeWidth="1.2" />
          <circle cx="160" cy="96" r="8" stroke={accent} strokeWidth="0.9" strokeDasharray="2 2" />
          <circle cx="160" cy="96" r="3" fill={gold} stroke="none" />
          {/* Strings */}
          {[157, 159, 161, 163].map((x) => (
            <line key={x} x1={x} y1="26" x2={x} y2="122" stroke="#8B7761" strokeWidth="0.65" />
          ))}
          <line x1="148" y1="122" x2="172" y2="122" strokeWidth="1.6" />
        </g>
      );

    case 'drum':
      return (
        <g stroke={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Concentric gong / tabla / bronze drum */}
          <circle cx="160" cy="84" r="46" fill="#F3EBDC" strokeWidth="1.7" />
          <circle cx="160" cy="84" r="36" stroke={gold} strokeWidth="1" strokeDasharray="4 3" />
          <circle cx="160" cy="84" r="22" stroke={stroke} strokeWidth="1.2" />
          <circle cx="160" cy="84" r="9" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.3" />
          {/* Radial rhythmic ticks (8-beat / tala cycle) */}
          {Array.from({ length: 8 }).map((_, idx) => {
            const angle = (idx * Math.PI) / 4;
            const x1 = 160 + Math.cos(angle) * 38;
            const y1 = 84 + Math.sin(angle) * 38;
            const x2 = 160 + Math.cos(angle) * 44;
            const y2 = 84 + Math.sin(angle) * 44;
            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={idx === 0 ? accent : stroke}
                strokeWidth={idx === 0 ? '2' : '1.1'}
              />
            );
          })}
          {/* Crossed mallets */}
          <line x1="88" y1="126" x2="128" y2="104" strokeWidth="1.4" />
          <circle cx="129" cy="103" r="3.5" fill={gold} />
          <line x1="232" y1="126" x2="192" y2="104" strokeWidth="1.4" />
          <circle cx="191" cy="103" r="3.5" fill={gold} />
        </g>
      );

    case 'synth':
      return (
        <g stroke={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Oscilloscope panel */}
          <rect x="74" y="42" width="172" height="84" rx="4" fill="#F3EBDC" strokeWidth="1.5" />
          <rect x="86" y="54" width="106" height="60" rx="2" fill="#FAF6EE" stroke="#9E8C76" strokeWidth="1" />
          {/* Grid */}
          <line x1="86" y1="84" x2="192" y2="84" stroke="#D5C8B2" strokeWidth="0.7" />
          <line x1="139" y1="54" x2="139" y2="114" stroke="#D5C8B2" strokeWidth="0.7" />
          {/* Harmonic wave */}
          <path
            d="M88 84 C100 56, 114 56, 126 84 C138 112, 152 112, 164 84 C174 62, 182 62, 190 84"
            stroke={accent}
            strokeWidth="1.8"
          />
          <path
            d="M88 84 C104 68, 122 100, 139 84 C156 68, 174 100, 190 84"
            stroke={gold}
            strokeWidth="1.1"
            strokeDasharray="3 2"
          />
          {/* Knobs */}
          {[64, 84, 104].map((cy) => (
            <g key={cy}>
              <circle cx="218" cy={cy} r="7.5" fill="#FAF6EE" strokeWidth="1.2" />
              <line x1="218" y1={cy} x2="222" y2={cy - 4} stroke={accent} strokeWidth="1.3" />
            </g>
          ))}
        </g>
      );

    case 'scroll':
    default:
      return (
        <g stroke={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Antique manuscript scroll */}
          <rect x="92" y="44" width="136" height="80" fill="#F3EBDC" strokeWidth="1.4" />
          <rect x="82" y="38" width="10" height="92" rx="4" fill="#E9DEC9" strokeWidth="1.4" />
          <rect x="228" y="38" width="10" height="92" rx="4" fill="#E9DEC9" strokeWidth="1.4" />
          {/* Music notation staves & neumes */}
          {[62, 70, 78, 86, 94].map((y) => (
            <line key={y} x1="106" y1={y} x2="214" y2={y} stroke="#9E8C76" strokeWidth="0.75" />
          ))}
          <circle cx="122" cy="78" r="3" fill={stroke} />
          <line x1="125" y1="78" x2="125" y2="60" strokeWidth="1.2" />
          <circle cx="144" cy="70" r="3" fill={stroke} />
          <line x1="147" y1="70" x2="147" y2="54" strokeWidth="1.2" />
          <circle cx="168" cy="86" r="3" fill={gold} stroke={gold} />
          <line x1="171" y1="86" x2="171" y2="66" stroke={gold} strokeWidth="1.2" />
          {/* Cinnabar collector seal */}
          <rect x="192" y="96" width="18" height="18" rx="1.5" stroke={accent} strokeWidth="1.3" fill={accent} fillOpacity="0.1" />
          <path d="M197 101 H205 M201 101 V109 M197 109 H205" stroke={accent} strokeWidth="1.1" />
        </g>
      );
  }
}

export function AntiqueImage({
  mediaKey,
  fallbackMotif = 'scroll',
  alt,
  className = '',
  aspectClass = 'aspect-[16/9]',
  compact = false,
}: AntiqueImageProps) {
  const patternId = useId();
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const entry = mediaKey ? manifest[mediaKey] : undefined;
  const photo = entry?.url && failedUrl !== entry.url ? entry : null;
  const motifInfo = MOTIF_META[fallbackMotif] ?? MOTIF_META.scroll;

  return (
    <figure className={`group overflow-hidden rounded-sm border border-[#D5C8B2] bg-[#FAF6EE] p-1.5 shadow-xs ${className}`}>
      <div className={`relative w-full overflow-hidden border border-[#E2D7C5] bg-[#F2EADA] ${aspectClass}`}>
        {photo ? (
          <a
            href={photo.sourcePage}
            target="_blank"
            rel="noreferrer"
            aria-label={`查看图源：${photo.caption}`}
            className="block h-full w-full focus-visible:outline-offset-[-3px]"
          >
            <img
              key={photo.url}
              src={photo.url}
              alt={photo.caption}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setFailedUrl(photo.url)}
              className="h-full w-full object-contain"
            />
          </a>
        ) : (
          <div className="relative flex h-full w-full items-center justify-center bg-[#F4EDE0]">
            {/* Subtle engraved hatching & double copperplate border */}
            <svg
              viewBox="0 0 320 172"
              className="h-full w-full select-none"
              role="img"
              aria-label={`${alt}的主题版画示意：${motifInfo.zh}`}
            >
              <defs>
                <pattern id={patternId} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#D5C8B2" strokeWidth="0.6" opacity="0.45" />
                </pattern>
              </defs>
              <rect x="0" y="0" width="320" height="172" fill="#F4EDE0" />
              <rect x="8" y="8" width="304" height="156" fill={`url(#${patternId})`} opacity="0.55" />
              <rect x="8" y="8" width="304" height="156" fill="none" stroke="#B6A38A" strokeWidth="1" />
              <rect x="13" y="13" width="294" height="146" fill="#FAF6EE" fillOpacity="0.72" stroke="#D5C8B2" strokeWidth="0.8" />

              {/* Four ornamental corners */}
              {[
                'M13 24 L24 13',
                'M296 13 L307 24',
                'M13 148 L24 159',
                'M296 159 L307 148',
              ].map((d) => (
                <path key={d} d={d} stroke="#B68B3A" strokeWidth="1" opacity="0.7" />
              ))}

              <EngravedMotifSvg motif={fallbackMotif} />

              {/* Bottom plate inscription */}
              <text
                x="160"
                y="153"
                textAnchor="middle"
                fill="#7D6B58"
                fontSize="8"
                letterSpacing="2"
                className="font-display-latin"
              >
                {motifInfo.latin}
              </text>
            </svg>
          </div>
        )}
      </div>

      <figcaption className="mt-1.5 text-xs leading-relaxed text-[#57483B]">
        {photo ? (
          <>
            <span className={compact ? 'sr-only' : 'block font-serif-editorial'}>{photo.caption}</span>
            <a
              href={photo.sourcePage}
              target="_blank"
              rel="noreferrer"
              title={`${photo.caption} · ${photo.credit} · ${photo.license}`}
              className="break-words underline decoration-[#B5A18A] underline-offset-2"
            >
              {compact ? '插图来源' : `${photo.credit} · ${photo.license} · 图源`}
              {compact && <span className="sr-only"> · {photo.credit} · {photo.license}</span>}
            </a>
          </>
        ) : (
          <>
            {entry ? '原图暂不可用 · ' : ''}
            版画示意
            {!compact && ` · ${motifInfo.zh}`}
          </>
        )}
      </figcaption>
    </figure>
  );
}
