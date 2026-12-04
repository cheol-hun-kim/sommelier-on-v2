import React from 'react';

export const SommelierBrandEmblem: React.FC<{ className?: string }> = ({
  className = 'h-6 w-6 shrink-0',
}) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M9.5 6.5H22.5L21.7 13.5C21.3 17.1 18.9 19.6 16 19.6C13.1 19.6 10.7 17.1 10.3 13.5L9.5 6.5Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M10.4 13.4C12.2 14.3 14.1 14.3 16 13.5C17.9 12.7 19.8 12.7 21.6 13.5C21.2 16.9 18.8 19.3 16 19.3C13.2 19.3 10.8 16.9 10.4 13.4Z"
      fill="currentColor"
      fillOpacity="0.24"
    />
    <path d="M16 19.6V26.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M11.6 26.2H20.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M21.5 6.8L23.5 9.6" stroke="#9E7128" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const CountryFlag: React.FC<{ code: 'IT' | 'SI' | 'FR'; className?: string }> = ({
  code,
  className = 'inline-block h-3 w-4 shrink-0 rounded-[2px] border border-black/10',
}) => {
  if (code === 'IT') {
    return (
      <svg viewBox="0 0 18 12" className={className} aria-hidden="true">
        <rect width="6" height="12" fill="#009246" />
        <rect x="6" width="6" height="12" fill="#FFFFFF" />
        <rect x="12" width="6" height="12" fill="#CE2B37" />
      </svg>
    );
  }
  if (code === 'FR') {
    return (
      <svg viewBox="0 0 18 12" className={className} aria-hidden="true">
        <rect width="6" height="12" fill="#0055A4" />
        <rect x="6" width="6" height="12" fill="#FFFFFF" />
        <rect x="12" width="6" height="12" fill="#EF4135" />
      </svg>
    );
  }
  // SI (Slovenia)
  return (
    <svg viewBox="0 0 18 12" className={className} aria-hidden="true">
      <rect width="18" height="4" fill="#FFFFFF" />
      <rect y="4" width="18" height="4" fill="#005DA4" />
      <rect y="8" width="18" height="4" fill="#ED1C24" />
      <rect x="3.5" y="2.5" width="3" height="3.2" rx="0.6" fill="#005DA4" />
    </svg>
  );
};

/** Deterministic crisp SVG QR visual seeded from URL for print menus and share links */
export const QrVisualSvg: React.FC<{ seed: string; size?: number }> = ({
  seed,
  size = 84,
}) => {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const grid = 21;
  const cells: Array<[number, number]> = [];
  const isFinder = (r: number, c: number) =>
    (r < 7 && c < 7) || (r < 7 && c >= grid - 7) || (r >= grid - 7 && c < 7);

  for (let r = 0; r < grid; r += 1) {
    for (let c = 0; c < grid; c += 1) {
      if (isFinder(r, c)) continue;
      const bit = ((hash >>> ((r * 7 + c * 13) % 24)) ^ (r * 3 + c * 5)) & 1;
      if (bit === 1) cells.push([r, c]);
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${grid} ${grid}`}
      className="rounded-lg bg-white p-1.5"
      aria-label="QR Code"
    >
      <rect width={grid} height={grid} fill="#FFFFFF" />
      {[
        [0, 0],
        [0, grid - 7],
        [grid - 7, 0],
      ].map(([r, c], idx) => (
        <g key={idx} transform={`translate(${c},${r})`}>
          <rect width="7" height="7" fill="#1C191A" />
          <rect x="1" y="1" width="5" height="5" fill="#FFFFFF" />
          <rect x="2" y="2" width="3" height="3" fill="#1C191A" />
        </g>
      ))}
      {cells.map(([r, c]) => (
        <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#1C191A" />
      ))}
    </svg>
  );
};
