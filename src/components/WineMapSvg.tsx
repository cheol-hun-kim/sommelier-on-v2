import React from 'react';
import type { Language, RegionInfo } from '../types/storycellar';

interface WineMapSvgProps {
  mapGroup: 'it_si' | 'fr';
  regions: RegionInfo[];
  producerCountsByRegion: Record<string, number>;
  selectedRegionId: string | null;
  onSelectRegion?: (regionId: string) => void;
  lang: Language;
  compact?: boolean;
  highlightOnlyId?: string;
}

/**
 * Dual-Country Editorial SVG Wine Map:
 * - 'it_si': Italia + Slovenija (Brda) (Matching capture 08_손님화면_와인맵.webp)
 * - 'fr': France (Champagne + Loire Valley)
 */
export const WineMapSvg: React.FC<WineMapSvgProps> = ({
  mapGroup,
  regions,
  producerCountsByRegion,
  selectedRegionId,
  onSelectRegion,
  lang,
  compact = false,
  highlightOnlyId,
}) => {
  const groupRegions = regions.filter((r) =>
    highlightOnlyId ? r.id === highlightOnlyId : r.mapGroup === mapGroup
  );

  if (mapGroup === 'fr') {
    return (
      <div className="relative mx-auto w-full max-w-[420px] select-none">
        <svg
          viewBox="90 60 320 330"
          className={`w-full ${compact ? 'max-h-[210px]' : 'max-h-[360px]'}`}
          role="img"
          aria-label={lang === 'ko' ? '프랑스 와인 맵' : 'France Wine Map'}
        >
          {/* Stylized France Hexagon Silhouette */}
          <path
            d="M236 86 L296 98 L352 134 L374 176 L354 226 L372 288 L334 334 L274 344 L218 358 L168 338 L162 286 L132 232 L120 190 L158 166 L186 140 L214 102 Z"
            fill="var(--bg-tertiary)"
            stroke="var(--border-subtle)"
            strokeWidth="1.2"
          />
          {/* Loire River subtle hint */}
          <path
            d="M158 214 Q212 204 252 224 Q276 238 282 268"
            fill="none"
            stroke="var(--text-muted)"
            strokeOpacity="0.28"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <text
            x="252"
            y="272"
            textAnchor="middle"
            fontSize="9.5"
            letterSpacing="2.8"
            fill="var(--text-muted)"
            opacity="0.65"
            fontWeight="600"
          >
            FRANCE
          </text>

          {groupRegions.map((reg) => {
            const count = producerCountsByRegion[reg.id] ?? 0;
            if (count === 0 && !highlightOnlyId) return null;
            const active = selectedRegionId === reg.id || highlightOnlyId === reg.id;
            const label = lang === 'ko' ? reg.nameKo : reg.nameEn;
            const labelX = reg.id === 'Loire' ? reg.mapX - 15 : reg.mapX + 15;
            const anchor = reg.id === 'Loire' ? 'end' : 'start';

            return (
              <g
                key={reg.id}
                onClick={() => onSelectRegion?.(reg.id)}
                className={onSelectRegion ? 'cursor-pointer' : undefined}
                role={onSelectRegion ? 'button' : undefined}
                tabIndex={onSelectRegion ? 0 : undefined}
                onKeyDown={
                  onSelectRegion
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectRegion(reg.id);
                        }
                      }
                    : undefined
                }
              >
                {active && (
                  <circle cx={reg.mapX} cy={reg.mapY} r="15" fill="#6B1D2F" fillOpacity="0.2" />
                )}
                <circle
                  cx={reg.mapX}
                  cy={reg.mapY}
                  r="10"
                  fill={active ? '#6B1D2F' : 'var(--bg-secondary)'}
                  stroke="#6B1D2F"
                  strokeWidth="1.5"
                />
                <text
                  x={reg.mapX}
                  y={reg.mapY + 3.5}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill={active ? '#FFFFFF' : 'var(--text-primary)'}
                >
                  {count}
                </text>
                <text
                  x={labelX}
                  y={reg.mapY + 4}
                  textAnchor={anchor}
                  fontSize="12"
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
  }

  // Italia & Slovenija Map
  return (
    <div className="relative mx-auto w-full max-w-[430px] select-none">
      <svg
        viewBox="90 78 370 380"
        className={`w-full ${compact ? 'max-h-[220px]' : 'max-h-[390px]'}`}
        role="img"
        aria-label={lang === 'ko' ? '이탈리아·슬로베니아 와인 맵' : 'Italy & Slovenia Wine Map'}
      >
        {/* Slovenia Brda */}
        <path
          d="M342 96 L388 92 L404 114 L388 134 L350 132 Z"
          fill="var(--bg-tertiary)"
          stroke="var(--text-muted)"
          strokeOpacity="0.28"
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

        {/* Italy Peninsula */}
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

        {groupRegions.map((reg) => {
          const count = producerCountsByRegion[reg.id] ?? 0;
          if (count === 0 && !highlightOnlyId) return null;
          const active = selectedRegionId === reg.id || highlightOnlyId === reg.id;
          const label = lang === 'ko' ? reg.nameKo : reg.nameEn;
          const labelOnLeft =
            reg.id === 'Piemonte' ||
            reg.id === 'Lombardia' ||
            reg.id === 'Toscana' ||
            reg.id === 'Friuli';
          const labelX = labelOnLeft ? reg.mapX - 14 : reg.mapX + 14;
          const anchor = labelOnLeft ? 'end' : 'start';

          return (
            <g
              key={reg.id}
              onClick={() => onSelectRegion?.(reg.id)}
              className={onSelectRegion ? 'cursor-pointer' : undefined}
              role={onSelectRegion ? 'button' : undefined}
              tabIndex={onSelectRegion ? 0 : undefined}
              onKeyDown={
                onSelectRegion
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectRegion(reg.id);
                      }
                    }
                  : undefined
              }
            >
              {active && (
                <circle cx={reg.mapX} cy={reg.mapY} r="14" fill="#6B1D2F" fillOpacity="0.2" />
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
