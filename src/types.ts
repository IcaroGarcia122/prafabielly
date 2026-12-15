export type TimelineCategory = 'Encontros' | 'Viagens' | 'Marcos';

export interface TimelineEvent {
  id: string;
  date: string;
  location: string;
  category: TimelineCategory;
  title: string;
  description: string;
  imageUrl?: string;
}

export interface PhotoMemory {
  id: string;
  title: string;
  date: string;
  location: string;
  caption: string;
  imageUrl: string;
  featured?: boolean;
}

export interface FlowerNote {
  id: 'girassol' | 'margarida' | 'lavanda' | 'camomila';
  name: string;
  scientificName: string;
  meaning: string;
  reason: string;
  promise: string;
}

export interface CoupleProfile {
  brandTitle: string;
  coupleNames: string;
  partnerName: string;
  authorName: string;
  startDate: string; // YYYY-MM-DD
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  letterTitle: string;
  letterBody: string;
  letterSignature: string;
}

export interface GiftSiteData {
  profile: CoupleProfile;
  timeline: TimelineEvent[];
  photos: PhotoMemory[];
  bouquetCount: number;
}
