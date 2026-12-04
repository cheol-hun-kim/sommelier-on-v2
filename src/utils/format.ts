import type { Language, StockStatus, WineCard, WineCategory } from '../types/storycellar';

export const CATEGORY_ORDER: WineCategory[] = [
  'sparkling',
  'white',
  'orange',
  'red',
  'grappa',
];

export const CATEGORY_LABELS: Record<WineCategory, { ko: string; en: string }> = {
  sparkling: { ko: '스파클링', en: 'Sparkling' },
  white: { ko: '화이트', en: 'White' },
  orange: { ko: '오렌지 · 스킨 컨택', en: 'Orange · Skin Contact' },
  red: { ko: '레드 · 로제', en: 'Red & Rosé' },
  grappa: { ko: '그라빠', en: 'Grappa' },
};

export const STOCK_LABELS: Record<StockStatus, { ko: string; en: string; tone: string }> = {
  in_stock: {
    ko: '재고 여유',
    en: 'In Stock',
    tone: 'bg-[var(--success-bg)] text-[var(--success-text)]',
  },
  low_stock: {
    ko: '재고 부족',
    en: 'Low Stock',
    tone: 'bg-[var(--gold-tint-bg)] text-[var(--gold-tint-text)]',
  },
  sold_out: {
    ko: '품절',
    en: 'Sold Out',
    tone: 'bg-[var(--danger-bg)] text-[var(--danger-text)]',
  },
  arriving_soon: {
    ko: '입고 예정',
    en: 'Arriving Soon',
    tone: 'bg-[var(--bg-card-tint)] text-[#6B1D2F] dark:text-[#F4B8C6]',
  },
};

export function formatKrw(amount: number, lang: Language): string {
  if (lang === 'en') {
    return `₩${amount.toLocaleString('en-US')}`;
  }
  return `${amount.toLocaleString('ko-KR')}원`;
}

/** Completeness audit for Importer view (Slide 6: "테이스팅 노트·스토리의 빈칸을 찾아 완성도를 관리합니다") */
export function evaluateWineCompleteness(wine: WineCard): {
  score: number;
  missing: string[];
} {
  const checks: Array<[boolean, string]> = [
    [Boolean(wine.photo), '병 사진'],
    [Boolean(wine.tastingNotesKo && wine.tastingNotesKo.length > 8), '테이스팅 노트'],
    [Boolean(wine.pairingKo && wine.pairingKo.length > 4), '추천 페어링'],
    [Boolean(wine.descriptionKo && wine.descriptionKo.length > 30), '생산자/와인 스토리'],
    [Boolean(wine.vinificationKo), '양조 정보'],
    [Boolean(wine.agingKo), '숙성 정보'],
  ];
  const passed = checks.filter(([ok]) => ok).length;
  const missing = checks.filter(([ok]) => !ok).map(([, label]) => label);
  return {
    score: Math.round((passed / checks.length) * 100),
    missing,
  };
}

/** Menu-to-Wine matcher for Importer Sales Proposal (Slide 7) using ONLY real portfolio facts */
export function matchWinesForMenu(
  wines: WineCard[],
  venueStyle: string,
  menuKeywords: string[]
): Array<{ wine: WineCard; matchedDishes: string[]; reasonKo: string }> {
  const tokens = menuKeywords
    .map((k) => k.trim().toLowerCase())
    .filter(Boolean);

  const scored = wines
    .filter((w) => w.stockStatus !== 'sold_out')
    .map((w) => {
      const hay = `${w.pairingKo} ${w.tastingNotesKo} ${w.descriptionKo} ${w.grapesKo} ${w.category}`.toLowerCase();
      let score = w.restaurants.length > 0 ? 2 : 0;
      const matchedDishes: string[] = [];

      tokens.forEach((tok) => {
        if (hay.includes(tok)) {
          score += 5;
          matchedDishes.push(tok);
        }
        // Semantic dish family hints grounded in category & pairing text
        if (/(해산물|어패류|회|방어|성게|우니|생선|봉골레|랍스터|seafood|fish|crudo|oyster)/.test(tok)) {
          if (w.category === 'sparkling' || w.category === 'white') {
            score += 4;
            if (!matchedDishes.includes(tok)) matchedDishes.push(tok);
          }
        }
        if (/(파스타|리조또|트러플|버섯|라비올리|치즈|pasta|risotto|truffle|cheese|mushroom)/.test(tok)) {
          if (w.category === 'orange' || w.category === 'white' || w.category === 'sparkling') {
            score += 4;
            if (!matchedDishes.includes(tok)) matchedDishes.push(tok);
          }
        }
        if (/(스테이크|한우|양고기|안심|채끝|라구|돼지|고기|타르타르|steak|beef|lamb|meat|ragu)/.test(tok)) {
          if (w.category === 'red') {
            score += 5;
            if (!matchedDishes.includes(tok)) matchedDishes.push(tok);
          }
        }
        if (/(디저트|에스프레소|식후|티라미수|치즈|digestif|dessert|grappa)/.test(tok)) {
          if (w.category === 'grappa') {
            score += 6;
            if (!matchedDishes.includes(tok)) matchedDishes.push(tok);
          }
        }
      });

      if (venueStyle.includes('이탈리안') && w.countryCode === 'IT') score += 2;
      if (venueStyle.includes('한식') && (w.category === 'orange' || w.category === 'sparkling')) score += 2;
      if (venueStyle.includes('프렌치') && (w.countryCode === 'FR' || w.category === 'white')) score += 2;

      const reasonKo =
        matchedDishes.length > 0
          ? `대표 메뉴(${matchedDishes.slice(0, 2).join(' · ')})와 결이 맞으며, 포트폴리오 공식 페어링('${w.pairingKo}')과 자연스럽게 이어집니다.`
          : `업장 성격(${venueStyle || '컨템포러리 다이닝'})에 어울리는 대표 퀴베로, '${w.pairingKo}'와 탁월한 조화를 이룹니다.`;

      return { wine: w, score, matchedDishes, reasonKo };
    });

  // Return balanced selection across categories (top 6)
  scored.sort((a, b) => b.score - a.score);
  const picked: typeof scored = [];
  const catCount: Record<string, number> = {};
  for (const item of scored) {
    const c = item.wine.category;
    if ((catCount[c] ?? 0) >= 2) continue;
    picked.push(item);
    catCount[c] = (catCount[c] ?? 0) + 1;
    if (picked.length >= 6) break;
  }
  return picked.map(({ wine, matchedDishes, reasonKo }) => ({
    wine,
    matchedDishes,
    reasonKo,
  }));
}
