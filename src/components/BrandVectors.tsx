import React, { useMemo } from 'react';
import { encode as encodeQr } from 'uqr';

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

/** Scannable ISO/IEC 18004 SVG QR code for print menus and share links */
export const QrVisualSvg: React.FC<{ seed: string; size?: number }> = ({
  seed,
  size = 84,
}) => {
  const { gridSize, pathData } = useMemo(() => {
    const encoded = encodeQr(seed || 'https://sommelier-on-v2.onrender.com/', {
      ecc: 'M',
      border: 2,
    });
    const parts: string[] = [];
    for (let r = 0; r < encoded.size; r += 1) {
      const row = encoded.data[r];
      for (let c = 0; c < encoded.size; c += 1) {
        if (row[c]) {
          parts.push(`M${c},${r}h1v1h-1z`);
        }
      }
    }
    return { gridSize: encoded.size, pathData: parts.join('') };
  }, [seed]);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${gridSize} ${gridSize}`}
      shapeRendering="crispEdges"
      className="rounded-lg bg-white"
      role="img"
      aria-label="QR Code"
    >
      <rect width={gridSize} height={gridSize} fill="#FFFFFF" />
      <path d={pathData} fill="#1C191A" />
    </svg>
  );
};
