export type DarjaId =
  | 'ibtedaiya'
  | 'oola'
  | 'saniya'
  | 'salisa'
  | 'rabia'
  | 'khamisa'
  | 'sadisa'
  | 'sabia'
  | 'samina'
  | 'mufeed';

export type BookKind =
  | 'متن'
  | 'شرح'
  | 'حاشیہ'
  | 'لغت'
  | 'گزشتہ پرچہ'
  | 'مفید کتاب'
  | 'فتویٰ';

export type BookSourceType = 'none' | 'indexeddb' | 'url';

export type AccessTier = 'free' | 'subscription';

export interface SubscriptionSettings {
  enabled: boolean;
  monthlyPricePkr: string;
  contactNote: string;
}

export interface DarjaInfo {
  id: Exclude<DarjaId, 'mufeed'>;
  numberLabel: string;
  title: string;
  wifaqName: string;
  subtitle: string;
  subjects: string[];
  accentTone: 'forest' | 'bronze' | 'slate';
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  darjaId: DarjaId;
  subject: string;
  kind: BookKind;
  pages?: number;
  description?: string;
  sourceType: BookSourceType;
  accessTier?: AccessTier;
  pdfUrl?: string;
  fileName?: string;
  fileSize?: number;
  uploadedAt?: number;
  coverTone: 'forest' | 'bronze' | 'charcoal' | 'umber';
  isCustom?: boolean;
}

export interface ReadingProgress {
  bookId: string;
  lastPage: number;
  totalPages: number;
  updatedAt: number;
  bookmarks: number[];
  notes: string;
  completed: boolean;
}

export interface QuranBookmark {
  surahNumber: number;
  ayahNumber: number;
  surahName: string;
  updatedAt: number;
}

export interface QuranSurahMeta {
  number: number;
  name: string;
  urduName: string;
  ayahs: number;
  revelation: 'مکی' | 'مدنی';
  juzStart: number;
}

export interface QuranAyah {
  numberInSurah: number;
  arabic: string;
  urdu: string;
}

export interface FounderProfile {
  name: string;
  role: string;
  madrasa: string;
  city: string;
  email: string;
  phone: string;
  secondaryPhone?: string;
  instagram?: string;
  portfolioUrl?: string;
  bio: string;
  mission: string;
  updatedAt: number;
}

export interface ContactInquiry {
  id: string;
  name: string;
  contact: string;
  topic: string;
  message: string;
  createdAt: number;
}

export type AppView =
  | 'home'
  | 'darjaat'
  | 'quran'
  | 'mufeed'
  | 'about'
  | 'admin';
