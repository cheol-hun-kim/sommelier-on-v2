import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  EyeOff,
  Globe2,
  ImageOff,
  LayoutDashboard,
  ShieldCheck,
} from 'lucide-react';
import type {
  PartnerProfile,
  ProducerInfo,
  RegionInfo,
  SommelierNote,
  SubAreaInfo,
  VenueProfile,
  WineItem,
} from '../types/storycellar';
import { WINE_TYPE_META } from '../data/storycellarData';
import { evaluateWineCompleteness } from '../utils/format';

type OpsTab = 'overview' | 'review' | 'regions';

interface OpsViewProps {
  partners: PartnerProfile[];
  venues: VenueProfile[];
  wines: WineItem[];
  producers: ProducerInfo[];
  regions: RegionInfo[];
  subAreas: SubAreaInfo[];
  sommelierNotes: SommelierNote[];
  onApproveDirectWine: (wineId: string, action: 'approve' | 'hide') => void;
  onReviewSommelierNote: (noteKey: string, status: 'approved' | 'pending') => void;
  onConfirmRegionDraft: (regionId: string) => void;
}

export const OpsView: React.FC<OpsViewProps> = ({
  partners,
  venues,
  wines,
  producers,
  regions,
  subAreas,
  sommelierNotes,
  onApproveDirectWine,
  onReviewSommelierNote,
  onConfirmRegionDraft,
}) => {
  const [tab, setTab] = useState<OpsTab>('overview');

  const producerById = useMemo(
    () => Object.fromEntries(producers.map((p) => [p.id, p])),
    [producers]
  );

  const pendingDirectWines = useMemo(
    () => wines.filter((w) => w.isDirectAdded && w.reviewStatus === 'pending'),
    [wines]
  );
  const pendingNotes = useMemo(
    () => sommelierNotes.filter((n) => n.status === 'pending'),
    [sommelierNotes]
  );
  const draftRegions = useMemo(() => regions.filter((r) => r.isDraft), [regions]);
  const missingPhotoWines = useMemo(
    () => wines.filter((w) => !w.photo && w.saleState === 'selling'),
    [wines]
  );

  const importerStats = useMemo(() => {
    return partners
      .filter((p) => p.type === 'importer')
      .map((imp) => {
        const list = wines.filter((w) => w.imp === imp.id && !w.isDirectAdded);
        const avg =
          list.length > 0
            ? Math.round(
                list.reduce((acc, w) => acc + evaluateWineCompleteness(w).score, 0) /
                  list.length
              )
            : 0;
        const withPhoto = list.filter((w) => Boolean(w.photo)).length;
        return { partner: imp, count: list.length, avg, withPhoto };
      });
  }, [partners, wines]);

  const todoTotal = pendingDirectWines.length + pendingNotes.length + draftRegions.length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 safe-bottom-scroll sm:px-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-card-tint)] px-3 py-0.5 text-[11px] font-bold text-[#6B1D2F] dark:text-[#F4B8C6]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>소믈리에온 운영 센터</span>
          </span>
          <h1 className="mt-1.5 text-[24px] font-bold text-[var(--text-primary)]">
            표준 데이터 검수 · 운영 현황
          </h1>
          <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
            공통 와인 표기 통일, 목록 밖 와인 합치기, 소믈리에 노트 승인, 지역 소개 수입사 확인을 관리합니다.
          </p>
        </div>

        <div className="inline-flex rounded-2xl bg-[var(--bg-secondary)] p-1 text-[12px] font-semibold shadow-xs">
          {(
            [
              ['overview', LayoutDashboard, '현황'],
              ['review', ClipboardCheck, `검수 (${todoTotal})`],
              ['regions', Globe2, `공용 지역 (${regions.length})`],
            ] as Array<[OpsTab, typeof LayoutDashboard, string]>
          ).map(([key, Icon, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              data-surface={tab === key ? 'accent' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 transition-colors ${
                tab === key
                  ? 'btn-accent'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: Overview */}
      {tab === 'overview' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: '공통 와인 카드', value: `${wines.length}종` },
              { label: '등록 생산자', value: `${producers.length}곳` },
              { label: '연결 매장', value: `${venues.length}곳` },
              { label: '검수 대기 할 일', value: `${todoTotal}건` },
            ].map((k) => (
              <div key={k.label} className="somm-card rounded-2xl p-4">
                <div className="text-[11px] text-[var(--text-secondary)]">{k.label}</div>
                <div className="mt-1 text-[22px] font-bold tabular-nums text-[var(--text-primary)]">
                  {k.value}
                </div>
              </div>
            ))}
          </div>

          <section className="somm-card rounded-3xl p-5 sm:p-6">
            <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
              수입사별 와인 수 · 콘텐츠 완성도
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {importerStats.map(({ partner, count, avg, withPhoto }) => (
                <div key={partner.id} className="rounded-2xl bg-[var(--bg-tertiary)]/55 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[15px] font-bold text-[var(--text-primary)]">
                        {partner.name}{' '}
                        <span className="text-[12px] font-normal text-[var(--text-muted)]">
                          {partner.en}
                        </span>
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)]">{partner.desc}</div>
                    </div>
                    <span className="text-[20px] font-bold tabular-nums text-[#6B1D2F] dark:text-[#F4B8C6]">
                      {avg}%
                    </span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--bg-secondary)]">
                    <div
                      className="h-full rounded-full bg-[#6B1D2F]"
                      style={{ width: `${avg}%` }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-[11px] tabular-nums text-[var(--text-secondary)]">
                    <span>등록 와인 {count}종</span>
                    <span>병 사진 연결 {withPhoto}종</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="somm-card rounded-3xl p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[15px] font-bold text-[var(--text-primary)]">
              <ImageOff className="h-4 w-4 text-[var(--gold-accent)]" />
              <span>병 사진 미등록 와인 현황 ({missingPhotoWines.length}종)</span>
            </div>
            <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
              원본 PDF에 누끼 병 사진이 아직 없는 와인은 빈 사진으로 유지하며, 수입사 추가 사진 수령 시 연결합니다.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {missingPhotoWines.slice(0, 18).map((w) => (
                <span
                  key={w.id}
                  className="rounded-full bg-[var(--bg-tertiary)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]"
                >
                  {w.name} ({producerById[w.p]?.ko || w.directProducerName})
                </span>
              ))}
              {missingPhotoWines.length > 18 && (
                <span className="rounded-full bg-[var(--bg-tertiary)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-muted)]">
                  외 {missingPhotoWines.length - 18}종
                </span>
              )}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: Review Queue */}
      {tab === 'review' && (
        <div className="space-y-5">
          {/* 1. Pending Direct-Added Wines */}
          <section className="somm-card rounded-3xl p-5 sm:p-6">
            <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
              목록 밖 와인 검수 ({pendingDirectWines.length})
            </h2>
            <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
              매장에서 직접 추가한 와인을 공통 와인으로 등록하거나 숨김 처리합니다.
            </p>
            {pendingDirectWines.length === 0 ? (
              <p className="mt-4 rounded-2xl bg-[var(--bg-tertiary)]/50 p-4 text-[12px] text-[var(--text-muted)]">
                검수 대기 중인 목록 밖 와인이 없습니다. (매장 센터 &gt; 와인 고르기에서 직접 추가하면 이곳에 올라옵니다.)
              </p>
            ) : (
              <div className="mt-4 space-y-2.5">
                {pendingDirectWines.map((w) => (
                  <div
                    key={w.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-4"
                  >
                    <div>
                      <div className="text-[14px] font-bold text-[var(--text-primary)]">
                        {w.name} {w.vint}
                      </div>
                      <div className="text-[12px] text-[var(--text-secondary)]">
                        {w.directProducerName} · {WINE_TYPE_META[w.type].ko}
                        {w.grapes ? ` · ${w.grapes}` : ''}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => onApproveDirectWine(w.id, 'approve')}
                        data-surface="accent"
                        className="btn-accent inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[12px] font-semibold"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>공통 와인으로 등록</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onApproveDirectWine(w.id, 'hide')}
                        className="inline-flex items-center gap-1 rounded-xl bg-[var(--bg-tertiary)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-primary)]"
                      >
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>숨김</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 2. Sommelier Notes Review */}
          <section className="somm-card rounded-3xl p-5 sm:p-6">
            <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
              파트너 소믈리에 노트 승인 ({pendingNotes.length} 대기 / {sommelierNotes.length} 전체)
            </h2>
            <div className="mt-4 space-y-2.5">
              {sommelierNotes.map((n) => {
                const w = wines.find((x) => x.id === n.w);
                return (
                  <div
                    key={n.key}
                    className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-4"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            n.status === 'approved'
                              ? 'bg-[var(--success-bg)] text-[var(--success-text)]'
                              : 'bg-[var(--gold-tint-bg)] text-[var(--gold-tint-text)]'
                          }`}
                        >
                          {n.status === 'approved' ? '공개 승인됨' : '검수 대기'}
                        </span>
                        <span className="text-[13px] font-bold text-[var(--text-primary)]">
                          {w?.name} {w?.vint}
                        </span>
                        <span className="text-[11px] text-[var(--text-muted)]">
                          작성: {n.byName}
                        </span>
                      </div>
                      <div className="mt-1.5 text-[13px] font-semibold text-[var(--text-primary)]">
                        “{n.pick}”
                      </div>
                      <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                        {n.pitch || n.taste}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onReviewSommelierNote(
                          n.key,
                          n.status === 'approved' ? 'pending' : 'approved'
                        )
                      }
                      data-surface={n.status === 'pending' ? 'accent' : undefined}
                      className={`shrink-0 rounded-xl px-3.5 py-1.5 text-[12px] font-semibold ${
                        n.status === 'pending'
                          ? 'btn-accent'
                          : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]'
                      }`}
                    >
                      {n.status === 'pending' ? '승인 · 공개' : '비공개로 전환'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3. Region Draft Importer Confirmation */}
          <section className="somm-card rounded-3xl p-5 sm:p-6">
            <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
              지역 소개 초안 · 수입사 확인 ({draftRegions.length})
            </h2>
            {draftRegions.length === 0 ? (
              <p className="mt-3 text-[12px] text-[var(--success-text)]">
                모든 공용 지역 소개가 수입사 확인을 마쳤습니다.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {draftRegions.map((r) => (
                  <div
                    key={r.id}
                    className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-4"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-bold text-[var(--text-primary)]">
                          {r.nameKo} ({r.nameEn})
                        </span>
                        <span className="rounded-full bg-[var(--gold-tint-bg)] px-2 py-0.5 text-[10px] font-bold text-[var(--gold-tint-text)]">
                          운영팀 초안 · {r.photoCredit} 확인 대기
                        </span>
                      </div>
                      <p className="prose-pretty mt-1.5 text-[12px] text-[var(--text-secondary)]">
                        {r.ko}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onConfirmRegionDraft(r.id)}
                      data-surface="accent"
                      className="btn-accent shrink-0 rounded-xl px-3.5 py-1.5 text-[12px] font-semibold"
                    >
                      수입사 확인 완료 처리
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: Shared Regions */}
      {tab === 'regions' && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {regions.map((r) => {
            const subs = subAreas.filter((s) => s.regionId === r.id);
            return (
              <div key={r.id} className="somm-card rounded-2xl p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-[15px] font-bold text-[var(--text-primary)]">
                    {r.nameKo}{' '}
                    <span className="text-[12px] font-normal text-[var(--text-muted)]">
                      {r.nameEn}
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      r.isDraft
                        ? 'bg-[var(--gold-tint-bg)] text-[var(--gold-tint-text)]'
                        : 'bg-[var(--success-bg)] text-[var(--success-text)]'
                    }`}
                  >
                    {r.isDraft ? '초안' : '확인 완료'}
                  </span>
                </div>
                <p className="prose-pretty mt-2 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                  {r.ko}
                </p>
                {subs.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {subs.map((s) => (
                      <span
                        key={s.name}
                        className="rounded-full bg-[var(--bg-tertiary)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-primary)]"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
