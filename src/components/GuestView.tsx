import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import type {
  Language,
  ProducerInfo,
  RegionInfo,
  SommelierNote,
  SubAreaInfo,
  VenueProfile,
  WineItem,
  WineTypeCode,
} from '../types/storycellar';
import { WINE_TYPE_META, WINE_TYPE_ORDER } from '../data/storycellarData';
import { formatProduction } from '../utils/format';
import { CountryFlag } from './BrandVectors';
import { WineMapSvg } from './WineMapSvg';

type GuestTab = 'wines' | 'map' | 'producers';
type ServeFilter = 'all' | 'glass' | 'bottle';

interface GuestViewProps {
  lang: Language;
  venue: VenueProfile;
  wines: WineItem[];
  producers: ProducerInfo[];
  regions: RegionInfo[];
  subAreas: SubAreaInfo[];
  sommelierNotes: SommelierNote[];
  isImporterPreview?: boolean;
  importerTitle?: string;
  onRecordWineView?: (wineId: string) => void;
}

export const GuestView: React.FC<GuestViewProps> = ({
  lang,
  venue,
  wines,
  producers,
  regions,
  subAreas,
  sommelierNotes,
  isImporterPreview = false,
  importerTitle,
  onRecordWineView,
}) => {
  const [activeTab, setActiveTab] = useState<GuestTab>('wines');
  const [serveFilter, setServeFilter] = useState<ServeFilter>('all');
  const [typeFilter, setTypeFilter] = useState<WineTypeCode | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [activeWineId, setActiveWineId] = useState<string | null>(null);
  const [activeProducerId, setActiveProducerId] = useState<string | null>(null);

  const producerById = useMemo(
    () => Object.fromEntries(producers.map((p) => [p.id, p])),
    [producers]
  );
  const regionById = useMemo(
    () => Object.fromEntries(regions.map((r) => [r.id, r])),
    [regions]
  );
  const approvedNoteByWineId = useMemo(() => {
    const map: Record<string, SommelierNote> = {};
    sommelierNotes
      .filter((n) => n.status === 'approved')
      .forEach((n) => {
        map[n.w] = n;
      });
    return map;
  }, [sommelierNotes]);

  const venueItemByWineId = useMemo(
    () => Object.fromEntries(venue.items.map((it) => [it.id, it])),
    [venue.items]
  );

  // Visible wines (respects show=true & selling state; NEVER shows prices on guest screen!)
  const visibleWines = useMemo(() => {
    if (isImporterPreview) {
      return wines.filter((w) => w.saleState === 'selling' && w.reviewStatus !== 'hidden');
    }
    return wines.filter((w) => {
      const vi = venueItemByWineId[w.id];
      return Boolean(vi && vi.show && w.saleState === 'selling' && w.reviewStatus !== 'hidden');
    });
  }, [wines, venueItemByWineId, isImporterPreview]);

  const glassCount = useMemo(() => {
    if (isImporterPreview) return 0;
    return visibleWines.filter((w) => {
      const vi = venueItemByWineId[w.id];
      return vi?.serve === 'glass' || vi?.serve === 'both';
    }).length;
  }, [visibleWines, venueItemByWineId, isImporterPreview]);

  const visibleProducers = useMemo(() => {
    const ids = new Set(visibleWines.map((w) => w.p));
    return producers.filter((p) => ids.has(p.id));
  }, [producers, visibleWines]);

  const producerCountsByRegion = useMemo(() => {
    const counts: Record<string, number> = {};
    visibleProducers.forEach((p) => {
      counts[p.region] = (counts[p.region] ?? 0) + 1;
    });
    return counts;
  }, [visibleProducers]);

  // Available country map tabs dynamically generated from the venue's wine list (1_서비스_정리.md Section 9)
  const availableMapGroups = useMemo(() => {
    const groups: Array<'it_si' | 'fr'> = [];
    const hasItSi = visibleProducers.some((p) => p.country === 'IT' || p.country === 'SI');
    const hasFr = visibleProducers.some((p) => p.country === 'FR');
    if (hasItSi) groups.push('it_si');
    if (hasFr) groups.push('fr');
    return groups.length > 0 ? groups : (['it_si'] as Array<'it_si' | 'fr'>);
  }, [visibleProducers]);

  const [mapGroup, setMapGroup] = useState<'it_si' | 'fr'>(availableMapGroups[0]);
  const effectiveMapGroup = availableMapGroups.includes(mapGroup)
    ? mapGroup
    : availableMapGroups[0];

  const regionsInCurrentGroup = useMemo(
    () =>
      regions.filter(
        (r) => r.mapGroup === effectiveMapGroup && (producerCountsByRegion[r.id] ?? 0) > 0
      ),
    [regions, effectiveMapGroup, producerCountsByRegion]
  );

  const [selectedRegionId, setSelectedRegionId] = useState<string>('Friuli');
  const activeRegion =
    regionsInCurrentGroup.find((r) => r.id === selectedRegionId) ??
    regionsInCurrentGroup[0] ??
    regions[0];

  const filteredWines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visibleWines.filter((w) => {
      if (typeFilter !== 'all' && w.type !== typeFilter) return false;
      if (!isImporterPreview && serveFilter !== 'all') {
        const vi = venueItemByWineId[w.id];
        if (serveFilter === 'glass' && vi?.serve !== 'glass' && vi?.serve !== 'both') return false;
        if (serveFilter === 'bottle' && vi?.serve !== 'bottle' && vi?.serve !== 'both') return false;
      }
      if (!q) return true;
      const prod = producerById[w.p];
      const hay = `${w.name} ${w.grapes} ${w.app} ${w.notes} ${w.pair} ${w.story} ${prod?.name ?? ''} ${prod?.ko ?? ''} ${w.directProducerName ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [visibleWines, typeFilter, serveFilter, isImporterPreview, venueItemByWineId, searchQuery, producerById]);

  const activeWine = activeWineId ? wines.find((w) => w.id === activeWineId) ?? null : null;
  const activeProducer = activeProducerId
    ? producers.find((p) => p.id === activeProducerId) ?? null
    : null;

  const openWine = (wineId: string) => {
    setActiveProducerId(null);
    setActiveWineId(wineId);
    onRecordWineView?.(wineId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProducer = (producerId: string) => {
    setActiveWineId(null);
    setActiveProducerId(producerId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // =========================================================================
  // DETAIL A: Producer Story Page
  // =========================================================================
  if (activeProducer) {
    const reg = regionById[activeProducer.region];
    const prodWines = visibleWines.filter((w) => w.p === activeProducer.id);

    return (
      <div className="mx-auto max-w-2xl px-4 py-6 safe-bottom-scroll sm:px-6">
        <button
          type="button"
          onClick={() => setActiveProducerId(null)}
          className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-secondary)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] shadow-sm transition-colors hover:bg-[var(--bg-tertiary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>{lang === 'ko' ? '뒤로' : 'Back'}</span>
        </button>

        <article className="somm-card overflow-hidden rounded-3xl">
          {activeProducer.photos[0] && (
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-tertiary)]">
              <img
                src={activeProducer.photos[0]}
                alt={activeProducer.name}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div className="p-6 sm:p-9">
            <div className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--text-secondary)]">
              <CountryFlag code={activeProducer.country} />
              <span>{lang === 'ko' ? reg?.countryKo : reg?.countryEn}</span>
              <span>·</span>
              <span>{lang === 'ko' ? activeProducer.regionKo : activeProducer.region}</span>
              {activeProducer.area && (
                <>
                  <span>·</span>
                  <span>{activeProducer.area}</span>
                </>
              )}
            </div>

            <h1 className="font-editorial mt-1.5 text-[28px] font-bold tracking-tight text-[var(--text-primary)]">
              {activeProducer.name}
            </h1>
            <p className="text-[14px] text-[var(--text-secondary)]">{activeProducer.ko}</p>

            {/* 3-Column Metadata Strip */}
            <div className="mt-5 grid grid-cols-3 divide-x divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] py-3.5">
              <div className="pr-3">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  {lang === 'ko' ? '마을' : 'Village'}
                </div>
                <div className="mt-1 text-[13px] font-semibold text-[var(--text-primary)]">
                  {activeProducer.village || '—'}
                </div>
              </div>
              <div className="px-3">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  {lang === 'ko' ? '만드는 이' : 'Winemaker'}
                </div>
                <div className="mt-1 text-[13px] font-semibold text-[var(--text-primary)]">
                  {activeProducer.maker || '—'}
                </div>
              </div>
              <div className="pl-3">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  {lang === 'ko' ? '연 생산' : 'Production'}
                </div>
                <div className="mt-1 text-[13px] font-semibold tabular-nums text-[var(--text-primary)]">
                  {formatProduction(activeProducer.prod)}
                </div>
              </div>
            </div>

            {/* Pull-quote + Story */}
            <div className="mt-6">
              <div className="font-editorial text-[28px] leading-none text-[#6B1D2F] dark:text-[#E59BAE]">
                “
              </div>
              <p className="font-editorial mt-1 text-[18px] font-semibold leading-[1.55] text-[var(--text-primary)]">
                {activeProducer.head}
              </p>
              {activeProducer.story && (
                <p className="prose-pretty mt-3 text-[14px] leading-[1.75] text-[var(--text-secondary)]">
                  {activeProducer.story}
                </p>
              )}
            </div>

            {/* Field Photo Gallery */}
            {activeProducer.photos.length > 1 && (
              <div className="mt-7">
                <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                  {lang === 'ko' ? '사진' : 'Photos'}
                </h2>
                <div className="mt-2.5 flex gap-2.5 overflow-x-auto pb-2">
                  {activeProducer.photos.map((photo, idx) => (
                    <img
                      key={photo}
                      src={photo}
                      alt={`${activeProducer.name} ${idx + 1}`}
                      className="h-36 w-44 shrink-0 rounded-2xl object-cover shadow-sm"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Facts ("알아 둘 것") */}
            {activeProducer.facts.length > 0 && (
              <div className="mt-7">
                <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                  {lang === 'ko' ? '알아 둘 것' : 'Good to Know'}
                </h2>
                <ul className="mt-2.5 space-y-2 text-[14px] leading-[1.6] text-[var(--text-primary)]">
                  {activeProducer.facts.map((fact, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[var(--text-muted)]">—</span>
                      <span className="prose-pretty">{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Mini Location Map */}
            {reg && (
              <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
                <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                  {lang === 'ko' ? '어디에 있나요' : 'Location'}
                </h2>
                <div className="mt-2">
                  <WineMapSvg
                    mapGroup={reg.mapGroup}
                    regions={regions}
                    producerCountsByRegion={producerCountsByRegion}
                    selectedRegionId={reg.id}
                    highlightOnlyId={reg.id}
                    lang={lang}
                    compact
                  />
                </div>
              </div>
            )}

            {/* Wines available at this venue */}
            {prodWines.length > 0 && (
              <div className="mt-6 border-t border-[var(--border-subtle)] pt-6">
                <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                  {lang === 'ko'
                    ? isImporterPreview
                      ? `이 생산자의 와인 (${prodWines.length})`
                      : `${venue.name}에서 마실 수 있는 와인 (${prodWines.length})`
                    : `Wines Available (${prodWines.length})`}
                </h2>
                <div className="mt-3 divide-y divide-[var(--border-subtle)]">
                  {prodWines.map((w) => {
                    const note = approvedNoteByWineId[w.id];
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => openWine(w.id)}
                        className="flex w-full items-center justify-between gap-3 py-3 text-left transition-opacity hover:opacity-80"
                      >
                        <div className="flex items-center gap-3">
                          {w.photo && (
                            <img
                              src={w.photo}
                              alt={w.name}
                              className="h-14 w-8 shrink-0 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.16)]"
                            />
                          )}
                          <div>
                            <div className="font-editorial text-[16px] font-bold text-[var(--text-primary)]">
                              {w.name}{' '}
                              {w.vint && (
                                <span className="font-sans text-[12px] font-normal tabular-nums text-[var(--text-muted)]">
                                  {w.vint}
                                </span>
                              )}
                            </div>
                            <div className="text-[12px] text-[var(--text-secondary)]">
                              {WINE_TYPE_META[w.type][lang]}
                              {w.grapes ? ` · ${w.grapes}` : ''}
                            </div>
                          </div>
                        </div>
                        {note && (
                          <span className="shrink-0 rounded border border-[#6B1D2F]/40 px-2 py-0.5 text-[10px] font-semibold text-[#6B1D2F] dark:border-[#E59BAE]/40 dark:text-[#E59BAE]">
                            {lang === 'ko' ? '소믈리에 추천' : 'Sommelier Pick'}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </article>
      </div>
    );
  }

  // =========================================================================
  // DETAIL B: Wine Detail Page (Matching capture 07_손님화면_와인상세.webp)
  // =========================================================================
  if (activeWine) {
    const prod = producerById[activeWine.p];
    const reg = prod ? regionById[prod.region] : undefined;
    const note = approvedNoteByWineId[activeWine.id];
    const countryCode = (prod?.country ?? 'IT') as 'IT' | 'SI' | 'FR';
    const vi = venueItemByWineId[activeWine.id];

    return (
      <div className="mx-auto max-w-2xl px-4 py-6 safe-bottom-scroll sm:px-6">
        <article className="somm-card overflow-hidden rounded-3xl">
          {/* Editorial Floating Bottle Hero Stage (Capture 07) */}
          <div className="relative border-b border-[var(--border-subtle)] bg-gradient-to-b from-[var(--bg-tertiary)]/40 via-[var(--bg-secondary)] to-[var(--bg-secondary)] px-6 pb-7 pt-5 sm:px-9 sm:pb-8">
            <button
              type="button"
              onClick={() => setActiveWineId(null)}
              className="mb-5 inline-flex items-center gap-1 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>{lang === 'ko' ? '뒤로' : 'Back'}</span>
            </button>

            <div className="flex flex-col-reverse items-center justify-between gap-6 sm:flex-row sm:items-end">
              <div className="min-w-0 flex-1 text-center sm:text-left">
                <div className="inline-flex flex-wrap items-center justify-center gap-1.5 text-[12px] font-medium text-[var(--text-secondary)] sm:justify-start">
                  {prod && <CountryFlag code={countryCode} />}
                  {reg && (
                    <>
                      <span>{lang === 'ko' ? reg.countryKo : reg.countryEn}</span>
                      <span>·</span>
                      <span>{lang === 'ko' ? reg.nameKo : reg.nameEn}</span>
                      <span>·</span>
                    </>
                  )}
                  <span className="font-semibold text-[#6B1D2F] dark:text-[#E59BAE]">
                    {WINE_TYPE_META[activeWine.type][lang]}
                  </span>
                  {!isImporterPreview && (vi?.serve === 'glass' || vi?.serve === 'both') && (
                    <span className="ml-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                      {lang === 'ko' ? '글라스 가능' : 'By Glass'}
                    </span>
                  )}
                </div>

                <h1 className="font-editorial mt-2 text-[32px] font-bold leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-[36px]">
                  {activeWine.name}{' '}
                  {activeWine.vint && (
                    <span className="font-sans text-[19px] font-normal tabular-nums text-[var(--text-muted)] sm:text-[22px]">
                      {activeWine.vint}
                    </span>
                  )}
                </h1>

                <p className="mt-1.5 text-[14px] font-medium text-[var(--text-secondary)]">
                  {prod
                    ? `${prod.name} · ${prod.ko}`
                    : activeWine.directProducerName || ''}
                </p>
              </div>

              {activeWine.photo && (
                <div className="relative flex shrink-0 items-end justify-center sm:pr-2">
                  <img
                    src={activeWine.photo}
                    alt={activeWine.name}
                    className="h-56 w-auto max-w-[150px] object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.22)] sm:h-64"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="p-6 sm:p-9">
            {/* 2-Column Editorial Spec Grid (Capture 07 — omits empty fields cleanly) */}
            {(activeWine.grapes || activeWine.app || activeWine.alc || activeWine.vines || activeWine.aging) && (
              <div className="grid grid-cols-2 border-b border-[var(--border-subtle)] text-[14px]">
                {activeWine.grapes && (
                  <div className="border-b border-r border-[var(--border-subtle)] py-3.5 pr-4">
                    <div className="text-[11px] font-medium text-[var(--text-muted)]">
                      {lang === 'ko' ? '품종' : 'Grapes'}
                    </div>
                    <div className="mt-1 font-semibold text-[var(--text-primary)]">
                      {activeWine.grapes}
                    </div>
                  </div>
                )}
                {activeWine.app && (
                  <div className="border-b border-[var(--border-subtle)] py-3.5 pl-4">
                    <div className="text-[11px] font-medium text-[var(--text-muted)]">
                      {lang === 'ko' ? '산지' : 'Appellation'}
                    </div>
                    <div className="mt-1 font-semibold text-[var(--text-primary)]">
                      {activeWine.app}
                    </div>
                  </div>
                )}
                {activeWine.alc && (
                  <div className="border-b border-r border-[var(--border-subtle)] py-3.5 pr-4">
                    <div className="text-[11px] font-medium text-[var(--text-muted)]">
                      {lang === 'ko' ? '알코올' : 'Alcohol'}
                    </div>
                    <div className="mt-1 font-semibold tabular-nums text-[var(--text-primary)]">
                      {activeWine.alc}
                    </div>
                  </div>
                )}
                {activeWine.vines && (
                  <div className="border-b border-[var(--border-subtle)] py-3.5 pl-4">
                    <div className="text-[11px] font-medium text-[var(--text-muted)]">
                      {lang === 'ko' ? '수령' : 'Vine Age'}
                    </div>
                    <div className="mt-1 font-semibold text-[var(--text-primary)]">
                      {activeWine.vines}
                    </div>
                  </div>
                )}
                {activeWine.aging && (
                  <div className="col-span-2 py-3.5">
                    <div className="text-[11px] font-medium text-[var(--text-muted)]">
                      {lang === 'ko' ? '숙성' : 'Aging'}
                    </div>
                    <div className="mt-1 font-semibold text-[var(--text-primary)]">
                      {activeWine.aging}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Editorial Pull-Quote Story */}
            {activeWine.story && (
              <div className="mt-6">
                <div className="font-editorial text-[32px] leading-none text-[#6B1D2F] dark:text-[#E59BAE]">
                  “
                </div>
                <p className="font-editorial prose-pretty mt-1 text-[20px] font-semibold leading-[1.55] text-[var(--text-primary)]">
                  {activeWine.story}
                </p>
              </div>
            )}

            {/* Partner Sommelier Recommendation Block (Capture 07) */}
            {note && (
              <div className="mt-6">
                <div className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                  {lang === 'ko' ? '소믈리에 추천' : 'Sommelier Note'}
                </div>
                <div className="mt-2 border-l-2 border-[#6B1D2F] pl-4 dark:border-[#E59BAE]">
                  <p className="text-[15px] font-semibold text-[var(--text-primary)]">
                    {note.pick}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    {note.taste}
                    {note.serve ? ` · ${note.serve}` : ''}
                  </p>
                  <div className="mt-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                    {note.byName} · {lang === 'ko' ? '파트너 소믈리에' : 'Partner Sommelier'}
                  </div>
                </div>
              </div>
            )}

            {/* Tasting, Pairing, Vinification */}
            <div className="mt-7 space-y-5">
              {activeWine.notes && (
                <div>
                  <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                    {lang === 'ko' ? '잔 속의 맛' : 'Tasting Notes'}
                  </h2>
                  <p className="prose-pretty mt-1.5 text-[15px] leading-[1.68] text-[var(--text-primary)]">
                    {activeWine.notes}
                  </p>
                </div>
              )}

              {activeWine.pair && (
                <div>
                  <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                    {lang === 'ko' ? '이렇게 즐겨요' : 'Pairing'}
                  </h2>
                  <p className="prose-pretty mt-1.5 text-[15px] leading-[1.68] text-[var(--text-primary)]">
                    {activeWine.pair}
                  </p>
                </div>
              )}

              {activeWine.vin && (
                <div>
                  <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                    {lang === 'ko' ? '양조' : 'Vinification'}
                  </h2>
                  <p className="prose-pretty mt-1.5 text-[14px] leading-[1.65] text-[var(--text-primary)]">
                    {activeWine.vin}
                  </p>
                </div>
              )}

              {/* Direct-added wine notice (1_서비스_정리.md Section 8) */}
              {activeWine.isDirectAdded && (
                <div className="rounded-2xl bg-[var(--bg-tertiary)]/70 p-4 text-[12px] text-[var(--text-secondary)]">
                  {lang === 'ko'
                    ? '매장에서 직접 등록한 와인입니다. 기본 정보만 먼저 안내하고 있으며, 상세 이야기는 확인 중입니다.'
                    : 'Added directly by the venue. Detailed stories are pending verification.'}
                </div>
              )}

              {/* Overseas Reference Restaurants */}
              {activeWine.refs.length > 0 && (
                <div className="border-t border-[var(--border-subtle)] pt-5">
                  <div className="flex items-center gap-1.5 text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                    <Award className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>
                      {lang === 'ko'
                        ? `이 와인을 리스트에 올린 해외 레스토랑 (${activeWine.refs.length})`
                        : `Featured on Overseas Restaurant Lists (${activeWine.refs.length})`}
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {activeWine.refs.slice(0, 12).map((refName) => (
                      <span
                        key={refName}
                        className="rounded-full bg-[var(--bg-tertiary)] px-3 py-1 text-[11px] font-medium text-[var(--text-primary)]"
                      >
                        {refName}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Producer Card */}
              {prod && (
                <div className="border-t border-[var(--border-subtle)] pt-5">
                  <div className="mb-2 text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                    {lang === 'ko' ? '생산자' : 'Producer'}
                  </div>
                  <button
                    type="button"
                    onClick={() => openProducer(prod.id)}
                    className="flex w-full items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-3.5 text-left transition-colors hover:bg-[var(--bg-tertiary)]/70"
                  >
                    {prod.photos[0] && (
                      <img
                        src={prod.photos[0]}
                        alt={prod.name}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="font-editorial text-[17px] font-bold text-[var(--text-primary)]">
                        {prod.name}
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-[12px] text-[var(--text-secondary)]">
                        {prod.head}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 text-[12px] font-semibold text-[#6B1D2F] dark:text-[#E59BAE]">
                        <span>{lang === 'ko' ? '생산자 이야기' : 'Producer Story'}</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </span>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </article>
      </div>
    );
  }

  // =========================================================================
  // MAIN GUEST VIEW (Capture 06 & 08)
  // =========================================================================
  const activeRegionProducers = visibleProducers.filter((p) => p.region === activeRegion?.id);
  const activeRegionWineCount = visibleWines.filter(
    (w) => producerById[w.p]?.region === activeRegion?.id
  ).length;
  const activeRegionSubAreas = subAreas.filter((sa) => sa.regionId === activeRegion?.id);

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 safe-bottom-scroll sm:px-6">
      <div className="somm-card rounded-3xl p-6 sm:p-8">
        {/* Venue Editorial Crest */}
        <div className="text-center">
          <div className="inline-block border-y border-[#6B1D2F]/45 px-4 py-1 text-[12px] font-bold tracking-[0.28em] text-[#6B1D2F] uppercase dark:border-[#E59BAE]/45 dark:text-[#E59BAE]">
            {isImporterPreview ? importerTitle ?? 'PORTFOLIO' : venue.en}
          </div>
          <h1 className="font-editorial mt-3 text-[28px] font-bold tracking-tight text-[var(--text-primary)]">
            {isImporterPreview
              ? lang === 'ko'
                ? '공식 포트폴리오'
                : 'Official Portfolio'
              : lang === 'ko'
                ? '와인 리스트'
                : 'Wine List'}
          </h1>
          <div className="mt-2 flex items-center justify-center gap-2 text-[12px] text-[var(--text-secondary)] tabular-nums">
            <span>
              {lang === 'ko'
                ? `와인 ${visibleWines.length}종`
                : `${visibleWines.length} Wines`}
            </span>
            {!isImporterPreview && glassCount > 0 && (
              <>
                <span>·</span>
                <span>
                  {lang === 'ko' ? `글라스 ${glassCount}종` : `${glassCount} By Glass`}
                </span>
              </>
            )}
          </div>
        </div>

        {/* 3 Clean Editorial Tabs: 와인 | 와인 맵 | 생산자 */}
        <div
          className="mt-7 grid grid-cols-3 border-b border-[var(--border-subtle)]"
          role="tablist"
        >
          {(
            [
              ['wines', '와인', 'Wines'],
              ['map', '와인 맵', 'Wine Map'],
              ['producers', '생산자', 'Producers'],
            ] as Array<[GuestTab, string, string]>
          ).map(([tabKey, ko, en]) => {
            const active = activeTab === tabKey;
            return (
              <button
                key={tabKey}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tabKey)}
                className={`border-b-2 pb-3 text-center text-[14px] font-semibold transition-colors ${
                  active
                    ? 'border-[#6B1D2F] text-[var(--text-primary)] dark:border-[#E59BAE]'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {lang === 'ko' ? ko : en}
              </button>
            );
          })}
        </div>

        {/* =======================================================
            TAB 1: 와인 리스트 (Capture 06 — No prices, editorial clarity)
           ======================================================= */}
        {activeTab === 'wines' && (
          <div className="mt-5 space-y-5">
            {/* Serve Filter (전체 | 글라스 | 보틀) + Search */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              {!isImporterPreview && (
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      ['all', '전체', 'All'],
                      ['glass', '글라스', 'Glass'],
                      ['bottle', '보틀', 'Bottle'],
                    ] as Array<[ServeFilter, string, string]>
                  ).map(([key, ko, en]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setServeFilter(key)}
                      className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                        serveFilter === key
                          ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {lang === 'ko' ? ko : en}
                    </button>
                  ))}
                </div>
              )}

              <div className="relative min-w-[180px] flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === 'ko'
                      ? '와인명, 생산자, 품종, 음식 검색'
                      : 'Search wine, producer, grape'
                  }
                  className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 py-1.5 pl-8 pr-8 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#6B1D2F] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Equal-Width Grid */}
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              <button
                type="button"
                onClick={() => setTypeFilter('all')}
                className={`inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-xl px-2 text-[13px] font-semibold ${
                  typeFilter === 'all'
                    ? 'btn-accent'
                    : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
                }`}
              >
                {lang === 'ko' ? '모든 종류' : 'All Types'}
              </button>
              {WINE_TYPE_ORDER.map((tCode) => {
                const cnt = visibleWines.filter((w) => w.type === tCode).length;
                if (cnt === 0) return null;
                return (
                  <button
                    key={tCode}
                    type="button"
                    onClick={() => setTypeFilter(tCode)}
                    className={`inline-flex min-h-[44px] w-full items-center justify-center gap-1 whitespace-nowrap rounded-xl px-2 text-[13px] font-semibold ${
                      typeFilter === tCode
                        ? 'btn-accent'
                        : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <span>{WINE_TYPE_META[tCode][lang]}</span>
                    <span className="tabular-nums opacity-75">{cnt}</span>
                  </button>
                );
              })}
            </div>

            {/* Grouped Wine Sections */}
            {filteredWines.length === 0 ? (
              <div className="py-12 text-center text-[13px] text-[var(--text-secondary)]">
                {lang === 'ko' ? '조건에 맞는 와인이 없습니다.' : 'No wines match your filter.'}
              </div>
            ) : (
              WINE_TYPE_ORDER.map((tCode) => {
                const items = filteredWines.filter((w) => w.type === tCode);
                if (items.length === 0) return null;
                return (
                  <section key={tCode}>
                    <div className="flex items-center gap-3">
                      <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                        {WINE_TYPE_META[tCode][lang]}
                      </h2>
                      <div className="h-px flex-1 bg-[var(--border-subtle)]" />
                      <span className="text-[11px] font-medium tabular-nums text-[var(--text-muted)]">
                        {items.length}
                      </span>
                    </div>

                    <div className="mt-2 divide-y divide-[var(--border-subtle)]">
                      {items.map((w) => {
                        const prod = producerById[w.p];
                        const reg = prod ? regionById[prod.region] : undefined;
                        const note = approvedNoteByWineId[w.id];
                        const vi = venueItemByWineId[w.id];
                        const isGlass =
                          !isImporterPreview && (vi?.serve === 'glass' || vi?.serve === 'both');

                        return (
                          <button
                            key={w.id}
                            type="button"
                            onClick={() => openWine(w.id)}
                            className="group flex w-full items-start gap-3.5 py-4 text-left transition-opacity hover:opacity-85"
                          >
                            {w.photo && (
                              <div className="flex h-20 w-9 shrink-0 items-center justify-center">
                                <img
                                  src={w.photo}
                                  alt={w.name}
                                  loading="lazy"
                                  className="max-h-full max-w-full object-contain drop-shadow-[0_5px_8px_rgba(0,0,0,0.16)] transition-transform duration-200 group-hover:-translate-y-0.5"
                                />
                              </div>
                            )}

                            <div className="min-w-0 flex-1">
                              <div>
                                <span className="font-editorial text-[18px] font-bold text-[var(--text-primary)] group-hover:text-[#6B1D2F] dark:group-hover:text-[#F4B8C6]">
                                  {w.name}
                                </span>
                                {w.vint && (
                                  <span className="ml-2 text-[13px] tabular-nums text-[var(--text-muted)]">
                                    {w.vint}
                                  </span>
                                )}
                              </div>

                              <div className="mt-0.5 text-[12px] font-semibold text-[var(--text-secondary)]">
                                {prod?.name || w.directProducerName}
                              </div>

                              <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                                {prod && <CountryFlag code={prod.country} />}
                                {reg && (
                                  <>
                                    <span>{lang === 'ko' ? reg.countryKo : reg.countryEn}</span>
                                    <span>·</span>
                                    <span>{lang === 'ko' ? reg.nameKo : reg.nameEn}</span>
                                  </>
                                )}
                                {w.grapes && (
                                  <>
                                    <span>·</span>
                                    <span className="truncate">{w.grapes}</span>
                                  </>
                                )}
                              </div>

                              {w.story && (
                                <p className="prose-pretty mt-1.5 line-clamp-1 text-[13px] text-[var(--text-secondary)]">
                                  {w.story}
                                </p>
                              )}

                              {(note || isGlass) && (
                                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                                  {note && (
                                    <span className="rounded border border-[#6B1D2F]/50 px-2 py-0.5 text-[10px] font-bold text-[#6B1D2F] dark:border-[#E59BAE]/50 dark:text-[#E59BAE]">
                                      {lang === 'ko' ? '소믈리에 추천' : 'Sommelier Pick'}
                                    </span>
                                  )}
                                  {isGlass && (
                                    <span className="rounded border border-[var(--border-subtle)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                                      {lang === 'ko' ? '글라스' : 'Glass'}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              })
            )}
          </div>
        )}

        {/* =======================================================
            TAB 2: 와인 맵 (Dual-Country Tabs: 이탈리아·슬로베니아 | 프랑스)
           ======================================================= */}
        {activeTab === 'map' && (
          <div className="mt-5 space-y-5">
            {/* Country Switch Tabs (only countries present in this venue's list) */}
            <div className="flex items-center gap-2">
              {availableMapGroups.includes('it_si') && (
                <button
                  type="button"
                  onClick={() => setMapGroup('it_si')}
                  className={`rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors ${
                    effectiveMapGroup === 'it_si'
                      ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                  }`}
                >
                  {lang === 'ko' ? '이탈리아·슬로베니아' : 'Italy & Slovenia'}
                </button>
              )}
              {availableMapGroups.includes('fr') && (
                <button
                  type="button"
                  onClick={() => setMapGroup('fr')}
                  className={`rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors ${
                    effectiveMapGroup === 'fr'
                      ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                  }`}
                >
                  {lang === 'ko' ? '프랑스' : 'France'}
                </button>
              )}
            </div>

            <WineMapSvg
              mapGroup={effectiveMapGroup}
              regions={regions}
              producerCountsByRegion={producerCountsByRegion}
              selectedRegionId={activeRegion?.id ?? null}
              onSelectRegion={setSelectedRegionId}
              lang={lang}
            />

            {/* Region Equal Grid */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {regionsInCurrentGroup.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedRegionId(r.id)}
                  className={`inline-flex min-h-[44px] w-full items-center justify-center gap-1 whitespace-nowrap rounded-xl px-2 text-[13px] font-semibold ${
                    activeRegion?.id === r.id
                      ? 'btn-accent'
                      : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
                  }`}
                >
                  <span className="truncate">{lang === 'ko' ? r.nameKo : r.nameEn}</span>
                  <span className="shrink-0 tabular-nums opacity-80">
                    {producerCountsByRegion[r.id] ?? 0}
                  </span>
                </button>
              ))}
            </div>

            {/* Selected Region Detail + Sub-areas + Producers */}
            {activeRegion && (
              <div className="border-t border-[var(--border-subtle)] pt-6">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#6B1D2F] dark:text-[#E59BAE]" strokeWidth={1.75} />
                    <h2 className="font-editorial text-[22px] font-bold text-[var(--text-primary)]">
                      {lang === 'ko' ? activeRegion.nameKo : activeRegion.nameEn}
                    </h2>
                  </div>
                  <span className="text-[12px] tabular-nums text-[var(--text-muted)]">
                    {lang === 'ko'
                      ? `생산자 ${activeRegionProducers.length} · 와인 ${activeRegionWineCount}`
                      : `${activeRegionProducers.length} Producers · ${activeRegionWineCount} Wines`}
                  </span>
                </div>

                {activeRegion.photo && (
                  <div className="relative mt-4 overflow-hidden rounded-2xl bg-[var(--bg-tertiary)]">
                    <img
                      src={activeRegion.photo}
                      alt={activeRegion.nameEn}
                      className="max-h-64 w-full object-cover"
                    />
                    {activeRegion.photoCredit && (
                      <span className="absolute bottom-2 right-2.5 rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] text-white">
                        Photo · {activeRegion.photoCredit}
                      </span>
                    )}
                  </div>
                )}

                <p className="prose-pretty mt-4 text-[14px] leading-[1.75] text-[var(--text-primary)]">
                  {lang === 'ko' ? activeRegion.ko : activeRegion.en}
                </p>

                {/* Sub-areas (e.g., Loire 4 sub-appellations) */}
                {activeRegionSubAreas.length > 0 && (
                  <div className="mt-5 space-y-2.5">
                    <div className="text-[11px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                      {lang === 'ko' ? '세부 산지 소개' : 'Sub-Regions'}
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {activeRegionSubAreas.map((sa) => (
                        <div
                          key={sa.name}
                          className="rounded-2xl bg-[var(--bg-tertiary)]/55 p-3.5 text-[12px]"
                        >
                          <div className="font-bold text-[var(--text-primary)]">{sa.name}</div>
                          <p className="prose-pretty mt-1 leading-relaxed text-[var(--text-secondary)]">
                            {lang === 'ko' ? sa.ko : sa.en}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Producers in Region */}
                <div className="mt-5 divide-y divide-[var(--border-subtle)]">
                  {activeRegionProducers.map((prod) => {
                    const cnt = visibleWines.filter((w) => w.p === prod.id).length;
                    return (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => openProducer(prod.id)}
                        className="group flex w-full items-center justify-between gap-3 py-3.5 text-left transition-opacity hover:opacity-85"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="font-editorial text-[17px] font-bold text-[var(--text-primary)] group-hover:text-[#6B1D2F] dark:group-hover:text-[#F4B8C6]">
                            {prod.name}
                          </div>
                          <div className="mt-0.5 text-[12px] text-[var(--text-muted)]">
                            {prod.ko} · {prod.area} ·{' '}
                            {lang === 'ko' ? `와인 ${cnt}` : `${cnt} wines`}
                          </div>
                          <p className="prose-pretty mt-1 line-clamp-2 text-[13px] text-[var(--text-secondary)]">
                            {prod.head}
                          </p>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* =======================================================
            TAB 3: 생산자 리스트 (Grouped by Region)
           ======================================================= */}
        {activeTab === 'producers' && (
          <div className="mt-6 space-y-7">
            {regions.map((reg) => {
              const regProds = visibleProducers.filter((p) => p.region === reg.id);
              if (regProds.length === 0) return null;
              return (
                <section key={reg.id}>
                  <div className="flex items-center gap-3">
                    <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                      {lang === 'ko' ? reg.nameKo : reg.nameEn}
                    </h2>
                    <div className="h-px flex-1 bg-[var(--border-subtle)]" />
                    <span className="text-[11px] font-medium tabular-nums text-[var(--text-muted)]">
                      {regProds.length}
                    </span>
                  </div>

                  <div className="mt-2 divide-y divide-[var(--border-subtle)]">
                    {regProds.map((prod) => {
                      const cnt = visibleWines.filter((w) => w.p === prod.id).length;
                      return (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => openProducer(prod.id)}
                          className="group flex w-full items-start gap-3.5 py-4 text-left transition-opacity hover:opacity-85"
                        >
                          {prod.photos[0] && (
                            <img
                              src={prod.photos[0]}
                              alt={prod.name}
                              loading="lazy"
                              className="h-16 w-16 shrink-0 rounded-2xl object-cover"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="font-editorial text-[18px] font-bold text-[var(--text-primary)] group-hover:text-[#6B1D2F] dark:group-hover:text-[#F4B8C6]">
                              {prod.name}
                            </div>
                            <div className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                              {prod.ko} · {prod.area} ·{' '}
                              {lang === 'ko' ? `와인 ${cnt}` : `${cnt} wines`}
                            </div>
                            <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                              <CountryFlag code={prod.country} />
                              <span>
                                {lang === 'ko' ? reg.countryKo : reg.countryEn} ·{' '}
                                {lang === 'ko' ? reg.nameKo : reg.nameEn}
                              </span>
                            </div>
                            <p className="prose-pretty mt-1.5 text-[13px] text-[var(--text-secondary)]">
                              {prod.head}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
