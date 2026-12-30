import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  FileUp,
  Lock,
  LogOut,
  Plus,
  Settings,
  Trash2,
  Upload,
} from 'lucide-react';
import { DARJAAT } from '../data/curriculum';
import { formatFileSize } from '../lib/storage';
import type {
  BookItem,
  ContactInquiry,
  DarjaId,
  FounderProfile,
  SubscriptionSettings,
} from '../types';

interface AdminPortalViewProps {
  books: BookItem[];
  profile: FounderProfile;
  inquiries: ContactInquiry[];
  adminPin: string;
  isUnlocked: boolean;
  onUnlock: () => void;
  onLock: () => void;
  onChangePin: (nextPin: string) => void;
  onExitToPublic: () => void;
  onOpenNewBook: (darjaId: DarjaId) => void;
  onEditBook: (book: BookItem) => void;
  onPreviewBook: (book: BookItem) => void;
  onQuickUploadPdf: (bookId: string, file: File) => Promise<void>;
  onDeleteBook: (book: BookItem) => void;
  onSaveProfile: (next: FounderProfile) => void;
  subscription: SubscriptionSettings;
  onSaveSubscription: (next: SubscriptionSettings) => void;
  onDeleteInquiry: (id: string) => void;
  onExportCatalog: () => void;
  onImportCatalog: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

type AdminTab = 'books' | 'inquiries' | 'settings';

export function AdminPortalView({
  books,
  profile,
  inquiries,
  adminPin,
  isUnlocked,
  onUnlock,
  onLock,
  onChangePin,
  onExitToPublic,
  onOpenNewBook,
  onEditBook,
  onPreviewBook,
  onQuickUploadPdf,
  onDeleteBook,
  onSaveProfile,
  subscription,
  onSaveSubscription,
  onDeleteInquiry,
  onExportCatalog,
  onImportCatalog,
}: AdminPortalViewProps) {
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const [tab, setTab] = useState<AdminTab>('books');
  const [selectedDarja, setSelectedDarja] = useState<DarjaId>('ibtedaiya');
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  const [profileDraft, setProfileDraft] = useState<FounderProfile>(profile);
  const [profileSaved, setProfileSaved] = useState(false);
  const [subDraft, setSubDraft] = useState<SubscriptionSettings>(subscription);
  const [subSaved, setSubSaved] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [pinSaved, setPinSaved] = useState(false);

  const importInputRef = useRef<HTMLInputElement | null>(null);
  const quickFileRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const filteredBooks = useMemo(
    () => books.filter((b) => b.darjaId === selectedDarja),
    [books, selectedDarja],
  );

  const totalReady = useMemo(
    () => books.filter((b) => b.sourceType !== 'none').length,
    [books],
  );

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === adminPin) {
      setPinError(false);
      setPinInput('');
      onUnlock();
    } else {
      setPinError(true);
    }
  };

  if (!isUnlocked) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="rounded-2xl border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] p-8 space-y-6 text-center">
          <div className="w-12 h-12 rounded-full bg-[#14532D]/10 dark:bg-[#14532D]/30 text-[#14532D] dark:text-[#86EFAC] mx-auto flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>

          <div className="space-y-1.5">
            <h1 className="font-heading-clear text-2xl text-[#1C1917] dark:text-[#F2EDE4]">
              انتظامی پورٹل
            </h1>
            <p className="text-sm text-[#5F574E] dark:text-[#B8AEA2] leading-relaxed">
              کتابیں اپلوڈ کرنے، لنکس جوڑنے اور تعارف تبدیل کرنے کے لیے اپنا پاس ورڈ درج کریں۔
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <input
              type="password"
              dir="ltr"
              autoFocus
              autoComplete="current-password"
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setPinError(false);
              }}
              placeholder="••••••••"
              className="w-full text-center text-base py-3 px-4 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-[#FBF9F5] dark:bg-[#141210] focus:outline-none focus:ring-2 focus:ring-[#14532D]/30"
            />
            {pinError && (
              <p className="text-xs text-red-700 dark:text-red-400">
                پاس ورڈ درست نہیں ہے۔ براہ کرم دوبارہ کوشش کریں۔
              </p>
            )}
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#14532D] hover:bg-[#104224] text-white text-sm font-medium transition-colors"
            >
              پورٹل کھولیں
            </button>
          </form>

          <button
            onClick={onExitToPublic}
            className="inline-flex items-center gap-1.5 text-xs text-[#14532D] dark:text-[#86EFAC] hover:underline"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            واپس طلبہ کے صفحے پر جائیں
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E3DBD0] dark:border-[#2E2924]">
        <div>
          <p className="text-xs text-[#8C6239] dark:text-[#D4B087] font-medium">
            منتظم ڈیش بورڈ · دارالکتب
          </p>
          <h1 className="font-heading-clear text-2xl sm:text-3xl mt-1">
            انتظامی پورٹل اور پی ڈی ایف اپلوڈ
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onExitToPublic}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] text-xs sm:text-sm hover:border-[#14532D] transition-colors whitespace-nowrap"
          >
            <ArrowRight className="w-4 h-4" />
            طلبہ کا صفحہ دیکھیں
          </button>
          <button
            onClick={onLock}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] text-xs sm:text-sm text-[#5F574E] dark:text-[#B8AEA2] hover:text-red-700 dark:hover:text-red-400 transition-colors whitespace-nowrap"
          >
            <LogOut className="w-4 h-4" />
            لاک کریں
          </button>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-3 border-t border-b border-[#E3DBD0] dark:border-[#2E2924] divide-x divide-x-reverse divide-[#E3DBD0] dark:divide-[#2E2924]">
        <div className="py-4 px-4 sm:px-6">
          <p className="text-2xl font-bold tabular-nums">{books.length}</p>
          <p className="text-xs text-[#5F574E] dark:text-[#A3998E] mt-0.5">کل کتب</p>
        </div>
        <div className="py-4 px-4 sm:px-6">
          <p className="text-2xl font-bold tabular-nums text-[#14532D] dark:text-[#86EFAC]">
            {totalReady}
          </p>
          <p className="text-xs text-[#5F574E] dark:text-[#A3998E] mt-0.5">PDF اپلوڈ شدہ</p>
        </div>
        <div className="py-4 px-4 sm:px-6">
          <p className="text-2xl font-bold tabular-nums text-[#8C6239] dark:text-[#D4B087]">
            {Math.max(0, books.length - totalReady)}
          </p>
          <p className="text-xs text-[#5F574E] dark:text-[#A3998E] mt-0.5">اپلوڈ باقی</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F3EEE5] dark:bg-[#231F1B] text-xs sm:text-sm">
          <button
            onClick={() => setTab('books')}
            className={`px-4 py-2 rounded-md transition-colors whitespace-nowrap ${
              tab === 'books'
                ? 'bg-white dark:bg-[#332D27] font-semibold shadow-sm text-[#1C1917] dark:text-[#F2EDE4]'
                : 'text-[#5F574E] dark:text-[#B8AEA2]'
            }`}
          >
            کتب اور PDF اپلوڈ
          </button>
          <button
            onClick={() => setTab('inquiries')}
            className={`px-4 py-2 rounded-md transition-colors whitespace-nowrap ${
              tab === 'inquiries'
                ? 'bg-white dark:bg-[#332D27] font-semibold shadow-sm text-[#1C1917] dark:text-[#F2EDE4]'
                : 'text-[#5F574E] dark:text-[#B8AEA2]'
            }`}
          >
            رابطہ پیغامات ({inquiries.length})
          </button>
          <button
            onClick={() => {
              setProfileDraft(profile);
              setSubDraft(subscription);
              setTab('settings');
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md transition-colors whitespace-nowrap ${
              tab === 'settings'
                ? 'bg-white dark:bg-[#332D27] font-semibold shadow-sm text-[#1C1917] dark:text-[#F2EDE4]'
                : 'text-[#5F574E] dark:text-[#B8AEA2]'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            تعارف اور سیٹنگز
          </button>
        </div>

        {tab === 'books' && (
          <button
            onClick={() => onOpenNewBook(selectedDarja)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#14532D] hover:bg-[#104224] text-white text-xs sm:text-sm font-medium whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            نئی کتاب شامل کریں
          </button>
        )}
      </div>

      {/* TAB 1: BOOKS & PDF UPLOAD */}
      {tab === 'books' && (
        <div className="space-y-6">
          {/* Darja Selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
            {DARJAAT.map((d) => {
              const count = books.filter((b) => b.darjaId === d.id).length;
              const ready = books.filter(
                (b) => b.darjaId === d.id && b.sourceType !== 'none',
              ).length;
              return (
                <button
                  key={d.id}
                  onClick={() => setSelectedDarja(d.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs whitespace-nowrap shrink-0 border transition-colors ${
                    selectedDarja === d.id
                      ? 'bg-[#14532D] text-white border-[#14532D] font-semibold'
                      : 'border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] hover:border-[#14532D]'
                  }`}
                >
                  {d.title}{' '}
                  <span className="tabular-nums opacity-75">
                    ({ready}/{count})
                  </span>
                </button>
              );
            })}
            <button
              onClick={() => setSelectedDarja('mufeed')}
              className={`px-3.5 py-2 rounded-lg text-xs whitespace-nowrap shrink-0 border transition-colors ${
                selectedDarja === 'mufeed'
                  ? 'bg-[#14532D] text-white border-[#14532D] font-semibold'
                  : 'border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] hover:border-[#14532D]'
              }`}
            >
              مفید کتب
            </button>
          </div>

          {/* Book Management Rows */}
          <div className="rounded-2xl border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] divide-y divide-[#E3DBD0] dark:divide-[#2E2924] overflow-hidden">
            {filteredBooks.length === 0 ? (
              <div className="p-10 text-center text-sm text-[#5F574E] dark:text-[#A3998E]">
                اس درجے میں ابھی کوئی کتاب موجود نہیں۔ اوپر «نئی کتاب شامل کریں» سے شروع کریں۔
              </div>
            ) : (
              filteredBooks.map((book) => {
                const hasPdf = book.sourceType !== 'none';
                const isUploading = uploadingId === book.id;
                return (
                  <div
                    key={book.id}
                    className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#FAF7F1] dark:hover:bg-[#221E1A] transition-colors"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <h3 className="font-heading-clear text-base text-[#1C1917] dark:text-[#F2EDE4]">
                          {book.title}
                        </h3>
                        {hasPdf ? (
                          <span className="inline-flex items-center gap-1 text-xs text-[#14532D] dark:text-[#86EFAC] font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {book.sourceType === 'indexeddb'
                              ? `آف لائن PDF ${formatFileSize(book.fileSize)}`
                              : 'بیرونی لنک منسلک'}
                          </span>
                        ) : (
                          <span className="text-xs text-[#8C6239] dark:text-[#D4B087]">
                            PDF باقی ہے
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#5F574E] dark:text-[#A3998E]">
                        {book.author} · {book.subject} · {book.kind} ·{' '}
                        <span
                          className={
                            book.accessTier === 'subscription'
                              ? 'text-[#8C6239] dark:text-[#D4B087] font-medium'
                              : 'text-[#14532D] dark:text-[#86EFAC]'
                          }
                        >
                          {book.accessTier === 'subscription' ? 'سبسکرپشن' : 'مفت'}
                        </span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <input
                        ref={(el) => {
                          quickFileRefs.current[book.id] = el;
                        }}
                        type="file"
                        accept="application/pdf,.pdf"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          e.target.value = '';
                          if (!file) return;
                          setUploadingId(book.id);
                          try {
                            await onQuickUploadPdf(book.id, file);
                          } finally {
                            setUploadingId(null);
                          }
                        }}
                      />

                      <button
                        onClick={() => quickFileRefs.current[book.id]?.click()}
                        disabled={isUploading}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                          hasPdf
                            ? 'border border-[#E3DBD0] dark:border-[#2E2924] hover:border-[#14532D]'
                            : 'bg-[#14532D] text-white hover:bg-[#104224]'
                        }`}
                      >
                        <FileUp className="w-3.5 h-3.5" />
                        {isUploading
                          ? 'اپلوڈ ہو رہا ہے...'
                          : hasPdf
                            ? 'PDF تبدیل کریں'
                            : 'PDF اپلوڈ کریں'}
                      </button>

                      <button
                        onClick={() => onEditBook(book)}
                        className="px-3 py-1.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] text-xs hover:border-[#14532D] whitespace-nowrap"
                      >
                        لنک / ترمیم
                      </button>

                      {hasPdf && (
                        <button
                          onClick={() => onPreviewBook(book)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] text-xs hover:border-[#14532D] whitespace-nowrap"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          پڑھیں
                        </button>
                      )}

                      <button
                        onClick={() => onDeleteBook(book)}
                        className="p-1.5 rounded-lg text-[#5F574E] hover:text-red-700 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
                        aria-label="حذف کریں"
                        title="حذف کریں"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 2: INQUIRIES */}
      {tab === 'inquiries' && (
        <div className="space-y-4">
          {inquiries.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E3DBD0] dark:border-[#2E2924] p-12 text-center text-sm text-[#5F574E] dark:text-[#A3998E]">
              ابھی کوئی رابطہ پیغام موصول نہیں ہوا۔
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] divide-y divide-[#E3DBD0] dark:divide-[#2E2924]">
              {inquiries.map((inq) => (
                <div key={inq.id} className="p-5 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="font-semibold text-sm">{inq.name}</p>
                    <p className="text-xs text-[#5F574E] dark:text-[#A3998E]">
                      {inq.topic} · {inq.contact}
                    </p>
                    <p className="text-sm leading-relaxed pt-1">{inq.message}</p>
                  </div>
                  <button
                    onClick={() => onDeleteInquiry(inq.id)}
                    className="p-2 text-[#5F574E] hover:text-red-700 dark:hover:text-red-400"
                    aria-label="حذف کریں"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: SETTINGS & PROFILE */}
      {tab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSaveProfile({ ...profileDraft, updatedAt: Date.now() });
              setProfileSaved(true);
              setTimeout(() => setProfileSaved(false), 3000);
            }}
            className="lg:col-span-7 rounded-2xl border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] p-6 space-y-4"
          >
            <h2 className="font-heading-clear text-lg">بانی کا تعارف اپڈیٹ کریں</h2>
            {profileSaved && (
              <p className="text-xs text-[#14532D] dark:text-[#86EFAC]">
                تعارف کامیابی سے محفوظ ہو گیا۔
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs mb-1">نام</label>
                <input
                  value={profileDraft.name}
                  onChange={(e) => setProfileDraft({ ...profileDraft, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm"
                />
              </div>
              <div>
                <label className="block text-xs mb-1">عہدہ</label>
                <input
                  value={profileDraft.role}
                  onChange={(e) => setProfileDraft({ ...profileDraft, role: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm"
                />
              </div>
              <div>
                <label className="block text-xs mb-1">مدرسہ / ادارہ</label>
                <input
                  value={profileDraft.madrasa}
                  onChange={(e) => setProfileDraft({ ...profileDraft, madrasa: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm"
                />
              </div>
              <div>
                <label className="block text-xs mb-1">شہر</label>
                <input
                  value={profileDraft.city}
                  onChange={(e) => setProfileDraft({ ...profileDraft, city: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm"
                />
              </div>
              <div>
                <label className="block text-xs mb-1">ای میل</label>
                <input
                  dir="ltr"
                  value={profileDraft.email}
                  onChange={(e) => setProfileDraft({ ...profileDraft, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm text-left"
                />
              </div>
              <div>
                <label className="block text-xs mb-1">واٹس ایپ</label>
                <input
                  dir="ltr"
                  value={profileDraft.phone}
                  onChange={(e) => setProfileDraft({ ...profileDraft, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm text-left"
                />
              </div>
              <div>
                <label className="block text-xs mb-1">دوسرا رابطہ نمبر</label>
                <input
                  dir="ltr"
                  value={profileDraft.secondaryPhone || ''}
                  onChange={(e) => setProfileDraft({ ...profileDraft, secondaryPhone: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm text-left"
                />
              </div>
              <div>
                <label className="block text-xs mb-1">انسٹاگرام</label>
                <input
                  dir="ltr"
                  value={profileDraft.instagram || ''}
                  onChange={(e) => setProfileDraft({ ...profileDraft, instagram: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm text-left"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs mb-1">پورٹ فولیو لنک</label>
                <input
                  dir="ltr"
                  type="url"
                  value={profileDraft.portfolioUrl || ''}
                  onChange={(e) => setProfileDraft({ ...profileDraft, portfolioUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm text-left"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs mb-1">تعارف</label>
              <textarea
                rows={3}
                value={profileDraft.bio}
                onChange={(e) => setProfileDraft({ ...profileDraft, bio: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm leading-relaxed"
              />
            </div>
            <div>
              <label className="block text-xs mb-1">مشن</label>
              <textarea
                rows={2}
                value={profileDraft.mission}
                onChange={(e) => setProfileDraft({ ...profileDraft, mission: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm leading-relaxed"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-[#14532D] text-white text-sm font-medium hover:bg-[#104224]"
            >
              تعارف محفوظ کریں
            </button>
          </form>

          <div className="lg:col-span-5 space-y-6">
            {/* Future Subscription Settings */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSaveSubscription({
                  enabled: subDraft.enabled,
                  monthlyPricePkr: subDraft.monthlyPricePkr.trim(),
                  contactNote: subDraft.contactNote.trim(),
                });
                setSubSaved(true);
                setTimeout(() => setSubSaved(false), 3000);
              }}
              className="rounded-2xl border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] p-6 space-y-4"
            >
              <div className="space-y-1">
                <h2 className="font-heading-clear text-lg">سبسکرپشن سیٹنگز (مستقبل کے لیے)</h2>
                <p className="text-xs text-[#5F574E] dark:text-[#B8AEA2] leading-relaxed">
                  ابھی یہ آپشن بند ہے۔ جب مستقبل میں ادائیگی کا نظام لگانا ہو تو یہاں سے فعال کر کے «سبسکرپشن» نشان زدہ کتابوں پر لاگو کیا جا سکتا ہے۔
                </p>
              </div>

              <label className="flex items-center justify-between gap-3 p-3 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-[#FBF9F5] dark:bg-[#141210] cursor-pointer">
                <span className="text-xs font-medium">
                  {subDraft.enabled
                    ? 'سبسکرپشن موڈ فعال ہے'
                    : 'سبسکرپشن بند (تمام کتب مفت ہیں)'}
                </span>
                <input
                  type="checkbox"
                  checked={subDraft.enabled}
                  onChange={(e) => setSubDraft({ ...subDraft, enabled: e.target.checked })}
                  className="w-4 h-4 accent-[#14532D] shrink-0"
                />
              </label>

              <div>
                <label className="block text-xs mb-1">ماہانہ فیس (اختیاری — بعد کے لیے)</label>
                <input
                  value={subDraft.monthlyPricePkr}
                  onChange={(e) => setSubDraft({ ...subDraft, monthlyPricePkr: e.target.value })}
                  placeholder="مثال: ماہانہ 200 روپے"
                  className="w-full px-3 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm"
                />
              </div>

              <div>
                <label className="block text-xs mb-1">رسائی کے لیے رابطہ پیغام</label>
                <textarea
                  rows={2}
                  value={subDraft.contactNote}
                  onChange={(e) => setSubDraft({ ...subDraft, contactNote: e.target.value })}
                  placeholder="رسائی کے لیے واٹس ایپ پر رابطہ کریں۔"
                  className="w-full px-3 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm leading-relaxed"
                />
              </div>

              {subSaved && (
                <p className="text-xs text-[#14532D] dark:text-[#86EFAC]">
                  سبسکرپشن سیٹنگز محفوظ ہو گئیں۔
                </p>
              )}

              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-medium hover:bg-[#104224]"
              >
                سیٹنگز محفوظ کریں
              </button>
            </form>

            {/* PIN Change */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (newPin.trim().length < 4) return;
                onChangePin(newPin.trim());
                setNewPin('');
                setPinSaved(true);
                setTimeout(() => setPinSaved(false), 3000);
              }}
              className="rounded-2xl border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] p-6 space-y-3"
            >
              <h2 className="font-heading-clear text-lg">پورٹل پاس ورڈ تبدیل کریں</h2>
              <input
                type="password"
                dir="ltr"
                autoComplete="new-password"
                minLength={4}
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                placeholder="نیا پاس ورڈ درج کریں"
                className="w-full px-3 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm text-left"
              />
              {pinSaved && (
                <p className="text-xs text-[#14532D] dark:text-[#86EFAC]">
                  نیا پاس ورڈ محفوظ ہو گیا۔
                </p>
              )}
              <button
                type="submit"
                className="px-4 py-2 rounded-lg border border-[#14532D] text-[#14532D] dark:text-[#86EFAC] text-xs font-medium hover:bg-[#14532D]/5"
              >
                پاس ورڈ تبدیل کریں
              </button>
            </form>

            {/* Backup & Restore */}
            <div className="rounded-2xl border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] p-6 space-y-3">
              <h2 className="font-heading-clear text-lg">فہرست کا بیک اپ</h2>
              <p className="text-xs text-[#5F574E] dark:text-[#B8AEA2] leading-relaxed">
                اپنی تمام کتابوں اور لنکس کی فہرست JSON فائل کے طور پر محفوظ یا بحال کریں۔
              </p>
              <input
                ref={importInputRef}
                type="file"
                accept="application/json,.json"
                onChange={onImportCatalog}
                className="hidden"
              />
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={onExportCatalog}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#14532D] text-white text-xs font-medium"
                >
                  <Download className="w-3.5 h-3.5" />
                  بیک اپ ڈاؤن لوڈ
                </button>
                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] text-xs"
                >
                  <Upload className="w-3.5 h-3.5" />
                  بیک اپ بحال کریں
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
