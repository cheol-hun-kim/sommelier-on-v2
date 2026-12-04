import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  Check,
  Copy,
  Layers,
  Pencil,
  PenTool,
  QrCode,
  RotateCcw,
  Search,
  Store,
  X,
} from 'lucide-react';
import type {
  Language,
  PartnerProfile,
  ProducerInfo,
  RegionInfo,
  SaleNoticeTag,
  SommelierNote,
  VenueProfile,
  WineItem,
  WineTypeCode,
} from '../types/storycellar';
import { WINE_TYPE_META, WINE_TYPE_ORDER } from '../data/storycellarData';
import { evaluateWineCompleteness, formatProduction } from '../utils/format';
import { QrVisualSvg } from './BrandVectors';

type ImporterTab = 'portfolio' | 'venues' | 'insights';
type DrawerTab = 'info' | 'sale' | 'refs';

interface PartnerViewProps {
  lang: Language;
  partners: PartnerProfile[];
  activePartnerId: string;
  onSelectPartner: (partnerId: string) => void;
  wines: WineItem[];
  producers: ProducerInfo[];
  regions: RegionInfo[];
  venues: VenueProfile[];
  sommelierNotes: SommelierNote[];
  onUpdateWine: (wineId: string, patch: Partial<WineItem>) => void;
  onSaveSommelierNote: (note: SommelierNote) => void;
  onOpenPublicPortfolio: (importerId: string) => void;
}

const SALE_NOTICES: SaleNoticeTag[] = [
  '',
  '입고 예정',
  '품절',
  '새 빈티지',
  '마지막 빈티지',
  '매장 전용',
];

