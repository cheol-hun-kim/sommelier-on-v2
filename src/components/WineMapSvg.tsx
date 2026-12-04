import React from 'react';
import type { Language, RegionInfo } from '../types/storycellar';

interface WineMapSvgProps {
  regions: RegionInfo[];
  producerCountsByRegion: Record<string, number>;
  selectedRegionId: string | null;
  onSelectRegion?: (regionId: string) => void;
  lang: Language;
  compact?: boolean;
  highlightOnlyId?: string;
}

/**
 * Editorial SVG Wine Map covering Italia, Slovenija (Brda), and France (Champagne)
 * Styled seamlessly with Sommelier On Warm Linen Beige & Dining Dark theme tokens.
 */
export const WineMapSvg: React.FC<WineMapSvgProps> = ({
  regions,
  producerCountsByRegion,
  selectedRegionId,
  onSelectRegion,
  lang,
  compact = false,
  highlightOnlyId,
}) => {
  const visibleRegions = highlightOnlyId
    ? regions.filter((r) => r.id === highlightOnlyId)
    : regions;

  return (
    <div className="relative mx-auto w-full max-w-[440px] select-none">
      <svg
        viewBox="80 45 380 410"
        className={`w-full ${compact ? 'max-h-[240px]' : 'max-h-[420px]'}`}
        role="img"
        aria-label={lang === 'ko' ? '이탈리아·슬로베니아·샹파뉴 와인 맵' : 'Wine Map'}
      >
        {/* France Champagne inset frame */}
        {!highlightOnlyId || highlightOnlyId === 'champagne' ? (
          <g>
            <rect
              x="92"
              y="62"
              width="108"
              height="56"
              rx="8"
              fill="none"
              stroke="var(--text-muted)"
              strokeOpacity="0.32"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <text
              x="102"
              y="77"
              fontSize="9.5"
              fill="var(--text-muted)"
              fontWeight="600"
            >
              {lang === 'ko' ? '프랑스' : 'FRANCE'}
            </text>
          </g>
        ) : null}

        {/* Slovenia Brda subtle region silhouette */}
        <path
          d="M342 96 L388 92 L404 114 L388 134 L350 132 Z"
          fill="var(--bg-tertiary)"
          stroke="var(--text-muted)"
          strokeOpacity="0.25"
          strokeDasharray="2.5 2.5"
          strokeWidth="1"
        />
        <text
          x="362"
          y="124"
          fontSize="7.5"
          letterSpacing="1.6"
          fill="var(--text-muted)"
          opacity="0.7"
        >
          SLOVENIJA
        </text>

        {/* Stylized Italy Peninsula Silhouette */}
        <path
          d="M168 122 L214 110 L262 114 L305 104 L344 108 L352 132 L322 146 L298 164 L310 198 L342 232 L370 272 L402 310 L432 332 L446 352 L434 362 L406 346 L390 364 L394 402 L374 422 L362 406 L364 362 L338 332 L308 292 L276 266 L246 236 L224 202 L198 186 L162 194 L152 168 L160 142 Z"
          fill="var(--bg-tertiary)"
          stroke="var(--border-subtle)"
          strokeWidth="1.2"
        />

        {/* Sicilia */}
        <path
          d="M304 416 L360 412 L352 444 L314 434 Z"
          fill="var(--bg-tertiary)"
          stroke="var(--border-subtle)"
          strokeWidth="1"
        />

        {/* Sardegna */}
        <path
          d="M188 334 L214 330 L220 382 L192 390 L184 362 Z"
          fill="var(--bg-tertiary)"
          stroke="var(--border-subtle)"
          strokeWidth="1.2"
        />

        {/* Subtle Italia label */}
        <text
          x="306"
          y="264"
          fontSize="9"
          letterSpacing="2.4"
          fill="var(--text-muted)"
          opacity="0.6"
          fontWeight="600"
        >
          ITALIA
        </text>

        {/* Interactive Region Pins */}
        {visibleRegions.map((reg) => {
          const count = producerCountsByRegion[reg.id] ?? 0;
          if (count === 0 && !highlightOnlyId) return null;
          const active = selectedRegionId === reg.id || highlightOnlyId === reg.id;
          const label = lang === 'ko' ? reg.nameKo : reg.nameEn;
          const labelOnLeft =
            reg.id === 'piemonte' ||
            reg.id === 'lombardia' ||
            reg.id === 'toscana' ||
            reg.id === 'friuli';
          const labelX = labelOnLeft ? reg.mapX - 14 : reg.mapX + 14;
          const anchor = labelOnLeft ? 'end' : 'start';

          return (
            <g
              key={reg.id}
              onClick={() => onSelectRegion?.(reg.id)}
              className={onSelectRegion ? 'cursor-pointer group' : undefined}
              role={onSelectRegion ? 'button' : undefined}
              tabIndex={onSelectRegion ? 0 : undefined}
            >
              {active && (
                <circle
                  cx={reg.mapX}
                  cy={reg.mapY}
                  r="14"
                  fill="#6B1D2F"
                  fillOpacity="0.2"
                />
              )}
              <circle
                cx={reg.mapX}
                cy={reg.mapY}
                r="9.5"
                fill={active ? '#6B1D2F' : 'var(--bg-secondary)'}
                stroke="#6B1D2F"
                strokeWidth="1.5"
              />
              <text
                x={reg.mapX}
                y={reg.mapY + 3.5}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill={active ? '#FFFFFF' : 'var(--text-primary)'}
              >
                {count}
              </text>
              <text
                x={labelX}
                y={reg.mapY + 3.5}
                textAnchor={anchor}
                fontSize="11"
                fontWeight={active ? '700' : '600'}
                fill={active ? '#6B1D2F' : 'var(--text-primary)'}
                className={active ? 'dark:fill-[#F4B8C6]' : ''}
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
