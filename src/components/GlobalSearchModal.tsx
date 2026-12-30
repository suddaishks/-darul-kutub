import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, GraduationCap, Search, X } from 'lucide-react';
import { DARJAAT } from '../data/curriculum';
import { QURAN_SURAHS } from '../data/quran';
import type { BookItem, DarjaId } from '../types';

interface GlobalSearchModalProps {
  books: BookItem[];
  onClose: () => void;
  onSelectBook: (book: BookItem) => void;
  onSelectDarja: (darjaId: Exclude<DarjaId, 'mufeed'>) => void;
  onSelectSurah: (surahNumber: number) => void;
}

export function GlobalSearchModal({
  books,
  onClose,
  onSelectBook,
  onSelectDarja,
  onSelectSurah,
}: GlobalSearchModalProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const q = query.trim().toLowerCase();

  const matchedDarjaat = useMemo(() => {
    if (!q) return DARJAAT.slice(0, 4);
    return DARJAAT.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.wifaqName.toLowerCase().includes(q) ||
        d.subtitle.toLowerCase().includes(q),
    );
  }, [q]);

  const matchedBooks = useMemo(() => {
    if (!q) return books.slice(0, 6);
    return books
      .filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.subject.toLowerCase().includes(q) ||
          b.kind.toLowerCase().includes(q) ||
          (b.description ?? '').toLowerCase().includes(q),
      )
      .slice(0, 12);
  }, [books, q]);

  const matchedSurahs = useMemo(() => {
    if (!q) return QURAN_SURAHS.filter((s) => [1, 36, 55, 67].includes(s.number));
    return QURAN_SURAHS.filter(
      (s) =>
        s.name.includes(q) ||
        s.urduName.includes(q) ||
        String(s.number) === q,
    ).slice(0, 6);
  }, [q]);

  const nothingFound =
    q.length > 0 &&
    matchedBooks.length === 0 &&
    matchedDarjaat.length === 0 &&
    matchedSurahs.length === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 pt-[10vh] px-4 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="تلاش"
    >
      <div className="w-full max-w-2xl rounded-2xl border border-[#E3DBD0] dark:border-[#2E2924] bg-[#FBF9F5] dark:bg-[#1C1916] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E3DBD0] dark:border-[#2E2924]">
          <Search className="w-5 h-5 text-[#14532D] dark:text-[#86EFAC] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="کتاب، مصنف، درجہ یا قرآن کی سورت تلاش کریں..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#1C1917] dark:text-[#F2EDE4] focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-[#5F574E] hover:text-[#1C1917] dark:hover:text-white"
            >
              صاف کریں
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="بند کریں"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {matchedBooks.length > 0 && (
            <section className="space-y-1.5">
              <h3 className="text-xs font-medium text-[#5F574E] dark:text-[#A3998E] px-2">
                {q ? `کتب (${matchedBooks.length})` : 'نمایاں درسی کتب'}
              </h3>
              {matchedBooks.map((book) => {
                const darja = DARJAAT.find((d) => d.id === book.darjaId);
                return (
                  <button
                    key={book.id}
                    onClick={() => {
                      onSelectBook(book);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg hover:bg-[#F3EEE5] dark:hover:bg-[#26211D] text-right transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <BookOpen className="w-4 h-4 text-[#14532D] dark:text-[#86EFAC] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{book.title}</p>
                        <p className="text-xs text-[#5F574E] dark:text-[#A3998E] truncate">
                          {darja ? darja.title : 'مفید کتب'} · {book.author} · {book.subject}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] text-[#8C6239] dark:text-[#D4B087] shrink-0">
                      {book.sourceType !== 'none' ? 'پڑھیں' : 'جلد دستیاب'}
                    </span>
                  </button>
                );
              })}
            </section>
          )}

          {matchedDarjaat.length > 0 && (
            <section className="space-y-1.5">
              <h3 className="text-xs font-medium text-[#5F574E] dark:text-[#A3998E] px-2">
                درجات
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {matchedDarjaat.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => {
                      onSelectDarja(d.id);
                      onClose();
                    }}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-[#F3EEE5] dark:hover:bg-[#26211D] text-right transition-colors"
                  >
                    <GraduationCap className="w-4 h-4 text-[#8C6239] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{d.title}</p>
                      <p className="text-[11px] text-[#5F574E] dark:text-[#A3998E]">
                        {d.wifaqName}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {matchedSurahs.length > 0 && (
            <section className="space-y-1.5">
              <h3 className="text-xs font-medium text-[#5F574E] dark:text-[#A3998E] px-2">
                قرآن مجید کی سورتیں
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {matchedSurahs.map((s) => (
                  <button
                    key={s.number}
                    onClick={() => {
                      onSelectSurah(s.number);
                      onClose();
                    }}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg hover:bg-[#F3EEE5] dark:hover:bg-[#26211D] text-right transition-colors"
                  >
                    <span className="text-xs font-medium truncate">{s.urduName}</span>
                    <span className="font-quran text-sm text-[#8C6239] shrink-0">{s.name}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {nothingFound && (
            <div className="py-12 text-center">
              <p className="text-sm text-[#5F574E] dark:text-[#A3998E]">
                «{query}» کے نام سے کوئی کتاب، درجہ یا سورت نہیں ملی۔
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
