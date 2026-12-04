import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  ChevronDown,
  ChevronUp,
  MapPin,
  Search,
  Wine,
  X,
} from 'lucide-react';
import type {
  Language,
  ProducerInfo,
  RegionInfo,
  VenueProfile,
  WineCard,
  WineCategory,
} from '../types/storycellar';
import { CATEGORY_LABELS, CATEGORY_ORDER, formatKrw } from '../utils/format';
import { CountryFlag } from './BrandVectors';
import { WineMapSvg } from './WineMapSvg';

type GuestTab = 'wines' | 'map' | 'producers';

interface GuestViewProps {
  lang: Language;
  venue: VenueProfile;
  wines: WineCard[];
  producers: ProducerInfo[];
  regions: RegionInfo[];
  isImporterPreview?: boolean;
  importerName?: string;
}

export const GuestView: React.FC<GuestViewProps> = ({
  lang,
  venue,
  wines,
  producers,
  regions,
  isImporterPreview = false,
  importerName,
}) => {
  const [activeTab, setActiveTab] = useState<GuestTab>('wines');
  const [selectedCategory, setSelectedCategory] = useState<WineCategory | 'all'>('all');
  const [glassOnly, setGlassOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegionId, setSelectedRegionId] = useState<string>('friuli');

  const [activeWineId, setActiveWineId] = useState<string | null>(null);
  const [activeProducerId, setActiveProducerId] = useState<string | null>(null);
  const [storyExpanded, setStoryExpanded] = useState(false);

  const producerById = useMemo(
    () => Object.fromEntries(producers.map((p) => [p.id, p])),
    [producers]
  );
  const regionById = useMemo(
    () => Object.fromEntries(regions.map((r) => [r.id, r])),
    [regions]
  );

  // Visible wines for this venue (or full portfolio if importer preview)
  const visibleWines = useMemo(() => {
    if (isImporterPreview) return wines;
    return wines.filter((w) => {
      const sel = venue.selections[w.id];
      return sel?.enabled && sel?.visibleToGuest && w.stockStatus !== 'sold_out';
    });
  }, [wines, venue.selections, isImporterPreview]);

  const glassCount = useMemo(() => {
    if (isImporterPreview) return 0;
    return visibleWines.filter((w) => venue.selections[w.id]?.byGlass).length;
  }, [visibleWines, venue.selections, isImporterPreview]);

  // Producers represented in visible wines (or all 20 in importer preview)
  const visibleProducers = useMemo(() => {
    if (isImporterPreview) return producers;
    const ids = new Set(visibleWines.map((w) => w.producerId));
    return producers.filter((p) => ids.has(p.id));
  }, [producers, visibleWines, isImporterPreview]);

  const producerCountsByRegion = useMemo(() => {
    const counts: Record<string, number> = {};
    visibleProducers.forEach((p) => {
      counts[p.regionId] = (counts[p.regionId] ?? 0) + 1;
    });
    return counts;
  }, [visibleProducers]);

  const filteredWines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visibleWines.filter((w) => {
      if (selectedCategory !== 'all' && w.category !== selectedCategory) return false;
      if (glassOnly && !venue.selections[w.id]?.byGlass) return false;
      if (!q) return true;
      const prod = producerById[w.producerId];
      const hay = `${w.nameEn} ${w.nameKo} ${w.grapesKo} ${w.subregion} ${w.tastingNotesKo} ${w.pairingKo} ${prod?.nameEn ?? ''} ${prod?.nameKo ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [visibleWines, selectedCategory, glassOnly, searchQuery, venue.selections, producerById]);

  const activeWine = activeWineId ? wines.find((w) => w.id === activeWineId) ?? null : null;
  const activeProducer = activeProducerId
    ? producers.find((p) => p.id === activeProducerId) ?? null
    : null;

  const openWine = (wineId: string) => {
    setActiveProducerId(null);
    setActiveWineId(wineId);
    setStoryExpanded(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProducer = (producerId: string) => {
    setActiveWineId(null);
    setActiveProducerId(producerId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // =========================================================================
  // DETAIL VIEW A: Producer Editorial Story Page (Colleague Ref Images 5 & 6)
  // =========================================================================
  if (activeProducer) {
    const reg = regionById[activeProducer.regionId];
    const prodWines = visibleWines.filter((w) => w.producerId === activeProducer.id);

    return (
      <div className="mx-auto max-w-2xl px-4 py-6 safe-bottom-scroll sm:px-6">
        <button
          type="button"
          onClick={() => setActiveProducerId(null)}
          className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-secondary)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] shadow-xs transition-colors hover:bg-[var(--bg-tertiary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>{lang === 'ko' ? '목록으로 돌아가기' : 'Back to List'}</span>
        </button>

        <article className="somm-card overflow-hidden rounded-3xl">
          {/* Hero Field Photo */}
          {activeProducer.photos[0] && (
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-tertiary)]">
              <img
                src={activeProducer.photos[0]}
                alt={activeProducer.nameEn}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--text-secondary)]">
              <CountryFlag code={activeProducer.countryCode} />
              <span>{lang === 'ko' ? activeProducer.countryKo : activeProducer.countryEn}</span>
              <span>·</span>
              <span>{lang === 'ko' ? reg?.nameKo : reg?.nameEn}</span>
              <span>·</span>
              <span>{activeProducer.subregion}</span>
            </div>

            <h1 className="font-editorial mt-1.5 text-[28px] font-bold tracking-tight text-[var(--text-primary)]">
              {activeProducer.nameEn}
            </h1>
            <p className="text-[14px] text-[var(--text-secondary)]">{activeProducer.nameKo}</p>

            {/* 3-Column Metadata Strip: 마을 | 만드는 이 | 연 생산 */}
            <div className="mt-5 grid grid-cols-3 divide-x divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] py-3.5">
              <div className="pr-3">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  {lang === 'ko' ? '마을' : 'Village'}
                </div>
                <div className="mt-1 text-[13px] font-semibold text-[var(--text-primary)]">
                  {activeProducer.village}
                </div>
              </div>
              <div className="px-3">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  {lang === 'ko' ? '만드는 이' : 'Winemaker'}
                </div>
                <div className="mt-1 text-[13px] font-semibold text-[var(--text-primary)]">
                  {lang === 'ko' ? activeProducer.winemakerKo : activeProducer.winemakerEn}
                </div>
              </div>
              <div className="pl-3">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  {lang === 'ko' ? '연 생산' : 'Production'}
                </div>
                <div className="mt-1 text-[13px] font-semibold tabular-nums text-[var(--text-primary)]">
                  {activeProducer.annualProduction}
                </div>
              </div>
            </div>

            {/* Editorial Pull-Quote */}
            <div className="mt-6">
              <div className="font-editorial text-[28px] leading-none text-[#6B1D2F] dark:text-[#E59BAE]">
                “
              </div>
              <p className="font-editorial mt-1 text-[18px] font-semibold leading-[1.55] text-[var(--text-primary)]">
                {lang === 'ko' ? activeProducer.taglineKo : activeProducer.taglineEn}
              </p>
              <p className="prose-pretty mt-3 text-[14px] leading-[1.72] text-[var(--text-secondary)]">
                {lang === 'ko' ? activeProducer.storyKo : activeProducer.storyEn}
              </p>
            </div>

            {/* Field Photo Gallery */}
            {activeProducer.photos.length > 1 && (
              <div className="mt-7">
                <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                  {lang === 'ko' ? '사진' : 'Gallery'}
                </h2>
                <div className="mt-2.5 flex gap-2.5 overflow-x-auto pb-2">
                  {activeProducer.photos.map((photo, idx) => (
                    <img
                      key={photo}
                      src={photo}
                      alt={`${activeProducer.nameEn} ${idx + 1}`}
                      className="h-36 w-44 shrink-0 rounded-2xl object-cover shadow-xs"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Key Notes ("알아 둘 것") */}
            <div className="mt-7">
              <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                {lang === 'ko' ? '알아 둘 것' : 'Good to Know'}
              </h2>
              <ul className="mt-2.5 space-y-2 text-[14px] leading-[1.6] text-[var(--text-primary)]">
                {(lang === 'ko' ? activeProducer.highlightsKo : activeProducer.highlightsEn).map(
                  (item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[var(--text-muted)]">—</span>
                      <span className="prose-pretty">{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Location Mini Map ("어디에 있나요") */}
            <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
              <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                {lang === 'ko' ? '어디에 있나요' : 'Where in the World'}
              </h2>
              <div className="mt-2">
                <WineMapSvg
                  regions={regions}
                  producerCountsByRegion={producerCountsByRegion}
                  selectedRegionId={activeProducer.regionId}
                  highlightOnlyId={activeProducer.regionId}
                  lang={lang}
                  compact
                />
              </div>
            </div>

            {/* Producer's Wines */}
            {prodWines.length > 0 && (
              <div className="mt-6 border-t border-[var(--border-subtle)] pt-6">
                <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                  {lang === 'ko'
                    ? `이 생산자의 와인 (${prodWines.length})`
                    : `Wines from ${activeProducer.nameEn} (${prodWines.length})`}
                </h2>
                <div className="mt-3 divide-y divide-[var(--border-subtle)]">
                  {prodWines.map((w) => {
                    const sel = venue.selections[w.id];
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => openWine(w.id)}
                        className="flex w-full items-center justify-between gap-3 py-3 text-left transition-opacity hover:opacity-80"
                      >
                        <div className="flex items-center gap-3.5">
                          {w.photo && (
                            <img
                              src={w.photo}
                              alt={w.nameEn}
                              className="h-14 w-8 shrink-0 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.16)]"
                            />
                          )}
                          <div>
                            <div className="font-editorial text-[15px] font-bold text-[var(--text-primary)]">
                              {w.nameEn}{' '}
                              <span className="font-sans text-[12px] font-normal tabular-nums text-[var(--text-muted)]">
                                {w.vintage}
                              </span>
                            </div>
                            <div className="text-[12px] text-[var(--text-secondary)]">
                              {w.grapesKo}
                            </div>
                          </div>
                        </div>
                        {!isImporterPreview && sel?.bottlePrice && (
                          <div className="text-right text-[13px] font-semibold tabular-nums text-[var(--text-primary)]">
                            {formatKrw(sel.bottlePrice, lang)}
                          </div>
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
  // DETAIL VIEW B: Wine Detail Page (Colleague Ref Image 8)
  // =========================================================================
  if (activeWine) {
    const prod = producerById[activeWine.producerId];
    const reg = regionById[activeWine.regionId];
    const sel = venue.selections[activeWine.id];

    return (
      <div className="mx-auto max-w-2xl px-4 py-6 safe-bottom-scroll sm:px-6">
        <button
          type="button"
          onClick={() => setActiveWineId(null)}
          className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-secondary)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] shadow-xs transition-colors hover:bg-[var(--bg-tertiary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>{lang === 'ko' ? '와인 리스트로' : 'Back to Wine List'}</span>
        </button>

        <article className="somm-card overflow-hidden rounded-3xl">
          {/* Editorial Floating-Bottle Hero Stage (No boxy background frame!) */}
          <div className="relative flex flex-col-reverse items-center justify-between gap-6 border-b border-[var(--border-subtle)] bg-gradient-to-b from-[var(--bg-tertiary)]/40 via-[var(--bg-secondary)] to-[var(--bg-secondary)] px-6 pb-7 pt-8 sm:flex-row sm:items-end sm:px-9 sm:pb-8 sm:pt-10">
            <div className="min-w-0 flex-1 text-center sm:text-left">
              <div className="inline-flex flex-wrap items-center justify-center gap-1.5 text-[12px] font-medium text-[var(--text-secondary)] sm:justify-start">
                <CountryFlag code={activeWine.countryCode} />
                <span>{lang === 'ko' ? activeWine.countryKo : activeWine.countryEn}</span>
                <span>·</span>
                <span>{lang === 'ko' ? reg?.nameKo : reg?.nameEn}</span>
                <span>·</span>
                <span className="font-semibold text-[#6B1D2F] dark:text-[#E59BAE]">
                  {CATEGORY_LABELS[activeWine.category][lang]}
                </span>
              </div>

              <h1 className="font-editorial mt-2 text-[32px] font-bold leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-[36px]">
                {activeWine.nameEn}{' '}
                <span className="font-sans text-[19px] font-normal tabular-nums text-[var(--text-muted)] sm:text-[22px]">
                  {activeWine.vintage}
                </span>
              </h1>

              <p className="mt-1.5 text-[14px] font-medium text-[var(--text-secondary)]">
                {prod ? `${prod.nameEn} · ${prod.nameKo}` : activeWine.nameKo}
              </p>

              {/* Venue Prices (if guest view) */}
              {!isImporterPreview && sel && (
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  {sel.byBottle && (
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-3.5 py-1 text-[13px] font-bold tabular-nums text-[var(--text-primary)]">
                      Bottle {formatKrw(sel.bottlePrice, lang)}
                    </span>
                  )}
                  {sel.byGlass && sel.glassPrice && (
                    <span className="rounded-full bg-[var(--bg-card-tint)] px-3.5 py-1 text-[13px] font-bold tabular-nums text-[#6B1D2F] dark:text-[#F4B8C6]">
                      Glass {formatKrw(sel.glassPrice, lang)}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Clean Transparent Bottle Cutout Standing Directly on Editorial Surface */}
            {activeWine.photo && (
              <div className="relative flex shrink-0 items-end justify-center sm:pr-2">
                <img
                  src={activeWine.photo}
                  alt={activeWine.nameEn}
                  className="h-56 w-auto max-w-[150px] object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.22)] sm:h-64"
                />
              </div>
            )}
          </div>

          <div className="p-6 sm:p-9">
            {/* Clean 3-Column Spec Strip */}
            <div className="grid grid-cols-2 gap-4 border-b border-[var(--border-subtle)] pb-5 text-[13px] sm:grid-cols-3">
              <div>
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  {lang === 'ko' ? '품종' : 'Grapes'}
                </div>
                <div className="mt-1 font-semibold text-[var(--text-primary)]">
                  {activeWine.grapesKo}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  {lang === 'ko' ? '산지 · 알콜' : 'Appellation · ABV'}
                </div>
                <div className="mt-1 font-semibold tabular-nums text-[var(--text-primary)]">
                  {activeWine.subregion} · {activeWine.abv}
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  {lang === 'ko' ? '숙성' : 'Aging'}
                </div>
                <div className="mt-1 font-semibold text-[var(--text-primary)]">
                  {activeWine.agingKo}
                </div>
              </div>
            </div>

            {/* Editorial Pull-Quote */}
            <div className="mt-6">
              <div className="font-editorial text-[30px] leading-none text-[#6B1D2F] dark:text-[#E59BAE]">
                “
              </div>
              <p className="font-editorial mt-1 text-[20px] font-semibold leading-[1.55] text-[var(--text-primary)]">
                {lang === 'ko' ? activeWine.oneLinerKo : activeWine.oneLinerEn}
              </p>
            </div>

            {/* Structured Story Blocks */}
            <div className="mt-6 space-y-5">
              <div>
                <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                  {lang === 'ko' ? '잔 속의 맛' : 'In the Glass'}
                </h2>
                <p className="prose-pretty mt-1.5 text-[15px] leading-[1.68] text-[var(--text-primary)]">
                  {activeWine.tastingNotesKo}
                </p>
              </div>

              <div>
                <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                  {lang === 'ko' ? '이렇게 즐겨요' : 'Food Pairing'}
                </h2>
                <p className="prose-pretty mt-1.5 text-[15px] leading-[1.68] text-[var(--text-primary)]">
                  {activeWine.pairingKo}
                </p>
              </div>

              <div>
                <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                  {lang === 'ko' ? '양조' : 'Vinification'}
                </h2>
                <p className="mt-1 text-[14px] text-[var(--text-primary)]">
                  {activeWine.vinificationKo}
                </p>
              </div>

            {/* Collapsible Full Importer Story (collapsed by default to keep it airy!) */}
            {activeWine.descriptionKo && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setStoryExpanded((p) => !p)}
                  aria-expanded={storyExpanded}
                  className="inline-flex w-full items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-tertiary)]"
                >
                  <span>{lang === 'ko' ? '수입사 상세 이야기 더 읽기' : 'Read Full Importer Note'}</span>
                  {storyExpanded ? (
                    <ChevronUp className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
                  )}
                </button>
                {storyExpanded && (
                  <p className="prose-pretty mt-2.5 rounded-2xl bg-[var(--bg-tertiary)]/55 p-4 text-[14px] leading-[1.72] text-[var(--text-primary)]">
                    {activeWine.descriptionKo}
                  </p>
                )}
              </div>
            )}

            {/* Overseas Michelin / Iconic Restaurant References */}
            {activeWine.restaurants.length > 0 && (
              <div className="border-t border-[var(--border-subtle)] pt-5">
                <div className="flex items-center gap-1.5 text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                  <Award className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>
                    {lang === 'ko'
                      ? `해외 미슐랭 · 아이코닉 레스토랑 리스팅 (${activeWine.restaurants.length})`
                      : `Featured at Michelin & Iconic Restaurants (${activeWine.restaurants.length})`}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {activeWine.restaurants.map((rest) => (
                    <span
                      key={rest.name}
                      className="rounded-full bg-[var(--bg-tertiary)] px-3 py-1 text-[11px] font-medium text-[var(--text-primary)]"
                    >
                      {rest.name}{' '}
                      <span className="text-[var(--text-muted)]">({rest.location})</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Producer Link Card (Matching Colleague Ref Image 8 bottom card) */}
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
                      alt={prod.nameEn}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="font-editorial text-[17px] font-bold text-[var(--text-primary)]">
                      {prod.nameEn}
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[12px] text-[var(--text-secondary)]">
                      {lang === 'ko' ? prod.taglineKo : prod.taglineEn}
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
  // MAIN GUEST VIEW: Editorial Title Banner + 3 Tabs (와인 | 와인 맵 | 생산자)
  // =========================================================================
  const selectedRegion = regionById[selectedRegionId] ?? regions[0];
  const selectedRegionProducers = visibleProducers.filter(
    (p) => p.regionId === selectedRegion?.id
  );
  const selectedRegionWinesCount = visibleWines.filter(
    (w) => w.regionId === selectedRegion?.id
  ).length;

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 safe-bottom-scroll sm:px-6">
      <div className="somm-card rounded-3xl px-5 py-7 sm:px-8 sm:py-9">
        {/* Editorial Title Crest (Colleague Ref Image 1 adapted to Sommelier On palette) */}
        <div className="text-center">
          <div className="inline-block border-y border-[#6B1D2F]/40 px-4 py-1 text-[12px] font-bold tracking-[0.28em] text-[#6B1D2F] uppercase dark:border-[#E59BAE]/40 dark:text-[#E59BAE]">
            {isImporterPreview
              ? importerName ?? 'CANNONAU PORTFOLIO'
              : venue.nameEn}
          </div>
          <h1 className="font-editorial mt-3 text-[28px] font-bold tracking-tight text-[var(--text-primary)]">
            {isImporterPreview
              ? lang === 'ko'
                ? '수입사 공식 포트폴리오'
                : 'Importer Portfolio'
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
                  {lang === 'ko' ? `글라스 ${glassCount}종` : `${glassCount} By the Glass`}
                </span>
              </>
            )}
            <span>·</span>
            <span>
              {lang === 'ko'
                ? `생산자 ${visibleProducers.length}곳`
                : `${visibleProducers.length} Producers`}
            </span>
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
            TAB 1: 와인 리스트 (Categorized Editorial Menu)
           ======================================================= */}
        {activeTab === 'wines' && (
          <div className="mt-5 space-y-6">
            {/* Compact Search + Category Filter Strip */}
            <div className="space-y-2.5">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === 'ko'
                      ? '와인명, 생산자, 품종, 어울리는 음식 검색...'
                      : 'Search wine, producer, grape, pairing...'
                  }
                  className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 py-2.5 pl-10 pr-9 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#6B1D2F] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                    selectedCategory === 'all'
                      ? 'btn-accent'
                      : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {lang === 'ko' ? '전체' : 'All'}
                </button>
                {CATEGORY_ORDER.map((cat) => {
                  const count = visibleWines.filter((w) => w.category === cat).length;
                  if (count === 0) return null;
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                        active
                          ? 'btn-accent'
                          : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {CATEGORY_LABELS[cat][lang]} <span className="tabular-nums opacity-75">{count}</span>
                    </button>
                  );
                })}
                {!isImporterPreview && glassCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setGlassOnly((p) => !p)}
                    className={`ml-auto inline-flex items-center gap-1 rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                      glassOnly
                        ? 'bg-[var(--bg-card-tint)] text-[#6B1D2F] ring-1 ring-[#6B1D2F] dark:text-[#F4B8C6]'
                        : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Wine className="h-3 w-3" strokeWidth={1.75} />
                    <span>{lang === 'ko' ? '글라스만' : 'By Glass'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Categorized Wine Sections */}
            {filteredWines.length === 0 ? (
              <div className="py-12 text-center text-[13px] text-[var(--text-secondary)]">
                {lang === 'ko'
                  ? '조건에 맞는 와인이 없습니다.'
                  : 'No wines match your filter.'}
              </div>
            ) : (
              CATEGORY_ORDER.map((cat) => {
                const items = filteredWines.filter((w) => w.category === cat);
                if (items.length === 0) return null;
                return (
                  <section key={cat}>
                    <div className="flex items-center gap-3">
                      <h2 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
                        {CATEGORY_LABELS[cat][lang]}
                      </h2>
                      <div className="h-px flex-1 bg-[var(--border-subtle)]" />
                      <span className="text-[11px] font-medium tabular-nums text-[var(--text-muted)]">
                        {items.length}
                      </span>
                    </div>

                    <div className="mt-2 divide-y divide-[var(--border-subtle)]">
                      {items.map((w) => {
                        const prod = producerById[w.producerId];
                        const reg = regionById[w.regionId];
                        const sel = venue.selections[w.id];
                        return (
                          <button
                            key={w.id}
                            type="button"
                            onClick={() => openWine(w.id)}
                            className="group flex w-full items-start gap-3.5 py-4 text-left transition-opacity hover:opacity-85"
                          >
                            {w.photo && (
                              <div className="flex h-20 w-10 shrink-0 items-center justify-center">
                                <img
                                  src={w.photo}
                                  alt={w.nameEn}
                                  loading="lazy"
                                  className="max-h-full max-w-full object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.16)] transition-transform duration-200 group-hover:-translate-y-0.5"
                                />
                              </div>
                            )}

                            <div className="min-w-0 flex-1">
                              <div className="flex items-baseline justify-between gap-2">
                                <div className="min-w-0">
                                  <span className="font-editorial text-[17px] font-bold text-[var(--text-primary)] group-hover:text-[#6B1D2F] dark:group-hover:text-[#F4B8C6]">
                                    {w.nameEn}
                                  </span>
                                  <span className="ml-2 text-[12px] tabular-nums text-[var(--text-muted)]">
                                    {w.vintage}
                                  </span>
                                </div>
                                {!isImporterPreview && sel && (
                                  <div className="shrink-0 text-right tabular-nums">
                                    <div className="text-[13px] font-bold text-[var(--text-primary)]">
                                      {formatKrw(sel.bottlePrice, lang)}
                                    </div>
                                    {sel.byGlass && sel.glassPrice && (
                                      <div className="text-[11px] font-medium text-[#6B1D2F] dark:text-[#E59BAE]">
                                        Glass {formatKrw(sel.glassPrice, lang)}
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>

                              <div className="mt-0.5 text-[12px] font-medium text-[var(--text-secondary)]">
                                {prod?.nameEn}
                              </div>

                              <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                                <CountryFlag code={w.countryCode} />
                                <span>{lang === 'ko' ? w.countryKo : w.countryEn}</span>
                                <span>·</span>
                                <span>{lang === 'ko' ? reg?.nameKo : reg?.nameEn}</span>
                                <span>·</span>
                                <span className="truncate">{w.grapesKo}</span>
                              </div>

                              <p className="prose-pretty mt-1.5 line-clamp-1 text-[13px] text-[var(--text-secondary)]">
                                {lang === 'ko' ? w.oneLinerKo : w.oneLinerEn}
                              </p>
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
            TAB 2: 와인 맵 (Interactive SVG Map + Region Photo & Producers)
           ======================================================= */}
        {activeTab === 'map' && (
          <div className="mt-6 space-y-6">
            <p className="text-center text-[12px] text-[var(--text-secondary)]">
              {lang === 'ko'
                ? '지도에서 산지를 선택하면 포도밭 이야기와 해당 지역 생산자를 볼 수 있습니다.'
                : 'Select a region on the map to explore its terroir and artisanal producers.'}
            </p>

            <WineMapSvg
              regions={regions}
              producerCountsByRegion={producerCountsByRegion}
              selectedRegionId={selectedRegionId}
              onSelectRegion={setSelectedRegionId}
              lang={lang}
            />

            {/* Region Quick Chips for mobile accessibility */}
            <div className="flex flex-wrap justify-center gap-1.5">
              {regions.map((r) => {
                const count = producerCountsByRegion[r.id] ?? 0;
                if (count === 0) return null;
                const active = selectedRegionId === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRegionId(r.id)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      active
                        ? 'btn-accent'
                        : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {lang === 'ko' ? r.nameKo : r.nameEn}{' '}
                    <span className="tabular-nums opacity-80">{count}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Region Editorial Story Card (Matching Colleague Ref Image 3) */}
            {selectedRegion && (
              <div className="border-t border-[var(--border-subtle)] pt-6">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#6B1D2F] dark:text-[#E59BAE]" strokeWidth={1.75} />
                    <h2 className="font-editorial text-[22px] font-bold text-[var(--text-primary)]">
                      {lang === 'ko' ? selectedRegion.nameKo : selectedRegion.nameEn}
                    </h2>
                  </div>
                  <span className="text-[12px] tabular-nums text-[var(--text-muted)]">
                    {lang === 'ko'
                      ? `생산자 ${selectedRegionProducers.length} · 와인 ${selectedRegionWinesCount}`
                      : `${selectedRegionProducers.length} Producers · ${selectedRegionWinesCount} Wines`}
                  </span>
                </div>

                {selectedRegion.photo && (
                  <div className="mt-4 overflow-hidden rounded-2xl bg-[var(--bg-tertiary)]">
                    <img
                      src={selectedRegion.photo}
                      alt={selectedRegion.nameEn}
                      className="max-h-64 w-full object-cover"
                    />
                  </div>
                )}

                <p className="prose-pretty mt-4 text-[14px] leading-[1.72] text-[var(--text-primary)]">
                  {lang === 'ko'
                    ? selectedRegion.descriptionKo
                    : selectedRegion.descriptionEn}
                </p>

                <div className="mt-5 divide-y divide-[var(--border-subtle)]">
                  {selectedRegionProducers.map((prod) => {
                    const count = visibleWines.filter((w) => w.producerId === prod.id).length;
                    return (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => openProducer(prod.id)}
                        className="group flex w-full items-center justify-between gap-3 py-3.5 text-left transition-opacity hover:opacity-85"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="font-editorial text-[17px] font-bold text-[var(--text-primary)] group-hover:text-[#6B1D2F] dark:group-hover:text-[#F4B8C6]">
                            {prod.nameEn}
                          </div>
                          <div className="mt-0.5 text-[12px] text-[var(--text-muted)]">
                            {prod.nameKo} · {prod.subregion} ·{' '}
                            {lang === 'ko' ? `와인 ${count}` : `${count} wines`}
                          </div>
                          <p className="prose-pretty mt-1 line-clamp-2 text-[13px] text-[var(--text-secondary)]">
                            {lang === 'ko' ? prod.taglineKo : prod.taglineEn}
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
            TAB 3: 생산자 리스트 (Grouped by Region — Colleague Ref Image 4)
           ======================================================= */}
        {activeTab === 'producers' && (
          <div className="mt-6 space-y-7">
            {regions.map((reg) => {
              const regProds = visibleProducers.filter((p) => p.regionId === reg.id);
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
                      const count = visibleWines.filter((w) => w.producerId === prod.id).length;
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
                              alt={prod.nameEn}
                              loading="lazy"
                              className="h-16 w-16 shrink-0 rounded-2xl object-cover"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="font-editorial text-[18px] font-bold text-[var(--text-primary)] group-hover:text-[#6B1D2F] dark:group-hover:text-[#F4B8C6]">
                              {prod.nameEn}
                            </div>
                            <div className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                              {prod.nameKo} · {prod.subregion} ·{' '}
                              {lang === 'ko' ? `와인 ${count}` : `${count} wines`}
                            </div>
                            <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                              <CountryFlag code={prod.countryCode} />
                              <span>
                                {lang === 'ko' ? prod.countryKo : prod.countryEn} ·{' '}
                                {lang === 'ko' ? reg.nameKo : reg.nameEn}
                              </span>
                            </div>
                            <p className="prose-pretty mt-1.5 text-[13px] text-[var(--text-secondary)]">
                              {lang === 'ko' ? prod.taglineKo : prod.taglineEn}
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
