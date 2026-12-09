import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  ListChecks,
  Plus,
  Printer,
  Search,
  Send,
  Wine,
  X,
} from 'lucide-react';
import type {
  Language,
  PartnerProfile,
  ProducerInfo,
  RegionInfo,
  SommelierNote,
  VenueProfile,
  VenueWineItem,
  WineItem,
  WineTypeCode,
} from '../types/storycellar';
import { WINE_TYPE_META, WINE_TYPE_ORDER } from '../data/storycellarData';
import { answerStaffQuestionFromData, formatMenuPrice } from '../utils/format';
import { QrVisualSvg } from './BrandVectors';

type VenueMenuTab = 'pick' | 'list' | 'menu' | 'cards';
type PartnerFilter = 'all' | 'cannonau' | 'yoonkorea' | 'som1';

interface VenueViewProps {
  lang: Language;
  initialTab?: VenueMenuTab;
  venues: VenueProfile[];
  activeVenue: VenueProfile;
  onSelectVenue: (venueId: string) => void;
  wines: WineItem[];
  producers: ProducerInfo[];
  regions: RegionInfo[];
  partners: PartnerProfile[];
  sommelierNotes: SommelierNote[];
  onToggleVenueWine: (venueId: string, wineId: string) => void;
  onUpdateVenueWine: (venueId: string, wineId: string, patch: Partial<VenueWineItem>) => void;
  onAddDirectWine: (venueId: string, input: {
    name: string;
    producerName: string;
    vint: string;
    type: WineTypeCode;
    grapes: string;
    region: string;
  }) => void;
  onPreviewGuest: () => void;
}

