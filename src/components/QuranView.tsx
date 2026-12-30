import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  ChevronRight,
  Search,
  Type,
} from 'lucide-react';
import { QURAN_IMAGE } from '../data/curriculum';
import { fetchSurahAyahs, QURAN_SURAHS, QUICK_SURAH_NUMBERS } from '../data/quran';
import type { QuranAyah, QuranBookmark, QuranSurahMeta } from '../types';

interface QuranViewProps {
  bookmark: QuranBookmark | null;
  onSaveBookmark: (bm: QuranBookmark) => void;
  initialSurah?: number | null;
}

export function QuranView({ bookmark, onSaveBookmark, initialSurah }: QuranViewProps) {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'مکی' | 'مدنی'>('all');
  const [activeSurah, setActiveSurah] = useState<QuranSurahMeta | null>(() => {
    if (initialSurah) {
      return QURAN_SURAHS.find((s) => s.number === initialSurah) ?? null;
    }
    return null;
  });

  const [ayahs, setAyahs] = useState<QuranAyah[]>([]);
  const [loading, setLoading] = useState(false);
  const [offlineNote, setOfflineNote] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showTranslation, setShowTranslation] = useState(true);
  const [fontSize, setFontSize] = useState(28);
  const [readerTone, setReaderTone] = useState<'paper' | 'sepia' | 'night'>('paper');

  useEffect(() => {
    if (initialSurah) {
      const match = QURAN_SURAHS.find((s) => s.number === initialSurah);
      if (match) setActiveSurah(match);
    }
  }, [initialSurah]);

  useEffect(() => {
    if (!activeSurah) return;
    let cancelled = false;
    setLoading(true);
    setErrorMsg(null);
    setOfflineNote(false);

    fetchSurahAyahs(activeSurah.number)
      .then(({ ayahs: loaded, offline }) => {
        if (cancelled) return;
        setAyahs(loaded);
        setOfflineNote(offline);
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setErrorMsg(err.message || 'سورت لوڈ نہیں ہو سکی۔');
        setAyahs([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeSurah]);

  const filteredSurahs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return QURAN_SURAHS.filter((s) => {
      if (filterType !== 'all' && s.revelation !== filterType) return false;
      if (!q) return true;
      return (
        s.name.includes(q) ||
        s.urduName.includes(q) ||
        String(s.number) === q
      );
    });
  }, [filterType, query]);

  const quickSurahs = useMemo(
    () =>
      QUICK_SURAH_NUMBERS.map((n) => QURAN_SURAHS.find((s) => s.number === n)).filter(
        Boolean,
      ) as QuranSurahMeta[],
    [],
  );

  // Reading View for Selected Surah
  if (activeSurah) {
    const canvasTone =
      readerTone === 'night'
        ? 'bg-[#12100E] text-[#F2EDE4] border-[#2E2924]'
        : readerTone === 'sepia'
          ? 'bg-[#F3EBD8] text-[#292117] border-[#E0D4BC]'
          : 'bg-white dark:bg-[#1C1916] text-[#1C1917] dark:text-[#F2EDE4] border-[#E3DBD0] dark:border-[#2E2924]';

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <button
            onClick={() => setActiveSurah(null)}
            className="inline-flex items-center gap-1.5 text-sm text-[#14532D] dark:text-[#86EFAC] hover:underline whitespace-nowrap"
          >
            <ChevronRight className="w-4 h-4" />
            تمام سورتوں کی فہرست
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F3EEE5] dark:bg-[#231F1B] text-xs">
              {([
                ['paper', 'کاغذ'],
                ['sepia', 'گرم ورق'],
                ['night', 'شب'],
              ] as const).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setReaderTone(key)}
                  className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap ${
                    readerTone === key
                      ? 'bg-white dark:bg-[#332D27] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm font-medium'
                      : 'text-[#5F574E] dark:text-[#B8AEA2]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowTranslation((v) => !v)}
              className={`px-3 py-1.5 rounded-lg border text-xs transition-colors whitespace-nowrap ${
                showTranslation
                  ? 'bg-[#14532D] text-white border-[#14532D]'
                  : 'border-[#E3DBD0] dark:border-[#2E2924] text-[#1C1917] dark:text-[#F2EDE4]'
              }`}
            >
              {showTranslation ? 'ترجمہ: آن' : 'ترجمہ: آف'}
            </button>

            <div className="flex items-center gap-1 border border-[#E3DBD0] dark:border-[#2E2924] rounded-lg px-2 py-1 text-xs">
              <Type className="w-3.5 h-3.5 opacity-60" />
              <button
                onClick={() => setFontSize((s) => Math.max(20, s - 3))}
                className="px-1.5 hover:text-[#14532D]"
                aria-label="فونٹ چھوٹا"
              >
                -
              </button>
              <span className="tabular-nums w-6 text-center">{fontSize}</span>
              <button
                onClick={() => setFontSize((s) => Math.min(44, s + 3))}
                className="px-1.5 hover:text-[#14532D]"
                aria-label="فونٹ بڑا"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <article className={`rounded-2xl border p-6 sm:p-10 transition-colors ${canvasTone}`}>
          <div className="text-center pb-6 mb-6 border-b border-current/10">
            <p className="text-xs opacity-65 tabular-nums">
              سورت نمبر {activeSurah.number} · {activeSurah.revelation} · {activeSurah.ayahs} آیات · پارہ {activeSurah.juzStart}
            </p>
            <h1 className="font-quran text-4xl sm:text-5xl mt-3">{activeSurah.name}</h1>
            <p className="font-display text-lg opacity-80 mt-1">{activeSurah.urduName}</p>
            {activeSurah.number !== 1 && activeSurah.number !== 9 && (
              <p className="font-quran text-2xl sm:text-3xl mt-6 opacity-90">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
            )}
          </div>

          {offlineNote && (
            <p className="text-xs text-center opacity-70 mb-6">
              آف لائن محفوظ شدہ متن دکھایا جا رہا ہے۔
            </p>
          )}

          {loading ? (
            <div className="py-20 text-center space-y-3">
              <div className="w-8 h-8 border-2 border-[#14532D]/25 border-t-[#14532D] rounded-full animate-spin mx-auto" />
              <p className="text-sm opacity-70">تلاوت کے لیے آیات لوڈ کی جا رہی ہیں...</p>
            </div>
          ) : errorMsg ? (
            <div className="py-16 text-center space-y-4">
              <p className="text-sm text-red-700 dark:text-red-400">{errorMsg}</p>
              <p className="text-xs opacity-70">
                آف لائن تلاوت کے لیے سورۃ الفاتحہ، العصر، الکوثر، الاخلاص، الفلق اور الناس ہمیشہ دستیاب ہیں۔
              </p>
              <button
                onClick={() => setActiveSurah(QURAN_SURAHS[0])}
                className="px-4 py-2 rounded-lg bg-[#14532D] text-white text-sm"
              >
                سورۃ الفاتحہ کھولیں
              </button>
            </div>
          ) : (
            <div className="divide-y divide-current/10">
              {ayahs.map((ayah) => {
                const isMarked =
                  bookmark?.surahNumber === activeSurah.number &&
                  bookmark?.ayahNumber === ayah.numberInSurah;
                return (
                  <div key={ayah.numberInSurah} className="py-6 first:pt-2">
                    <div className="flex items-start justify-between gap-4">
                      <p
                        className="font-quran flex-1 text-right leading-[2.4]"
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {ayah.arabic}
                        <span className="inline-flex items-center justify-center mr-3 text-sm tabular-nums opacity-65">
                          ﴿{ayah.numberInSurah}﴾
                        </span>
                      </p>
                      <button
                        onClick={() =>
                          onSaveBookmark({
                            surahNumber: activeSurah.number,
                            ayahNumber: ayah.numberInSurah,
                            surahName: activeSurah.urduName,
                            updatedAt: Date.now(),
                          })
                        }
                        title="یہاں نشان محفوظ کریں"
                        aria-label="آیت بک مارک کریں"
                        className={`p-2 rounded-lg shrink-0 transition-colors ${
                          isMarked
                            ? 'text-[#14532D] dark:text-[#86EFAC] bg-[#14532D]/10'
                            : 'opacity-45 hover:opacity-100 hover:bg-current/5'
                        }`}
                      >
                        {isMarked ? (
                          <BookmarkCheck className="w-4 h-4" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {showTranslation && ayah.urdu && (
                      <p className="mt-3 text-sm sm:text-base opacity-80 leading-[2.0] text-right">
                        {ayah.urdu}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Previous / Next Surah */}
          <div className="mt-8 pt-6 border-t border-current/10 flex items-center justify-between gap-4 text-sm">
            <button
              onClick={() => {
                if (activeSurah.number > 1) {
                  setActiveSurah(QURAN_SURAHS[activeSurah.number - 2]);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              disabled={activeSurah.number <= 1}
              className="hover:text-[#14532D] disabled:opacity-35 transition-colors"
            >
              پچھلی سورت
            </button>
            <span className="text-xs opacity-60 tabular-nums">
              {activeSurah.number} / 114
            </span>
            <button
              onClick={() => {
                if (activeSurah.number < 114) {
                  setActiveSurah(QURAN_SURAHS[activeSurah.number]);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              disabled={activeSurah.number >= 114}
              className="hover:text-[#14532D] disabled:opacity-35 transition-colors"
            >
              اگلی سورت
            </button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Banner */}
      <section className="relative rounded-2xl overflow-hidden min-h-[260px] flex items-end border border-[#C8A45D]/40 shadow-md">
        <img
          src={QURAN_IMAGE}
          alt="قرآن مجید رحل پر"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E14]/92 via-[#0D1E14]/50 to-[#0D1E14]/20" />
        <div className="pointer-events-none absolute inset-3 border border-[#C8A45D]/30 rounded-xl" />
        <div className="relative z-10 p-7 sm:p-10 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-xs text-[#E6D1A1] tracking-wide">
              القرآن الکریم · اردو ترجمہ
            </p>
            <h1 className="font-quran text-4xl sm:text-5xl text-white mt-1">
              القرآن الکریم
            </h1>
          </div>
          {bookmark && (
            <button
              onClick={() => {
                const s = QURAN_SURAHS.find((x) => x.number === bookmark.surahNumber);
                if (s) setActiveSurah(s);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C8A45D] text-[#112419] text-sm font-bold hover:bg-[#D4B36F] transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-4 h-4" />
              جاری رکھیں: {bookmark.surahName}
            </button>
          )}
        </div>
      </section>

      {/* Quick Access Surahs */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-[#5F574E] dark:text-[#B8AEA2]">
          معمول کی سورتیں
        </h2>
        <div className="flex flex-wrap gap-2">
          {quickSurahs.map((s) => (
            <button
              key={s.number}
              onClick={() => setActiveSurah(s)}
              className="px-4 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] hover:border-[#14532D] text-sm transition-colors whitespace-nowrap"
            >
              {s.urduName}
            </button>
          ))}
        </div>
      </section>

      {/* Search & Filter */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#5F574E] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="سورت کا نام یا نمبر تلاش کریں..."
              className="w-full pr-10 pl-4 py-2.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]/25"
            />
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F3EEE5] dark:bg-[#231F1B] text-xs w-fit">
            {([
              ['all', 'تمام 114'],
              ['مکی', 'مکی'],
              ['مدنی', 'مدنی'],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setFilterType(key)}
                className={`px-3.5 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                  filterType === key
                    ? 'bg-white dark:bg-[#332D27] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm font-medium'
                    : 'text-[#5F574E] dark:text-[#B8AEA2]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Hairline Surah Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-r border-[#E3DBD0] dark:border-[#2E2924] rounded-xl overflow-hidden bg-white dark:bg-[#1C1916]">
          {filteredSurahs.map((surah) => {
            const isBookmarked = bookmark?.surahNumber === surah.number;
            return (
              <button
                key={surah.number}
                onClick={() => setActiveSurah(surah)}
                className="flex items-center justify-between gap-4 p-4 text-right border-b border-l border-[#E3DBD0] dark:border-[#2E2924] hover:bg-[#F7F3EC] dark:hover:bg-[#24201C] transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-9 h-9 rounded-lg bg-[#F3EEE5] dark:bg-[#28231E] text-[#14532D] dark:text-[#86EFAC] text-xs font-semibold tabular-nums flex items-center justify-center shrink-0">
                    {surah.number}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm truncate">{surah.urduName}</span>
                      {isBookmarked && (
                        <BookmarkCheck className="w-3.5 h-3.5 text-[#14532D] dark:text-[#86EFAC] shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-[#5F574E] dark:text-[#A3998E] mt-0.5 tabular-nums">
                      {surah.revelation} · {surah.ayahs} آیات · پارہ {surah.juzStart}
                    </p>
                  </div>
                </div>
                <span className="font-quran text-xl text-[#8C6239] dark:text-[#D4B087] shrink-0">
                  {surah.name}
                </span>
              </button>
            );
          })}
        </div>

        {filteredSurahs.length === 0 && (
          <p className="text-center text-sm text-[#5F574E] py-12">
            اس تلاش سے کوئی سورت نہیں ملی۔
          </p>
        )}
      </section>
    </div>
  );
}
