import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookMarked,
  GraduationCap,
  Home,
  Info,
  Library,
  Lock,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import {
  DARJAAT,
  HERO_ARCH_IMAGE,
  LOGO_IMAGE,
  MUFEED_SUBJECTS,
  QURAN_IMAGE,
  SHELF_BANNER_IMAGE,
} from './data/curriculum';
import {
  deletePdfBlob,
  loadAdminPin,
  loadBooks,
  loadFounderProfile,
  loadInquiries,
  loadLastBookId,
  loadProgressMap,
  loadQuranBookmark,
  loadSubscriptionSettings,
  loadTheme,
  saveAdminPin,
  saveBooks,
  saveFounderProfile,
  saveInquiries,
  saveLastBookId,
  savePdfBlob,
  saveProgressMap,
  saveQuranBookmark,
  saveSubscriptionSettings,
  saveTheme,
} from './lib/storage';
import type {
  AppView,
  BookItem,
  ContactInquiry,
  DarjaId,
  FounderProfile,
  QuranBookmark,
  ReadingProgress,
  SubscriptionSettings,
} from './types';
import { BookCard } from './components/BookCard';
import { PdfReaderModal } from './components/PdfReaderModal';
import { QuranView } from './components/QuranView';
import { UploadBookModal } from './components/UploadBookModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { AboutContactView } from './components/AboutContactView';
import { AdminPortalView } from './components/AdminPortalView';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [activeDarja, setActiveDarja] = useState<Exclude<DarjaId, 'mufeed'>>('oola');
  const [darjaSubjectFilter, setDarjaSubjectFilter] = useState<string>('سب');
  const [mufeedFilter, setMufeedFilter] = useState<string>('سب');
  const [listQuery, setListQuery] = useState('');
  const [quranInitialSurah, setQuranInitialSurah] = useState<number | null>(null);

  const [books, setBooks] = useState<BookItem[]>(() => loadBooks());
  const [progressMap, setProgressMap] = useState<Record<string, ReadingProgress>>(() =>
    loadProgressMap(),
  );
  const [lastBookId, setLastBookId] = useState<string | null>(() => loadLastBookId());
  const [quranBookmark, setQuranBookmark] = useState<QuranBookmark | null>(() =>
    loadQuranBookmark(),
  );
  const [founderProfile, setFounderProfile] = useState<FounderProfile>(() =>
    loadFounderProfile(),
  );
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() => loadInquiries());
  const [subscription, setSubscription] = useState<SubscriptionSettings>(() =>
    loadSubscriptionSettings(),
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());

  const [adminPin, setAdminPin] = useState<string>(() => loadAdminPin());
  const [adminUnlocked, setAdminUnlocked] = useState(false);

  const [readingBookId, setReadingBookId] = useState<string | null>(null);
  const [uploadModalState, setUploadModalState] = useState<{
    open: boolean;
    defaultDarjaId?: DarjaId;
    editingBook?: BookItem | null;
  }>({ open: false });
  const [searchOpen, setSearchOpen] = useState(false);
  const [pendingDeleteBook, setPendingDeleteBook] = useState<BookItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const navigate = (next: AppView) => {
    setView(next);
    setListQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDarja = (darjaId: Exclude<DarjaId, 'mufeed'>) => {
    setActiveDarja(darjaId);
    setDarjaSubjectFilter('سب');
    setListQuery('');
    setView('darjaat');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBook = (book: BookItem) => {
    setReadingBookId(book.id);
    if (book.sourceType !== 'none') {
      setLastBookId(book.id);
      saveLastBookId(book.id);
    }
  };

  const readingBook = useMemo(
    () => books.find((b) => b.id === readingBookId) ?? null,
    [books, readingBookId],
  );

  const lastReadBook = useMemo(
    () => (lastBookId ? books.find((b) => b.id === lastBookId) ?? null : null),
    [books, lastBookId],
  );

  const updateBooks = (next: BookItem[]) => {
    setBooks(next);
    saveBooks(next);
  };

  const handleSaveBook = async (bookData: BookItem, file?: File | null) => {
    if (file) {
      await savePdfBlob(bookData.id, file);
    }
    const exists = books.some((b) => b.id === bookData.id);
    const next = exists
      ? books.map((b) => (b.id === bookData.id ? bookData : b))
      : [bookData, ...books];
    updateBooks(next);
    showToast(exists ? 'کتاب اپڈیٹ کر دی گئی۔' : 'نئی کتاب کامیابی سے شامل ہو گئی۔');
  };

  const handleAttachFileToBook = async (bookId: string, file: File) => {
    await savePdfBlob(bookId, file);
    const next = books.map((b) =>
      b.id === bookId
        ? {
            ...b,
            sourceType: 'indexeddb' as const,
            fileName: file.name,
            fileSize: file.size,
            uploadedAt: Date.now(),
            pdfUrl: undefined,
          }
        : b,
    );
    updateBooks(next);
    showToast('پی ڈی ایف فائل کامیابی سے اپلوڈ ہو گئی۔');
  };

  const handleAttachUrlToBook = (bookId: string, url: string) => {
    if (!/^https?:\/\//i.test(url)) {
      showToast('درست لنک https:// سے شروع ہونا چاہیے۔');
      return;
    }
    const next = books.map((b) =>
      b.id === bookId
        ? {
            ...b,
            sourceType: 'url' as const,
            pdfUrl: url,
            uploadedAt: Date.now(),
          }
        : b,
    );
    updateBooks(next);
    showToast('پی ڈی ایف لنک محفوظ ہو گیا ہے۔');
  };

  const handleUpdateProgress = (bookId: string, patch: Partial<ReadingProgress>) => {
    setProgressMap((prev) => {
      const existing: ReadingProgress = prev[bookId] ?? {
        bookId,
        lastPage: 1,
        totalPages: 0,
        updatedAt: Date.now(),
        bookmarks: [],
        notes: '',
        completed: false,
      };
      const nextMap: Record<string, ReadingProgress> = {
        ...prev,
        [bookId]: {
          ...existing,
          ...patch,
          updatedAt: Date.now(),
        },
      };
      saveProgressMap(nextMap);
      return nextMap;
    });
  };

  const confirmDeleteBook = async () => {
    if (!pendingDeleteBook) return;
    if (pendingDeleteBook.sourceType === 'indexeddb') {
      try {
        await deletePdfBlob(pendingDeleteBook.id);
      } catch {
        // ignore
      }
    }
    const next = books.filter((b) => b.id !== pendingDeleteBook.id);
    updateBooks(next);
    if (readingBookId === pendingDeleteBook.id) setReadingBookId(null);
    setPendingDeleteBook(null);
    showToast('کتاب فہرست سے حذف کر دی گئی۔');
  };

  const handleExportCatalog = () => {
    const payload = JSON.stringify({ books, founderProfile, subscription }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `darulkutub-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('کتب کی فہرست کا بیک اپ ڈاؤن لوڈ ہو گیا۔');
  };

  const handleImportCatalog = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as {
        books?: BookItem[];
        founderProfile?: FounderProfile;
        subscription?: SubscriptionSettings;
      };
      if (Array.isArray(parsed.books)) {
        updateBooks(parsed.books);
      }
      if (parsed.founderProfile) {
        setFounderProfile(parsed.founderProfile);
        saveFounderProfile(parsed.founderProfile);
      }
      if (parsed.subscription) {
        setSubscription(parsed.subscription);
        saveSubscriptionSettings(parsed.subscription);
      }
      showToast('بیک اپ کامیابی سے بحال ہو گیا۔');
    } catch {
      showToast('درست بیک اپ JSON فائل منتخب کریں۔');
    }
  };

  const activeDarjaInfo = useMemo(
    () => DARJAAT.find((d) => d.id === activeDarja) ?? DARJAAT[0],
    [activeDarja],
  );

  const darjaBooks = useMemo(() => {
    const q = listQuery.trim().toLowerCase();
    return books.filter((b) => {
      if (b.darjaId !== activeDarja) return false;
      if (darjaSubjectFilter !== 'سب' && b.subject !== darjaSubjectFilter) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.subject.toLowerCase().includes(q)
      );
    });
  }, [activeDarja, books, darjaSubjectFilter, listQuery]);

  const darjaSubjects = useMemo(() => {
    const set = new Set<string>(['سب']);
    books
      .filter((b) => b.darjaId === activeDarja)
      .forEach((b) => set.add(b.subject));
    return Array.from(set);
  }, [activeDarja, books]);

  const mufeedBooks = useMemo(() => {
    const q = listQuery.trim().toLowerCase();
    return books.filter((b) => {
      if (b.darjaId !== 'mufeed') return false;
      if (mufeedFilter !== 'سب' && b.subject !== mufeedFilter) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.subject.toLowerCase().includes(q)
      );
    });
  }, [books, listQuery, mufeedFilter]);

  const navItems: Array<{ id: AppView; label: string }> = [
    { id: 'home', label: 'ہوم' },
    { id: 'darjaat', label: 'درجات' },
    { id: 'quran', label: 'قرآن مجید' },
    { id: 'mufeed', label: 'مفید کتب' },
    { id: 'about', label: 'رابطہ' },
  ];

  const isAdminView = view === 'admin';

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] dark:bg-[#11100E] text-[#1C1917] dark:text-[#F2EDE4] transition-colors geo-pattern-light dark:geo-pattern-dark">
      {/* Refined Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E3DACB] dark:border-[#2A241E] bg-[#FBF9F5]/95 dark:bg-[#11100E]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-17 flex items-center justify-between gap-8">
          {/* Zone 1: Official Darul Kutub Logo Crest + Wordmark */}
          <button
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group"
          >
            <img
              src={LOGO_IMAGE}
              alt="دارالکتب لوگو"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-lg object-cover border border-[#C8A45D]/50 shadow-sm"
            />
            <span className="font-heading-clear text-xl sm:text-2xl text-[#123A25] dark:text-[#E6D1A1]">
              دارالکتب
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm text-[#5F574E] dark:text-[#B8AEA2]"
            aria-label="بنیادی نیویگیشن"
          >
            {navItems.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    active
                      ? 'text-[#123A25] dark:text-[#E6D1A1] font-bold border-[#C8A45D]'
                      : 'border-transparent hover:text-[#123A25] dark:hover:text-[#F2EDE4]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Clean Search Action */}
          <button
            onClick={() => setSearchOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#123A25] hover:bg-[#0E2F1E] text-[#F6EFE2] border border-[#C8A45D]/35 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4 text-[#C8A45D]" />
            تلاش
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20 md:pb-16">
        {/* HOME VIEW */}
        {view === 'home' && (
          <div className="space-y-16 sm:space-y-20">
            {/* Grand Full-Width Cinematic Hero */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
              <div className="relative rounded-2xl overflow-hidden border border-[#C8A45D]/40 shadow-xl min-h-[420px] sm:min-h-[470px] flex items-center justify-center">
                <img
                  src={HERO_ARCH_IMAGE}
                  alt="دارالکتب کتب خانہ"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Deep emerald twilight scrim + subtle geometric lattice */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0A1F14]/78 via-[#0E2A1B]/72 to-[#091A11]/92" />
                <div className="absolute inset-0 geo-pattern-dark opacity-70" />

                {/* Fine gold inner architectural frame */}
                <div className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#C8A45D]/35 rounded-xl" />

                <div className="relative z-10 max-w-2xl mx-auto px-6 py-12 text-center flex flex-col items-center gap-5">
                  <img
                    src={LOGO_IMAGE}
                    alt="دارالکتب کا نشان"
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-[#C8A45D]/70 shadow-2xl"
                  />

                  <div className="space-y-2">
                    <h1 className="font-heading-clear text-4xl sm:text-5xl lg:text-6xl text-[#FAF4E8] tracking-wide">
                      دارالکتب
                    </h1>
                    <div className="flex items-center justify-center gap-3">
                      <span className="h-px w-10 bg-[#C8A45D]/60" />
                      <p className="text-xs sm:text-sm text-[#E6D1A1] font-medium">
                        وفاق المدارس العربیہ کا ڈیجیٹل کتب خانہ
                      </p>
                      <span className="h-px w-10 bg-[#C8A45D]/60" />
                    </div>
                  </div>

                  {/* Sleek Hero Search + Action */}
                  <div className="w-full max-w-xl flex flex-col sm:flex-row gap-2.5 pt-2">
                    <button
                      onClick={() => setSearchOpen(true)}
                      className="flex-1 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/95 dark:bg-[#191613]/95 text-[#5F574E] dark:text-[#C5BBB0] text-sm text-right shadow-lg hover:bg-white transition-colors"
                    >
                      <Search className="w-4 h-4 text-[#123A25] dark:text-[#C8A45D] shrink-0" />
                      <span className="truncate">کتاب، درجہ یا سورت تلاش کریں...</span>
                    </button>

                    <button
                      onClick={() => navigate('darjaat')}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C8A45D] hover:bg-[#D5B470] text-[#0E2418] text-sm font-bold transition-colors whitespace-nowrap shrink-0 shadow-lg"
                    >
                      درجات کھولیں
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>

                  <PWAInstallButton variant="hero" />
                </div>
              </div>
            </section>

            {/* Continue Reading (only when active) */}
            {(lastReadBook || quranBookmark) && (
              <section className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {lastReadBook && (
                    <button
                      onClick={() => openBook(lastReadBook)}
                      className="flex items-center justify-between gap-4 p-5 rounded-xl border border-[#DFD6C7] dark:border-[#2E2924] bg-white dark:bg-[#1B1815] hover:border-[#C8A45D] text-right transition-colors shadow-sm"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#8C6239] dark:text-[#C8A45D] font-medium">
                          مطالعہ جاری رکھیں
                        </p>
                        <p className="font-heading-clear text-base mt-1 truncate">
                          {lastReadBook.title}
                        </p>
                      </div>
                      <ArrowLeft className="w-5 h-5 text-[#123A25] dark:text-[#C8A45D] shrink-0" />
                    </button>
                  )}

                  {quranBookmark && (
                    <button
                      onClick={() => {
                        setQuranInitialSurah(quranBookmark.surahNumber);
                        navigate('quran');
                      }}
                      className="flex items-center justify-between gap-4 p-5 rounded-xl border border-[#DFD6C7] dark:border-[#2E2924] bg-white dark:bg-[#1B1815] hover:border-[#C8A45D] text-right transition-colors shadow-sm"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#8C6239] dark:text-[#C8A45D] font-medium">
                          تلاوت جاری رکھیں
                        </p>
                        <p className="font-heading-clear text-base mt-1 truncate">
                          {quranBookmark.surahName} · آیت {quranBookmark.ayahNumber}
                        </p>
                      </div>
                      <ArrowLeft className="w-5 h-5 text-[#123A25] dark:text-[#C8A45D] shrink-0" />
                    </button>
                  )}
                </div>
              </section>
            )}

            {/* Refined 9-Darja Architectural Gallery */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="flex items-center gap-3 text-[#C8A45D]">
                  <span className="h-px w-8 bg-[#C8A45D]/50" />
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="5" y="5" width="14" height="14" stroke="currentColor" strokeWidth="1.4" />
                    <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                  <span className="h-px w-8 bg-[#C8A45D]/50" />
                </div>
                <h2 className="font-heading-clear text-2xl sm:text-3xl text-[#1C1917] dark:text-[#FAF4E8]">
                  نصاب کے تمام نو درجات
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {DARJAAT.map((darja) => {
                  const darjaCount = books.filter((b) => b.darjaId === darja.id).length;
                  const toneBg =
                    darja.accentTone === 'forest'
                      ? 'bg-[#123A25]'
                      : darja.accentTone === 'bronze'
                        ? 'bg-[#5A3E24]'
                        : 'bg-[#252220]';

                  return (
                    <button
                      key={darja.id}
                      onClick={() => openDarja(darja.id)}
                      className="group relative rounded-xl overflow-hidden border border-[#DFD6C7] dark:border-[#2E2924] bg-white dark:bg-[#1B1815] text-right transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8A45D] hover:shadow-lg flex flex-col justify-between"
                    >
                      {/* Top Ornate Leather Band */}
                      <div className={`relative h-24 px-5 flex items-center justify-between book-cover-sheen ${toneBg}`}>
                        <div className="pointer-events-none absolute inset-2 border border-[#C8A45D]/30 rounded-[2px]" />
                        <div className="relative flex items-center gap-3.5">
                          {/* Rotated Diamond Numeral Seal */}
                          <div className="w-10 h-10 rotate-45 border border-[#C8A45D]/80 bg-[#0D1E14]/40 flex items-center justify-center shrink-0">
                            <span className="-rotate-45 text-sm font-bold text-[#E6D1A1] tabular-nums">
                              {darja.numberLabel}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-heading-clear text-2xl text-[#FAF4E8] group-hover:text-[#E6D1A1] transition-colors">
                              {darja.title}
                            </h3>
                            <p className="text-[11px] text-[#E6D1A1]/80">
                              {darja.wifaqName}
                            </p>
                          </div>
                        </div>
                        <ArrowLeft className="relative w-4 h-4 text-[#C8A45D] group-hover:-translate-x-1 transition-transform shrink-0" />
                      </div>

                      {/* Minimal Grounded Footer Strip */}
                      <div className="px-5 py-3.5 flex items-center justify-between gap-3 text-xs text-[#6B6156] dark:text-[#A3998E]">
                        <span className="truncate">{darja.subtitle}</span>
                        <span className="tabular-nums font-semibold text-[#123A25] dark:text-[#E6D1A1] shrink-0">
                          {darjaCount} کتب
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Luxury Editorial Feature Banners */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <button
                onClick={() => navigate('quran')}
                className="group relative rounded-2xl overflow-hidden min-h-[260px] flex items-end border border-[#C8A45D]/40 text-right shadow-md"
              >
                <img
                  src={QURAN_IMAGE}
                  alt="القرآن الکریم"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F14]/92 via-[#0A1F14]/45 to-transparent" />
                <div className="pointer-events-none absolute inset-3 border border-[#C8A45D]/30 rounded-xl" />
                <div className="relative z-10 p-7 w-full flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#E6D1A1]">114 سورتیں · اردو ترجمہ</p>
                    <h3 className="font-quran text-3xl sm:text-4xl text-white mt-1">
                      القرآن الکریم
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E6D1A1] shrink-0">
                    تلاوت
                    <ArrowLeft className="w-4 h-4" />
                  </span>
                </div>
              </button>

              <button
                onClick={() => navigate('mufeed')}
                className="group relative rounded-2xl overflow-hidden min-h-[260px] flex items-end border border-[#C8A45D]/40 text-right shadow-md"
              >
                <img
                  src={SHELF_BANNER_IMAGE}
                  alt="مفید کتب اور شروحات"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A130D]/92 via-[#1A130D]/45 to-transparent" />
                <div className="pointer-events-none absolute inset-3 border border-[#C8A45D]/30 rounded-xl" />
                <div className="relative z-10 p-7 w-full flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#E6D1A1]">لغات · تفاسیر · گزشتہ پرچے</p>
                    <h3 className="font-heading-clear text-3xl text-white mt-1">
                      مفید کتب
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E6D1A1] shrink-0">
                    مطالعہ
                    <ArrowLeft className="w-4 h-4" />
                  </span>
                </div>
              </button>
            </section>
          </div>
        )}

        {/* DARJAAT VIEW */}
        {view === 'darjaat' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
            {/* Refined Darja Header Banner */}
            <div className="relative rounded-2xl overflow-hidden bg-[#123A25] text-[#FAF4E8] p-7 sm:p-9 border border-[#C8A45D]/40 book-cover-sheen shadow-md">
              <div className="pointer-events-none absolute inset-3 border border-[#C8A45D]/25 rounded-xl" />
              <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-[#E6D1A1] font-medium tabular-nums">
                    درجہ {activeDarjaInfo.numberLabel} · {activeDarjaInfo.wifaqName}
                  </p>
                  <h1 className="font-heading-clear text-3xl sm:text-4xl">
                    {activeDarjaInfo.title}
                  </h1>
                  <p className="text-sm text-[#E6DFD2]/85">{activeDarjaInfo.subtitle}</p>
                </div>
                <span className="text-sm text-[#E6D1A1] tabular-nums shrink-0">
                  {darjaBooks.length} کتب
                </span>
              </div>
            </div>

            {/* 9 Darja Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-[#DFD6C7] dark:border-[#2E2924]">
              {DARJAAT.map((d) => {
                const isActive = d.id === activeDarja;
                return (
                  <button
                    key={d.id}
                    onClick={() => {
                      setActiveDarja(d.id);
                      setDarjaSubjectFilter('سب');
                    }}
                    className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#123A25] text-[#F5EFE2] font-semibold border border-[#C8A45D]/40'
                        : 'text-[#5F574E] dark:text-[#B8AEA2] hover:bg-[#EFE8DC] dark:hover:bg-[#231F1B]'
                    }`}
                  >
                    {d.title}
                  </button>
                );
              })}
            </div>

            {/* Subject Filter & Search */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {darjaSubjects.map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setDarjaSubjectFilter(sub)}
                    className={`px-3.5 py-1.5 rounded-md text-xs border transition-colors whitespace-nowrap ${
                      darjaSubjectFilter === sub
                        ? 'border-[#123A25] bg-[#123A25] text-[#FAF4E8] font-medium'
                        : 'border-[#DFD6C7] dark:border-[#2E2924] bg-white dark:bg-[#1B1815] text-[#5F574E] dark:text-[#A3998E] hover:border-[#C8A45D]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-[#5F574E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={listQuery}
                  onChange={(e) => setListQuery(e.target.value)}
                  placeholder="کتاب تلاش کریں..."
                  className="w-full pr-9 pl-3 py-2 rounded-lg border border-[#DFD6C7] dark:border-[#2E2924] bg-white dark:bg-[#1B1815] text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A45D]/40"
                />
              </div>
            </div>

            {darjaBooks.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#DFD6C7] dark:border-[#2E2924] p-12 text-center text-sm text-[#5F574E] dark:text-[#A3998E]">
                اس تلاش میں کوئی کتاب نہیں ملی۔
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {darjaBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    progress={progressMap[book.id]}
                    subscriptionEnabled={subscription.enabled}
                    onOpen={openBook}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* QURAN VIEW */}
        {view === 'quran' && (
          <QuranView
            bookmark={quranBookmark}
            initialSurah={quranInitialSurah}
            onSaveBookmark={(bm) => {
              setQuranBookmark(bm);
              saveQuranBookmark(bm);
              showToast(`${bm.surahName} آیت ${bm.ayahNumber} محفوظ کر لی گئی۔`);
            }}
          />
        )}

        {/* MUFEED VIEW */}
        {view === 'mufeed' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
            <div className="relative rounded-2xl overflow-hidden min-h-[210px] flex items-end border border-[#C8A45D]/40 shadow-md">
              <img
                src={SHELF_BANNER_IMAGE}
                alt="مفید کتب"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16110C]/92 via-[#16110C]/55 to-[#16110C]/25" />
              <div className="pointer-events-none absolute inset-3 border border-[#C8A45D]/30 rounded-xl" />
              <div className="relative z-10 p-7 sm:p-9">
                <p className="text-xs text-[#E6D1A1]">اضافی علمی ذخیرہ</p>
                <h1 className="font-heading-clear text-3xl sm:text-4xl text-white mt-1">
                  مفید کتب، لغات اور پرچے
                </h1>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {MUFEED_SUBJECTS.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setMufeedFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-md text-xs border transition-colors whitespace-nowrap ${
                      mufeedFilter === cat
                        ? 'border-[#123A25] bg-[#123A25] text-[#FAF4E8] font-medium'
                        : 'border-[#DFD6C7] dark:border-[#2E2924] bg-white dark:bg-[#1B1815] text-[#5F574E] dark:text-[#A3998E] hover:border-[#C8A45D]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-[#5F574E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={listQuery}
                  onChange={(e) => setListQuery(e.target.value)}
                  placeholder="مفید کتب میں تلاش کریں..."
                  className="w-full pr-9 pl-3 py-2 rounded-lg border border-[#DFD6C7] dark:border-[#2E2924] bg-white dark:bg-[#1B1815] text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A45D]/40"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {mufeedBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  progress={progressMap[book.id]}
                  subscriptionEnabled={subscription.enabled}
                  onOpen={openBook}
                />
              ))}
            </div>

            {mufeedBooks.length === 0 && (
              <p className="text-center text-sm text-[#5F574E] py-12">
                اس زمرے میں فی الحال کوئی کتاب موجود نہیں۔
              </p>
            )}
          </div>
        )}

        {/* ABOUT & CONTACT VIEW */}
        {view === 'about' && (
          <AboutContactView
            profile={founderProfile}
            onAddInquiry={(inq) => {
              const next = [inq, ...inquiries];
              setInquiries(next);
              saveInquiries(next);
            }}
            onOpenAdmin={() => navigate('admin')}
          />
        )}

        {/* SEPARATE ADMIN PORTAL */}
        {view === 'admin' && (
          <AdminPortalView
            books={books}
            profile={founderProfile}
            inquiries={inquiries}
            adminPin={adminPin}
            isUnlocked={adminUnlocked}
            onUnlock={() => setAdminUnlocked(true)}
            onLock={() => setAdminUnlocked(false)}
            onChangePin={(nextPin) => {
              setAdminPin(nextPin);
              saveAdminPin(nextPin);
              showToast('پن کوڈ تبدیل کر دیا گیا۔');
            }}
            onExitToPublic={() => navigate('home')}
            onOpenNewBook={(darjaId) =>
              setUploadModalState({
                open: true,
                defaultDarjaId: darjaId,
                editingBook: null,
              })
            }
            onEditBook={(b) =>
              setUploadModalState({
                open: true,
                defaultDarjaId: b.darjaId,
                editingBook: b,
              })
            }
            onPreviewBook={openBook}
            onQuickUploadPdf={handleAttachFileToBook}
            onDeleteBook={(b) => setPendingDeleteBook(b)}
            onSaveProfile={(next) => {
              setFounderProfile(next);
              saveFounderProfile(next);
              showToast('تعارف اپڈیٹ کر دیا گیا۔');
            }}
            subscription={subscription}
            onSaveSubscription={(next) => {
              setSubscription(next);
              saveSubscriptionSettings(next);
              showToast('سبسکرپشن سیٹنگز محفوظ ہو گئیں۔');
            }}
            onDeleteInquiry={(id) => {
              const next = inquiries.filter((x) => x.id !== id);
              setInquiries(next);
              saveInquiries(next);
            }}
            onExportCatalog={handleExportCatalog}
            onImportCatalog={handleImportCatalog}
          />
        )}
      </main>

      {/* Dignified Heritage Footer (Desktop) */}
      <footer className="hidden md:block border-t border-[#C8A45D]/30 bg-[#0F2619] text-[#E6DFD2]">
        <div className="max-w-7xl mx-auto px-6 py-9 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <img
              src={LOGO_IMAGE}
              alt="دارالکتب"
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-lg object-cover border border-[#C8A45D]/50"
            />
            <div>
              <p className="font-heading-clear text-xl text-[#FAF4E8]">دارالکتب</p>
              <p className="text-xs text-[#C8A45D]/90">
                وفاق المدارس العربیہ · سدیس احمد
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#D5CFC2]">
            <PWAInstallButton variant="footer" />
            <button onClick={() => navigate('home')} className="hover:text-[#E6D1A1]">
              ہوم
            </button>
            <button onClick={() => navigate('darjaat')} className="hover:text-[#E6D1A1]">
              درجات
            </button>
            <button onClick={() => navigate('quran')} className="hover:text-[#E6D1A1]">
              قرآن مجید
            </button>
            <button onClick={() => navigate('about')} className="hover:text-[#E6D1A1]">
              رابطہ
            </button>
            <button
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              className="inline-flex items-center gap-1.5 hover:text-[#E6D1A1]"
            >
              {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              {theme === 'light' ? 'شب' : 'دن'}
            </button>
            <button
              onClick={() => navigate('admin')}
              className="inline-flex items-center gap-1 text-[#C8A45D] hover:text-[#FAF4E8]"
            >
              <Lock className="w-3 h-3" />
              انتظامی پورٹل
            </button>
          </div>
        </div>
      </footer>

      {/* Compact Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 h-15 border-t border-[#DFD6C7] dark:border-[#2E2924] bg-[#FBF9F5]/95 dark:bg-[#11100E]/95 backdrop-blur-md grid grid-cols-5"
        aria-label="موبائل نیویگیشن"
      >
        {([
          ['home', 'ہوم', Home],
          ['darjaat', 'درجات', GraduationCap],
          ['quran', 'قرآن', BookMarked],
          ['mufeed', 'مفید', Library],
          ['about', 'رابطہ', Info],
        ] as const).map(([id, label, Icon]) => {
          const active = view === id;
          return (
            <button
              key={id}
              onClick={() => navigate(id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] transition-colors ${
                active
                  ? 'text-[#123A25] dark:text-[#C8A45D] font-bold'
                  : 'text-[#5F574E] dark:text-[#A3998E]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Modals */}
      {readingBook && (
        <PdfReaderModal
          book={readingBook}
          progress={progressMap[readingBook.id]}
          isAdmin={isAdminView && adminUnlocked}
          subscription={subscription}
          onClose={() => setReadingBookId(null)}
          onUpdateProgress={handleUpdateProgress}
          onAttachFile={handleAttachFileToBook}
          onAttachUrl={handleAttachUrlToBook}
        />
      )}

      {uploadModalState.open && (
        <UploadBookModal
          defaultDarjaId={uploadModalState.defaultDarjaId}
          editingBook={uploadModalState.editingBook}
          onClose={() => setUploadModalState({ open: false })}
          onSaveBook={handleSaveBook}
        />
      )}

      {searchOpen && (
        <GlobalSearchModal
          books={books}
          onClose={() => setSearchOpen(false)}
          onSelectBook={openBook}
          onSelectDarja={openDarja}
          onSelectSurah={(surahNum) => {
            setQuranInitialSurah(surahNum);
            navigate('quran');
          }}
        />
      )}

      {pendingDeleteBook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-xl border border-[#DFD6C7] dark:border-[#2E2924] bg-[#FBF9F5] dark:bg-[#1B1815] p-6 space-y-4 shadow-xl">
            <h3 className="font-heading-clear text-lg">کتاب حذف کریں؟</h3>
            <p className="text-sm text-[#5F574E] dark:text-[#B8AEA2] leading-relaxed">
              کیا آپ واقعی «{pendingDeleteBook.title}» کو دارالکتب سے حذف کرنا چاہتے ہیں؟
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setPendingDeleteBook(null)}
                className="px-4 py-2 rounded-lg border border-[#DFD6C7] dark:border-[#2E2924] text-sm"
              >
                منسوخ
              </button>
              <button
                onClick={confirmDeleteBook}
                className="px-4 py-2 rounded-lg bg-red-700 hover:bg-red-800 text-white text-sm font-medium"
              >
                حذف کریں
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-lg bg-[#123A25] border border-[#C8A45D]/50 text-[#FAF4E8] text-sm shadow-xl whitespace-nowrap">
          {toast}
        </div>
      )}

      <OfflineIndicator />
    </div>
  );
}
