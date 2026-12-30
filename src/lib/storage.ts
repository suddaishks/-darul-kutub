import type {
  BookItem,
  ContactInquiry,
  FounderProfile,
  QuranBookmark,
  ReadingProgress,
} from '../types';
import { DEFAULT_FOUNDER_PROFILE, INITIAL_BOOKS } from '../data/curriculum';

const KEYS = {
  BOOKS: 'darulkutub_books_v1',
  PROGRESS: 'darulkutub_progress_v1',
  QURAN_BOOKMARK: 'darulkutub_quran_bookmark_v1',
  FOUNDER: 'darulkutub_founder_v2',
  INQUIRIES: 'darulkutub_inquiries_v1',
  THEME: 'darulkutub_theme_v1',
  LAST_BOOK_ID: 'darulkutub_last_book_v1',
} as const;

const IDB_NAME = 'DarulKutubPDFStore';
const IDB_VERSION = 1;
const IDB_STORE = 'pdfs';

function openPdfDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(IDB_NAME, IDB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function savePdfBlob(bookId: string, file: Blob): Promise<void> {
  const db = await openPdfDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(file, bookId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getPdfBlob(bookId: string): Promise<Blob | null> {
  const db = await openPdfDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readonly');
    const req = tx.objectStore(IDB_STORE).get(bookId);
    req.onsuccess = () => resolve((req.result as Blob | undefined) ?? null);
    req.onerror = () => reject(req.error);
  });
}

export async function deletePdfBlob(bookId: string): Promise<void> {
  const db = await openPdfDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).delete(bookId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function loadBooks(): BookItem[] {
  try {
    const raw = localStorage.getItem(KEYS.BOOKS);
    if (!raw) return INITIAL_BOOKS;
    const parsed = JSON.parse(raw) as BookItem[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_BOOKS;
  } catch {
    return INITIAL_BOOKS;
  }
}

export function saveBooks(books: BookItem[]): void {
  try {
    localStorage.setItem(KEYS.BOOKS, JSON.stringify(books));
  } catch {
    // ignore storage quota errors
  }
}

export function loadProgressMap(): Record<string, ReadingProgress> {
  try {
    const raw = localStorage.getItem(KEYS.PROGRESS);
    return raw ? (JSON.parse(raw) as Record<string, ReadingProgress>) : {};
  } catch {
    return {};
  }
}

export function saveProgressMap(map: Record<string, ReadingProgress>): void {
  try {
    localStorage.setItem(KEYS.PROGRESS, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export function loadLastBookId(): string | null {
  try {
    return localStorage.getItem(KEYS.LAST_BOOK_ID);
  } catch {
    return null;
  }
}

export function saveLastBookId(bookId: string): void {
  try {
    localStorage.setItem(KEYS.LAST_BOOK_ID, bookId);
  } catch {
    // ignore
  }
}

export function loadQuranBookmark(): QuranBookmark | null {
  try {
    const raw = localStorage.getItem(KEYS.QURAN_BOOKMARK);
    return raw ? (JSON.parse(raw) as QuranBookmark) : null;
  } catch {
    return null;
  }
}

export function saveQuranBookmark(bookmark: QuranBookmark): void {
  try {
    localStorage.setItem(KEYS.QURAN_BOOKMARK, JSON.stringify(bookmark));
  } catch {
    // ignore
  }
}

export function loadFounderProfile(): FounderProfile {
  try {
    const raw = localStorage.getItem(KEYS.FOUNDER);
    if (!raw) return DEFAULT_FOUNDER_PROFILE;
    return { ...DEFAULT_FOUNDER_PROFILE, ...(JSON.parse(raw) as Partial<FounderProfile>) };
  } catch {
    return DEFAULT_FOUNDER_PROFILE;
  }
}

export function saveFounderProfile(profile: FounderProfile): void {
  try {
    localStorage.setItem(KEYS.FOUNDER, JSON.stringify(profile));
  } catch {
    // ignore
  }
}

export function loadInquiries(): ContactInquiry[] {
  try {
    const raw = localStorage.getItem(KEYS.INQUIRIES);
    return raw ? (JSON.parse(raw) as ContactInquiry[]) : [];
  } catch {
    return [];
  }
}

export function saveInquiries(inquiries: ContactInquiry[]): void {
  try {
    localStorage.setItem(KEYS.INQUIRIES, JSON.stringify(inquiries));
  } catch {
    // ignore
  }
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(KEYS.THEME, theme);
  } catch {
    // ignore
  }
}

export function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const ADMIN_PIN_KEY = 'darulkutub_admin_pass_v2';

export function loadAdminPin(): string {
  try {
    return localStorage.getItem(ADMIN_PIN_KEY) || 'Suddais@143';
  } catch {
    return 'Suddais@143';
  }
}

export function saveAdminPin(pin: string): void {
  try {
    localStorage.setItem(ADMIN_PIN_KEY, pin);
  } catch {
    // ignore
  }
}

const SUBSCRIPTION_KEY = 'darulkutub_subscription_v1';

export const DEFAULT_SUBSCRIPTION: {
  enabled: boolean;
  monthlyPricePkr: string;
  contactNote: string;
} = {
  enabled: false,
  monthlyPricePkr: '',
  contactNote: 'رسائی کے لیے واٹس ایپ پر رابطہ کریں۔',
};

export function loadSubscriptionSettings() {
  try {
    const raw = localStorage.getItem(SUBSCRIPTION_KEY);
    if (!raw) return DEFAULT_SUBSCRIPTION;
    return { ...DEFAULT_SUBSCRIPTION, ...(JSON.parse(raw) as Partial<typeof DEFAULT_SUBSCRIPTION>) };
  } catch {
    return DEFAULT_SUBSCRIPTION;
  }
}

export function saveSubscriptionSettings(settings: typeof DEFAULT_SUBSCRIPTION): void {
  try {
    localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

