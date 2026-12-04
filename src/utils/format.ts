import type {
  ProducerInfo,
  SommelierNote,
  WineItem,
} from '../types/storycellar';

/**
 * Completeness check strictly aligned with 1_서비스_정리.md:
 * Checks notes, story, pair, alc, vines, vin, aging — leaves blanks honest.
 */
export function evaluateWineCompleteness(wine: WineItem): {
  score: number;
  missing: string[];
  filledCount: number;
  totalCount: number;
} {
  const checks: Array<[boolean, string]> = [
    [Boolean(wine.notes?.trim()), '맛(테이스팅 노트)'],
    [Boolean(wine.story?.trim()), '이야기'],
    [Boolean(wine.pair?.trim()), '페어링'],
    [Boolean(wine.alc?.trim()), '알코올'],
    [Boolean(wine.vines?.trim()), '수령'],
    [Boolean(wine.vin?.trim()), '양조'],
    [Boolean(wine.aging?.trim()), '숙성'],
  ];
  const filledCount = checks.filter(([ok]) => ok).length;
  const missing = checks.filter(([ok]) => !ok).map(([, label]) => label);
  return {
    score: Math.round((filledCount / checks.length) * 100),
    missing,
    filledCount,
    totalCount: checks.length,
  };
}

export function formatProduction(prod: number | string | null): string {
  if (typeof prod === 'number' && prod > 0) {
    return `연 ${prod.toLocaleString('ko-KR')}병`;
  }
  if (typeof prod === 'string' && prod.trim()) {
    return prod.trim();
  }
  return '—';
}

export function formatMenuPrice(price: string): string {
  const cleaned = price.replace(/[^\d]/g, '');
  if (!cleaned) return '';
  return `${Number(cleaned).toLocaleString('ko-KR')}원`;
}

/**
 * Grounded Staff Q&A Assistant (1_서비스_정리.md Section 5 & 8):
 * Answers STRICTLY from the wine's verified importer & sommelier data.
 * Never fabricates scores, prices, or awards.
 */
export function answerStaffQuestionFromData(
  wine: WineItem,
  producer: ProducerInfo | undefined,
  note: SommelierNote | undefined,
  rawQuestion: string
): string {
  const q = rawQuestion.trim().toLowerCase();
  if (!q) return '';

  // Block price/score/award hallucinations explicitly
  if (/(몇\s*점|점수|평점|비비노|vivino|로버트\s*파커|공급가|도매가|할인)/.test(q)) {
    return '이 서비스는 외부 평점이나 공급가·할인 정보를 다루지 않습니다. 수입사와 파트너 소믈리에가 확인한 자료 안에서만 답변드려요.';
  }

  const parts: string[] = [];

  if (/(음식|어울|페어링|안주|고기|한우|갈비|회|생선|해산물|파스타|치즈|요리|먹)/.test(q)) {
    if (note?.pair) parts.push(`소믈리에 추천 페어링(${note.byName}): ${note.pair}`);
    if (wine.pair) parts.push(`수입사 공식 페어링: ${wine.pair}`);
    if (parts.length === 0) {
      return '이 와인의 자료에는 등록된 페어링 정보가 아직 비어 있어요. 수입사 보완 후 안내할 수 있습니다.';
    }
    return parts.join('\n');
  }

  if (/(디캔팅|온도|잔|글라스|서빙|열어|얼마나|브리딩|차갑)/.test(q)) {
    if (note?.serve) {
      return `서빙 팁(${note.byName} 소믈리에): ${note.serve}`;
    }
    if (wine.type === 'grappa' && producer?.facts.some((f) => f.includes('14'))) {
      const tip = producer.facts.find((f) => f.includes('14'));
      return `생산자 자료 서빙 안내: ${tip}`;
    }
    return '이 와인의 자료에는 별도 디캔팅·서빙 온도 메모가 적혀 있지 않아요. 등록된 자료 밖의 수치는 임의로 권하지 않습니다.';
  }

  if (/(맛|향|아로마|산도|타닌|드라이|달|무겁|가볍|바디|느낌)/.test(q)) {
    if (note?.taste) parts.push(`소믈리에 맛 표현(${note.byName}): ${note.taste}`);
    if (wine.notes) parts.push(`수입사 테이스팅 노트: ${wine.notes}`);
    if (wine.story) parts.push(`와인 이야기: ${wine.story}`);
    if (parts.length === 0) {
      return '이 와인의 맛·향 자료가 아직 비어 있습니다.';
    }
    return parts.join('\n');
  }

  if (/(품종|포도|수령|나무|몇\s*년)/.test(q)) {
    if (wine.grapes) parts.push(`품종: ${wine.grapes}`);
    if (wine.vines) parts.push(`포도나무 수령: ${wine.vines}`);
    if (wine.app) parts.push(`산지: ${wine.app}`);
    if (parts.length === 0) return '품종·수령 정보가 자료에 등록되어 있지 않습니다.';
    return parts.join(' · ');
  }

  if (/(양조|숙성|오크|배럴|스킨|컨택|침용|콘크리트|탱크|어떻게\s*만)/.test(q)) {
    if (wine.vin) parts.push(`양조: ${wine.vin}`);
    if (wine.aging) parts.push(`숙성: ${wine.aging}`);
    if (parts.length === 0) return '양조·숙성 상세 정보가 아직 자료에 비어 있습니다.';
    return parts.join('\n');
  }

  if (/(생산자|와이너리|누가|어디|마을|미슐랭|레스토랑)/.test(q)) {
    if (producer) {
      parts.push(`${producer.ko}(${producer.name}) — ${producer.regionKo} ${producer.area}${producer.village ? ` · ${producer.village}` : ''}`);
      if (producer.head) parts.push(producer.head);
      if (producer.story) parts.push(producer.story);
    }
    if (wine.refs.length > 0) {
      parts.push(`해외 레스토랑 리스팅(${wine.refs.length}곳): ${wine.refs.slice(0, 5).join(', ')}`);
    }
    if (parts.length > 0) return parts.join('\n');
  }

  if (/(도수|알콜|알코올|빈티지)/.test(q)) {
    const info = [
      wine.vint ? `빈티지 ${wine.vint}` : '',
      wine.alc ? `알코올 ${wine.alc}` : '',
    ].filter(Boolean);
    return info.length > 0 ? info.join(' · ') : '빈티지·알코올 수치가 자료에 비어 있습니다.';
  }

  // General fallback strictly summarizing verified fields
  const summary = [
    note?.pitch ? `30초 설명(${note.byName}): ${note.pitch}` : '',
    wine.story ? `이야기: ${wine.story}` : '',
    wine.notes ? `맛: ${wine.notes}` : '',
    wine.pair ? `페어링: ${wine.pair}` : '',
  ].filter(Boolean);

  if (summary.length === 0) {
    return '현재 이 와인에 등록된 상세 자료가 적어 답변하기 어렵습니다. 수입사 자료 보완 후 확인해 주세요.';
  }
  return `등록된 와인 자료 기준으로 안내드려요:\n${summary.join('\n')}`;
}
