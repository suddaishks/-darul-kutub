import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Link2,
  Lock,
  NotebookPen,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';
import type { BookItem, ReadingProgress, SubscriptionSettings } from '../types';
import { formatFileSize, getPdfBlob } from '../lib/storage';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

type ReaderTone = 'light' | 'sepia' | 'dark';

interface PdfReaderModalProps {
  book: BookItem;
  progress: ReadingProgress | undefined;
  isAdmin?: boolean;
  subscription?: SubscriptionSettings;
  onClose: () => void;
  onUpdateProgress: (bookId: string, patch: Partial<ReadingProgress>) => void;
  onAttachFile: (bookId: string, file: File) => Promise<void>;
  onAttachUrl: (bookId: string, url: string) => void;
}

export function PdfReaderModal({
  book,
  progress,
  isAdmin = false,
  subscription,
  onClose,
  onUpdateProgress,
  onAttachFile,
  onAttachUrl,
}: PdfReaderModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const renderTaskRef = useRef<{ cancel: () => void } | null>(null);

  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [totalPages, setTotalPages] = useState(progress?.totalPages || book.pages || 0);
  const [pageNum, setPageNum] = useState(progress?.lastPage || 1);
  const [pageInput, setPageInput] = useState(String(progress?.lastPage || 1));
  const [zoom, setZoom] = useState(1.15);
  const [tone, setTone] = useState<ReaderTone>('sepia');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [useIframeFallback, setUseIframeFallback] = useState(false);

  const [showNotes, setShowNotes] = useState(false);
  const [notesDraft, setNotesDraft] = useState(progress?.notes || '');
  const [urlDraft, setUrlDraft] = useState(book.pdfUrl || '');
  const [attaching, setAttaching] = useState(false);

  const isLockedForSubscription =
    !isAdmin &&
    Boolean(subscription?.enabled) &&
    book.accessTier === 'subscription';

  const bookmarks = progress?.bookmarks ?? [];
  const isCurrentBookmarked = bookmarks.includes(pageNum);
  const isCompleted = progress?.completed ?? false;

  useEffect(() => {
    setPageInput(String(pageNum));
  }, [pageNum]);

  useEffect(() => {
    setNotesDraft(progress?.notes || '');
  }, [book.id]);

  // Load PDF document from IndexedDB or URL
  useEffect(() => {
    let cancelled = false;
    let loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;

    async function load() {
      setPdfDoc(null);
      setErrorMsg(null);
      setUseIframeFallback(false);

      if (book.sourceType === 'none' || isLockedForSubscription) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        let sourceData: { data: ArrayBuffer } | { url: string };

        if (book.sourceType === 'indexeddb') {
          const blob = await getPdfBlob(book.id);
          if (!blob) {
            if (!cancelled) {
              setErrorMsg('اس براؤزر میں اس کتاب کی پی ڈی ایف فائل نہیں ملی۔ براہ کرم دوبارہ اپلوڈ کریں۔');
              setLoading(false);
            }
            return;
          }
          const buffer = await blob.arrayBuffer();
          sourceData = { data: buffer };
        } else if (book.sourceType === 'url' && book.pdfUrl) {
          sourceData = { url: book.pdfUrl };
        } else {
          setLoading(false);
          return;
        }

        loadingTask = pdfjsLib.getDocument(sourceData);
        const loadedDoc = await loadingTask.promise;
        if (cancelled) {
          await loadingTask.destroy();
          return;
        }

        setPdfDoc(loadedDoc);
        setTotalPages(loadedDoc.numPages);
        const targetPage = Math.min(Math.max(1, progress?.lastPage || 1), loadedDoc.numPages);
        setPageNum(targetPage);
        onUpdateProgress(book.id, { totalPages: loadedDoc.numPages, lastPage: targetPage });
      } catch {
        if (!cancelled) {
          if (book.sourceType === 'url' && book.pdfUrl) {
            setUseIframeFallback(true);
            setErrorMsg(null);
          } else {
            setErrorMsg('پی ڈی ایف کھولنے میں دشواری پیش آئی۔ براہ کرم درست پی ڈی ایف فائل منتخب کریں۔');
          }
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();

    return () => {
      cancelled = true;
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore
        }
      }
      if (loadingTask) {
        void loadingTask.destroy();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book.id, book.sourceType, book.pdfUrl, book.uploadedAt, isLockedForSubscription]);

  // Render active page onto canvas
  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;
    let cancelled = false;

    async function renderPage() {
      if (!pdfDoc || !canvasRef.current) return;
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore
        }
      }

      try {
        const page = await pdfDoc.getPage(pageNum);
        if (cancelled || !canvasRef.current) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: zoom });
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const renderContext = {
          canvas,
          canvasContext: ctx,
          viewport,
          transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
        };

        const task = page.render(renderContext);
        renderTaskRef.current = task;
        await task.promise;
      } catch (err) {
        if ((err as { name?: string })?.name !== 'RenderingCancelledException') {
          // silently ignore transient cancellation
        }
      }
    }

    void renderPage();
    return () => {
      cancelled = true;
    };
  }, [pdfDoc, pageNum, zoom]);

  const goToPage = useCallback(
    (next: number) => {
      const clamped = Math.min(Math.max(1, next), totalPages || 1);
      setPageNum(clamped);
      onUpdateProgress(book.id, { lastPage: clamped, totalPages: totalPages || undefined });
    },
    [book.id, onUpdateProgress, totalPages],
  );

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'Escape') {
        onClose();
      } else if (pdfDoc && e.key === 'ArrowLeft') {
        goToPage(pageNum + 1);
      } else if (pdfDoc && e.key === 'ArrowRight') {
        goToPage(pageNum - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goToPage, onClose, pageNum, pdfDoc]);

  const toggleBookmark = () => {
    const next = isCurrentBookmarked
      ? bookmarks.filter((p) => p !== pageNum)
      : [...bookmarks, pageNum].sort((a, b) => a - b);
    onUpdateProgress(book.id, { bookmarks: next });
  };

  const toggleCompleted = () => {
    onUpdateProgress(book.id, { completed: !isCompleted });
  };

  const handleSaveNotes = (value: string) => {
    setNotesDraft(value);
    onUpdateProgress(book.id, { notes: value });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAttaching(true);
    try {
      await onAttachFile(book.id, file);
    } finally {
      setAttaching(false);
      e.target.value = '';
    }
  };

  const handleUrlAttach = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = urlDraft.trim();
    if (!cleaned) return;
    onAttachUrl(book.id, cleaned);
  };

  const bgByTone =
    tone === 'dark'
      ? 'bg-[#12100E] text-[#F2EDE4]'
      : tone === 'sepia'
        ? 'bg-[#EFE7D8] text-[#29221A]'
        : 'bg-[#ECEAE5] text-[#1C1917]';

  const barByTone =
    tone === 'dark'
      ? 'bg-[#1B1815] border-[#2E2924] text-[#F2EDE4]'
      : 'bg-[#FBF9F5] border-[#E3DBD0] text-[#1C1917]';

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#FBF9F5] dark:bg-[#141210]"
      role="dialog"
      aria-modal="true"
      aria-label={book.title}
    >
      {/* Top Reader Toolbar */}
      <header
        className={`flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-b ${barByTone}`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors shrink-0"
            aria-label="بند کریں"
            title="بند کریں"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-semibold truncate">{book.title}</h2>
            <p className="text-xs opacity-65 truncate">
              {book.author}
              {book.fileSize ? ` · ${formatFileSize(book.fileSize)}` : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto">
          {/* Tone Switcher */}
          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-black/5 dark:bg-white/10 text-xs shrink-0">
            {([
              ['light', 'روشن'],
              ['sepia', 'گرم ورق'],
              ['dark', 'شب'],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setTone(key)}
                className={`px-2.5 py-1 rounded-md whitespace-nowrap transition-colors ${
                  tone === key
                    ? 'bg-white dark:bg-[#2A241E] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm font-medium'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {pdfDoc && (
            <>
              <button
                onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.15).toFixed(2))))}
                className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 shrink-0"
                aria-label="چھوٹا کریں"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs tabular-nums w-11 text-center shrink-0">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={() => setZoom((z) => Math.min(2.4, Number((z + 0.15).toFixed(2))))}
                className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 shrink-0"
                aria-label="بڑا کریں"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoom(1.15)}
                className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 shrink-0 hidden sm:inline-flex"
                aria-label="دوبارہ ترتیب دیں"
                title="اصل سائز"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </>
          )}

          <button
            onClick={toggleBookmark}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs border transition-colors whitespace-nowrap shrink-0 ${
              isCurrentBookmarked
                ? 'bg-[#14532D] text-white border-[#14532D]'
                : 'border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10'
            }`}
          >
            {isCurrentBookmarked ? (
              <BookmarkCheck className="w-3.5 h-3.5" />
            ) : (
              <Bookmark className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">بک مارک</span>
          </button>

          <button
            onClick={() => setShowNotes((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs border transition-colors whitespace-nowrap shrink-0 ${
              showNotes
                ? 'bg-[#8C6239] text-white border-[#8C6239]'
                : 'border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10'
            }`}
          >
            <NotebookPen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">نوٹس</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Reading Viewport (In-app read only, context-menu disabled) */}
        <div
          onContextMenu={(e) => e.preventDefault()}
          className={`flex-1 overflow-auto p-4 sm:p-8 flex flex-col items-center select-none ${bgByTone}`}
        >
          {isLockedForSubscription ? (
            <div className="w-full max-w-md my-auto rounded-2xl border border-[#C8A45D]/40 bg-[#FBF9F5] dark:bg-[#1C1916] p-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#C8A45D]/15 text-[#8C6239] dark:text-[#C8A45D] mx-auto flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h3 className="font-heading-clear text-xl text-[#1C1917] dark:text-[#FAF4E8]">
                  یہ کتاب سبسکرپشن میں شامل ہے
                </h3>
                {subscription?.monthlyPricePkr && (
                  <p className="text-sm font-semibold text-[#123A25] dark:text-[#86EFAC]">
                    {subscription.monthlyPricePkr}
                  </p>
                )}
                <p className="text-sm text-[#5F574E] dark:text-[#B8AEA2] leading-relaxed">
                  {subscription?.contactNote || 'رسائی حاصل کرنے کے لیے انتظامیہ سے رابطہ کریں۔'}
                </p>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-lg bg-[#123A25] text-white text-sm font-medium hover:bg-[#0E2F1E] transition-colors"
              >
                واپس جائیں
              </button>
            </div>
          ) : book.sourceType === 'none' ? (
            isAdmin ? (
              <div className="w-full max-w-xl my-auto rounded-xl border border-[#E3DBD0] dark:border-[#2E2924] bg-[#FBF9F5] dark:bg-[#1C1916] p-6 sm:p-8 text-center">
                <div className="w-12 h-12 rounded-full bg-[#14532D]/10 dark:bg-[#14532D]/30 text-[#14532D] dark:text-[#86EFAC] mx-auto flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="font-heading-clear text-xl text-[#1C1917] dark:text-[#F2EDE4]">
                  اس کتاب کی پی ڈی ایف ابھی شامل نہیں کی گئی
                </h3>
                <p className="text-sm text-[#5F574E] dark:text-[#B8AEA2] mt-2 leading-relaxed">
                  انتظامی موڈ: پی ڈی ایف فائل اپلوڈ کریں یا کسی مفت ہوسٹ کا ڈائریکٹ لنک محفوظ کریں۔
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={attaching}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#14532D] text-white text-sm font-medium hover:bg-[#104224] transition-colors disabled:opacity-60"
                >
                  <Upload className="w-4 h-4" />
                  {attaching ? 'محفوظ ہو رہی ہے...' : 'پی ڈی ایف فائل اپلوڈ کریں'}
                </button>

                <div className="my-5 flex items-center gap-3 text-xs text-[#5F574E] dark:text-[#A3998E]">
                  <span className="h-px flex-1 bg-[#E3DBD0] dark:bg-[#2E2924]" />
                  <span>یا لنک کے ذریعے جوڑیں</span>
                  <span className="h-px flex-1 bg-[#E3DBD0] dark:bg-[#2E2924]" />
                </div>

                <form onSubmit={handleUrlAttach} className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Link2 className="w-4 h-4 text-[#5F574E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="url"
                      dir="ltr"
                      value={urlDraft}
                      onChange={(e) => setUrlDraft(e.target.value)}
                      placeholder="https://archive.org/download/.../book.pdf"
                      className="w-full pr-9 pl-3 py-2.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#141210] text-sm text-left text-[#1C1917] dark:text-[#F2EDE4] focus:outline-none focus:ring-2 focus:ring-[#14532D]/30"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-lg border border-[#14532D] text-[#14532D] dark:text-[#86EFAC] dark:border-[#86EFAC]/50 text-sm font-medium hover:bg-[#14532D]/5 transition-colors whitespace-nowrap shrink-0"
                  >
                    لنک محفوظ کریں
                  </button>
                </form>
              </div>
            ) : (
              <div className="w-full max-w-md my-auto rounded-2xl border border-[#E3DBD0] dark:border-[#2E2924] bg-[#FBF9F5] dark:bg-[#1C1916] p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#8C6239]/10 text-[#8C6239] dark:text-[#D4B087] mx-auto flex items-center justify-center">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading-clear text-xl text-[#1C1917] dark:text-[#F2EDE4]">
                    یہ کتاب جلد شامل کی جائے گی
                  </h3>
                  <p className="text-sm text-[#5F574E] dark:text-[#B8AEA2] leading-relaxed">
                    دارالکتب کی انتظامیہ اس نسخے کو تیار کر رہی ہے۔ مکمل ہوتے ہی یہ کتاب یہاں آن لائن مطالعہ کے لیے دستیاب ہوگی۔
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-lg bg-[#14532D] text-white text-sm font-medium hover:bg-[#104224] transition-colors"
                >
                  واپس فہرست پر جائیں
                </button>
              </div>
            )
          ) : loading ? (
            <div className="my-auto text-center space-y-3 py-16">
              <div className="w-9 h-9 border-2 border-[#14532D]/25 border-t-[#14532D] rounded-full animate-spin mx-auto" />
              <p className="text-sm opacity-75">کتاب کا مطالعہ گاہ کھولا جا رہا ہے...</p>
            </div>
          ) : useIframeFallback && book.pdfUrl ? (
            <div className="w-full flex-1 flex flex-col gap-2 min-h-[70vh]">
              <iframe
                src={`${book.pdfUrl.split('#')[0]}#toolbar=0&navpanes=0&scrollbar=1`}
                title={book.title}
                sandbox="allow-scripts allow-same-origin"
                className="w-full flex-1 rounded-lg border border-black/10 bg-white min-h-[70vh]"
              />
            </div>
          ) : errorMsg ? (
            <div className="my-auto max-w-md text-center space-y-4 py-16">
              <p className="text-sm text-red-700 dark:text-red-400">{errorMsg}</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#14532D] text-white text-sm font-medium hover:bg-[#104224]"
              >
                <Upload className="w-4 h-4" />
                نئی پی ڈی ایف اپلوڈ کریں
              </button>
            </div>
          ) : (
            <div className="shadow-xl rounded-sm overflow-hidden bg-white">
              <canvas
                ref={canvasRef}
                className={`block max-w-full ${
                  tone === 'sepia' ? 'pdf-sepia' : tone === 'dark' ? 'pdf-dark' : ''
                }`}
              />
            </div>
          )}
        </div>

        {/* Side Notes & Bookmarks Drawer */}
        {showNotes && (
          <aside className="w-80 max-w-[90vw] border-r border-[#E3DBD0] dark:border-[#2E2924] bg-[#FBF9F5] dark:bg-[#1C1916] flex flex-col overflow-y-auto p-4 gap-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-sm text-[#1C1917] dark:text-[#F2EDE4]">
                سبق کے نوٹس اور بک مارکس
              </h3>
              <button
                onClick={() => setShowNotes(false)}
                className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10"
                aria-label="نوٹس بند کریں"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={toggleCompleted}
              className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                isCompleted
                  ? 'bg-[#14532D] text-white border-[#14532D]'
                  : 'border-[#E3DBD0] dark:border-[#2E2924] text-[#1C1917] dark:text-[#F2EDE4] hover:border-[#14532D]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'یہ کتاب مکمل ہو چکی ہے' : 'مکمل شدہ نشان زد کریں'}
            </button>

            <div>
              <label className="block text-xs font-medium text-[#5F574E] dark:text-[#B8AEA2] mb-2">
                آپ کے ذاتی نوٹس (خودبخود محفوظ ہوتے ہیں)
              </label>
              <textarea
                rows={7}
                value={notesDraft}
                onChange={(e) => handleSaveNotes(e.target.value)}
                placeholder="سبق کا خلاصہ، مشکل لفظ کا معنی یا استاد کی تشریح یہاں لکھیں..."
                className="w-full rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#141210] p-3 text-sm leading-relaxed text-[#1C1917] dark:text-[#F2EDE4] focus:outline-none focus:ring-2 focus:ring-[#14532D]/30"
              />
            </div>

            <div>
              <h4 className="text-xs font-medium text-[#5F574E] dark:text-[#B8AEA2] mb-2">
                محفوظ شدہ صفحات ({bookmarks.length})
              </h4>
              {bookmarks.length === 0 ? (
                <p className="text-xs text-[#5F574E] dark:text-[#A3998E]">
                  ابھی کوئی صفحہ بک مارک نہیں کیا گیا۔
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {bookmarks.map((p) => (
                    <button
                      key={p}
                      onClick={() => goToPage(p)}
                      className={`px-3 py-1.5 rounded-md text-xs tabular-nums border transition-colors ${
                        p === pageNum
                          ? 'bg-[#14532D] text-white border-[#14532D]'
                          : 'border-[#E3DBD0] dark:border-[#2E2924] hover:border-[#14532D]'
                      }`}
                    >
                      صفحہ {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* Bottom Pagination Bar (only when PDF rendered) */}
      {pdfDoc && (
        <footer
          className={`flex items-center justify-center gap-3 sm:gap-5 px-4 py-2.5 border-t ${barByTone}`}
        >
          <button
            onClick={() => goToPage(pageNum - 1)}
            disabled={pageNum <= 1}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-black/15 dark:border-white/15 text-xs font-medium hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 whitespace-nowrap"
          >
            <ChevronRight className="w-4 h-4" />
            پچھلا صفحہ
          </button>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const parsed = parseInt(pageInput, 10);
              if (!Number.isNaN(parsed)) goToPage(parsed);
            }}
            className="flex items-center gap-2 text-xs"
          >
            <span>صفحہ</span>
            <input
              type="text"
              inputMode="numeric"
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value)}
              onBlur={() => {
                const parsed = parseInt(pageInput, 10);
                if (!Number.isNaN(parsed)) goToPage(parsed);
                else setPageInput(String(pageNum));
              }}
              className="w-14 text-center py-1 rounded-md border border-black/15 dark:border-white/15 bg-white dark:bg-[#141210] tabular-nums"
              aria-label="صفحہ نمبر"
            />
            <span className="tabular-nums opacity-70">از {totalPages}</span>
          </form>

          <button
            onClick={() => goToPage(pageNum + 1)}
            disabled={pageNum >= totalPages}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-black/15 dark:border-white/15 text-xs font-medium hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40 whitespace-nowrap"
          >
            اگلا صفحہ
            <ChevronLeft className="w-4 h-4" />
          </button>
        </footer>
      )}
    </div>
  );
}