export const PartnerView: React.FC<PartnerViewProps> = ({
  partners,
  activePartnerId,
  onSelectPartner,
  wines,
  producers,
  regions,
  venues,
  sommelierNotes,
  onUpdateWine,
  onSaveSommelierNote,
  onOpenPublicPortfolio,
}) => {
  const activePartner = partners.find((p) => p.id === activePartnerId) ?? partners[0];
  const isSommelier = activePartner.type === 'sommelier';

  // Importer State
  const [impTab, setImpTab] = useState<ImporterTab>('portfolio');
  const [saleTab, setSaleTab] = useState<'selling' | 'discontinued'>('selling');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<WineTypeCode | 'all'>('all');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [onlyIncomplete, setOnlyIncomplete] = useState(false);
  const [groupByProducer, setGroupByProducer] = useState(true);
  const [selectedWineId, setSelectedWineId] = useState<string | null>(null);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('info');

  // Inline Edit Wine State
  const [isEditingWine, setIsEditingWine] = useState(false);
  const [draftVint, setDraftVint] = useState('');
  const [draftNotes, setDraftNotes] = useState('');
  const [draftPair, setDraftPair] = useState('');
  const [draftStory, setDraftStory] = useState('');
  const [draftAlc, setDraftAlc] = useState('');
  const [draftVines, setDraftVines] = useState('');
  const [draftVin, setDraftVin] = useState('');
  const [draftAging, setDraftAging] = useState('');

  // Share QR Modal
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Partner Sommelier State
  const [somImpFilter, setSomImpFilter] = useState<string>('all');
  const [somOnlyUnwritten, setSomOnlyUnwritten] = useState(false);
  const [notePick, setNotePick] = useState('');
  const [noteTaste, setNoteTaste] = useState('');
  const [notePair, setNotePair] = useState('');
  const [noteServe, setNoteServe] = useState('');
  const [notePitch, setNotePitch] = useState('');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  const producerById = useMemo(
    () => Object.fromEntries(producers.map((p) => [p.id, p])),
    [producers]
  );

  const noteByWineId = useMemo(() => {
    const map: Record<string, SommelierNote> = {};
    sommelierNotes.forEach((n) => {
      map[n.w] = n;
    });
    return map;
  }, [sommelierNotes]);

  // Scoped wines for Importer or all selling wines for Partner Sommelier
  const partnerWines = useMemo(() => {
    if (isSommelier) {
      return wines.filter((w) => w.saleState === 'selling' && !w.isDirectAdded);
    }
    return wines.filter((w) => w.imp === activePartner.id && !w.isDirectAdded);
  }, [wines, isSommelier, activePartner.id]);

  const sellingCount = useMemo(
    () => partnerWines.filter((w) => w.saleState === 'selling').length,
    [partnerWines]
  );
  const discontinuedCount = useMemo(
    () => partnerWines.filter((w) => w.saleState === 'discontinued').length,
    [partnerWines]
  );

  const avgCompleteness = useMemo(() => {
    const list = partnerWines.filter((w) => w.saleState === 'selling');
    if (list.length === 0) return 0;
    const sum = list.reduce((acc, w) => acc + evaluateWineCompleteness(w).score, 0);
    return Math.round(sum / list.length);
  }, [partnerWines]);

  const uniqueProducerCount = useMemo(
    () => new Set(partnerWines.map((w) => w.p)).size,
    [partnerWines]
  );

  const uniqueRefCount = useMemo(() => {
    const set = new Set<string>();
    partnerWines.forEach((w) => w.refs.forEach((r) => set.add(r)));
    return set.size;
  }, [partnerWines]);

  const filteredWines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return partnerWines.filter((w) => {
      if (!isSommelier && w.saleState !== saleTab) return false;
      if (isSommelier && somImpFilter !== 'all' && w.imp !== somImpFilter) return false;
      if (isSommelier && somOnlyUnwritten && noteByWineId[w.id]) return false;
      if (typeFilter !== 'all' && w.type !== typeFilter) return false;
      const prod = producerById[w.p];
      if (regionFilter !== 'all' && prod?.region !== regionFilter) return false;
      if (!isSommelier && onlyIncomplete && evaluateWineCompleteness(w).score >= 100) return false;
      if (!q) return true;
      const hay = `${w.name} ${w.grapes} ${w.pair} ${w.notes} ${prod?.name ?? ''} ${prod?.ko ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [
    partnerWines,
    isSommelier,
    saleTab,
    somImpFilter,
    somOnlyUnwritten,
    noteByWineId,
    typeFilter,
    regionFilter,
    onlyIncomplete,
    searchQuery,
    producerById,
  ]);

  const groupedWines = useMemo(() => {
    const map = new Map<string, WineItem[]>();
    filteredWines.forEach((w) => {
      if (!map.has(w.p)) map.set(w.p, []);
      map.get(w.p)!.push(w);
    });
    return Array.from(map.entries());
  }, [filteredWines]);

  const selectedWine = selectedWineId
    ? wines.find((w) => w.id === selectedWineId) ?? null
    : filteredWines[0] ?? null;

  const noteToastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (noteToastTimerRef.current) window.clearTimeout(noteToastTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!selectedWine) {
      setNotePick('');
      setNoteTaste('');
      setNotePair('');
      setNoteServe('');
      setNotePitch('');
      return;
    }
    const existingNote = noteByWineId[selectedWine.id];
    setNotePick(existingNote?.pick ?? '');
    setNoteTaste(existingNote?.taste ?? '');
    setNotePair(existingNote?.pair ?? '');
    setNoteServe(existingNote?.serve ?? '');
    setNotePitch(existingNote?.pitch ?? '');
    setNoteSavedToast(false);
  }, [selectedWine?.id, noteByWineId]);

  const selectWineRow = (w: WineItem) => {
    setSelectedWineId(w.id);
    setIsEditingWine(false);
    setDrawerTab('info');
    // Populate sommelier note editor if in sommelier mode
    const existingNote = noteByWineId[w.id];
    setNotePick(existingNote?.pick ?? '');
    setNoteTaste(existingNote?.taste ?? '');
    setNotePair(existingNote?.pair ?? '');
    setNoteServe(existingNote?.serve ?? '');
    setNotePitch(existingNote?.pitch ?? '');
    setNoteSavedToast(false);
  };

  const startEditWine = (w: WineItem) => {
    setDraftVint(w.vint);
    setDraftNotes(w.notes);
    setDraftPair(w.pair);
    setDraftStory(w.story);
    setDraftAlc(w.alc);
    setDraftVines(w.vines);
    setDraftVin(w.vin);
    setDraftAging(w.aging);
    setIsEditingWine(true);
  };

  const handleSaveWineEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWine) return;
    onUpdateWine(selectedWine.id, {
      vint: draftVint.trim(),
      notes: draftNotes.trim(),
      pair: draftPair.trim(),
      story: draftStory.trim(),
      alc: draftAlc.trim(),
      vines: draftVines.trim(),
      vin: draftVin.trim(),
      aging: draftAging.trim(),
    });
    setIsEditingWine(false);
  };

  const handleSaveNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWine || !notePick.trim()) return;
    onSaveSommelierNote({
      key: `${activePartner.id}--${selectedWine.id}`,
      w: selectedWine.id,
      by: activePartner.id,
      byName: activePartner.name,
      pick: notePick.trim(),
      taste: noteTaste.trim(),
      pair: notePair.trim(),
      serve: noteServe.trim(),
      pitch: notePitch.trim(),
      status: 'pending', // 운영 센터 검수 대기 후 공개!
    });
    setNoteSavedToast(true);
    if (noteToastTimerRef.current) window.clearTimeout(noteToastTimerRef.current);
    noteToastTimerRef.current = window.setTimeout(() => setNoteSavedToast(false), 2600);
  };

  // Connected venues for this importer (No shipment/transaction records — Section 7)
  const connectedVenues = useMemo(() => {
    const impWineIds = new Set(partnerWines.map((w) => w.id));
    return venues
      .map((v) => {
        const matched = v.items.filter((it) => impWineIds.has(it.id));
        const totalInterest = matched.reduce((acc, it) => {
          const w = wines.find((x) => x.id === it.id);
          return acc + (w?.viewsCount ?? 0);
        }, 0);
        return { venue: v, count: matched.length, totalInterest };
      })
      .filter((x) => x.count > 0);
  }, [venues, partnerWines, wines]);

  // Guest Reaction Insights (많이 본 와인 & 많이 보는데 설명이 빈 와인)
  const topViewedWines = useMemo(
    () =>
      [...partnerWines]
        .filter((w) => w.saleState === 'selling')
        .sort((a, b) => b.viewsCount - a.viewsCount)
        .slice(0, 10),
    [partnerWines]
  );

  const viewedButIncompleteWines = useMemo(
    () =>
      [...partnerWines]
        .filter((w) => w.saleState === 'selling' && evaluateWineCompleteness(w).score < 100)
        .sort((a, b) => b.viewsCount - a.viewsCount)
        .slice(0, 8),
    [partnerWines]
  );

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?portfolio=${activePartner.id}`
      : `https://sommelier-on-v2.onrender.com/?portfolio=${activePartner.id}`;

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 safe-bottom-scroll lg:flex-row lg:px-6">
      {/* Left Sidebar (Capture 01) */}
      <aside className="no-print w-full shrink-0 lg:w-60">
        <div className="somm-card sticky top-16 rounded-3xl p-4">
          <div className="text-[11px] font-bold tracking-wider text-[#6B1D2F] dark:text-[#E59BAE]">
            {activePartner.name} · 파트너 센터
          </div>

          {/* Partner Switcher (칸노나우 / 윤코리아 / 한서윤 파트너 소믈리에) */}
          <select
            aria-label="파트너 선택"
            value={activePartner.id}
            onChange={(e) => {
              onSelectPartner(e.target.value);
              setSelectedWineId(null);
              setIsEditingWine(false);
            }}
            className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-[13px] font-bold text-[var(--text-primary)] focus:border-[#6B1D2F] focus:outline-none"
          >
            {partners.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} · {p.title}
              </option>
            ))}
          </select>

          <p className="mt-2 text-[11px] leading-relaxed text-[var(--text-secondary)]">
            {activePartner.desc}
          </p>

          {!isSommelier ? (
            <>
              <nav className="mt-4 space-y-1 text-[13px]">
                <button
                  type="button"
                  onClick={() => setImpTab('portfolio')}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold ${
                    impTab === 'portfolio'
                      ? 'bg-[var(--bg-card-tint)] text-[#6B1D2F] dark:text-[#F4B8C6]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Layers className="h-4 w-4" strokeWidth={1.5} />
                    <span>포트폴리오</span>
                  </span>
                  <span className="text-[11px] tabular-nums opacity-75">{sellingCount}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setImpTab('venues')}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 font-semibold ${
                    impTab === 'venues'
                      ? 'bg-[var(--bg-card-tint)] text-[#6B1D2F] dark:text-[#F4B8C6]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Store className="h-4 w-4" strokeWidth={1.5} />
                    <span>연결 매장</span>
                  </span>
                  <span className="text-[11px] tabular-nums opacity-75">
                    {connectedVenues.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setImpTab('insights')}
                  className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 font-semibold ${
                    impTab === 'insights'
                      ? 'bg-[var(--bg-card-tint)] text-[#6B1D2F] dark:text-[#F4B8C6]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
                  }`}
                >
                  <BarChart3 className="h-4 w-4" strokeWidth={1.5} />
                  <span>손님 반응</span>
                </button>
              </nav>

              <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-3">
                <button
                  type="button"
                  onClick={() => setShareModalOpen(true)}
                  data-surface="accent"
                  className="btn-accent flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-[12px] font-semibold"
                >
                  <QrCode className="h-3.5 w-3.5" />
                  <span>영업 링크 · QR 공유</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPublicPortfolio(activePartner.id)}
                  className="flex w-full items-center justify-center rounded-xl bg-[var(--bg-tertiary)] px-3 py-2 text-[12px] font-semibold text-[var(--text-primary)] hover:opacity-85"
                >
                  공개 포트폴리오 열기
                </button>
              </div>
            </>
          ) : (
            <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-3 text-[12px]">
              <div className="flex items-center justify-between text-[var(--text-secondary)]">
                <span>작성한 노트</span>
                <strong className="tabular-nums text-[var(--text-primary)]">
                  {sommelierNotes.filter((n) => n.by === activePartner.id).length}건
                </strong>
              </div>
              <div className="flex items-center justify-between text-[var(--text-secondary)]">
                <span>검수 승인됨</span>
                <strong className="tabular-nums text-[var(--success-text)]">
                  {
                    sommelierNotes.filter(
                      (n) => n.by === activePartner.id && n.status === 'approved'
                    ).length
                  }
                  건
                </strong>
              </div>
              <p className="pt-2 text-[11px] leading-relaxed text-[var(--text-muted)]">
                작성하신 노트는 운영 센터 검수 후 손님 화면에 ‘소믈리에 추천’으로 공개됩니다.
              </p>
            </div>
          )}

          <p className="mt-4 text-[10px] leading-relaxed text-[var(--text-muted)]">
            가격·공급가·할인율·재고·출고는 다루지 않고, 와인 이야기와 판매 상태만 관리합니다.
          </p>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="min-w-0 flex-1">
        {/* ===============================================================
            PARTNER SOMMELIER WORKSPACE (Multi-Importer Note Writing)
           =============================================================== */}
        {isSommelier ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h1 className="text-[22px] font-bold text-[var(--text-primary)]">
                  파트너 소믈리에 노트 작성
                </h1>
                <p className="text-[12px] text-[var(--text-secondary)]">
                  여러 수입사(칸노나우 · 윤코리아) 와인을 한 목록에서 보고 추천 노트를 남깁니다.
                </p>
              </div>
            </div>

            <div className="somm-card flex flex-wrap items-center gap-2 rounded-2xl p-3">
              <div className="relative min-w-[200px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="와인, 생산자, 품종 검색"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 py-1.5 pl-9 pr-3 text-[13px] text-[var(--text-primary)] focus:border-[#6B1D2F] focus:outline-none"
                />
              </div>

              <select
                value={somImpFilter}
                onChange={(e) => setSomImpFilter(e.target.value)}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-1.5 text-[12px] font-medium text-[var(--text-primary)]"
              >
                <option value="all">모든 수입사</option>
                <option value="cannonau">칸노나우</option>
                <option value="yoonkorea">윤코리아</option>
              </select>

              <button
                type="button"
                onClick={() => setSomOnlyUnwritten((p) => !p)}
                className={`rounded-xl px-3 py-1.5 text-[12px] font-semibold ${
                  somOnlyUnwritten
                    ? 'btn-accent'
                    : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]'
                }`}
              >
                노트 안 쓴 와인만
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_380px]">
              <div className="somm-card max-h-[680px] divide-y divide-[var(--border-subtle)] overflow-y-auto rounded-2xl">
                {filteredWines.map((w) => {
                  const prod = producerById[w.p];
                  const note = noteByWineId[w.id];
                  const active = selectedWine?.id === w.id;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => selectWineRow(w)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                        active ? 'bg-[var(--bg-card-tint)]' : 'hover:bg-[var(--bg-tertiary)]/35'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: WINE_TYPE_META[w.type].color }}
                          />
                          <span className="truncate text-[13px] font-bold text-[var(--text-primary)]">
                            {w.name} {w.vint}
                          </span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                          {w.imp === 'cannonau' ? '칸노나우' : '윤코리아'} · {prod?.ko} ·{' '}
                          {WINE_TYPE_META[w.type].ko}
                        </div>
                      </div>
                      {note ? (
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            note.status === 'approved'
                              ? 'bg-[var(--success-bg)] text-[var(--success-text)]'
                              : 'bg-[var(--gold-tint-bg)] text-[var(--gold-tint-text)]'
                          }`}
                        >
                          {note.status === 'approved' ? '공개됨' : '검수 대기'}
                        </span>
                      ) : (
                        <span className="text-[11px] text-[var(--text-muted)]">미작성</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Sommelier Note Editor */}
              {selectedWine && (
                <div className="somm-card h-fit rounded-2xl p-5 xl:sticky xl:top-16">
                  <div className="flex items-center gap-2 text-[12px] font-bold text-[#6B1D2F] dark:text-[#E59BAE]">
                    <PenTool className="h-3.5 w-3.5" />
                    <span>소믈리에 노트 작성</span>
                  </div>
                  <h2 className="font-editorial mt-1 text-[20px] font-bold text-[var(--text-primary)]">
                    {selectedWine.name} {selectedWine.vint}
                  </h2>
                  <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                    {producerById[selectedWine.p]?.ko} · {selectedWine.grapes}
                  </p>

                  <form onSubmit={handleSaveNoteSubmit} className="mt-4 space-y-3 text-[12px]">
                    <label className="block space-y-1">
                      <span className="font-semibold text-[var(--text-primary)]">
                        한 줄 추천 * (손님 화면 ‘소믈리에 추천’ 헤드라인)
                      </span>
                      <input
                        type="text"
                        required
                        value={notePick}
                        onChange={(e) => setNotePick(e.target.value)}
                        placeholder="예: 첫 잔으로 자신 있게 권하는 화이트"
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                      />
                    </label>

                    <label className="block space-y-1">
                      <span className="font-semibold text-[var(--text-primary)]">맛 표현</span>
                      <input
                        type="text"
                        value={noteTaste}
                        onChange={(e) => setNoteTaste(e.target.value)}
                        placeholder="예: 레몬 제스트와 풋사과로 시작해 짭조름한 여운"
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                      />
                    </label>

                    <label className="block space-y-1">
                      <span className="font-semibold text-[var(--text-primary)]">페어링 추천</span>
                      <input
                        type="text"
                        value={notePair}
                        onChange={(e) => setNotePair(e.target.value)}
                        placeholder="예: 회, 굴, 성게 같은 해산물 요리"
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                      />
                    </label>

                    <label className="block space-y-1">
                      <span className="font-semibold text-[var(--text-primary)]">
                        서빙 팁 (온도 · 잔 · 디캔팅)
                      </span>
                      <input
                        type="text"
                        value={noteServe}
                        onChange={(e) => setNoteServe(e.target.value)}
                        placeholder="예: 16°C, 큰 레드 잔. 열고 20분 뒤 향이 열려요."
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                      />
                    </label>

                    <label className="block space-y-1">
                      <span className="font-semibold text-[var(--text-primary)]">
                        손님에게 하는 30초 멘트 (매장 설명 카드 연동)
                      </span>
                      <textarea
                        rows={3}
                        value={notePitch}
                        onChange={(e) => setNotePitch(e.target.value)}
                        placeholder="홀 직원이 테이블에서 바로 읽고 설명할 수 있는 2~3문장"
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                      />
                    </label>

                    <button
                      type="submit"
                      data-surface="accent"
                      className="btn-accent w-full rounded-xl py-2.5 text-[13px] font-semibold"
                    >
                      검수 요청으로 저장
                    </button>

                    {noteSavedToast && (
                      <p className="text-center text-[11px] font-semibold text-[var(--success-text)]">
                        저장되었습니다! 운영 센터 검수 승인 후 손님 화면에 공개됩니다.
                      </p>
                    )}
                  </form>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* ===============================================================
             IMPORTER WORKSPACE (포트폴리오 | 연결 매장 | 손님 반응)
             =============================================================== */
          <>
            {impTab === 'portfolio' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h1 className="text-[22px] font-bold text-[var(--text-primary)]">포트폴리오</h1>
                  <div className="flex flex-wrap items-center gap-3 text-[12px] text-[var(--text-secondary)] tabular-nums">
                    <span>
                      생산자 <strong className="text-[var(--text-primary)]">{uniqueProducerCount}</strong>
                    </span>
                    <span>
                      판매 중 와인 <strong className="text-[var(--text-primary)]">{sellingCount}</strong>
                    </span>
                    <span>
                      해외 리스트 레스토랑{' '}
                      <strong className="text-[var(--text-primary)]">{uniqueRefCount}</strong>
                    </span>
                    <span>
                      콘텐츠 완성도{' '}
                      <strong className="text-[#6B1D2F] dark:text-[#F4B8C6]">
                        {avgCompleteness}%
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Controls Strip (Capture 01 top bar) */}
                <div className="somm-card flex flex-wrap items-center gap-2 rounded-2xl p-3">
                  <div className="inline-flex rounded-xl bg-[var(--bg-tertiary)] p-0.5 text-[12px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setSaleTab('selling')}
                      className={`rounded-lg px-3 py-1 ${
                        saleTab === 'selling'
                          ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-sm'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      판매 중 <span className="tabular-nums opacity-75">{sellingCount}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSaleTab('discontinued')}
                      className={`rounded-lg px-3 py-1 ${
                        saleTab === 'discontinued'
                          ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-sm'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      판매 종료 <span className="tabular-nums opacity-75">{discontinuedCount}</span>
                    </button>
                  </div>

                  <div className="relative min-w-[180px] flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="와인, 생산자, 품종, 페어링"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 py-1.5 pl-8 pr-3 text-[12px] text-[var(--text-primary)] focus:border-[#6B1D2F] focus:outline-none"
                    />
                  </div>

                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value as WineTypeCode | 'all')}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2.5 py-1.5 text-[12px] text-[var(--text-primary)]"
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
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2.5 py-1.5 text-[12px] text-[var(--text-primary)]"
                  >
                    <option value="all">모든 지역</option>
                    {regions.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.nameKo}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => setOnlyIncomplete((p) => !p)}
                    className={`rounded-xl px-3 py-1.5 text-[12px] font-semibold ${
                      onlyIncomplete
                        ? 'btn-accent'
                        : 'border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                    }`}
                  >
                    콘텐츠 점검
                  </button>

                  <div className="inline-flex rounded-xl bg-[var(--bg-tertiary)] p-0.5 text-[11px] font-semibold">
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

                {/* Table + Right Detail Drawer (Capture 01) */}
                <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_360px]">
                  <div className="somm-card overflow-hidden rounded-2xl">
                    <div className="grid grid-cols-[1fr_92px_72px_58px_72px] border-b border-[var(--border-subtle)] bg-[var(--bg-tertiary)]/40 px-4 py-2.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                      <span>와인</span>
                      <span>생산자</span>
                      <span>종류</span>
                      <span className="text-right">해외</span>
                      <span className="text-right">상태</span>
                    </div>

                    {filteredWines.length === 0 ? (
                      <div className="py-12 text-center text-[13px] text-[var(--text-muted)]">
                        {saleTab === 'discontinued'
                          ? '판매 종료된 와인이 없습니다.'
                          : '조건에 맞는 와인이 없습니다.'}
                      </div>
                    ) : (
                      <div className="divide-y divide-[var(--border-subtle)]">
                        {(groupByProducer
                          ? groupedWines
                          : ([['__all', filteredWines]] as Array<[string, WineItem[]]>)
                        ).map(([prodKey, items]) => {
                          const prod = prodKey !== '__all' ? producerById[prodKey] : undefined;
                          return (
                            <div key={prodKey}>
                              {prod && (
                                <div className="bg-[var(--bg-tertiary)]/30 px-4 py-2 text-[11px] text-[var(--text-secondary)]">
                                  <strong className="text-[var(--text-primary)]">{prod.ko}</strong>{' '}
                                  {prod.name} · {prod.regionKo} {prod.area} ·{' '}
                                  {formatProduction(prod.prod)}
                                </div>
                              )}
                              {items.map((w) => {
                                const p = producerById[w.p];
                                const active = selectedWine?.id === w.id;
                                return (
                                  <div
                                    key={w.id}
                                    onClick={() => selectWineRow(w)}
                                    className={`grid cursor-pointer grid-cols-[1fr_92px_72px_58px_72px] items-center gap-2 px-4 py-2.5 text-[13px] transition-colors ${
                                      active
                                        ? 'bg-[var(--bg-card-tint)]/75'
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
                                      {p?.ko}
                                    </span>
                                    <span className="text-[12px] text-[var(--text-secondary)]">
                                      {WINE_TYPE_META[w.type].ko}
                                    </span>
                                    <span className="text-right text-[12px] tabular-nums text-[var(--text-secondary)]">
                                      {w.refs.length > 0 ? w.refs.length : '—'}
                                    </span>
                                    <div className="text-right">
                                      {w.saleNotice ? (
                                        <span className="rounded bg-[var(--danger-bg)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--danger-text)]">
                                          {w.saleNotice}
                                        </span>
                                      ) : (
                                        <span className="text-[11px] text-[var(--text-muted)]">—</span>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Right Inspector / Editor Drawer (Capture 01 right panel) */}
                  {selectedWine && (
                    <div className="somm-card h-fit rounded-2xl p-5 xl:sticky xl:top-16">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: WINE_TYPE_META[selectedWine.type].color }}
                            />
                            <span>{WINE_TYPE_META[selectedWine.type].ko}</span>
                            <span>·</span>
                            <span>{producerById[selectedWine.p]?.ko}</span>
                          </div>
                          <h2 className="font-editorial mt-1 text-[20px] font-bold text-[var(--text-primary)]">
                            {selectedWine.name} {selectedWine.vint}
                          </h2>
                        </div>
                        {selectedWine.photo && (
                          <img
                            src={selectedWine.photo}
                            alt={selectedWine.name}
                            className="h-20 w-9 shrink-0 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.18)]"
                          />
                        )}
                      </div>

                      {/* 3 Drawer Tabs: 정보 | 판매 | 해외 리스트 */}
                      <div className="mt-4 flex gap-4 border-b border-[var(--border-subtle)] text-[12px] font-semibold">
                        {(
                          [
                            ['info', '정보'],
                            ['sale', '판매'],
                            ['refs', `해외 리스트 ${selectedWine.refs.length}`],
                          ] as Array<[DrawerTab, string]>
                        ).map(([k, label]) => (
                          <button
                            key={k}
                            type="button"
                            onClick={() => {
                              setDrawerTab(k);
                              setIsEditingWine(false);
                            }}
                            className={`border-b-2 pb-2 ${
                              drawerTab === k
                                ? 'border-[#6B1D2F] text-[var(--text-primary)] dark:border-[#E59BAE]'
                                : 'border-transparent text-[var(--text-muted)]'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>

                      {drawerTab === 'info' && !isEditingWine && (
                        <div className="mt-4">
                          {selectedWine.story && (
                            <p className="prose-pretty text-[13px] leading-relaxed text-[var(--text-primary)]">
                              {selectedWine.story}
                            </p>
                          )}

                          <dl className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-3 text-[12px]">
                            {[
                              ['품종', selectedWine.grapes],
                              ['산지', selectedWine.app],
                              ['알코올', selectedWine.alc],
                              ['수령', selectedWine.vines],
                              ['양조', selectedWine.vin],
                              ['숙성', selectedWine.aging],
                              ['맛', selectedWine.notes],
                              ['페어링', selectedWine.pair],
                            ].map(([label, val]) => (
                              <div key={label} className="grid grid-cols-[54px_1fr] gap-2">
                                <dt className="text-[var(--text-muted)]">{label}</dt>
                                <dd className="text-[var(--text-primary)]">
                                  {val || (
                                    <span className="rounded bg-[var(--gold-tint-bg)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--gold-tint-text)]">
                                      빈칸
                                    </span>
                                  )}
                                </dd>
                              </div>
                            ))}
                          </dl>

                          {/* Linked Partner Sommelier Note (Capture 01 bottom right) */}
                          {noteByWineId[selectedWine.id] && (
                            <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-3 text-[12px]">
                              <div className="flex items-center gap-2">
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--bg-card-tint)] text-[10px] font-bold text-[#6B1D2F] dark:text-[#F4B8C6]">
                                  서
                                </span>
                                <span className="font-bold text-[var(--text-primary)]">
                                  {noteByWineId[selectedWine.id].byName}
                                </span>
                                <span className="text-[11px] text-[var(--text-muted)]">
                                  파트너 소믈리에 · 소믈리에 노트
                                </span>
                              </div>
                              <div className="mt-1.5 font-bold text-[var(--text-primary)]">
                                {noteByWineId[selectedWine.id].pick}
                              </div>
                              <p className="mt-1 text-[var(--text-secondary)]">
                                {noteByWineId[selectedWine.id].taste}
                              </p>
                            </div>
                          )}

                          <button
                            type="button"
                            onClick={() => startEditWine(selectedWine)}
                            className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--bg-tertiary)] py-2 text-[12px] font-semibold text-[var(--text-primary)] hover:opacity-85"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>와인 정보 · 빈칸 수정</span>
                          </button>
                        </div>
                      )}

                      {drawerTab === 'info' && isEditingWine && (
                        <form onSubmit={handleSaveWineEdit} className="mt-4 space-y-2.5 text-[12px]">
                          <div className="grid grid-cols-3 gap-2">
                            <label className="space-y-1">
                              <span className="font-semibold text-[var(--text-secondary)]">빈티지</span>
                              <input
                                type="text"
                                value={draftVint}
                                onChange={(e) => setDraftVint(e.target.value)}
                                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-[var(--text-primary)]"
                              />
                            </label>
                            <label className="space-y-1">
                              <span className="font-semibold text-[var(--text-secondary)]">알코올</span>
                              <input
                                type="text"
                                value={draftAlc}
                                onChange={(e) => setDraftAlc(e.target.value)}
                                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-[var(--text-primary)]"
                              />
                            </label>
                            <label className="space-y-1">
                              <span className="font-semibold text-[var(--text-secondary)]">수령</span>
                              <input
                                type="text"
                                value={draftVines}
                                onChange={(e) => setDraftVines(e.target.value)}
                                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-[var(--text-primary)]"
                              />
                            </label>
                          </div>

                          <label className="block space-y-1">
                            <span className="font-semibold text-[var(--text-secondary)]">이야기</span>
                            <textarea
                              rows={2}
                              value={draftStory}
                              onChange={(e) => setDraftStory(e.target.value)}
                              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-[var(--text-primary)]"
                            />
                          </label>
                          <label className="block space-y-1">
                            <span className="font-semibold text-[var(--text-secondary)]">맛</span>
                            <input
                              type="text"
                              value={draftNotes}
                              onChange={(e) => setDraftNotes(e.target.value)}
                              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-[var(--text-primary)]"
                            />
                          </label>
                          <label className="block space-y-1">
                            <span className="font-semibold text-[var(--text-secondary)]">페어링</span>
                            <input
                              type="text"
                              value={draftPair}
                              onChange={(e) => setDraftPair(e.target.value)}
                              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-[var(--text-primary)]"
                            />
                          </label>
                          <label className="block space-y-1">
                            <span className="font-semibold text-[var(--text-secondary)]">양조</span>
                            <input
                              type="text"
                              value={draftVin}
                              onChange={(e) => setDraftVin(e.target.value)}
                              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-[var(--text-primary)]"
                            />
                          </label>
                          <label className="block space-y-1">
                            <span className="font-semibold text-[var(--text-secondary)]">숙성</span>
                            <input
                              type="text"
                              value={draftAging}
                              onChange={(e) => setDraftAging(e.target.value)}
                              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-[var(--text-primary)]"
                            />
                          </label>

                          <div className="flex gap-2 pt-2">
                            <button
                              type="button"
                              onClick={() => setIsEditingWine(false)}
                              className="flex-1 rounded-xl bg-[var(--bg-tertiary)] py-2 font-semibold text-[var(--text-primary)]"
                            >
                              취소
                            </button>
                            <button
                              type="submit"
                              data-surface="accent"
                              className="btn-accent flex-1 rounded-xl py-2 font-semibold"
                            >
                              저장 · 전 화면 반영
                            </button>
                          </div>
                        </form>
                      )}

                      {drawerTab === 'sale' && (
                        <div className="mt-4 space-y-4 text-[12px]">
                          <div>
                            <div className="font-semibold text-[var(--text-secondary)]">
                              매장 화면 안내 표시 (재고 수량은 다루지 않아요)
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {SALE_NOTICES.map((notice) => (
                                <button
                                  key={notice || 'none'}
                                  type="button"
                                  onClick={() =>
                                    onUpdateWine(selectedWine.id, { saleNotice: notice })
                                  }
                                  className={`rounded-full px-3 py-1 font-semibold ${
                                    selectedWine.saleNotice === notice
                                      ? 'btn-accent'
                                      : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]'
                                  }`}
                                >
                                  {notice || '안내 없음'}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="border-t border-[var(--border-subtle)] pt-4">
                            <div className="font-semibold text-[var(--text-secondary)]">
                              판매 상태 전환
                            </div>
                            <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                              판매를 종료해도 와인 이야기와 사진은 보관되며, 다시 들여오면 바로 복귀할 수 있어요.
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateWine(selectedWine.id, {
                                  saleState:
                                    selectedWine.saleState === 'selling'
                                      ? 'discontinued'
                                      : 'selling',
                                })
                              }
                              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--bg-tertiary)] py-2.5 font-semibold text-[var(--text-primary)] hover:opacity-85"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              <span>
                                {selectedWine.saleState === 'selling'
                                  ? '판매 종료로 이동'
                                  : '다시 판매로 복귀'}
                              </span>
                            </button>
                          </div>
                        </div>
                      )}

                      {drawerTab === 'refs' && (
                        <div className="mt-4 space-y-2 text-[12px]">
                          {selectedWine.refs.length === 0 ? (
                            <p className="py-6 text-center text-[var(--text-muted)]">
                              등록된 해외 레스토랑 리스팅이 없습니다.
                            </p>
                          ) : (
                            selectedWine.refs.map((r) => (
                              <div
                                key={r}
                                className="rounded-xl bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                              >
                                {r}
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {impTab === 'venues' && (
              <div className="space-y-4">
                <div>
                  <h1 className="text-[22px] font-bold text-[var(--text-primary)]">연결 매장</h1>
                  <p className="text-[12px] text-[var(--text-secondary)]">
                    우리 와인을 리스트에 올린 매장과 손님 QR 열람 관심 현황입니다. (출고·거래 기록은 다루지 않아요.)
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {connectedVenues.map(({ venue, count, totalInterest }) => (
                    <div key={venue.id} className="somm-card rounded-2xl p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[16px] font-bold text-[var(--text-primary)]">
                            {venue.name}
                          </div>
                          <div className="text-[12px] text-[var(--text-secondary)]">{venue.en}</div>
                        </div>
                        {venue.isDemoExample && (
                          <span className="rounded-full bg-[var(--bg-tertiary)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--text-muted)]">
                            예시 매장
                          </span>
                        )}
                      </div>
                      <div className="mt-4 flex items-center gap-6 border-t border-[var(--border-subtle)] pt-3 text-[12px] tabular-nums">
                        <div>
                          <div className="text-[var(--text-muted)]">리스트 등재 와인</div>
                          <div className="mt-0.5 text-[18px] font-bold text-[var(--text-primary)]">
                            {count}종
                          </div>
                        </div>
                        <div>
                          <div className="text-[var(--text-muted)]">손님 화면 열람 관심</div>
                          <div className="mt-0.5 text-[18px] font-bold text-[#6B1D2F] dark:text-[#F4B8C6]">
                            {totalInterest.toLocaleString('ko-KR')}회
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {impTab === 'insights' && (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <section className="somm-card rounded-3xl p-5">
                  <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
                    손님 화면에서 많이 본 와인
                  </h2>
                  <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                    매장 테이블 QR을 통해 손님들이 가장 자주 열어본 포트폴리오 와인입니다.
                  </p>
                  <div className="mt-4 divide-y divide-[var(--border-subtle)]">
                    {topViewedWines.map((w, idx) => (
                      <div
                        key={w.id}
                        className="flex items-center justify-between gap-3 py-2.5 text-[13px]"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="w-5 text-[11px] font-bold tabular-nums text-[var(--text-muted)]">
                            {idx + 1}
                          </span>
                          <div className="min-w-0">
                            <div className="truncate font-semibold text-[var(--text-primary)]">
                              {w.name} {w.vint}
                            </div>
                            <div className="text-[11px] text-[var(--text-secondary)]">
                              {producerById[w.p]?.ko}
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 font-bold tabular-nums text-[#6B1D2F] dark:text-[#F4B8C6]">
                          {w.viewsCount}회
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="somm-card rounded-3xl p-5">
                  <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
                    많이 보는데 설명이 빈 와인
                  </h2>
                  <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                    손님 관심은 높은데 빈칸이 남아 있어 우선 보완하면 판매에 도움이 되는 와인입니다.
                  </p>
                  <div className="mt-4 divide-y divide-[var(--border-subtle)]">
                    {viewedButIncompleteWines.map((w) => {
                      const comp = evaluateWineCompleteness(w);
                      return (
                        <div
                          key={w.id}
                          className="flex items-center justify-between gap-3 py-2.5 text-[13px]"
                        >
                          <div className="min-w-0">
                            <div className="truncate font-semibold text-[var(--text-primary)]">
                              {w.name} {w.vint}
                            </div>
                            <div className="mt-0.5 text-[11px] text-[var(--gold-tint-text)]">
                              빈칸: {comp.missing.join(', ')}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setImpTab('portfolio');
                              selectWineRow(w);
                              startEditWine(w);
                            }}
                            className="shrink-0 rounded-full bg-[var(--bg-tertiary)] px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)]"
                          >
                            채우기
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            )}
          </>
        )}
      </div>

      {/* Share Sales QR Modal */}
      {shareModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setShareModalOpen(false)}
        >
          <div
            className="somm-card relative w-full max-w-md rounded-3xl p-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShareModalOpen(false)}
              aria-label="닫기"
              className="absolute right-4 top-4 rounded-full p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="text-[18px] font-bold text-[var(--text-primary)]">
              {activePartner.name} 영업 링크 · QR
            </h3>
            <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
              매장과 소믈리에는 로그인 없이 휴대폰에서 바로 포트폴리오를 확인할 수 있어요.
            </p>
            <div className="mt-5 flex justify-center">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-3">
                <QrVisualSvg seed={shareUrl} size={140} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-[var(--bg-tertiary)] p-2 text-left text-[11px]">
              <span className="min-w-0 flex-1 truncate font-mono text-[var(--text-primary)]">
                {shareUrl}
              </span>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard?.writeText(shareUrl);
                  setCopiedLink(true);
                  if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
                  copyTimerRef.current = window.setTimeout(() => setCopiedLink(false), 2000);
                }}
                data-surface="accent"
                className="btn-accent inline-flex shrink-0 items-center gap-1 rounded-lg px-3 py-1.5 font-semibold"
              >
                {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedLink ? '복사됨' : '복사'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
