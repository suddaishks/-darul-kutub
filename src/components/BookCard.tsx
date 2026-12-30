import React from 'react';
import { BookOpen, CheckCircle2, Clock, Lock } from 'lucide-react';
import { DARJAAT } from '../data/curriculum';
import type { BookItem, ReadingProgress } from '../types';

const SPINE_STYLES: Record<BookItem['coverTone'], string> = {
  forest: 'bg-[#123A25] text-[#F5EFE2] border-[#0C2919]',
  bronze: 'bg-[#5A3E24] text-[#F8F3E8] border-[#3F2A17]',
  charcoal: 'bg-[#22201E] text-[#F2EDE4] border-[#151311]',
  umber: 'bg-[#462925] text-[#F6ECE9] border-[#2E1A17]',
};

interface BookCardProps {
  book: BookItem;
  progress?: ReadingProgress;
  subscriptionEnabled?: boolean;
  onOpen: (book: BookItem) => void;
  showDarjaLabel?: boolean;
}

export function BookCard({
  book,
  progress,
  subscriptionEnabled = false,
  onOpen,
  showDarjaLabel = false,
}: BookCardProps) {
  const hasPdf = book.sourceType !== 'none';
  const isLocked = subscriptionEnabled && book.accessTier === 'subscription';
  const darja = DARJAAT.find((d) => d.id === book.darjaId);
  const darjaLabel = darja ? darja.title : 'مفید کتب';
  const pct =
    progress && progress.totalPages > 0
      ? Math.min(100, Math.round((progress.lastPage / progress.totalPages) * 100))
      : 0;

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-[#DFD6C7] dark:border-[#2E2924] bg-white dark:bg-[#1B1815] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8A45D] hover:shadow-lg">
      <button
        onClick={() => onOpen(book)}
        className="w-full text-right flex-1 flex flex-col"
      >
        {/* Luxury Leather-Bound Book Cover Design */}
        <div
          className={`relative w-full h-48 p-5 flex flex-col justify-between border-b book-cover-sheen ${SPINE_STYLES[book.coverTone]}`}
        >
          {/* Right-side gold-tooled binding spine (authentic RTL volume) */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-black/45 via-[#C8A45D]/20 to-transparent border-l border-[#C8A45D]/30" />

          {/* Embossed double gold frame */}
          <div className="pointer-events-none absolute inset-2.5 right-4 border border-[#C8A45D]/40 rounded-[2px]" />
          <div className="pointer-events-none absolute inset-3.5 right-5 border border-[#C8A45D]/18 rounded-[1px]" />

          {/* Top tiny ornament row */}
          <div className="relative pr-2 flex items-center justify-between text-[10px] text-[#E6D1A1]/90 tracking-wide">
            <span>{book.subject}</span>
            <span>{book.kind}</span>
          </div>

          {/* Center gold geometric Rub el Hizb crest */}
          <div className="relative pr-2 flex flex-col items-center text-center gap-2 my-auto py-1">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#C8A45D] opacity-85"
              aria-hidden="true"
            >
              <rect
                x="5"
                y="5"
                width="14"
                height="14"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <rect
                x="5"
                y="5"
                width="14"
                height="14"
                transform="rotate(45 12 12)"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <circle cx="12" cy="12" r="1.5" fill="currentColor" />
            </svg>
            <h3 className="font-heading-clear text-[17px] leading-[1.5] line-clamp-2 text-[#FAF4E8] px-1">
              {book.title}
            </h3>
          </div>

          {/* Bottom hairline rule */}
          <div className="relative pr-2 flex items-center justify-center gap-2">
            <span className="h-px w-8 bg-[#C8A45D]/45" />
            <span className="text-[10px] text-[#E6D1A1]/75">دارالکتب</span>
            <span className="h-px w-8 bg-[#C8A45D]/45" />
          </div>
        </div>

        {/* Clean Minimal Body */}
        <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F2EDE4] line-clamp-1">
              {book.author}
            </p>
            <p className="text-xs text-[#6B6156] dark:text-[#A3998E] tabular-nums">
              {showDarjaLabel ? `${darjaLabel} · ` : ''}
              {book.pages ? `${book.pages} صفحات` : book.subject}
            </p>
          </div>

          {progress && (progress.lastPage > 1 || progress.completed) && (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] text-[#5F574E] dark:text-[#B8AEA2]">
                <span className="tabular-nums">
                  {progress.completed ? (
                    <span className="inline-flex items-center gap-1 text-[#123A25] dark:text-[#86EFAC]">
                      <CheckCircle2 className="w-3 h-3" />
                      مکمل
                    </span>
                  ) : (
                    `صفحہ ${progress.lastPage}`
                  )}
                </span>
                {pct > 0 && <span className="tabular-nums">{pct}%</span>}
              </div>
              {pct > 0 && (
                <div className="h-1 w-full bg-[#EFE9DF] dark:bg-[#2E2924] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C8A45D]"
                    style={{ width: `${progress.completed ? 100 : pct}%` }}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </button>

      {/* Clean Footer: Direct In-App Read Only (No Download) */}
      <div className="px-4 py-3 border-t border-[#EFE8DC] dark:border-[#28231E] flex items-center justify-between">
        <button
          onClick={() => onOpen(book)}
          className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
            isLocked
              ? 'text-[#8C6239] dark:text-[#C8A45D]'
              : hasPdf
                ? 'text-[#123A25] dark:text-[#86EFAC] hover:text-[#8C6239]'
                : 'text-[#8C6239] dark:text-[#D4B087]'
          }`}
        >
          {isLocked ? (
            <>
              <Lock className="w-3.5 h-3.5" />
              سبسکرپشن
            </>
          ) : hasPdf ? (
            <>
              <BookOpen className="w-3.5 h-3.5" />
              {progress && progress.lastPage > 1 ? 'مطالعہ جاری رکھیں' : 'یہیں پڑھیں'}
            </>
          ) : (
            <>
              <Clock className="w-3.5 h-3.5" />
              جلد دستیاب
            </>
          )}
        </button>
        <span className="text-[11px] text-[#6B6156] dark:text-[#A3998E]">
          {isLocked ? 'ممبرز' : 'مفت'}
        </span>
      </div>
    </article>
  );
}
