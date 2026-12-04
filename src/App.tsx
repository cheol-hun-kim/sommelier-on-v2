import React, { useEffect, useState } from 'react';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import {
  IMPORTER_CANNONAU,
  INITIAL_PRODUCERS,
  INITIAL_REGIONS,
  INITIAL_SHIPMENTS,
  INITIAL_VENUE,
  INITIAL_WINES,
  TOTAL_REFERENCE_RESTAURANTS,
} from './data/cannonauPortfolio';
import type {
  Language,
  ShipmentRecord,
  ThemeMode,
  VenueProfile,
  VenueWineSelection,
  WineCard,
  WorkspaceRole,
} from './types/storycellar';
import { SommelierBrandEmblem } from './components/BrandVectors';
import { GuestView } from './components/GuestView';
import { VenueView } from './components/VenueView';
import { ImporterView } from './components/ImporterView';

const LS_WINES = 'sommon_v2_wines_v2';
const LS_VENUE = 'sommon_v2_venue_v1';
const LS_SHIPMENTS = 'sommon_v2_shipments_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ko');
  const [theme, setTheme] = useState<ThemeMode>('ivory');

  // Parse initial URL query (?portfolio=cannonau or ?role=importer|venue)
  const initialQuery = (() => {
    if (typeof window === 'undefined') return { role: 'guest' as WorkspaceRole, importerPreview: false };
    const params = new URLSearchParams(window.location.search);
    if (params.get('portfolio') === 'cannonau') {
      return { role: 'guest' as WorkspaceRole, importerPreview: true };
    }
    const r = params.get('role');
    if (r === 'venue' || r === 'importer') {
      return { role: r as WorkspaceRole, importerPreview: false };
    }
    return { role: 'guest' as WorkspaceRole, importerPreview: false };
  })();

  const [role, setRole] = useState<WorkspaceRole>(initialQuery.role);
  const [importerPreview, setImporterPreview] = useState<boolean>(initialQuery.importerPreview);

  // Single Source of Truth: Shared Importer Portfolio -> Connected Venues -> Guest QR
  const [wines, setWines] = useState<WineCard[]>(() => readStorage(LS_WINES, INITIAL_WINES));
  const [venue, setVenue] = useState<VenueProfile>(() => readStorage(LS_VENUE, INITIAL_VENUE));
  const [shipments, setShipments] = useState<ShipmentRecord[]>(() =>
    readStorage(LS_SHIPMENTS, INITIAL_SHIPMENTS)
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LS_WINES, JSON.stringify(wines));
    } catch {
      // ignore quota
    }
  }, [wines]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LS_VENUE, JSON.stringify(venue));
    } catch {
      // ignore quota
    }
  }, [venue]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LS_SHIPMENTS, JSON.stringify(shipments));
    } catch {
      // ignore quota
    }
  }, [shipments]);

  const handleUpdateWine = (wineId: string, patch: Partial<WineCard>) => {
    setWines((prev) => prev.map((w) => (w.id === wineId ? { ...w, ...patch } : w)));
  };

  const handleToggleVenueWine = (wineId: string) => {
    setVenue((prev) => {
      const existing = prev.selections[wineId];
      if (existing?.enabled) {
        return {
          ...prev,
          selections: {
            ...prev.selections,
            [wineId]: { ...existing, enabled: false },
          },
        };
      }
      return {
        ...prev,
        selections: {
          ...prev.selections,
          [wineId]: existing
            ? { ...existing, enabled: true, visibleToGuest: true }
            : {
                wineId,
                enabled: true,
                byGlass: false,
                byBottle: true,
                bottlePrice: 145000,
                visibleToGuest: true,
              },
        },
      };
    });
  };

  const handleUpdateVenueSelection = (
    wineId: string,
    patch: Partial<VenueWineSelection>
  ) => {
    setVenue((prev) => {
      const current = prev.selections[wineId] ?? {
        wineId,
        enabled: true,
        byGlass: false,
        byBottle: true,
        bottlePrice: 145000,
        visibleToGuest: true,
      };
      return {
        ...prev,
        selections: {
          ...prev.selections,
          [wineId]: { ...current, ...patch },
        },
      };
    });
  };

  const handleAddShipment = (record: Omit<ShipmentRecord, 'id'>) => {
    setShipments((prev) => [{ id: `sh_${Date.now()}`, ...record }, ...prev]);
  };

  const switchRole = (nextRole: WorkspaceRole, nextImporterPreview = false) => {
    setRole(nextRole);
    setImporterPreview(nextImporterPreview);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Minimal Single-Row Header (Existing Sommelier On Theme) */}
      <header className="no-print sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Left: Brand Lockup + Subtle Context */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => switchRole('guest', false)}
              className="brand-lockup text-[19px] font-bold tracking-tight text-[#6B1D2F] dark:text-[#F0B4C2]"
            >
              <SommelierBrandEmblem className="h-5 w-5" />
              <span>소믈리에온</span>
              <span className="ml-0.5 text-[10px] font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                SOMMON
              </span>
            </button>

            <span className="hidden h-4 w-px bg-[var(--border-subtle)] sm:inline-block" />

            <span className="hidden text-[12px] font-medium text-[var(--text-secondary)] sm:inline">
              {role === 'importer' || importerPreview
                ? lang === 'ko'
                  ? IMPORTER_CANNONAU.nameKo
                  : IMPORTER_CANNONAU.nameEn
                : lang === 'ko'
                  ? `${venue.nameKo} · 테이블 ${venue.tableNo}`
                  : `${venue.nameEn} · Table ${venue.tableNo}`}
            </span>
          </div>

          {/* Right: Role return button (only when in operator/preview mode) + Icon Theme + KR/EN */}
          <div className="flex items-center gap-2">
            {importerPreview && role === 'guest' && (
              <button
                type="button"
                onClick={() => switchRole('importer', false)}
                className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-card-tint)] px-3 py-1 text-[12px] font-semibold text-[#6B1D2F] dark:text-[#F4B8C6]"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{lang === 'ko' ? '수입사 화면' : 'Importer'}</span>
              </button>
            )}

            {role !== 'guest' && (
              <div className="inline-flex items-center rounded-full bg-[var(--bg-secondary)] p-0.5 text-[11px] font-semibold shadow-xs">
                <button
                  type="button"
                  onClick={() => switchRole('guest', false)}
                  className="rounded-full px-2.5 py-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  {lang === 'ko' ? '손님 QR' : 'Guest'}
                </button>
                <button
                  type="button"
                  onClick={() => switchRole('venue', false)}
                  className={`rounded-full px-2.5 py-1 ${
                    role === 'venue'
                      ? 'bg-[var(--bg-card-tint)] text-[#6B1D2F] dark:text-[#F4B8C6]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {lang === 'ko' ? '업장' : 'Venue'}
                </button>
                <button
                  type="button"
                  onClick={() => switchRole('importer', false)}
                  className={`rounded-full px-2.5 py-1 ${
                    role === 'importer'
                      ? 'bg-[var(--bg-card-tint)] text-[#6B1D2F] dark:text-[#F4B8C6]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {lang === 'ko' ? '수입사' : 'Importer'}
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'ivory' ? 'dark' : 'ivory'))}
              title={theme === 'ivory' ? '다크 모드' : '베이지 모드'}
              aria-label={theme === 'ivory' ? 'Switch to dark mode' : 'Switch to light mode'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
            >
              {theme === 'ivory' ? (
                <Moon className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Sun className="h-4 w-4 text-[#ECC88D]" strokeWidth={1.5} />
              )}
            </button>

            <div className="inline-flex items-center text-[11px] font-semibold" role="group" aria-label="Language">
              <button
                type="button"
                onClick={() => setLang('ko')}
                className={`px-1 py-0.5 ${
                  lang === 'ko'
                    ? 'text-[#6B1D2F] underline decoration-2 underline-offset-4 dark:text-[#F4B8C6]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                KR
              </button>
              <span className="text-[var(--text-muted)]">/</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-1 py-0.5 ${
                  lang === 'en'
                    ? 'text-[#6B1D2F] underline decoration-2 underline-offset-4 dark:text-[#F4B8C6]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {role === 'guest' && (
          <GuestView
            lang={lang}
            venue={venue}
            wines={wines}
            producers={INITIAL_PRODUCERS}
            regions={INITIAL_REGIONS}
            isImporterPreview={importerPreview}
            importerName={IMPORTER_CANNONAU.nameEn}
          />
        )}

        {role === 'venue' && (
          <VenueView
            lang={lang}
            venue={venue}
            wines={wines}
            producers={INITIAL_PRODUCERS}
            onToggleWine={handleToggleVenueWine}
            onUpdateSelection={handleUpdateVenueSelection}
            onPreviewGuest={() => switchRole('guest', false)}
          />
        )}

        {role === 'importer' && (
          <ImporterView
            lang={lang}
            importer={IMPORTER_CANNONAU}
            wines={wines}
            producers={INITIAL_PRODUCERS}
            totalRefRestaurants={TOTAL_REFERENCE_RESTAURANTS}
            shipments={shipments}
            onUpdateWine={handleUpdateWine}
            onAddShipment={handleAddShipment}
            onOpenPublicPortfolio={() => switchRole('guest', true)}
          />
        )}
      </main>

      {/* Quiet Editorial Footer — Role Switcher stays unobtrusive on Guest QR */}
      <footer className="no-print mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-4 py-5 text-[11px] text-[var(--text-secondary)] sm:px-6">
        <span>
          {lang === 'ko'
            ? '소믈리에온 SOMMON · 생산자의 이야기를 업장의 테이블까지'
            : 'SOMMON · From artisanal producers to every dining table'}
        </span>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => switchRole('guest', false)}
            className={`underline-offset-4 hover:underline ${
              role === 'guest' && !importerPreview
                ? 'font-bold text-[#6B1D2F] dark:text-[#F4B8C6]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            {lang === 'ko' ? '손님 QR 화면' : 'Guest QR'}
          </button>
          <span className="text-[var(--text-muted)]">·</span>
          <button
            type="button"
            onClick={() => switchRole('venue', false)}
            className={`underline-offset-4 hover:underline ${
              role === 'venue'
                ? 'font-bold text-[#6B1D2F] dark:text-[#F4B8C6]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            {lang === 'ko' ? '업장 운영' : 'Venue Admin'}
          </button>
          <span className="text-[var(--text-muted)]">·</span>
          <button
            type="button"
            onClick={() => switchRole('importer', false)}
            className={`underline-offset-4 hover:underline ${
              role === 'importer'
                ? 'font-bold text-[#6B1D2F] dark:text-[#F4B8C6]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            {lang === 'ko' ? '수입사 운영 (CANNONAU)' : 'Importer Admin'}
          </button>
        </div>
      </footer>
    </div>
  );
};
