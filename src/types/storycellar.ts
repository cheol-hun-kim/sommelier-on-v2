export type Language = 'ko' | 'en';
export type ThemeMode = 'ivory' | 'dark';
export type WorkspaceRole = 'guest' | 'venue' | 'importer';
export type WineCategory = 'sparkling' | 'white' | 'orange' | 'red' | 'grappa';
export type StockStatus = 'in_stock' | 'low_stock' | 'sold_out' | 'arriving_soon';

export interface RegionInfo {
  id: string;
  nameKo: string;
  nameEn: string;
  countryKo: string;
  countryEn: string;
  countryCode: 'IT' | 'SI' | 'FR';
  photo: string;
  descriptionKo: string;
  descriptionEn: string;
  mapX: number;
  mapY: number;
}

export interface ProducerInfo {
  id: string;
  nameEn: string;
  nameKo: string;
  regionId: string;
  subregion: string;
  village: string;
  countryKo: string;
  countryEn: string;
  countryCode: 'IT' | 'SI' | 'FR';
  annualProduction: string;
  winemakerKo: string;
  winemakerEn: string;
  taglineKo: string;
  taglineEn: string;
  storyKo: string;
  storyEn: string;
  highlightsKo: string[];
  highlightsEn: string[];
  photos: string[];
}

export interface StaffFaqItem {
  qKo: string;
  aKo: string;
  qEn: string;
  aEn: string;
}

export interface WineReferenceRestaurant {
  name: string;
  location: string;
}

export interface WineCard {
  id: string;
  importerId: string;
  producerId: string;
  regionId: string;
  category: WineCategory;
  nameEn: string;
  nameKo: string;
  vintage: string;
  abv: string;
  grapesKo: string;
  grapesEn: string;
  countryKo: string;
  countryEn: string;
  countryCode: 'IT' | 'SI' | 'FR';
  subregion: string;
  oneLinerKo: string;
  oneLinerEn: string;
  tastingNotesKo: string;
  tastingNotesEn: string;
  pairingKo: string;
  pairingEn: string;
  vinificationKo: string;
  agingKo: string;
  descriptionKo: string;
  photo: string;
  restaurants: WineReferenceRestaurant[];
  stockStatus: StockStatus;
  stockQty: number;
  staffTalk30sKo: string;
  staffTalk30sEn: string;
  staffFaq: StaffFaqItem[];
}

export interface VenueWineSelection {
  wineId: string;
  enabled: boolean;
  byGlass: boolean;
  byBottle: boolean;
  glassPrice?: number;
  bottlePrice: number;
  visibleToGuest: boolean;
  venueNoteKo?: string;
}

export interface VenueProfile {
  id: string;
  nameKo: string;
  nameEn: string;
  cuisineKo: string;
  cuisineEn: string;
  locationKo: string;
  tableNo: string;
  selections: Record<string, VenueWineSelection>;
}

export interface ShipmentRecord {
  id: string;
  date: string;
  venueName: string;
  wineId: string;
  wineName: string;
  qty: number;
  type: 'outbound' | 'inbound';
  note: string;
}

export interface ImporterProfile {
  id: string;
  nameKo: string;
  nameEn: string;
  taglineKo: string;
  taglineEn: string;
  philosophyKo: string;
  website: string;
  email: string;
}
