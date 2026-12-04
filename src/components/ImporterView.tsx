import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  FileText,
  Layers,
  Minus,
  Package,
  Pencil,
  Plus,
  Printer,
  QrCode,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  ImporterProfile,
  Language,
  ProducerInfo,
  ShipmentRecord,
  StockStatus,
  WineCard,
} from '../types/storycellar';
import {
  CATEGORY_LABELS,
  STOCK_LABELS,
  evaluateWineCompleteness,
  matchWinesForMenu,
} from '../utils/format';
import { CountryFlag, QrVisualSvg } from './BrandVectors';

type ImporterSubTab = 'portfolio' | 'proposal' | 'inventory';

interface ImporterViewProps {
  lang: Language;
  importer: ImporterProfile;
  wines: WineCard[];
  producers: ProducerInfo[];
  totalRefRestaurants: number;
  shipments: ShipmentRecord[];
  onUpdateWine: (wineId: string, patch: Partial<WineCard>) => void;
  onAddShipment: (record: Omit<ShipmentRecord, 'id'>) => void;
  onOpenPublicPortfolio: () => void;
}

export const ImporterView: React.FC<ImporterViewProps> = ({
  lang,
  importer,
  wines,
  producers,
  totalRefRestaurants,
  shipments,
  onUpdateWine,
  onAddShipment,
  onOpenPublicPortfolio,
}) => {
  const [subTab, setSubTab] = useState<ImporterSubTab>('portfolio');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyIncomplete, setOnlyIncomplete] = useState(false);

  // Share QR Modal
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Inline Wine Edit Modal
  const [editingWine, setEditingWine] = useState<WineCard | null>(null);
  const [editVintage, setEditVintage] = useState('');
  const [editStatus, setEditStatus] = useState<StockStatus>('in_stock');
  const [editOneLiner, setEditOneLiner] = useState('');
  const [editTasting, setEditTasting] = useState('');
  const [editPairing, setEditPairing] = useState('');

  // Sales Proposal Builder state (Slide 7)
  const [targetVenueName, setTargetVenueName] = useState('레스토랑 오스테리아 서울');
  const [targetVenueStyle, setTargetVenueStyle] = useState('이탈리안 컨템포러리 다이닝');
  const [menuInput, setMenuInput] = useState(
    '성게알 파스타, 방어 크루도, 트러플 버섯 리조또, 한우 채끝 스테이크, 티라미수'
  );
  const [copiedProposal, setCopiedProposal] = useState(false);

  // Inventory & Shipment form state (Slide 8)
  const [stockFilter, setStockFilter] = useState<StockStatus | 'all'>('all');
  const [shipVenue, setShipVenue] = useState('안토니오스 레스토랑');
  const [shipWineId, setShipWineId] = useState(wines[0]?.id ?? '');
  const [shipQty, setShipQty] = useState('6');
  const [shipType, setShipType] = useState<'outbound' | 'inbound'>('outbound');
  const [shipNote, setShipNote] = useState('');

  const producerById = useMemo(
    () => Object.fromEntries(producers.map((p) => [p.id, p])),
    [producers]
  );

  const portfolioLink =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?portfolio=cannonau`
      : 'https://sommon.kr/?portfolio=cannonau';

  const avgCompleteness = useMemo(() => {
    if (wines.length === 0) return 100;
    const sum = wines.reduce((acc, w) => acc + evaluateWineCompleteness(w).score, 0);
    return Math.round(sum / wines.length);
  }, [wines]);

  const filteredWines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return wines.filter((w) => {
      if (onlyIncomplete && evaluateWineCompleteness(w).score >= 100) return false;
      if (!q) return true;
      const prod = producerById[w.producerId];
      return `${w.nameEn} ${w.nameKo} ${w.grapesKo} ${w.subregion} ${prod?.nameEn ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [wines, searchQuery, onlyIncomplete, producerById]);

  const proposalItems = useMemo(() => {
    const keywords = menuInput
      .split(/[,\n/]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    return matchWinesForMenu(wines, targetVenueStyle, keywords);
  }, [wines, targetVenueStyle, menuInput]);

  const openEditModal = (w: WineCard) => {
    setEditingWine(w);
    setEditVintage(w.vintage);
    setEditStatus(w.stockStatus);
    setEditOneLiner(w.oneLinerKo);
    setEditTasting(w.tastingNotesKo);
    setEditPairing(w.pairingKo);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingWine) return;
    onUpdateWine(editingWine.id, {
      vintage: editVintage.trim() || editingWine.vintage,
      stockStatus: editStatus,
      oneLinerKo: editOneLiner.trim() || editingWine.oneLinerKo,
      tastingNotesKo: editTasting.trim() || editingWine.tastingNotesKo,
      pairingKo: editPairing.trim() || editingWine.pairingKo,
    });
    setEditingWine(null);
  };

  const handleCopyLink = () => {
    void navigator.clipboard?.writeText(portfolioLink);
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyProposal = () => {
    const lines = [
      `[${importer.nameKo} × ${targetVenueName} 맞춤 와인 제안서]`,
      `업장 성격: ${targetVenueStyle}`,
      `대표 메뉴: ${menuInput}`,
      '',
      ...proposalItems.map((item, idx) => {
        const prod = producerById[item.wine.producerId];
        return `${idx + 1}. ${item.wine.nameEn} ${item.wine.vintage} (${prod?.nameEn ?? ''} · ${item.wine.subregion})\n   - 품종: ${item.wine.grapesKo} / 알콜 ${item.wine.abv}\n   - 제안 이유: ${item.reasonKo}\n   - 테이스팅 노트: ${item.wine.tastingNotesKo}\n   - 생산자 이야기: ${prod?.taglineKo ?? ''}`;
      }),
      '',
      `전체 포트폴리오 확인: ${portfolioLink}`,
    ];
    void navigator.clipboard?.writeText(lines.join('\n'));
    setCopiedProposal(true);
    window.setTimeout(() => setCopiedProposal(false), 2200);
  };

  const handleShipmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetWine = wines.find((w) => w.id === shipWineId);
    const qty = Math.max(1, Number(shipQty) || 1);
    if (!targetWine) return;

    const today = new Date();
    const dateStr = `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getDate()).padStart(2, '0')}`;

    onAddShipment({
      date: dateStr,
      venueName: shipVenue.trim() || '거래처',
      wineId: targetWine.id,
      wineName: `${targetWine.nameEn} ${targetWine.vintage}`,
      qty,
      type: shipType,
      note: shipNote.trim() || (shipType === 'outbound' ? '정규 출고' : '냉장 입고'),
    });

    const nextQty =
      shipType === 'outbound' ? Math.max(0, targetWine.stockQty - qty) : targetWine.stockQty + qty;
    const nextStatus: StockStatus =
      nextQty === 0 ? 'sold_out' : nextQty <= 6 ? 'low_stock' : 'in_stock';
    onUpdateWine(targetWine.id, { stockQty: nextQty, stockStatus: nextStatus });
    setShipNote('');
  };

  const inventoryWines = useMemo(() => {
    return wines.filter((w) => stockFilter === 'all' || w.stockStatus === stockFilter);
  }, [wines, stockFilter]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 safe-bottom-scroll sm:px-6">
      {/* Importer Top Header */}
      <div className="no-print mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-[var(--bg-card-tint)] px-3 py-0.5 text-[11px] font-bold text-[#6B1D2F] dark:text-[#F4B8C6]">
            {lang === 'ko' ? '수입사 공통 포트폴리오 운영' : 'Importer Operations'}
          </span>
          <h1 className="mt-1.5 text-[24px] font-bold tracking-tight text-[var(--text-primary)]">
            {lang === 'ko' ? importer.nameKo : importer.nameEn}
          </h1>
          <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
            {lang === 'ko'
              ? '여기서 빈티지·재고·스토리를 수정하면 연결된 모든 업장과 손님 QR 화면에 즉시 반영됩니다.'
              : 'Updates to vintage, stock, and stories propagate immediately to every connected venue and guest screen.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenPublicPortfolio}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-secondary)] px-4 py-2 text-[12px] font-semibold text-[var(--text-primary)] shadow-xs transition-colors hover:bg-[var(--bg-tertiary)]"
          >
            <span>{lang === 'ko' ? '영업용 공개 링크 보기' : 'Preview Public Link'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShareModalOpen(true)}
            data-surface="accent"
            className="btn-accent inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-semibold shadow-sm"
          >
            <QrCode className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{lang === 'ko' ? 'QR · 영업 링크 공유' : 'Share QR Link'}</span>
          </button>
        </div>
      </div>

      {/* 4 Key Trust & Data Metrics (Slide 13) */}
      <div className="no-print mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: lang === 'ko' ? '생산자' : 'Producers', value: `${producers.length}곳` },
          { label: lang === 'ko' ? '공통 와인 카드' : 'Wine Cards', value: `${wines.length}종` },
          {
            label: lang === 'ko' ? '해외 미슐랭 레퍼런스' : 'Ref. Restaurants',
            value: `${totalRefRestaurants}곳`,
          },
          {
            label: lang === 'ko' ? '자료 완성도 평균' : 'Avg Completeness',
            value: `${avgCompleteness}%`,
          },
        ].map((kpi) => (
          <div key={kpi.label} className="somm-card rounded-2xl p-4">
            <div className="text-[11px] font-medium text-[var(--text-secondary)]">{kpi.label}</div>
            <div className="mt-1 text-[22px] font-bold tabular-nums text-[var(--text-primary)]">
              {kpi.value}
            </div>
          </div>
        ))}
      </div>

      {/* 3 Importer Sub-Tabs */}
      <div
        className="no-print somm-card mb-6 flex flex-wrap items-center gap-1.5 rounded-2xl p-1.5"
        role="tablist"
      >
        {(
          [
            ['portfolio', Layers, '포트폴리오 · 완성도 관리', 'Portfolio & Quality'],
            ['proposal', FileText, '업장 맞춤 영업 제안서', 'Sales Proposal'],
            ['inventory', Package, '재고 · 업장별 출고', 'Inventory & Shipments'],
          ] as Array<[ImporterSubTab, typeof Layers, string, string]>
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
          SUB-TAB 1: 공통 포트폴리오 · 빈칸 완성도 관리 (Slide 6)
         ================================================================= */}
      {subTab === 'portfolio' && (
        <div className="space-y-4">
          <div className="somm-card flex flex-wrap items-center gap-3 rounded-2xl p-4">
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
                    ? '와인명, 생산자, 산지, 품종 검색...'
                    : 'Search wine, producer, region...'
                }
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 py-2 pl-10 pr-3 text-[13px] text-[var(--text-primary)] focus:border-[#6B1D2F] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setOnlyIncomplete((p) => !p)}
              className={`rounded-xl px-3.5 py-2 text-[12px] font-semibold ${
                onlyIncomplete
                  ? 'btn-accent'
                  : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]'
              }`}
            >
              {lang === 'ko' ? '빈칸 있는 카드만 보기' : 'Show Incomplete Only'}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filteredWines.map((w) => {
              const prod = producerById[w.producerId];
              const comp = evaluateWineCompleteness(w);
              const st = STOCK_LABELS[w.stockStatus];

              return (
                <article key={w.id} className="somm-card rounded-2xl p-4">
                  <div className="flex items-start gap-3">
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
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#6B1D2F] dark:text-[#E59BAE]">
                          {CATEGORY_LABELS[w.category][lang]}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${st.tone}`}>
                            {st[lang]}
                          </span>
                          <span className="rounded-full bg-[var(--bg-tertiary)] px-2 py-0.5 text-[10px] font-bold tabular-nums text-[var(--text-primary)]">
                            {comp.score}%
                          </span>
                        </div>
                      </div>

                      <h3 className="font-editorial mt-0.5 text-[16px] font-bold text-[var(--text-primary)]">
                        {w.nameEn}{' '}
                        <span className="font-sans text-[12px] font-normal tabular-nums text-[var(--text-muted)]">
                          {w.vintage}
                        </span>
                      </h3>
                      <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-[var(--text-secondary)]">
                        <CountryFlag code={w.countryCode} />
                        <span>{prod?.nameEn}</span>
                        <span>·</span>
                        <span>{w.subregion}</span>
                      </div>

                      {comp.missing.length > 0 && (
                        <div className="mt-2 text-[11px] font-medium text-[var(--gold-tint-text)]">
                          {lang === 'ko'
                            ? `보완 필요: ${comp.missing.join(', ')}`
                            : `Missing: ${comp.missing.join(', ')}`}
                        </div>
                      )}

                      <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5 text-[11px]">
                        <span className="text-[var(--text-muted)]">
                          {w.restaurants.length > 0
                            ? `미슐랭/아이코닉 ${w.restaurants.length}곳 리스팅`
                            : '포트폴리오 공식 등재'}
                        </span>
                        <button
                          type="button"
                          onClick={() => openEditModal(w)}
                          className="inline-flex items-center gap-1 font-semibold text-[#6B1D2F] hover:underline dark:text-[#E59BAE]"
                        >
                          <Pencil className="h-3 w-3" strokeWidth={1.75} />
                          <span>{lang === 'ko' ? '빈티지·스토리 수정' : 'Edit Card'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================
          SUB-TAB 2: 업장 맞춤 영업 제안서 빌더 (Slide 7)
         ================================================================= */}
      {subTab === 'proposal' && (
        <div className="space-y-5">
          {/* Input Panel (hidden on print) */}
          <div className="no-print somm-card rounded-3xl p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[15px] font-bold text-[var(--text-primary)]">
              <Sparkles className="h-4 w-4 text-[#6B1D2F] dark:text-[#E59BAE]" strokeWidth={1.5} />
              <span>
                {lang === 'ko'
                  ? '업장 메뉴에 어울리는 와인 제안서 바로 만들기'
                  : 'Generate Tailored Venue Proposal'}
              </span>
            </div>
            <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
              {lang === 'ko'
                ? '업장 성격과 대표 메뉴를 입력하면 실제 포트폴리오 정보만으로 "이 메뉴에는 이 와인" 제안서를 구성합니다. (할인율·공급가 제외)'
                : 'Enter target venue style and signature dishes to assemble a factual proposal from your portfolio.'}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block space-y-1 text-[12px]">
                <span className="font-semibold text-[var(--text-primary)]">
                  {lang === 'ko' ? '제안 대상 업장명' : 'Target Venue'}
                </span>
                <input
                  type="text"
                  value={targetVenueName}
                  onChange={(e) => setTargetVenueName(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[13px] text-[var(--text-primary)] focus:border-[#6B1D2F] focus:outline-none"
                />
              </label>

              <label className="block space-y-1 text-[12px]">
                <span className="font-semibold text-[var(--text-primary)]">
                  {lang === 'ko' ? '업장 성격 · 요리 장르' : 'Cuisine Style'}
                </span>
                <input
                  type="text"
                  value={targetVenueStyle}
                  onChange={(e) => setTargetVenueStyle(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[13px] text-[var(--text-primary)] focus:border-[#6B1D2F] focus:outline-none"
                />
              </label>
            </div>

            <label className="mt-3 block space-y-1 text-[12px]">
              <span className="font-semibold text-[var(--text-primary)]">
                {lang === 'ko' ? '업장 대표 메뉴 (쉼표로 구분)' : 'Signature Dishes (comma separated)'}
              </span>
              <textarea
                rows={2}
                value={menuInput}
                onChange={(e) => setMenuInput(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[13px] text-[var(--text-primary)] focus:border-[#6B1D2F] focus:outline-none"
              />
            </label>

            <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleCopyProposal}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-tertiary)] px-4 py-2 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:opacity-85"
              >
                {copiedProposal ? (
                  <Check className="h-3.5 w-3.5 text-[#1F5B3A]" strokeWidth={2} />
                ) : (
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                )}
                <span>
                  {copiedProposal
                    ? lang === 'ko'
                      ? '제안서 텍스트 복사됨'
                      : 'Proposal Copied'
                    : lang === 'ko'
                      ? '카톡·메일용 텍스트 복사'
                      : 'Copy Proposal Text'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                data-surface="accent"
                className="btn-accent inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[12px] font-semibold shadow-sm"
              >
                <Printer className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{lang === 'ko' ? '제안서 인쇄 · PDF 저장' : 'Print / Save PDF'}</span>
              </button>
            </div>
          </div>

          {/* Printable Proposal Sheet */}
          <div className="somm-card rounded-3xl p-6 sm:p-8 print:border-0 print:bg-white print:p-0 print:text-[#1C191A] print:shadow-none">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#6B1D2F] pb-4">
              <div>
                <div className="text-[11px] font-bold tracking-[0.22em] text-[#6B1D2F] uppercase dark:text-[#E59BAE]">
                  {importer.nameEn} · TAILORED WINE PROPOSAL
                </div>
                <h2 className="font-editorial mt-1 text-[24px] font-bold text-[var(--text-primary)]">
                  {targetVenueName} 맞춤 와인 제안서
                </h2>
                <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
                  {targetVenueStyle} · 대표 메뉴: {menuInput}
                </p>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-[var(--bg-tertiary)]/70 p-2">
                <QrVisualSvg seed={portfolioLink} size={56} />
                <div className="text-[10px] leading-snug text-[var(--text-secondary)]">
                  <div className="font-bold text-[var(--text-primary)]">전체 포트폴리오</div>
                  <div>휴대폰으로 바로 확인</div>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {proposalItems.map(({ wine, reasonKo }, idx) => {
                const prod = producerById[wine.producerId];
                return (
                  <div
                    key={wine.id}
                    className="print-break-avoid flex items-start gap-4 border-b border-[var(--border-subtle)] pb-5 last:border-b-0 last:pb-0"
                  >
                    {wine.photo && (
                      <div className="flex h-24 w-12 shrink-0 items-center justify-center">
                        <img
                          src={wine.photo}
                          alt={wine.nameEn}
                          className="max-h-full max-w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.16)]"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#6B1D2F] px-2 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
                          제안 {idx + 1}
                        </span>
                        <span className="text-[11px] font-semibold text-[#6B1D2F] dark:text-[#E59BAE]">
                          {CATEGORY_LABELS[wine.category][lang]}
                        </span>
                        <span className="text-[11px] text-[var(--text-muted)]">
                          {prod?.nameEn} · {wine.subregion}
                        </span>
                      </div>

                      <h3 className="font-editorial mt-1 text-[18px] font-bold text-[var(--text-primary)]">
                        {wine.nameEn}{' '}
                        <span className="font-sans text-[12px] font-normal tabular-nums text-[var(--text-muted)]">
                          {wine.vintage} · {wine.abv}
                        </span>
                      </h3>
                      <p className="mt-1.5 text-[13px] font-semibold text-[var(--text-primary)]">
                        {reasonKo}
                      </p>
                      <p className="prose-pretty mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                        <strong className="text-[var(--text-primary)]">잔 속의 맛:</strong>{' '}
                        {wine.tastingNotesKo}
                      </p>
                      {prod && (
                        <p className="prose-pretty mt-1 text-[12px] text-[var(--text-secondary)]">
                          <strong className="text-[var(--text-primary)]">생산자:</strong>{' '}
                          {prod.nameKo} — {prod.taglineKo}
                        </p>
                      )}
                      {wine.restaurants.length > 0 && (
                        <p className="mt-1 text-[11px] text-[#6B1D2F] dark:text-[#E59BAE]">
                          해외 리스팅: {wine.restaurants.slice(0, 4).map((r) => r.name).join(', ')}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          SUB-TAB 3: 재고 · 업장별 출고 현황 (Slide 8)
         ================================================================= */}
      {subTab === 'inventory' && (
        <div className="space-y-6">
          {/* Quick Stock Filter + Adjust */}
          <section className="somm-card rounded-3xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
                {lang === 'ko' ? '와인별 실시간 재고 현황' : 'Live Wine Inventory'}
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {(['all', 'in_stock', 'low_stock', 'arriving_soon', 'sold_out'] as const).map(
                  (stKey) => (
                    <button
                      key={stKey}
                      type="button"
                      onClick={() => setStockFilter(stKey)}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                        stockFilter === stKey
                          ? 'btn-accent'
                          : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {stKey === 'all'
                        ? lang === 'ko'
                          ? `전체 (${wines.length})`
                          : `All (${wines.length})`
                        : `${STOCK_LABELS[stKey][lang]} (${wines.filter((w) => w.stockStatus === stKey).length})`}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="mt-4 divide-y divide-[var(--border-subtle)]">
              {inventoryWines.map((w) => {
                const prod = producerById[w.producerId];
                const st = STOCK_LABELS[w.stockStatus];
                return (
                  <div
                    key={w.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 text-[13px]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-editorial font-bold text-[var(--text-primary)]">
                          {w.nameEn}
                        </span>
                        <span className="text-[12px] tabular-nums text-[var(--text-muted)]">
                          {w.vintage}
                        </span>
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${st.tone}`}>
                          {st[lang]}
                        </span>
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        {prod?.nameEn} · {w.subregion}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease stock"
                        onClick={() => {
                          const next = Math.max(0, w.stockQty - 1);
                          onUpdateWine(w.id, {
                            stockQty: next,
                            stockStatus:
                              next === 0 ? 'sold_out' : next <= 6 ? 'low_stock' : 'in_stock',
                          });
                        }}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:opacity-80"
                      >
                        <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                      <span className="w-12 text-center font-bold tabular-nums text-[var(--text-primary)]">
                        {w.stockQty}병
                      </span>
                      <button
                        type="button"
                        aria-label="Increase stock"
                        onClick={() => {
                          const next = w.stockQty + 1;
                          onUpdateWine(w.id, {
                            stockQty: next,
                            stockStatus: next <= 6 ? 'low_stock' : 'in_stock',
                          });
                        }}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:opacity-80"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Inbound / Outbound Shipment Log */}
          <section className="somm-card rounded-3xl p-5 sm:p-6">
            <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
              {lang === 'ko' ? '입고 · 업장별 출고 기록' : 'Inbound & Venue Shipment Log'}
            </h2>

            <form
              onSubmit={handleShipmentSubmit}
              className="mt-4 grid grid-cols-1 gap-2.5 rounded-2xl bg-[var(--bg-tertiary)]/55 p-4 sm:grid-cols-12"
            >
              <select
                value={shipType}
                onChange={(e) => setShipType(e.target.value as 'outbound' | 'inbound')}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-[12px] font-semibold text-[var(--text-primary)] sm:col-span-2"
              >
                <option value="outbound">업장 출고</option>
                <option value="inbound">신규 입고</option>
              </select>

              <input
                type="text"
                value={shipVenue}
                onChange={(e) => setShipVenue(e.target.value)}
                placeholder="업장명 / 입고처"
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-[12px] text-[var(--text-primary)] sm:col-span-3"
              />

              <select
                value={shipWineId}
                onChange={(e) => setShipWineId(e.target.value)}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-[12px] text-[var(--text-primary)] sm:col-span-4"
              >
                {wines.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.nameEn} ({w.vintage})
                  </option>
                ))}
              </select>

              <input
                type="number"
                min={1}
                value={shipQty}
                onChange={(e) => setShipQty(e.target.value)}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-right text-[12px] font-bold tabular-nums text-[var(--text-primary)] sm:col-span-1"
              />

              <button
                type="submit"
                data-surface="accent"
                className="btn-accent rounded-xl px-3 py-2 text-[12px] font-semibold sm:col-span-2"
              >
                기록 반영
              </button>
            </form>

            <div className="mt-4 divide-y divide-[var(--border-subtle)]">
              {shipments.map((sh) => (
                <div
                  key={sh.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-[13px]"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        sh.type === 'outbound'
                          ? 'bg-[var(--bg-card-tint)] text-[#6B1D2F] dark:text-[#F4B8C6]'
                          : 'bg-[var(--success-bg)] text-[var(--success-text)]'
                      }`}
                    >
                      {sh.type === 'outbound' ? '출고' : '입고'}
                    </span>
                    <span className="font-semibold text-[var(--text-primary)]">{sh.venueName}</span>
                    <span className="text-[var(--text-muted)]">·</span>
                    <span className="font-editorial font-semibold text-[var(--text-primary)]">
                      {sh.wineName}
                    </span>
                    <span className="text-[12px] text-[var(--text-secondary)]">({sh.note})</span>
                  </div>
                  <div className="flex items-center gap-3 tabular-nums">
                    <span className="font-bold text-[var(--text-primary)]">
                      {sh.type === 'outbound' ? `-${sh.qty}병` : `+${sh.qty}병`}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)]">{sh.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* =================================================================
          MODAL 1: Share QR & Importer Sales Link (Slide 6)
         ================================================================= */}
      {shareModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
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
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <h3 className="text-[18px] font-bold text-[var(--text-primary)]">
              {lang === 'ko' ? '영업용 포트폴리오 링크 · QR' : 'Portfolio Sales Link & QR'}
            </h3>
            <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
              {lang === 'ko'
                ? '거래 업장과 소믈리에가 로그인 없이 휴대폰에서 바로 포트폴리오를 확인할 수 있습니다.'
                : 'Venues and sommeliers can open this portfolio link without login.'}
            </p>

            <div className="mt-5 flex justify-center">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-3 shadow-xs">
                <QrVisualSvg seed={portfolioLink} size={140} />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-xl bg-[var(--bg-tertiary)] p-2 text-left text-[11px]">
              <span className="min-w-0 flex-1 truncate font-mono text-[var(--text-primary)]">
                {portfolioLink}
              </span>
              <button
                type="button"
                onClick={handleCopyLink}
                data-surface="accent"
                className="btn-accent inline-flex shrink-0 items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-semibold"
              >
                {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedLink ? '복사됨' : '복사'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          MODAL 2: Inline Wine Card Editor (Live sync across all views)
         ================================================================= */}
      {editingWine && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setEditingWine(null)}
        >
          <div
            className="somm-card relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setEditingWine(null)}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <h3 className="font-editorial text-[20px] font-bold text-[var(--text-primary)]">
              {editingWine.nameEn}
            </h3>
            <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
              수정 즉시 연결된 업장 리스트 · 직원 카드 · 손님 QR 화면에 반영됩니다.
            </p>

            <form onSubmit={handleSaveEdit} className="mt-5 space-y-4 text-[13px]">
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="font-semibold text-[var(--text-primary)]">빈티지</span>
                  <input
                    type="text"
                    value={editVintage}
                    onChange={(e) => setEditVintage(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-semibold text-[var(--text-primary)]">입고 · 재고 상태</span>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as StockStatus)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                  >
                    <option value="in_stock">재고 여유</option>
                    <option value="low_stock">재고 부족</option>
                    <option value="arriving_soon">입고 예정</option>
                    <option value="sold_out">품절</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="font-semibold text-[var(--text-primary)]">한 줄 요약 (인용구)</span>
                <input
                  type="text"
                  value={editOneLiner}
                  onChange={(e) => setEditOneLiner(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                />
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-[var(--text-primary)]">잔 속의 맛 (테이스팅 노트)</span>
                <textarea
                  rows={3}
                  value={editTasting}
                  onChange={(e) => setEditTasting(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                />
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-[var(--text-primary)]">이렇게 즐겨요 (페어링)</span>
                <input
                  type="text"
                  value={editPairing}
                  onChange={(e) => setEditPairing(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3 py-2 text-[var(--text-primary)]"
                />
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingWine(null)}
                  className="rounded-xl bg-[var(--bg-tertiary)] px-4 py-2 font-semibold text-[var(--text-primary)]"
                >
                  취소
                </button>
                <button
                  type="submit"
                  data-surface="accent"
                  className="btn-accent rounded-xl px-5 py-2 font-semibold"
                >
                  저장 및 즉시 반영
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
