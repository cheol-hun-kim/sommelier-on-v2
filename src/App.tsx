import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Moon, Sun } from 'lucide-react';
import {
  INITIAL_PARTNERS,
  INITIAL_PRODUCERS,
  INITIAL_REGIONS,
  INITIAL_SOMMELIER_NOTES,
  INITIAL_SUB_AREAS,
  INITIAL_VENUES,
  INITIAL_WINES,
} from './data/storycellarData';
import type {
  AppCenter,
  Language,
  RegionInfo,
  SommelierNote,
  ThemeMode,
  VenueProfile,
  VenueWineItem,
  WineItem,
  WineTypeCode,
} from './types/storycellar';
import { SommelierBrandEmblem } from './components/BrandVectors';
import { GuestView } from './components/GuestView';

const VenueView = React.lazy(() =>
  import('./components/VenueView').then((m) => ({ default: m.VenueView }))
);
const PartnerView = React.lazy(() =>
  import('./components/PartnerView').then((m) => ({ default: m.PartnerView }))
);
const OpsView = React.lazy(() =>
  import('./components/OpsView').then((m) => ({ default: m.OpsView }))
);

const LS_WINES = 'sommon_v3_wines_108';
const LS_VENUES = 'sommon_v3_venues_5';
const LS_NOTES = 'sommon_v3_somm_notes';
const LS_REGIONS = 'sommon_v3_regions';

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

  const initialParams = useMemo(() => {
    if (typeof window === 'undefined') {
      return {
        center: 'guest' as AppCenter,
        venueId: 'antonios',
        importerPreviewId: null as string | null,
        venueTab: 'pick' as 'pick' | 'list' | 'menu' | 'cards',
      };
    }
    const p = new URLSearchParams(window.location.search);
    const portfolio = p.get('portfolio');
    if (portfolio) {
      return {
        center: 'guest' as AppCenter,
        venueId: 'antonios',
        importerPreviewId: portfolio,
        venueTab: 'pick' as 'pick' | 'list' | 'menu' | 'cards',
      };
    }
    const c = p.get('center');
    const center: AppCenter =
      c === 'venue' || c === 'partner' || c === 'ops' ? c : 'guest';
    const venueId = p.get('venue') || 'antonios';
    const t = p.get('tab');
    const venueTab: 'pick' | 'list' | 'menu' | 'cards' =
      t === 'list' || t === 'menu' || t === 'cards' ? t : 'pick';
    return { center, venueId, importerPreviewId: null as string | null, venueTab };
  }, []);

  const [center, setCenter] = useState<AppCenter>(initialParams.center);
  const [activeVenueId, setActiveVenueId] = useState<string>(initialParams.venueId);
  const [activePartnerId, setActivePartnerId] = useState<string>('cannonau');
  const [importerPreviewId, setImporterPreviewId] = useState<string | null>(
    initialParams.importerPreviewId
  );

  // Single Source of Truth across all 4 Centers
  const [wines, setWines] = useState<WineItem[]>(() => readStorage(LS_WINES, INITIAL_WINES));
  const [venues, setVenues] = useState<VenueProfile[]>(() =>
    readStorage(LS_VENUES, INITIAL_VENUES)
  );
  const [sommelierNotes, setSommelierNotes] = useState<SommelierNote[]>(() =>
    readStorage(LS_NOTES, INITIAL_SOMMELIER_NOTES)
  );
  const [regions, setRegions] = useState<RegionInfo[]>(() =>
    readStorage(LS_REGIONS, INITIAL_REGIONS)
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const didMountWines = useRef(false);
  const didMountVenues = useRef(false);
  const didMountNotes = useRef(false);
  const didMountRegions = useRef(false);

  useEffect(() => {
    if (!didMountWines.current) {
      didMountWines.current = true;
      return;
    }
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(LS_WINES, JSON.stringify(wines));
      } catch {
        // ignore
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [wines]);

  useEffect(() => {
    if (!didMountVenues.current) {
      didMountVenues.current = true;
      return;
    }
    try {
      window.localStorage.setItem(LS_VENUES, JSON.stringify(venues));
    } catch {
      // ignore
    }
  }, [venues]);

  useEffect(() => {
    if (!didMountNotes.current) {
      didMountNotes.current = true;
      return;
    }
    try {
      window.localStorage.setItem(LS_NOTES, JSON.stringify(sommelierNotes));
    } catch {
      // ignore
    }
  }, [sommelierNotes]);

  useEffect(() => {
    if (!didMountRegions.current) {
      didMountRegions.current = true;
      return;
    }
    try {
      window.localStorage.setItem(LS_REGIONS, JSON.stringify(regions));
    } catch {
      // ignore
    }
  }, [regions]);

  const activeVenue = venues.find((v) => v.id === activeVenueId) ?? venues[0];

  const handleUpdateWine = (wineId: string, patch: Partial<WineItem>) => {
    setWines((prev) => prev.map((w) => (w.id === wineId ? { ...w, ...patch } : w)));
  };

  const handleRecordWineView = (wineId: string) => {
    setWines((prev) =>
      prev.map((w) => (w.id === wineId ? { ...w, viewsCount: w.viewsCount + 1 } : w))
    );
  };

  const handleToggleVenueWine = (venueId: string, wineId: string) => {
    setVenues((prev) =>
      prev.map((v) => {
        if (v.id !== venueId) return v;
        const exists = v.items.some((it) => it.id === wineId);
        return {
          ...v,
          items: exists
            ? v.items.filter((it) => it.id !== wineId)
            : [{ id: wineId, serve: 'bottle', show: true, price: '' }, ...v.items],
        };
      })
    );
  };

  const handleUpdateVenueWine = (
    venueId: string,
    wineId: string,
    patch: Partial<VenueWineItem>
  ) => {
    setVenues((prev) =>
      prev.map((v) => {
        if (v.id !== venueId) return v;
        return {
          ...v,
          items: v.items.map((it) => (it.id === wineId ? { ...it, ...patch } : it)),
        };
      })
    );
  };

  const handleAddDirectWine = (
    venueId: string,
    input: {
      name: string;
      producerName: string;
      vint: string;
      type: WineTypeCode;
      grapes: string;
      region: string;
    }
  ) => {
    const newId = `direct_${Date.now()}`;
    const newWine: WineItem = {
      id: newId,
      p: '',
      imp: 'custom',
      name: input.name,
      vint: input.vint,
      type: input.type,
      grapes: input.grapes,
      app: input.region,
      alc: '',
      vines: '',
      vin: '',
      aging: '',
      pair: '',
      notes: '',
      story: '',
      tags: ['직접 추가 · 확인 중'],
      refs: [],
      photo: '',
      saleState: 'selling',
      saleNotice: '',
      isDirectAdded: true,
      directProducerName: input.producerName,
      directRegion: input.region,
      reviewStatus: 'pending',
      viewsCount: 0,
    };
    setWines((prev) => [newWine, ...prev]);
    setVenues((prev) =>
      prev.map((v) =>
        v.id === venueId
          ? {
              ...v,
              items: [{ id: newId, serve: 'bottle', show: true, price: '' }, ...v.items],
            }
          : v
      )
    );
  };

  const handleSaveSommelierNote = (note: SommelierNote) => {
    setSommelierNotes((prev) => {
      const exists = prev.some((n) => n.key === note.key);
      return exists ? prev.map((n) => (n.key === note.key ? note : n)) : [note, ...prev];
    });
  };

  const handleApproveDirectWine = (wineId: string, action: 'approve' | 'hide') => {
    setWines((prev) =>
      prev.map((w) =>
        w.id === wineId
          ? {
              ...w,
              reviewStatus: action === 'approve' ? 'approved' : 'hidden',
              isDirectAdded: action === 'approve' ? false : w.isDirectAdded,
              tags: action === 'approve' ? [] : w.tags,
            }
          : w
      )
    );
  };

  const handleReviewSommelierNote = (noteKey: string, status: 'approved' | 'pending') => {
    setSommelierNotes((prev) =>
      prev.map((n) => (n.key === noteKey ? { ...n, status } : n))
    );
  };

  const handleConfirmRegionDraft = (regionId: string) => {
    setRegions((prev) =>
      prev.map((r) => (r.id === regionId ? { ...r, isDraft: false } : r))
    );
  };

  const switchCenter = (nextCenter: AppCenter, previewImp: string | null = null) => {
    setCenter(nextCenter);
    setImporterPreviewId(previewImp);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const previewImporter = importerPreviewId
    ? INITIAL_PARTNERS.find((p) => p.id === importerPreviewId)
    : null;

  const guestViewWines = importerPreviewId
    ? wines.filter((w) => w.imp === importerPreviewId)
    : wines;

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Clean Single-Row Editorial Header (Sommelier On Theme Preserved) */}
      <header className="no-print sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => switchCenter('guest', null)}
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
              {previewImporter
                ? `${previewImporter.name} · 공개 포트폴리오`
                : center === 'guest'
                  ? activeVenue.name
                  : center === 'venue'
                    ? `${activeVenue.name} · 매장 센터`
                    : center === 'partner'
                      ? '파트너 센터'
                      : '운영 센터'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Return button when previewing importer portfolio */}
            {previewImporter && center === 'guest' && (
              <button
                type="button"
                onClick={() => switchCenter('partner', null)}
                className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-card-tint)] px-3 py-1 text-[12px] font-semibold text-[#6B1D2F] dark:text-[#F4B8C6]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>파트너 센터로</span>
              </button>
            )}

            {/* Center Switcher shown ONLY inside operator centers (hidden on Guest QR!) */}
            {center !== 'guest' && (
              <div className="inline-flex items-center rounded-full bg-[var(--bg-secondary)] p-0.5 text-[11px] font-semibold shadow-sm">
                {(
                  [
                    ['guest', '손님 QR'],
                    ['venue', '매장 센터'],
                    ['partner', '파트너 센터'],
                    ['ops', '운영 센터'],
                  ] as Array<[AppCenter, string]>
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => switchCenter(key, null)}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      center === key
                        ? 'bg-[var(--bg-card-tint)] text-[#6B1D2F] dark:text-[#F4B8C6]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'ivory' ? 'dark' : 'ivory'))}
              title={theme === 'ivory' ? '다크 모드' : '베이지 모드'}
              aria-label="테마 전환"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
            >
              {theme === 'ivory' ? (
                <Moon className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Sun className="h-4 w-4 text-[#ECC88D]" strokeWidth={1.5} />
              )}
            </button>

            <div className="inline-flex h-10 items-center gap-1 text-[13px] font-semibold">
              <button
                type="button"
                onClick={() => setLang('ko')}
                className={`h-8 px-2 ${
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
                className={`h-8 px-2 ${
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
        {center === 'guest' && (
          <GuestView
            lang={lang}
            venue={activeVenue}
            wines={guestViewWines}
            producers={INITIAL_PRODUCERS}
            regions={regions}
            subAreas={INITIAL_SUB_AREAS}
            sommelierNotes={sommelierNotes}
            isImporterPreview={Boolean(previewImporter)}
            importerTitle={previewImporter?.en || previewImporter?.name}
            onRecordWineView={handleRecordWineView}
          />
        )}

        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-12 text-center text-xs text-[var(--text-secondary)]">
              불러오는 중...
            </div>
          }
        >
          {center === 'venue' && (
            <VenueView
              lang={lang}
              initialTab={initialParams.venueTab}
              venues={venues}
              activeVenue={activeVenue}
              onSelectVenue={setActiveVenueId}
              wines={wines}
              producers={INITIAL_PRODUCERS}
              regions={regions}
              partners={INITIAL_PARTNERS}
              sommelierNotes={sommelierNotes}
              onToggleVenueWine={handleToggleVenueWine}
              onUpdateVenueWine={handleUpdateVenueWine}
              onAddDirectWine={handleAddDirectWine}
              onPreviewGuest={() => switchCenter('guest', null)}
            />
          )}

          {center === 'partner' && (
            <PartnerView
              lang={lang}
              partners={INITIAL_PARTNERS}
              activePartnerId={activePartnerId}
              onSelectPartner={setActivePartnerId}
              wines={wines}
              producers={INITIAL_PRODUCERS}
              regions={regions}
              venues={venues}
              sommelierNotes={sommelierNotes}
              onUpdateWine={handleUpdateWine}
              onSaveSommelierNote={handleSaveSommelierNote}
              onOpenPublicPortfolio={(impId) => switchCenter('guest', impId)}
            />
          )}

          {center === 'ops' && (
            <OpsView
              partners={INITIAL_PARTNERS}
              venues={venues}
              wines={wines}
              producers={INITIAL_PRODUCERS}
              regions={regions}
              subAreas={INITIAL_SUB_AREAS}
              sommelierNotes={sommelierNotes}
              onApproveDirectWine={handleApproveDirectWine}
              onReviewSommelierNote={handleReviewSommelierNote}
              onConfirmRegionDraft={handleConfirmRegionDraft}
            />
          )}
        </Suspense>
      </main>

      {/* Quiet Editorial Footer — Clean access to all 4 centers without cluttering Guest QR */}
      <footer className="no-print mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] px-4 py-6 text-[13px] text-[var(--text-secondary)] sm:px-6">
        <span>
          {lang === 'ko'
            ? '소믈리에온 SOMMON · 생산자의 이야기를 매장의 테이블까지'
            : 'SOMMON · From artisanal producers to every dining table'}
        </span>

        <div className="flex flex-wrap items-center gap-3">
          {(
            [
              ['guest', '손님 화면'],
              ['venue', '매장 센터'],
              ['partner', '파트너 센터'],
              ['ops', '운영 센터'],
            ] as Array<[AppCenter, string]>
          ).map(([key, label], idx) => (
            <React.Fragment key={key}>
              {idx > 0 && <span className="text-[var(--text-muted)]">·</span>}
              <button
                type="button"
                onClick={() => switchCenter(key, null)}
                className={`underline-offset-4 hover:underline ${
                  center === key && !previewImporter
                    ? 'font-bold text-[#6B1D2F] dark:text-[#F4B8C6]'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                {label}
              </button>
            </React.Fragment>
          ))}
          <span className="text-[var(--text-muted)]">·</span>
          <a
            href="/privacy.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-secondary)] underline-offset-4 hover:underline"
          >
            {lang === 'ko' ? '개인정보처리방침' : 'Privacy Policy'}
          </a>
        </div>
      </footer>
    </div>
  );
};
