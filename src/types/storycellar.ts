export type Language = 'ko' | 'en';
export type ThemeMode = 'ivory' | 'dark';
export type AppCenter = 'guest' | 'venue' | 'partner' | 'ops';

export type WineTypeCode =
  | 'sparkling'
  | 'white'
  | 'orange'
  | 'rose'
  | 'red'
  | 'oxidative'
  | 'grappa'
  | 'oil';

export type SaleState = 'selling' | 'discontinued';
export type SaleNoticeTag =
  | ''
  | '입고 예정'
  | '품절'
  | '새 빈티지'
  | '마지막 빈티지'
  | '매장 전용';

export type CountryCode = 'IT' | 'SI' | 'FR' | string;

export interface PartnerProfile {
  id: string;
  type: 'importer' | 'sommelier';
  name: string;
  en?: string;
  title: string;
  desc: string;
  init: string;
}

export interface RegionInfo {
  id: string; // e.g., 'Piemonte', 'Friuli', 'Brda', 'Champagne', 'Loire'
  nameKo: string;
  nameEn: string;
  countryCode: 'IT' | 'SI' | 'FR';
  countryKo: string;
  countryEn: string;
  mapGroup: 'it_si' | 'fr';
  mapX: number;
  mapY: number;
  ko: string;
  en: string;
  photo: string;
  photoCredit?: string;
  isDraft?: boolean; // e.g., Loire draft awaiting importer confirmation
}

export interface SubAreaInfo {
  name: string;
  regionId: string;
  ko: string;
  en: string;
  isDraft?: boolean;
}

export interface ProducerInfo {
  id: string;
  name: string;
  ko: string;
  region: string;
  regionKo: string;
  area: string;
  village: string;
  country: 'IT' | 'SI' | 'FR';
  prod: number | string | null;
  maker: string;
  head: string;
  story: string;
  facts: string[];
  refs: string[];
  photos: string[];
}

export interface WineItem {
  id: string;
  p: string; // producerId
  imp: string; // importerId ('cannonau' | 'yoonkorea' | 'custom')
  name: string;
  vint: string;
  type: WineTypeCode;
  grapes: string;
  app: string;
  alc: string;
  vines: string;
  vin: string;
  aging: string;
  pair: string;
  notes: string;
  story: string;
  tags: string[];
  refs: string[];
  photo: string;
  saleState: SaleState;
  saleNotice: SaleNoticeTag;
  enVerified?: boolean;
  isDirectAdded?: boolean; // 매장 직접 추가 / 목록 밖 와인
  directProducerName?: string;
  directCountry?: string;
  directRegion?: string;
  reviewStatus?: 'approved' | 'pending' | 'hidden';
  viewsCount: number; // 손님 관심(열람 수) — 데이터 원칙상 출고 대신 열람 반응
}

export interface SommelierNote {
  key: string; // e.g., 'som1--w38'
  w: string; // wineId
  by: string; // partnerId ('som1')
  byName: string;
  pick: string; // 한 줄 추천
  taste: string; // 맛 표현
  pair: string; // 페어링 추천
  serve: string; // 서빙 팁 (온도·잔·디캔팅)
  pitch: string; // 30초 멘트
  status: 'approved' | 'pending';
}

export interface VenueWineItem {
  id: string; // wineId
  serve: 'bottle' | 'glass' | 'both';
  show: boolean;
  price: string; // 보틀 판매가 (메뉴판 전용, 손님 화면 미노출!)
  glassPrice?: string; // 글라스 판매가 (메뉴판 전용)
}

export interface VenueProfile {
  id: string;
  name: string;
  en: string;
  isDemoExample?: boolean;
  items: VenueWineItem[];
}
