import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Plus,
  Printer,
  Search,
  Sparkles,
  Wine,
} from 'lucide-react';
import type {
  Language,
  ProducerInfo,
  VenueProfile,
  VenueWineSelection,
  WineCard,
  WineCategory,
} from '../types/storycellar';
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  STOCK_LABELS,
  formatKrw,
} from '../utils/format';
import { CountryFlag, QrVisualSvg } from './BrandVectors';

type VenueSubTab = 'picker' | 'staff' | 'menu';
type MenuLayoutMode = 'glass_bottle' | 'by_category';

interface VenueViewProps {
  lang: Language;
  venue: VenueProfile;
  wines: WineCard[];
  producers: ProducerInfo[];
  onToggleWine: (wineId: string) => void;
  onUpdateSelection: (wineId: string, patch: Partial<VenueWineSelection>) => void;
  onPreviewGuest: () => void;
}

export const VenueView: React.FC<VenueViewProps> = ({
  lang,
  venue,
  wines,
  producers,
  onToggleWine,
  onUpdateSelection,
  onPreviewGuest,
}) => {
  const [subTab, setSubTab] = useState<VenueSubTab>('picker');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCat, setFilterCat] = useState<WineCategory | 'all'>('all');
  const [onlySelected, setOnlySelected] = useState(false);

  // Staff Card FAQ expand state
  const [openFaqWineId, setOpenFaqWineId] = useState<string | null>(null);

  // A4 Menu options
  const [menuLang, setMenuLang] = useState<Language>(lang);
  const [menuLayout, setMenuLayout] = useState<MenuLayoutMode>('glass_bottle');

  const producerById = useMemo(
    () => Object.fromEntries(producers.map((p) => [p.id, p])),
    [producers]
  );

  const selectedWines = useMemo(
    () => wines.filter((w) => venue.selections[w.id]?.enabled),
    [wines, venue.selections]
  );

  const glassWines = useMemo(
    () =>
      selectedWines.filter(
        (w) => venue.selections[w.id]?.byGlass && venue.selections[w.id]?.visibleToGuest
      ),
    [selectedWines, venue.selections]
  );

  const guestVisibleWines = useMemo(
    () =>
      selectedWines.filter(
        (w) => venue.selections[w.id]?.visibleToGuest && w.stockStatus !== 'sold_out'
      ),
    [selectedWines, venue.selections]
  );

  const filteredPortfolio = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return wines.filter((w) => {
      if (filterCat !== 'all' && w.category !== filterCat) return false;
      if (onlySelected && !venue.selections[w.id]?.enabled) return false;
      if (!q) return true;
      const prod = producerById[w.producerId];
      const hay = `${w.nameEn} ${w.nameKo} ${w.grapesKo} ${w.subregion} ${prod?.nameEn ?? ''} ${prod?.nameKo ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [wines, filterCat, onlySelected, searchQuery, venue.selections, producerById]);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?venue=${venue.id}`
      : `https://sommon.kr/?venue=${venue.id}`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 safe-bottom-scroll sm:px-6">
      {/* Venue Dashboard Header */}
      <div className="no-print mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-[var(--bg-card-tint)] px-3 py-0.5 text-[11px] font-bold text-[#6B1D2F] dark:text-[#F4B8C6]">
            {lang === 'ko' ? '업장 운영 화면' : 'Venue Workspace'}
          </span>
          <h1 className="mt-1.5 text-[24px] font-bold tracking-tight text-[var(--text-primary)]">
            {lang === 'ko' ? venue.nameKo : venue.nameEn}
          </h1>
          <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
            {lang === 'ko'
              ? `우리 와인 리스트 ${selectedWines.length}종 · 글라스 ${glassWines.length}종 · 손님 QR 노출 ${guestVisibleWines.length}종`
              : `${selectedWines.length} Listed · ${glassWines.length} By Glass · ${guestVisibleWines.length} Live on Guest QR`}
          </p>
        </div>

        <button
          type="button"
          onClick={onPreviewGuest}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-secondary)] px-4 py-2 text-[12px] font-semibold text-[var(--text-primary)] shadow-xs transition-colors hover:bg-[var(--bg-tertiary)]"
        >
          <Eye className="h-3.5 w-3.5 text-[#6B1D2F] dark:text-[#E59BAE]" strokeWidth={1.5} />
          <span>{lang === 'ko' ? '손님 QR 화면 미리보기' : 'Preview Guest QR'}</span>
        </button>
      </div>

      {/* 3 Venue Sub-Tabs: 와인 고르기 | 직원 카드 | A4 메뉴판 */}
      <div
        className="no-print somm-card mb-6 flex flex-wrap items-center gap-1.5 rounded-2xl p-1.5"
        role="tablist"
      >
        {(
          [
            ['picker', Wine, '와인 고르기 · 가격 설정', 'Wine Picker & Pricing'],
            ['staff', BookOpen, '직원 30초 카드', 'Staff 30s Cards'],
            ['menu', Printer, 'A4 메뉴판 · QR 출력', 'A4 Print Menu & QR'],
          ] as Array<[VenueSubTab, typeof Wine, string, string]>
        ).map(([key, Icon, ko, en]) => {
          const active = subTab === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(key)}
              data-surface={active ? 'accent' : undefined}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-colors ${
                active
                  ? 'btn-accent shadow-xs'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span>{lang === 'ko' ? ko : en}</span>
            </button>
          );
        })}
      </div>

      {/* =================================================================
          SUB-TAB 1: 와인 고르기 (Slide 9)
         ================================================================= */}
      {subTab === 'picker' && (
        <div className="space-y-4">
          <div className="somm-card rounded-3xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative min-w-[220px] flex-1">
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
                      ? '수입사 포트폴리오에서 와인명·생산자·품종 검색...'
                      : 'Search importer portfolio...'
                  }
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 py-2 pl-10 pr-3 text-[13px] text-[var(--text-primary)] focus:border-[#6B1D2F] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setOnlySelected((p) => !p)}
                className={`rounded-xl px-3.5 py-2 text-[12px] font-semibold transition-colors ${
                  onlySelected
                    ? 'btn-accent'
                    : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]'
                }`}
              >
                {lang === 'ko'
                  ? `우리 리스트만 (${selectedWines.length})`
                  : `Selected Only (${selectedWines.length})`}
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setFilterCat('all')}
                className={`rounded-full px-3 py-1 text-[12px] font-semibold ${
                  filterCat === 'all'
                    ? 'btn-accent'
                    : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
                }`}
              >
                {lang === 'ko' ? `전체 (${wines.length})` : `All (${wines.length})`}
              </button>
              {CATEGORY_ORDER.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCat(cat)}
                  className={`rounded-full px-3 py-1 text-[12px] font-semibold ${
                    filterCat === cat
                      ? 'btn-accent'
                      : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
                  }`}
                >
                  {CATEGORY_LABELS[cat][lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredPortfolio.map((w) => {
              const sel = venue.selections[w.id];
              const isAdded = Boolean(sel?.enabled);
              const prod = producerById[w.producerId];
              const st = STOCK_LABELS[w.stockStatus];

              return (
                <div
                  key={w.id}
                  className={`rounded-2xl p-4 transition-all ${
                    isAdded ? 'somm-card-selected' : 'somm-card'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex min-w-0 flex-1 items-start gap-3.5">
                      {w.photo && (
                        <div className="flex h-16 w-9 shrink-0 items-center justify-center">
                          <img
                            src={w.photo}
                            alt={w.nameEn}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.16)]"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-editorial text-[16px] font-bold text-[var(--text-primary)]">
                            {w.nameEn}
                          </span>
                          <span className="text-[12px] tabular-nums text-[var(--text-muted)]">
                            {w.vintage}
                          </span>
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${st.tone}`}>
                            {st[lang]}
                          </span>
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[12px] text-[var(--text-secondary)]">
                          <CountryFlag code={w.countryCode} />
                          <span className="font-semibold">{prod?.nameEn}</span>
                          <span>·</span>
                          <span>{w.subregion}</span>
                          <span>·</span>
                          <span>{w.grapesKo}</span>
                        </div>
                        <p className="mt-1 line-clamp-1 text-[12px] text-[var(--text-muted)]">
                          {w.oneLinerKo}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleWine(w.id)}
                      data-surface={isAdded ? 'accent' : undefined}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-semibold transition-colors ${
                        isAdded
                          ? 'btn-accent'
                          : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:opacity-85'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>{lang === 'ko' ? '리스트에 담김' : 'Listed'}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>{lang === 'ko' ? '우리 리스트에 추가' : 'Add to List'}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Venue-specific Pricing & Visibility Controls when Added */}
                  {isAdded && sel && (
                    <div className="mt-3.5 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-3 text-[12px]">
                      <label className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                        <span>{lang === 'ko' ? '보틀 판매가' : 'Bottle'}</span>
                        <input
                          type="number"
                          step={5000}
                          value={sel.bottlePrice}
                          onChange={(e) =>
                            onUpdateSelection(w.id, {
                              bottlePrice: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="w-28 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-right font-semibold tabular-nums text-[var(--text-primary)] focus:border-[#6B1D2F] focus:outline-none"
                        />
                        <span className="text-[var(--text-muted)]">원</span>
                      </label>

                      <label className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[var(--text-primary)]">
                        <input
                          type="checkbox"
                          checked={sel.byGlass}
                          onChange={(e) =>
                            onUpdateSelection(w.id, {
                              byGlass: e.target.checked,
                              glassPrice: sel.glassPrice ?? Math.round(sel.bottlePrice / 6000) * 1000,
                            })
                          }
                          className="h-4 w-4 accent-[#6B1D2F]"
                        />
                        <span>{lang === 'ko' ? '글라스 판매' : 'By Glass'}</span>
                      </label>

                      {sel.byGlass && (
                        <label className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                          <input
                            type="number"
                            step={1000}
                            value={sel.glassPrice ?? 20000}
                            onChange={(e) =>
                              onUpdateSelection(w.id, {
                                glassPrice: Math.max(0, Number(e.target.value) || 0),
                              })
                            }
                            className="w-24 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-right font-semibold tabular-nums text-[var(--text-primary)] focus:border-[#6B1D2F] focus:outline-none"
                          />
                          <span className="text-[var(--text-muted)]">원/잔</span>
                        </label>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          onUpdateSelection(w.id, { visibleToGuest: !sel.visibleToGuest })
                        }
                        className={`ml-auto inline-flex items-center gap-1 rounded-full px-3 py-1 font-semibold transition-colors ${
                          sel.visibleToGuest
                            ? 'bg-[var(--success-bg)] text-[var(--success-text)]'
                            : 'bg-[var(--bg-tertiary)] text-[var(--text-muted)]'
                        }`}
                      >
                        {sel.visibleToGuest ? (
                          <>
                            <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span>{lang === 'ko' ? '손님 QR 노출 중' : 'Visible'}</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span>{lang === 'ko' ? '손님 숨김' : 'Hidden'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================
          SUB-TAB 2: 직원 30초 카드 (Slide 10)
         ================================================================= */}
      {subTab === 'staff' && (
        <div className="space-y-4">
          <div className="somm-card rounded-3xl p-5">
            <div className="flex items-center gap-2 text-[14px] font-bold text-[var(--text-primary)]">
              <Sparkles className="h-4 w-4 text-[#6B1D2F] dark:text-[#E59BAE]" strokeWidth={1.5} />
              <span>
                {lang === 'ko'
                  ? '소믈리에가 없어도 모든 직원이 같은 수준으로 설명하는 30초 치트시트'
                  : '30-Second Staff Service Cards — Consistent Table Explanations'}
              </span>
            </div>
            <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
              {lang === 'ko'
                ? '우리 업장 리스트에 담긴 와인의 수입사 공식 30초 설명, 추천 페어링, 손님 예상 질문과 답을 한곳에 정리했습니다.'
                : 'Every listed wine comes with an importer-verified 30s pitch, pairing guide, and guest Q&A.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {selectedWines.map((w) => {
              const prod = producerById[w.producerId];
              const sel = venue.selections[w.id];
              const faqOpen = openFaqWineId === w.id;
              return (
                <article key={w.id} className="somm-card flex flex-col justify-between rounded-3xl p-5">
                  <div>
                    <div className="flex items-start gap-3.5">
                      {w.photo && (
                        <div className="flex h-20 w-10 shrink-0 items-center justify-center">
                          <img
                            src={w.photo}
                            alt={w.nameEn}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain drop-shadow-[0_5px_10px_rgba(0,0,0,0.16)]"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-[#6B1D2F] dark:text-[#E59BAE]">
                            {CATEGORY_LABELS[w.category][lang]}
                          </span>
                          {sel && (
                            <span className="text-[12px] font-bold tabular-nums text-[var(--text-primary)]">
                              {formatKrw(sel.bottlePrice, lang)}
                              {sel.byGlass && sel.glassPrice
                                ? ` · G ${formatKrw(sel.glassPrice, lang)}`
                                : ''}
                            </span>
                          )}
                        </div>
                        <h3 className="font-editorial mt-0.5 text-[17px] font-bold text-[var(--text-primary)]">
                          {w.nameEn}{' '}
                          <span className="font-sans text-[12px] font-normal tabular-nums text-[var(--text-muted)]">
                            {w.vintage}
                          </span>
                        </h3>
                        <div className="text-[12px] text-[var(--text-secondary)]">
                          {prod?.nameKo} ({prod?.nameEn}) · {w.grapesKo}
                        </div>
                      </div>
                    </div>

                    {/* 30-Second Table Pitch */}
                    <div className="mt-4 rounded-2xl border-l-[3px] border-[#6B1D2F] bg-[var(--bg-tertiary)]/60 p-3.5">
                      <div className="text-[11px] font-bold text-[#6B1D2F] dark:text-[#E59BAE]">
                        {lang === 'ko' ? '30초 테이블 설명 멘트' : '30-Second Table Pitch'}
                      </div>
                      <p className="prose-pretty mt-1 text-[13px] leading-[1.65] text-[var(--text-primary)]">
                        {lang === 'ko' ? w.staffTalk30sKo : w.staffTalk30sEn}
                      </p>
                    </div>

                    <div className="mt-3 text-[12px]">
                      <span className="font-bold text-[var(--text-secondary)]">
                        {lang === 'ko' ? '추천 페어링: ' : 'Pairing: '}
                      </span>
                      <span className="text-[var(--text-primary)]">{w.pairingKo}</span>
                    </div>
                  </div>

                  {/* Collapsible Guest Q&A */}
                  <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                    <button
                      type="button"
                      onClick={() => setOpenFaqWineId(faqOpen ? null : w.id)}
                      className="flex w-full items-center justify-between text-[12px] font-semibold text-[#6B1D2F] dark:text-[#E59BAE]"
                    >
                      <span>
                        {lang === 'ko'
                          ? `손님 자주 묻는 질문 · 답 (${w.staffFaq.length})`
                          : `Guest Q&A (${w.staffFaq.length})`}
                      </span>
                      {faqOpen ? (
                        <ChevronUp className="h-4 w-4" strokeWidth={1.5} />
                      ) : (
                        <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
                      )}
                    </button>
                    {faqOpen && (
                      <div className="mt-2.5 space-y-2.5">
                        {w.staffFaq.map((fq, i) => (
                          <div key={i} className="rounded-xl bg-[var(--bg-primary)]/70 p-2.5 text-[12px]">
                            <div className="font-bold text-[var(--text-primary)]">
                              Q. {lang === 'ko' ? fq.qKo : fq.qEn}
                            </div>
                            <div className="mt-0.5 text-[var(--text-secondary)]">
                              A. {lang === 'ko' ? fq.aKo : fq.aEn}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================
          SUB-TAB 3: A4 메뉴판 자동 생성 & 인쇄 (Slide 11)
         ================================================================= */}
      {subTab === 'menu' && (
        <div className="space-y-5">
          {/* Print Controls (hidden when printing) */}
          <div className="no-print somm-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full bg-[var(--bg-tertiary)] p-1 text-[12px] font-semibold">
                <button
                  type="button"
                  onClick={() => setMenuLayout('glass_bottle')}
                  className={`rounded-full px-3 py-1 transition-colors ${
                    menuLayout === 'glass_bottle'
                      ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  BY THE GLASS · BOTTLE
                </button>
                <button
                  type="button"
                  onClick={() => setMenuLayout('by_category')}
                  className={`rounded-full px-3 py-1 transition-colors ${
                    menuLayout === 'by_category'
                      ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {lang === 'ko' ? '종류별 구성' : 'By Category'}
                </button>
              </div>

              <div className="inline-flex rounded-full bg-[var(--bg-tertiary)] p-1 text-[12px] font-semibold">
                <button
                  type="button"
                  onClick={() => setMenuLang('ko')}
                  className={`rounded-full px-3 py-1 ${
                    menuLang === 'ko'
                      ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  한국어 메뉴판
                </button>
                <button
                  type="button"
                  onClick={() => setMenuLang('en')}
                  className={`rounded-full px-3 py-1 ${
                    menuLang === 'en'
                      ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  English Menu
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              data-surface="accent"
              className="btn-accent inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[13px] font-semibold shadow-sm"
            >
              <Printer className="h-4 w-4" strokeWidth={1.5} />
              <span>{lang === 'ko' ? 'A4 메뉴판 인쇄 · PDF 저장' : 'Print A4 Menu / PDF'}</span>
            </button>
          </div>

          {/* A4 Paper Sheet Preview (and Actual Print Target) */}
          <div className="mx-auto max-w-[794px] rounded-2xl border border-[var(--border-subtle)] bg-[#FFFFFF] p-8 text-[#1C191A] shadow-md sm:p-12 print:border-0 print:p-0 print:shadow-none">
            {/* Page 1 Header with Auto-linked Guest QR Code */}
            <div className="flex items-start justify-between gap-6 border-b-2 border-[#6B1D2F] pb-5">
              <div>
                <div className="text-[11px] font-bold tracking-[0.26em] text-[#6B1D2F] uppercase">
                  {venue.nameEn}
                </div>
                <h2 className="font-editorial mt-1.5 text-[28px] font-bold tracking-tight text-[#1C191A]">
                  {menuLang === 'ko' ? '와인 리스트' : 'WINE LIST'}
                </h2>
                <p className="mt-1 text-[12px] text-[#685E54]">
                  {menuLang === 'ko'
                    ? `${venue.nameKo} · 와인 ${guestVisibleWines.length}종 · 글라스 ${glassWines.length}종`
                    : `${venue.nameEn} · ${guestVisibleWines.length} Bottles · ${glassWines.length} By the Glass`}
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[#E5DFD2] bg-[#FAF8F3] p-2.5">
                <QrVisualSvg seed={shareUrl} size={66} />
                <div className="max-w-[140px] text-[10px] leading-snug text-[#4E463F]">
                  <div className="font-bold text-[#6B1D2F]">
                    {menuLang === 'ko' ? 'QR로 이야기 보기' : 'Scan for Stories'}
                  </div>
                  <div className="mt-0.5">
                    {menuLang === 'ko'
                      ? '생산자 사진, 산지 지도, 맛과 페어링을 휴대폰에서 바로 확인하세요.'
                      : 'Explore producers, wine map & tasting notes on your phone.'}
                  </div>
                </div>
              </div>
            </div>

            {/* BY THE GLASS Section (when glass_bottle layout selected) */}
            {menuLayout === 'glass_bottle' && glassWines.length > 0 && (
              <div className="mt-7 print-break-avoid">
                <h3 className="border-b border-[#E5DFD2] pb-1.5 text-[12px] font-bold tracking-[0.2em] text-[#6B1D2F] uppercase">
                  BY THE GLASS
                </h3>
                <div className="mt-3 space-y-2.5">
                  {glassWines.map((w) => {
                    const prod = producerById[w.producerId];
                    const sel = venue.selections[w.id];
                    return (
                      <div key={w.id} className="flex items-baseline justify-between gap-4">
                        <div className="min-w-0">
                          <span className="font-editorial text-[14px] font-bold text-[#1C191A]">
                            {w.nameEn}
                          </span>{' '}
                          <span className="text-[11px] tabular-nums text-[#685E54]">
                            {w.vintage}
                          </span>
                          <span className="ml-2 text-[11px] text-[#685E54]">
                            {prod?.nameEn} · {w.subregion} ({w.grapesKo})
                          </span>
                        </div>
                        <div className="shrink-0 text-[13px] font-bold tabular-nums text-[#1C191A]">
                          {sel?.glassPrice ? formatKrw(sel.glassPrice, menuLang) : '-'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* BY THE BOTTLE / Categorized 2-column or Clean Editorial List */}
            <div className="mt-7 space-y-6">
              {menuLayout === 'glass_bottle' && (
                <div className="text-[12px] font-bold tracking-[0.2em] text-[#6B1D2F] uppercase">
                  BY THE BOTTLE
                </div>
              )}

              {CATEGORY_ORDER.map((cat) => {
                const items = guestVisibleWines.filter((w) => w.category === cat);
                if (items.length === 0) return null;
                return (
                  <div key={cat} className="print-break-avoid">
                    <div className="flex items-center justify-between border-b border-[#E5DFD2] pb-1">
                      <h4 className="text-[12px] font-bold tracking-wider text-[#6B1D2F] uppercase">
                        {CATEGORY_LABELS[cat][menuLang]}
                      </h4>
                      <span className="text-[11px] tabular-nums text-[#8A7F74]">
                        {items.length}
                      </span>
                    </div>
                    <div className="mt-2.5 space-y-2.5">
                      {items.map((w) => {
                        const prod = producerById[w.producerId];
                        const sel = venue.selections[w.id];
                        return (
                          <div key={w.id} className="flex items-baseline justify-between gap-4">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-baseline gap-x-2">
                                <span className="font-editorial text-[14px] font-bold text-[#1C191A]">
                                  {w.nameEn}
                                </span>
                                <span className="text-[11px] tabular-nums text-[#685E54]">
                                  {w.vintage}
                                </span>
                                <span className="text-[11px] text-[#685E54]">
                                  {prod?.nameEn} · {w.subregion}
                                </span>
                              </div>
                              <div className="text-[11px] text-[#7A7168]">
                                {menuLang === 'ko' ? w.oneLinerKo : w.oneLinerEn}
                              </div>
                            </div>
                            <div className="shrink-0 text-[13px] font-bold tabular-nums text-[#1C191A]">
                              {sel ? formatKrw(sel.bottlePrice, menuLang) : '-'}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