export const VenueView: React.FC<VenueViewProps> = ({
  lang,
  initialTab = 'pick',
  venues,
  activeVenue,
  onSelectVenue,
  wines,
  producers,
  regions,
  sommelierNotes,
  onToggleVenueWine,
  onUpdateVenueWine,
  onAddDirectWine,
  onPreviewGuest,
}) => {
  const [tab, setTab] = useState<VenueMenuTab>(initialTab);
  const copyGuestTimerRef = useRef<number | null>(null);
  const copyStaffTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyGuestTimerRef.current) window.clearTimeout(copyGuestTimerRef.current);
      if (copyStaffTimerRef.current) window.clearTimeout(copyStaffTimerRef.current);
    };
  }, []);
  const [partnerFilter, setPartnerFilter] = useState<PartnerFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<WineTypeCode | 'all'>('all');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [groupByProducer, setGroupByProducer] = useState(true);
  const [inspectedWineId, setInspectedWineId] = useState<string | null>(null);

  // Direct Add Modal ("목록에 없는 와인")
  const [directAddOpen, setDirectAddOpen] = useState(false);
  const [daName, setDaName] = useState('');
  const [daProducer, setDaProducer] = useState('');
  const [daVint, setDaVint] = useState('2022');
  const [daType, setDaType] = useState<WineTypeCode>('white');
  const [daGrapes, setDaGrapes] = useState('');
  const [daRegion, setDaRegion] = useState('');

  // A4 Menu State
  const [menuLang, setMenuLang] = useState<Language>(lang);
  const [menuMode, setMenuMode] = useState<'glass_bottle' | 'by_type'>('glass_bottle');
  const [copiedGuestUrl, setCopiedGuestUrl] = useState(false);

  // Staff Explain Card State (Capture 04)
  const [cardSearch, setCardSearch] = useState('');
  const [selectedCardWineId, setSelectedCardWineId] = useState<string | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  const [staffQuestion, setStaffQuestion] = useState('');
  const [staffAnswers, setStaffAnswers] = useState<Array<{ q: string; a: string }>>([]);
  const [copiedStaffLink, setCopiedStaffLink] = useState(false);

  const producerById = useMemo(
    () => Object.fromEntries(producers.map((p) => [p.id, p])),
    [producers]
  );
  const regionById = useMemo(
    () => Object.fromEntries(regions.map((r) => [r.id, r])),
    [regions]
  );
  const noteByWineId = useMemo(() => {
    const map: Record<string, SommelierNote> = {};
    sommelierNotes
      .filter((n) => n.status === 'approved')
      .forEach((n) => {
        map[n.w] = n;
      });
    return map;
  }, [sommelierNotes]);

  const venueItemMap = useMemo(
    () => Object.fromEntries(activeVenue.items.map((it) => [it.id, it])),
    [activeVenue.items]
  );

  const sellingWines = useMemo(
    () => wines.filter((w) => w.saleState === 'selling' && w.reviewStatus !== 'hidden'),
    [wines]
  );

  const listedWines = useMemo(
    () =>
      activeVenue.items
        .map((it) => wines.find((w) => w.id === it.id))
        .filter((w): w is WineItem => Boolean(w && w.reviewStatus !== 'hidden')),
    [activeVenue.items, wines]
  );

  const filteredPickWines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sellingWines.filter((w) => {
      if (partnerFilter === 'cannonau' && w.imp !== 'cannonau') return false;
      if (partnerFilter === 'yoonkorea' && w.imp !== 'yoonkorea') return false;
      if (partnerFilter === 'som1' && !noteByWineId[w.id]) return false;
      if (typeFilter !== 'all' && w.type !== typeFilter) return false;
      const prod = producerById[w.p];
      if (regionFilter !== 'all' && prod?.region !== regionFilter) return false;
      if (!q) return true;
      const hay = `${w.name} ${w.grapes} ${w.pair} ${w.notes} ${prod?.name ?? ''} ${prod?.ko ?? ''} ${w.directProducerName ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [sellingWines, partnerFilter, typeFilter, regionFilter, searchQuery, producerById, noteByWineId]);

  // Similar wine detection for Direct Add Modal (1_서비스_정리.md Section 8)
  const similarExistingWines = useMemo(() => {
    const q = daName.trim().toLowerCase();
    if (q.length < 2) return [];
    return wines
      .filter((w) => w.name.toLowerCase().includes(q) || q.includes(w.name.toLowerCase()))
      .slice(0, 3);
  }, [daName, wines]);

  const inspectedWine = inspectedWineId
    ? wines.find((w) => w.id === inspectedWineId) ?? null
    : null;

  const cardFilteredWines = useMemo(() => {
    const q = cardSearch.trim().toLowerCase();
    return listedWines.filter((w) => {
      if (!q) return true;
      const prod = producerById[w.p];
      return `${w.name} ${w.grapes} ${prod?.name ?? ''} ${prod?.ko ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [listedWines, cardSearch, producerById]);

  const activeCardWine =
    cardFilteredWines.find((w) => w.id === selectedCardWineId) ?? cardFilteredWines[0] ?? null;

  const guestUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?venue=${activeVenue.id}`
      : `https://sommelier-on-v2.onrender.com/?venue=${activeVenue.id}`;

  const handleCopyGuestLink = () => {
    void navigator.clipboard?.writeText(guestUrl);
    setCopiedGuestUrl(true);
    if (copyGuestTimerRef.current) window.clearTimeout(copyGuestTimerRef.current);
    copyGuestTimerRef.current = window.setTimeout(() => setCopiedGuestUrl(false), 2000);
  };

  const handleCopyStaffLink = () => {
    const url =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}?center=venue&venue=${activeVenue.id}&tab=cards`
        : guestUrl;
    void navigator.clipboard?.writeText(url);
    setCopiedStaffLink(true);
    if (copyStaffTimerRef.current) window.clearTimeout(copyStaffTimerRef.current);
    copyStaffTimerRef.current = window.setTimeout(() => setCopiedStaffLink(false), 2000);
  };

  const handleAskStaffAi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCardWine || !staffQuestion.trim()) return;
    const prod = producerById[activeCardWine.p];
    const note = noteByWineId[activeCardWine.id];
    const ans = answerStaffQuestionFromData(activeCardWine, prod, note, staffQuestion);
    setStaffAnswers((prev) => [{ q: staffQuestion.trim(), a: ans }, ...prev]);
    setStaffQuestion('');
  };

  const handleDirectAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!daName.trim()) return;
    onAddDirectWine(activeVenue.id, {
      name: daName.trim(),
      producerName: daProducer.trim() || '직접 입력 생산자',
      vint: daVint.trim(),
      type: daType,
      grapes: daGrapes.trim(),
      region: daRegion.trim(),
    });
    setDaName('');
    setDaProducer('');
    setDaGrapes('');
    setDaRegion('');
    setDirectAddOpen(false);
  };

  // Grouping helper for Wine Picker
  const groupedPickWines = useMemo(() => {
    const map = new Map<string, WineItem[]>();
    filteredPickWines.forEach((w) => {
      const key = w.p || 'direct';
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(w);
    });
    return Array.from(map.entries());
  }, [filteredPickWines]);

  // Menu wines (visible to guest)
  const menuWines = useMemo(
    () => listedWines.filter((w) => venueItemMap[w.id]?.show),
    [listedWines, venueItemMap]
  );
  const menuGlassWines = useMemo(
    () =>
      menuWines.filter(
        (w) => venueItemMap[w.id]?.serve === 'glass' || venueItemMap[w.id]?.serve === 'both'
      ),
    [menuWines, venueItemMap]
  );

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 safe-bottom-scroll lg:flex-row lg:px-6">
      {/* Left Sidebar (Matching captures 03 & 04) */}
      <aside className="no-print w-full shrink-0 lg:w-60">
        <div className="somm-card sticky top-16 rounded-3xl p-4">
          <div className="text-[11px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
            {lang === 'ko' ? '매장 센터' : 'Venue Center'}
          </div>

          {/* 5-Venue Switcher */}
          <select
            aria-label="매장 선택"
            value={activeVenue.id}
            onChange={(e) => {
              onSelectVenue(e.target.value);
              setSelectedCardWineId(null);
              setStaffAnswers([]);
            }}
            className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-[13px] font-bold text-[var(--text-primary)] focus:border-[#6B1D2F] focus:outline-none"
          >
            {venues.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} ({v.items.length})
              </option>
            ))}
          </select>

          <nav className="mt-4 space-y-1 text-[13px]" aria-label="매장 메뉴">
            <button
              type="button"
              onClick={() => setTab('pick')}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold transition-colors ${
                tab === 'pick'
                  ? 'bg-[var(--bg-card-tint)] text-[#6B1D2F] dark:text-[#F4B8C6]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Wine className="h-4 w-4" strokeWidth={1.5} />
                <span>와인 고르기</span>
              </span>
              <span className="text-[11px] tabular-nums opacity-75">{sellingWines.length}</span>
            </button>

            <button
              type="button"
              onClick={() => setTab('list')}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold transition-colors ${
                tab === 'list'
                  ? 'bg-[var(--bg-card-tint)] text-[#6B1D2F] dark:text-[#F4B8C6]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <ListChecks className="h-4 w-4" strokeWidth={1.5} />
                <span>우리 와인 리스트</span>
              </span>
              <span className="text-[11px] tabular-nums opacity-75">{listedWines.length}</span>
            </button>

            <div className="px-3 pb-1 pt-3 text-[10px] font-bold tracking-wider text-[var(--text-muted)] uppercase">
              손님과 직원에게
            </div>

            <button
              type="button"
              onClick={() => setTab('menu')}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 font-semibold transition-colors ${
                tab === 'menu'
                  ? 'bg-[var(--bg-card-tint)] text-[#6B1D2F] dark:text-[#F4B8C6]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Printer className="h-4 w-4" strokeWidth={1.5} />
              <span>와인 메뉴판</span>
            </button>

            <button
              type="button"
              onClick={() => setTab('cards')}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 font-semibold transition-colors ${
                tab === 'cards'
                  ? 'bg-[var(--bg-card-tint)] text-[#6B1D2F] dark:text-[#F4B8C6]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <BookOpen className="h-4 w-4" strokeWidth={1.5} />
              <span>설명 카드</span>
            </button>
          </nav>

          <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
            <button
              type="button"
              onClick={onPreviewGuest}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--bg-tertiary)] px-3 py-2 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:opacity-85"
            >
              <Eye className="h-3.5 w-3.5 text-[#6B1D2F] dark:text-[#E59BAE]" strokeWidth={1.5} />
              <span>손님 화면 미리보기</span>
            </button>
          </div>

          <p className="mt-4 text-[10px] leading-relaxed text-[var(--text-muted)]">
            출처: 각 수입사가 준 생산자·와인 자료(칸노나우·윤코리아). 가격·할인·거래 조건은 담지 않아요.
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="min-w-0 flex-1">
        {/* ===============================================================
            TAB 1: 와인 고르기 (Capture 03 + Direct Add)
           =============================================================== */}
        {tab === 'pick' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="text-[22px] font-bold text-[var(--text-primary)]">와인 고르기</h1>
                <p className="text-[12px] text-[var(--text-secondary)]">
                  생산자 {producers.length} · 판매 중 와인 {sellingWines.length} · 우리 리스트{' '}
                  {listedWines.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDirectAddOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-[12px] font-semibold text-[var(--text-primary)] shadow-sm transition-colors hover:bg-[var(--bg-tertiary)]"
              >
                <Plus className="h-3.5 w-3.5 text-[#6B1D2F] dark:text-[#E59BAE]" strokeWidth={2} />
                <span>목록에 없는 와인 직접 추가</span>
              </button>
            </div>

            {/* Partner Filter Cards (Capture 03 top cards) */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                {
                  id: 'all' as PartnerFilter,
                  title: '전체 와인',
                  sub: `와인 ${sellingWines.length} · 파트너 3`,
                },
                {
                  id: 'cannonau' as PartnerFilter,
                  title: '칸노나우',
                  sub: `수입사 · 와인 ${sellingWines.filter((w) => w.imp === 'cannonau').length}`,
                },
                {
                  id: 'yoonkorea' as PartnerFilter,
                  title: '윤코리아',
                  sub: `수입사 · 와인 ${sellingWines.filter((w) => w.imp === 'yoonkorea').length}`,
                },
                {
                  id: 'som1' as PartnerFilter,
                  title: '한서윤 소믈리에',
                  sub: `파트너 소믈리에 · 노트 ${Object.keys(noteByWineId).length}`,
                },
              ].map((card) => {
                const active = partnerFilter === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setPartnerFilter(card.id)}
                    className={`rounded-2xl p-4 text-left transition-all ${
                      active ? 'somm-card-selected' : 'somm-card hover:opacity-90'
                    }`}
                  >
                    <div className="text-[14px] font-bold text-[var(--text-primary)]">
                      {card.title}
                    </div>
                    <div className="mt-1 text-[13px] text-[var(--text-secondary)]">
                      {card.sub}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Filter Bar */}
            <div className="somm-card flex flex-col gap-2 rounded-2xl p-4 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="와인, 생산자, 품종, 페어링 검색"
                  className="min-h-[48px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 pl-9 pr-3 text-[14px] text-[var(--text-primary)] focus:border-[#6B1D2F] focus:outline-none"
                />
              </div>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as WineTypeCode | 'all')}
                className="min-h-[48px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 text-[13px] font-medium text-[var(--text-primary)] sm:w-auto"
              >
                <option value="all">모든 종류</option>
                {WINE_TYPE_ORDER.map((t) => (
                  <option key={t} value={t}>
                    {WINE_TYPE_META[t].ko}
                  </option>
                ))}
              </select>

              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-1.5 text-[12px] font-medium text-[var(--text-primary)]"
              >
                <option value="all">모든 지역</option>
                {regions.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.nameKo}
                  </option>
                ))}
              </select>

              <div className="ml-auto inline-flex rounded-xl bg-[var(--bg-tertiary)] p-0.5 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setGroupByProducer(true)}
                  className={`rounded-lg px-2.5 py-1 ${
                    groupByProducer
                      ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-sm'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  생산자별
                </button>
                <button
                  type="button"
                  onClick={() => setGroupByProducer(false)}
                  className={`rounded-lg px-2.5 py-1 ${
                    !groupByProducer
                      ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-sm'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  목록
                </button>
              </div>
            </div>

            {/* Table + Optional Right Detail Drawer (Capture 03) */}
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_340px]">
              <div className="somm-card overflow-hidden rounded-2xl">
                <div className="grid grid-cols-[1fr_110px_84px_92px] border-b border-[var(--border-subtle)] bg-[var(--bg-tertiary)]/40 px-4 py-2.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                  <span>와인</span>
                  <span>생산자</span>
                  <span>종류</span>
                  <span className="text-right">우리 리스트</span>
                </div>

                <div className="divide-y divide-[var(--border-subtle)]">
                  {groupByProducer
                    ? groupedPickWines.map(([prodKey, items]) => {
                        const prod = producerById[prodKey];
                        return (
                          <div key={prodKey}>
                            <div className="bg-[var(--bg-tertiary)]/30 px-4 py-2 text-[11px] text-[var(--text-secondary)]">
                              <strong className="text-[var(--text-primary)]">
                                {prod ? prod.ko : '직접 추가 와인'}
                              </strong>{' '}
                              {prod && (
                                <span>
                                  {prod.name} · {prod.regionKo} {prod.area}
                                </span>
                              )}
                            </div>
                            {items.map((w) => {
                              const inList = Boolean(venueItemMap[w.id]);
                              const selected = inspectedWineId === w.id;
                              return (
                                <div
                                  key={w.id}
                                  onClick={() => setInspectedWineId(w.id)}
                                  className={`grid cursor-pointer grid-cols-[1fr_110px_84px_92px] items-center gap-2 px-4 py-2.5 text-[13px] transition-colors ${
                                    selected
                                      ? 'bg-[var(--bg-card-tint)]/70'
                                      : 'hover:bg-[var(--bg-tertiary)]/35'
                                  }`}
                                >
                                  <div className="flex min-w-0 items-center gap-2">
                                    <span
                                      className="h-2 w-2 shrink-0 rounded-full"
                                      style={{ backgroundColor: WINE_TYPE_META[w.type].color }}
                                    />
                                    <span className="truncate font-semibold text-[var(--text-primary)]">
                                      {w.name}
                                    </span>
                                    {w.vint && (
                                      <span className="shrink-0 text-[11px] tabular-nums text-[var(--text-muted)]">
                                        {w.vint}
                                      </span>
                                    )}
                                    {w.saleNotice && (
                                      <span className="shrink-0 rounded bg-[var(--gold-tint-bg)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--gold-tint-text)]">
                                        {w.saleNotice}
                                      </span>
                                    )}
                                  </div>
                                  <span className="truncate text-[12px] text-[var(--text-secondary)]">
                                    {prod?.ko || w.directProducerName}
                                  </span>
                                  <span className="text-[12px] text-[var(--text-secondary)]">
                                    {WINE_TYPE_META[w.type].ko}
                                  </span>
                                  <div className="text-right">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        onToggleVenueWine(activeVenue.id, w.id);
                                      }}
                                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                                        inList
                                          ? 'bg-[var(--bg-card-tint)] text-[#6B1D2F] dark:text-[#F4B8C6]'
                                          : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:opacity-80'
                                      }`}
                                    >
                                      {inList ? '리스트' : '+ 추가'}
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        );
                      })
                    : filteredPickWines.map((w) => {
                        const prod = producerById[w.p];
                        const inList = Boolean(venueItemMap[w.id]);
                        return (
                          <div
                            key={w.id}
                            onClick={() => setInspectedWineId(w.id)}
                            className={`grid cursor-pointer grid-cols-[1fr_110px_84px_92px] items-center gap-2 px-4 py-2.5 text-[13px] ${
                              inspectedWineId === w.id
                                ? 'bg-[var(--bg-card-tint)]/70'
                                : 'hover:bg-[var(--bg-tertiary)]/35'
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ backgroundColor: WINE_TYPE_META[w.type].color }}
                              />
                              <span className="truncate font-semibold text-[var(--text-primary)]">
                                {w.name}
                              </span>
                              {w.vint && (
                                <span className="shrink-0 text-[11px] tabular-nums text-[var(--text-muted)]">
                                  {w.vint}
                                </span>
                              )}
                            </div>
                            <span className="truncate text-[12px] text-[var(--text-secondary)]">
                              {prod?.ko || w.directProducerName}
                            </span>
                            <span className="text-[12px] text-[var(--text-secondary)]">
                              {WINE_TYPE_META[w.type].ko}
                            </span>
                            <div className="text-right">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleVenueWine(activeVenue.id, w.id);
                                }}
                                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                                  inList
                                    ? 'bg-[var(--bg-card-tint)] text-[#6B1D2F] dark:text-[#F4B8C6]'
                                    : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]'
                                }`}
                              >
                                {inList ? '리스트' : '+ 추가'}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                </div>
              </div>

              {/* Right Quick Inspector Panel (Capture 03 right side) */}
              <div className="somm-card h-fit rounded-2xl p-5 xl:sticky xl:top-16">
                {inspectedWine ? (
                  (() => {
                    const prod = producerById[inspectedWine.p];
                    const inList = Boolean(venueItemMap[inspectedWine.id]);
                    const note = noteByWineId[inspectedWine.id];
                    return (
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: WINE_TYPE_META[inspectedWine.type].color }}
                              />
                              <span>{WINE_TYPE_META[inspectedWine.type].ko}</span>
                              <span>·</span>
                              <span>{prod?.ko || inspectedWine.directProducerName}</span>
                            </div>
                            <h3 className="font-editorial mt-1 text-[19px] font-bold text-[var(--text-primary)]">
                              {inspectedWine.name} {inspectedWine.vint}
                            </h3>
                          </div>
                          {inspectedWine.photo && (
                            <img
                              src={inspectedWine.photo}
                              alt={inspectedWine.name}
                              className="h-24 w-11 shrink-0 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.18)]"
                            />
                          )}
                        </div>

                        {inspectedWine.story && (
                          <p className="prose-pretty mt-3 text-[13px] leading-relaxed text-[var(--text-primary)]">
                            {inspectedWine.story}
                          </p>
                        )}

                        <dl className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-3 text-[12px]">
                          {[
                            ['품종', inspectedWine.grapes],
                            ['산지', inspectedWine.app],
                            ['알코올', inspectedWine.alc],
                            ['수령', inspectedWine.vines],
                            ['양조', inspectedWine.vin],
                            ['숙성', inspectedWine.aging],
                            ['맛', inspectedWine.notes],
                            ['페어링', inspectedWine.pair],
                          ].map(([label, val]) => (
                            <div key={label} className="grid grid-cols-[54px_1fr] gap-2">
                              <dt className="text-[var(--text-muted)]">{label}</dt>
                              <dd className="text-[var(--text-primary)]">
                                {val ? (
                                  val
                                ) : (
                                  <span className="rounded bg-[var(--gold-tint-bg)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--gold-tint-text)]">
                                    빈칸
                                  </span>
                                )}
                              </dd>
                            </div>
                          ))}
                        </dl>

                        {note && (
                          <div className="mt-4 rounded-xl bg-[var(--bg-tertiary)]/65 p-3 text-[12px]">
                            <div className="font-bold text-[#6B1D2F] dark:text-[#E59BAE]">
                              {note.byName} 파트너 소믈리에 추천
                            </div>
                            <div className="mt-1 font-semibold text-[var(--text-primary)]">
                              {note.pick}
                            </div>
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => onToggleVenueWine(activeVenue.id, inspectedWine.id)}
                          data-surface={inList ? undefined : 'accent'}
                          className={`mt-5 w-full rounded-xl py-2.5 text-[13px] font-semibold transition-colors ${
                            inList
                              ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]'
                              : 'btn-accent'
                          }`}
                        >
                          {inList ? '우리 리스트에서 빼기' : '우리 리스트에 추가'}
                        </button>
                      </div>
                    );
                  })()
                ) : (
                  <div className="py-10 text-center text-[12px] text-[var(--text-muted)]">
                    왼쪽 목록에서 와인을 누르면
                    <br />
                    상세 정보와 빈칸 여부를 바로 확인합니다.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ===============================================================
            TAB 2: 우리 와인 리스트 (Serve type, menu price, guest show)
           =============================================================== */}
        {tab === 'list' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="text-[22px] font-bold text-[var(--text-primary)]">
                  우리 와인 리스트 ({listedWines.length})
                </h1>
                <p className="text-[12px] text-[var(--text-secondary)]">
                  매장 판매가는 <strong>A4 메뉴판에만</strong> 표시되며 손님 QR 화면에는 노출되지 않습니다.
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {listedWines.map((w) => {
                const vi = venueItemMap[w.id];
                const prod = producerById[w.p];
                if (!vi) return null;
                return (
                  <div key={w.id} className="somm-card rounded-2xl p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        {w.photo && (
                          <img
                            src={w.photo}
                            alt={w.name}
                            className="h-14 w-7 shrink-0 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.16)]"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-editorial text-[16px] font-bold text-[var(--text-primary)]">
                              {w.name}
                            </span>
                            {w.vint && (
                              <span className="text-[12px] tabular-nums text-[var(--text-muted)]">
                                {w.vint}
                              </span>
                            )}
                            {w.isDirectAdded && (
                              <span className="rounded-full bg-[var(--gold-tint-bg)] px-2 py-0.5 text-[10px] font-bold text-[var(--gold-tint-text)]">
                                직접 추가 · 확인 중
                              </span>
                            )}
                          </div>
                          <div className="text-[12px] text-[var(--text-secondary)]">
                            {prod?.ko || w.directProducerName} · {WINE_TYPE_META[w.type].ko}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-[12px]">
                        <select
                          value={vi.serve}
                          onChange={(e) =>
                            onUpdateVenueWine(activeVenue.id, w.id, {
                              serve: e.target.value as VenueWineItem['serve'],
                            })
                          }
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-[12px] font-semibold text-[var(--text-primary)]"
                        >
                          <option value="bottle">보틀</option>
                          <option value="glass">글라스</option>
                          <option value="both">글라스 + 보틀</option>
                        </select>

                        <input
                          type="text"
                          value={vi.price}
                          onChange={(e) =>
                            onUpdateVenueWine(activeVenue.id, w.id, { price: e.target.value })
                          }
                          placeholder="보틀 판매가"
                          className="w-28 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-right tabular-nums text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                        />

                        {(vi.serve === 'glass' || vi.serve === 'both') && (
                          <input
                            type="text"
                            value={vi.glassPrice ?? ''}
                            onChange={(e) =>
                              onUpdateVenueWine(activeVenue.id, w.id, {
                                glassPrice: e.target.value,
                              })
                            }
                            placeholder="글라스 가격"
                            className="w-24 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-right tabular-nums text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                          />
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            onUpdateVenueWine(activeVenue.id, w.id, { show: !vi.show })
                          }
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold ${
                            vi.show
                              ? 'bg-[var(--success-bg)] text-[var(--success-text)]'
                              : 'bg-[var(--bg-tertiary)] text-[var(--text-muted)]'
                          }`}
                        >
                          {vi.show ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                          <span>{vi.show ? '노출' : '숨김'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleVenueWine(activeVenue.id, w.id)}
                          aria-label="제거"
                          className="rounded-full p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-tertiary)] hover:text-[#8A1E33]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ===============================================================
            TAB 3: 와인 메뉴판 — A4 2-Column Editorial Print (Capture 05)
           =============================================================== */}
        {tab === 'menu' && (
          <div className="space-y-5">
            <div className="no-print somm-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-full bg-[var(--bg-tertiary)] p-1 text-[12px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setMenuMode('glass_bottle')}
                    className={`rounded-full px-3 py-1 ${
                      menuMode === 'glass_bottle'
                        ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-sm'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    글라스 · 보틀
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenuMode('by_type')}
                    className={`rounded-full px-3 py-1 ${
                      menuMode === 'by_type'
                        ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-sm'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    종류별
                  </button>
                </div>

                <div className="inline-flex rounded-full bg-[var(--bg-tertiary)] p-1 text-[12px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setMenuLang('ko')}
                    className={`rounded-full px-3 py-1 ${
                      menuLang === 'ko'
                        ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-sm'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    한국어
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenuLang('en')}
                    className={`rounded-full px-3 py-1 ${
                      menuLang === 'en'
                        ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-sm'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyGuestLink}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-tertiary)] px-3.5 py-2 text-[12px] font-semibold text-[var(--text-primary)]"
                >
                  {copiedGuestUrl ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedGuestUrl ? '링크 복사됨' : '손님 화면 링크 복사'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  data-surface="accent"
                  className="btn-accent inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-semibold shadow-sm"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>A4 인쇄 · PDF 저장</span>
                </button>
              </div>
            </div>

            {/* A4 Sheet (Capture 05 — Centered Editorial Header + Centered QR + 2-Column Layout) */}
            <div className="mx-auto max-w-[820px] rounded-2xl border border-[var(--border-subtle)] bg-[#FFFFFF] p-10 text-[#1C191A] shadow-md sm:p-14 print:border-0 print:p-0 print:shadow-none">
              <div className="text-center">
                <div className="text-[12px] font-medium text-[#685E54]">{activeVenue.name}</div>
                <h2 className="font-editorial mt-1.5 text-[30px] font-bold tracking-tight text-[#1C191A]">
                  {menuLang === 'ko' ? '와인 리스트' : 'WINE LIST'}
                </h2>
                <div className="mt-2 inline-block border-y border-[#8c2232]/50 px-5 py-1 text-[11px] font-bold tracking-[0.28em] text-[#8c2232] uppercase">
                  {activeVenue.en}
                </div>

                {/* Centered QR Banner (Capture 05) */}
                <div className="mt-6 flex items-center justify-center gap-4">
                  <QrVisualSvg seed={guestUrl} size={74} />
                  <div className="max-w-[180px] text-left text-[11px] leading-relaxed text-[#685E54]">
                    {menuLang === 'ko'
                      ? '와인과 생산자 이야기, 와인 맵은 QR 코드로 볼 수 있어요.'
                      : 'Scan the QR code to explore producer stories and our wine map.'}
                  </div>
                </div>
              </div>

              {/* BY THE GLASS 2-Column Grid */}
              {menuMode === 'glass_bottle' && menuGlassWines.length > 0 && (
                <div className="mt-10 print-break-avoid">
                  <div className="text-center text-[13px] font-bold tracking-[0.22em] text-[#1C191A] uppercase">
                    BY THE GLASS
                  </div>
                  <div className="mx-auto mt-2 h-px w-6 bg-[#8c2232]/50" />

                  <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
                    {WINE_TYPE_ORDER.map((tCode) => {
                      const items = menuGlassWines.filter((w) => w.type === tCode);
                      if (items.length === 0) return null;
                      return (
                        <div key={tCode} className="print-break-avoid">
                          <h3 className="border-b border-[#E5DFD2] pb-1 text-[12px] font-bold text-[#8c2232]">
                            {WINE_TYPE_META[tCode][menuLang]}
                          </h3>
                          <div className="mt-2.5 space-y-2.5">
                            {items.map((w) => {
                              const prod = producerById[w.p];
                              const vi = venueItemMap[w.id];
                              const gp = vi?.glassPrice ? formatMenuPrice(vi.glassPrice) : '';
                              return (
                                <div key={w.id} className="flex items-baseline justify-between gap-2">
                                  <div>
                                    <div className="font-editorial text-[13px] font-bold text-[#1C191A]">
                                      {w.name}{' '}
                                      <span className="font-sans text-[11px] font-normal tabular-nums text-[#8A7F74]">
                                        {w.vint}
                                      </span>
                                    </div>
                                    <div className="text-[11px] text-[#685E54]">
                                      {prod?.name || w.directProducerName}
                                      {prod ? ` · ${prod.regionKo}` : ''}
                                      {w.grapes ? ` · ${w.grapes}` : ''}
                                    </div>
                                  </div>
                                  {gp && (
                                    <span className="shrink-0 text-[12px] font-semibold tabular-nums text-[#1C191A]">
                                      {gp}
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* BY THE BOTTLE 2-Column Grid */}
              <div className="mt-10">
                {menuMode === 'glass_bottle' && (
                  <>
                    <div className="text-center text-[13px] font-bold tracking-[0.22em] text-[#1C191A] uppercase">
                      BY THE BOTTLE
                    </div>
                    <div className="mx-auto mt-2 h-px w-6 bg-[#8c2232]/50" />
                  </>
                )}

                <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
                  {WINE_TYPE_ORDER.map((tCode) => {
                    const items = menuWines.filter((w) => w.type === tCode);
                    if (items.length === 0) return null;
                    return (
                      <div key={tCode} className="print-break-avoid">
                        <h3 className="border-b border-[#E5DFD2] pb-1 text-[12px] font-bold text-[#8c2232]">
                          {WINE_TYPE_META[tCode][menuLang]}
                        </h3>
                        <div className="mt-2.5 space-y-2.5">
                          {items.map((w) => {
                            const prod = producerById[w.p];
                            const vi = venueItemMap[w.id];
                            const bp = vi?.price ? formatMenuPrice(vi.price) : '';
                            return (
                              <div key={w.id} className="flex items-baseline justify-between gap-2">
                                <div>
                                  <div className="font-editorial text-[13px] font-bold text-[#1C191A]">
                                    {w.name}{' '}
                                    <span className="font-sans text-[11px] font-normal tabular-nums text-[#8A7F74]">
                                      {w.vint}
                                    </span>
                                  </div>
                                  <div className="text-[11px] text-[#685E54]">
                                    {prod?.name || w.directProducerName}
                                    {prod ? ` · ${prod.regionKo}` : ''}
                                    {w.grapes ? ` · ${w.grapes}` : ''}
                                  </div>
                                </div>
                                {bp && (
                                  <span className="shrink-0 text-[12px] font-semibold tabular-nums text-[#1C191A]">
                                    {bp}
                                  </span>
                                )}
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
          </div>
        )}

        {/* ===============================================================
            TAB 4: 설명 카드 (Capture 04 — 30s Pitch + Grounded AI Q&A)
           =============================================================== */}
        {tab === 'cards' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-[22px] font-bold text-[var(--text-primary)]">설명 카드</h1>
                <p className="text-[12px] text-[var(--text-secondary)]">
                  손님 앞에서 30초 안에 설명하기 위한 홀 직원용 카드
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyStaffLink}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-secondary)] px-3.5 py-2 text-[12px] font-semibold text-[var(--text-primary)] shadow-sm hover:bg-[var(--bg-tertiary)]"
              >
                {copiedStaffLink ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedStaffLink ? '링크 복사됨' : '홀 직원용 링크 복사'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[270px_1fr]">
              {/* Left Wine List */}
              <div className="somm-card flex max-h-[680px] flex-col overflow-hidden rounded-2xl">
                <div className="border-b border-[var(--border-subtle)] p-3">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
                    <input
                      type="text"
                      value={cardSearch}
                      onChange={(e) => setCardSearch(e.target.value)}
                      placeholder="와인 또는 품종"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 py-1.5 pl-8 pr-3 text-[12px] text-[var(--text-primary)] focus:border-[#6B1D2F] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="divide-y divide-[var(--border-subtle)] overflow-y-auto">
                  {cardFilteredWines.map((w) => {
                    const prod = producerById[w.p];
                    const active = activeCardWine?.id === w.id;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => {
                          setSelectedCardWineId(w.id);
                          setOpenFaqIdx(null);
                          setStaffAnswers([]);
                        }}
                        className={`flex w-full items-start gap-2 px-3.5 py-2.5 text-left transition-colors ${
                          active ? 'bg-[var(--bg-card-tint)]' : 'hover:bg-[var(--bg-tertiary)]/40'
                        }`}
                      >
                        <span
                          className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: WINE_TYPE_META[w.type].color }}
                        />
                        <div className="min-w-0">
                          <div className="truncate text-[13px] font-bold text-[var(--text-primary)]">
                            {w.name} {w.vint}
                          </div>
                          <div className="truncate text-[11px] text-[var(--text-secondary)]">
                            {prod?.ko || w.directProducerName} · {WINE_TYPE_META[w.type].ko}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Explain Card (Capture 04 right pane) */}
              {activeCardWine && (
                (() => {
                  const prod = producerById[activeCardWine.p];
                  const reg = prod ? regionById[prod.region] : undefined;
                  const note = noteByWineId[activeCardWine.id];
                  const pitchText =
                    note?.pitch ||
                    activeCardWine.story ||
                    `${prod?.ko ?? ''}의 ${WINE_TYPE_META[activeCardWine.type].ko} 와인입니다.`;

                  const quickFaqs = [
                    {
                      q: `${activeCardWine.grapes || '이 품종'}은 어떤 특징인가요?`,
                      a: [
                        activeCardWine.notes ? `맛과 향: ${activeCardWine.notes}` : '',
                        activeCardWine.story || '',
                      ]
                        .filter(Boolean)
                        .join(' ') || '등록된 품종 설명이 아직 비어 있습니다.',
                    },
                    {
                      q: '어떤 요리랑 제일 잘 어울리나요?',
                      a:
                        note?.pair ||
                        activeCardWine.pair ||
                        '등록된 페어링 자료가 아직 비어 있습니다.',
                    },
                    {
                      q: '서빙 온도나 디캔팅 팁이 있나요?',
                      a:
                        note?.serve ||
                        '등록된 별도 서빙 메모가 없습니다. 자료에 없는 수치는 임의로 권하지 않습니다.',
                    },
                  ];

                  return (
                    <article className="somm-card rounded-3xl p-6 sm:p-8">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[var(--text-secondary)]">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: WINE_TYPE_META[activeCardWine.type].color }}
                            />
                            <span>{WINE_TYPE_META[activeCardWine.type].ko}</span>
                            {reg && (
                              <>
                                <span>·</span>
                                <span>
                                  {reg.nameKo} {activeCardWine.app}
                                </span>
                              </>
                            )}
                          </div>
                          <h2 className="font-editorial mt-1 text-[26px] font-bold text-[var(--text-primary)]">
                            {activeCardWine.name}{' '}
                            <span className="font-sans text-[18px] font-normal tabular-nums text-[var(--text-muted)]">
                              {activeCardWine.vint}
                            </span>
                          </h2>
                          <div className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                            {prod?.ko || activeCardWine.directProducerName}
                            {activeCardWine.grapes ? ` · ${activeCardWine.grapes}` : ''}
                            {activeCardWine.alc ? ` · ${activeCardWine.alc}` : ''}
                          </div>
                        </div>

                        {activeCardWine.photo && (
                          <img
                            src={activeCardWine.photo}
                            alt={activeCardWine.name}
                            className="h-28 w-14 shrink-0 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.2)]"
                          />
                        )}
                      </div>

                      {/* 30-Second Pitch */}
                      <div className="mt-6">
                        <div className="flex items-center gap-2">
                          <span className="text-[12px] font-bold text-[#6B1D2F] dark:text-[#E59BAE]">
                            30초 설명
                          </span>
                          {note && (
                            <span className="rounded bg-[var(--bg-card-tint)] px-2 py-0.5 text-[10px] font-bold text-[#6B1D2F] dark:text-[#F4B8C6]">
                              {note.byName} 소믈리에
                            </span>
                          )}
                        </div>
                        <blockquote className="mt-2 border-l-2 border-[#6B1D2F] pl-4 text-[15px] font-semibold leading-relaxed text-[var(--text-primary)] dark:border-[#E59BAE]">
                          {pitchText}
                        </blockquote>
                        {note?.serve && (
                          <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
                            서빙 팁 · {note.serve}
                          </p>
                        )}
                      </div>

                      {/* Structured Wine Info */}
                      <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                        <h3 className="text-[12px] font-bold text-[var(--text-secondary)]">
                          와인 정보
                        </h3>
                        <dl className="mt-2.5 space-y-2 text-[13px]">
                          {[
                            ['맛', activeCardWine.notes],
                            ['양조', activeCardWine.vin],
                            ['숙성', activeCardWine.aging],
                            ['페어링', activeCardWine.pair],
                          ].map(([k, v]) =>
                            v ? (
                              <div key={k} className="grid grid-cols-[64px_1fr] gap-2">
                                <dt className="text-[var(--text-muted)]">{k}</dt>
                                <dd className="text-[var(--text-primary)]">{v}</dd>
                              </div>
                            ) : null
                          )}
                        </dl>
                      </div>

                      {/* Producer Quick Summary */}
                      {prod && (
                        <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                          <h3 className="text-[12px] font-bold text-[var(--text-secondary)]">
                            생산자
                          </h3>
                          <p className="mt-1.5 text-[14px] font-bold text-[var(--text-primary)]">
                            {prod.head}
                          </p>
                          {prod.facts.length > 0 && (
                            <ul className="mt-2 space-y-1 text-[13px] text-[var(--text-secondary)]">
                              {prod.facts.slice(0, 3).map((f, i) => (
                                <li key={i}>• {f}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}

                      {/* Guest Quick Q&A Accordion */}
                      <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                        <h3 className="text-[12px] font-bold text-[var(--text-secondary)]">
                          손님이 물어보면
                        </h3>
                        <div className="mt-2.5 divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)]">
                          {quickFaqs.map((item, idx) => {
                            const open = openFaqIdx === idx;
                            return (
                              <div key={idx} className="px-4 py-3">
                                <button
                                  type="button"
                                  onClick={() => setOpenFaqIdx(open ? null : idx)}
                                  className="flex w-full items-center justify-between text-left text-[13px] font-semibold text-[var(--text-primary)]"
                                >
                                  <span>{item.q}</span>
                                  {open ? (
                                    <ChevronUp className="h-4 w-4 text-[var(--text-muted)]" />
                                  ) : (
                                    <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" />
                                  )}
                                </button>
                                {open && (
                                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                                    {item.a}
                                  </p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Grounded AI Question Box (Strictly from Wine Data!) */}
                      <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                        <h3 className="text-[12px] font-bold text-[var(--text-secondary)]">
                          다른 질문
                        </h3>
                        <form onSubmit={handleAskStaffAi} className="mt-2 flex gap-2">
                          <input
                            type="text"
                            value={staffQuestion}
                            onChange={(e) => setStaffQuestion(e.target.value)}
                            placeholder="예) 한우 갈비살과 어울려요? 디캔팅이 필요해요?"
                            className="min-w-0 flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3.5 py-2 text-[13px] text-[var(--text-primary)] focus:border-[#6B1D2F] focus:outline-none"
                          />
                          <button
                            type="submit"
                            data-surface="accent"
                            className="btn-accent inline-flex shrink-0 items-center gap-1 rounded-xl px-4 py-2 text-[13px] font-semibold"
                          >
                            <Send className="h-3.5 w-3.5" />
                            <span>묻기</span>
                          </button>
                        </form>
                        <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                          이 와인 자료 안에서만 답해요. 점수·가격·수상은 지어내지 않습니다.
                        </p>

                        {staffAnswers.length > 0 && (
                          <div className="mt-3 space-y-2.5">
                            {staffAnswers.map((item, idx) => (
                              <div
                                key={idx}
                                className="rounded-2xl bg-[var(--bg-tertiary)]/65 p-3.5 text-[13px]"
                              >
                                <div className="font-bold text-[var(--text-primary)]">
                                  Q. {item.q}
                                </div>
                                <div className="mt-1 whitespace-pre-line leading-relaxed text-[var(--text-secondary)]">
                                  {item.a}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })()
              )}
            </div>
          </div>
        )}
      </div>

      {/* Direct Add Wine Modal ("목록에 없는 와인") */}
      {directAddOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setDirectAddOpen(false)}
        >
          <div
            className="somm-card relative w-full max-w-lg rounded-3xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDirectAddOpen(false)}
              aria-label="닫기"
              className="absolute right-4 top-4 rounded-full p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-[18px] font-bold text-[var(--text-primary)]">
              목록에 없는 와인 직접 추가
            </h3>
            <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
              다른 수입사·직거래 와인을 기본 정보만으로 먼저 넣습니다. 메뉴판과 손님 화면에는
              기본 정보만 나가고, 운영 센터에서 확인 후 공통 와인으로 정리됩니다.
            </p>

            <form onSubmit={handleDirectAddSubmit} className="mt-4 space-y-3 text-[13px]">
              <label className="block space-y-1">
                <span className="font-semibold text-[var(--text-primary)]">와인 이름 *</span>
                <input
                  type="text"
                  required
                  value={daName}
                  onChange={(e) => setDaName(e.target.value)}
                  placeholder="예: Bourgogne Blanc"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                />
              </label>

              {/* Similar existing wine warning (1_서비스_정리.md Section 8) */}
              {similarExistingWines.length > 0 && (
                <div className="rounded-xl bg-[var(--gold-tint-bg)] p-3 text-[12px] text-[var(--gold-tint-text)]">
                  <div className="font-bold">이미 비슷한 와인이 포트폴리오에 있어요:</div>
                  <div className="mt-1.5 space-y-1">
                    {similarExistingWines.map((sw) => (
                      <div key={sw.id} className="flex items-center justify-between gap-2">
                        <span>
                          {sw.name} {sw.vint} ({producerById[sw.p]?.ko})
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            if (!venueItemMap[sw.id]) onToggleVenueWine(activeVenue.id, sw.id);
                            setDirectAddOpen(false);
                          }}
                          className="rounded-full bg-[var(--bg-secondary)] px-2.5 py-0.5 text-[11px] font-bold text-[#6B1D2F]"
                        >
                          이 와인 담기
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="font-semibold text-[var(--text-primary)]">생산자</span>
                  <input
                    type="text"
                    value={daProducer}
                    onChange={(e) => setDaProducer(e.target.value)}
                    placeholder="예: Domaine Roulot"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-semibold text-[var(--text-primary)]">빈티지</span>
                  <input
                    type="text"
                    value={daVint}
                    onChange={(e) => setDaVint(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 tabular-nums text-[var(--text-primary)]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="font-semibold text-[var(--text-primary)]">종류</span>
                  <select
                    value={daType}
                    onChange={(e) => setDaType(e.target.value as WineTypeCode)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                  >
                    {WINE_TYPE_ORDER.map((t) => (
                      <option key={t} value={t}>
                        {WINE_TYPE_META[t].ko}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="font-semibold text-[var(--text-primary)]">품종</span>
                  <input
                    type="text"
                    value={daGrapes}
                    onChange={(e) => setDaGrapes(e.target.value)}
                    placeholder="예: 샤르도네 100%"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="font-semibold text-[var(--text-primary)]">지역 · 산지</span>
                <input
                  type="text"
                  value={daRegion}
                  onChange={(e) => setDaRegion(e.target.value)}
                  placeholder="예: 프랑스 부르고뉴"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                />
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDirectAddOpen(false)}
                  className="rounded-xl bg-[var(--bg-tertiary)] px-4 py-2 font-semibold text-[var(--text-primary)]"
                >
                  취소
                </button>
                <button
                  type="submit"
                  data-surface="accent"
                  className="btn-accent rounded-xl px-5 py-2 font-semibold"
                >
                  우리 리스트에 직접 추가
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
