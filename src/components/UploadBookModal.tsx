import React, { useRef, useState } from 'react';
import { FileCheck2, Link2, Upload, X } from 'lucide-react';
import { DARJAAT, MUFEED_SUBJECTS } from '../data/curriculum';
import { formatFileSize } from '../lib/storage';
import type { AccessTier, BookItem, BookKind, DarjaId } from '../types';

const KINDS: BookKind[] = ['متن', 'شرح', 'حاشیہ', 'لغت', 'گزشتہ پرچہ', 'مفید کتاب', 'فتویٰ'];
const TONES: Array<{ id: BookItem['coverTone']; label: string; color: string }> = [
  { id: 'forest', label: 'سبز', color: 'bg-[#173E29]' },
  { id: 'bronze', label: 'کانسی', color: 'bg-[#6F4E2E]' },
  { id: 'charcoal', label: 'سیاہ مٹی', color: 'bg-[#292623]' },
  { id: 'umber', label: 'اخروٹی', color: 'bg-[#4E342A]' },
];

interface UploadBookModalProps {
  defaultDarjaId?: DarjaId;
  editingBook?: BookItem | null;
  onClose: () => void;
  onSaveBook: (book: BookItem, file?: File | null) => Promise<void>;
}

export function UploadBookModal({
  defaultDarjaId = 'oola',
  editingBook,
  onClose,
  onSaveBook,
}: UploadBookModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [title, setTitle] = useState(editingBook?.title ?? '');
  const [author, setAuthor] = useState(editingBook?.author ?? '');
  const [darjaId, setDarjaId] = useState<DarjaId>(editingBook?.darjaId ?? defaultDarjaId);
  const [subject, setSubject] = useState(editingBook?.subject ?? '');
  const [kind, setKind] = useState<BookKind>(editingBook?.kind ?? 'متن');
  const [pages, setPages] = useState(editingBook?.pages ? String(editingBook.pages) : '');
  const [description, setDescription] = useState(editingBook?.description ?? '');
  const [coverTone, setCoverTone] = useState<BookItem['coverTone']>(
    editingBook?.coverTone ?? 'forest',
  );
  const [accessTier, setAccessTier] = useState<AccessTier>(editingBook?.accessTier ?? 'free');

  const [mode, setMode] = useState<'file' | 'url'>(
    editingBook?.sourceType === 'url' ? 'url' : 'file',
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [pdfUrl, setPdfUrl] = useState(editingBook?.pdfUrl ?? '');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!title.trim()) {
      setErrorMsg('براہ کرم کتاب کا نام درج کریں۔');
      return;
    }

    if (mode === 'url' && pdfUrl.trim() && !/^https?:\/\//i.test(pdfUrl.trim())) {
      setErrorMsg('درست لنک https:// یا http:// سے شروع ہونا چاہیے۔');
      return;
    }

    setSaving(true);
    try {
      const id = editingBook?.id ?? `custom-${Date.now()}`;
      let sourceType: BookItem['sourceType'] = editingBook?.sourceType ?? 'none';
      let nextPdfUrl = editingBook?.pdfUrl;
      let fileName = editingBook?.fileName;
      let fileSize = editingBook?.fileSize;
      let uploadedAt = editingBook?.uploadedAt;

      if (mode === 'file' && selectedFile) {
        sourceType = 'indexeddb';
        fileName = selectedFile.name;
        fileSize = selectedFile.size;
        uploadedAt = Date.now();
        nextPdfUrl = undefined;
      } else if (mode === 'url' && pdfUrl.trim()) {
        sourceType = 'url';
        nextPdfUrl = pdfUrl.trim();
        fileName = undefined;
        fileSize = undefined;
        uploadedAt = Date.now();
      }

      const bookData: BookItem = {
        id,
        title: title.trim(),
        author: author.trim() || 'نامعلوم مصنف',
        darjaId,
        subject:
          subject.trim() ||
          (darjaId === 'mufeed' ? 'مفید کتب' : DARJAAT.find((d) => d.id === darjaId)?.subjects[0] || 'درسی کتاب'),
        kind,
        pages: pages ? parseInt(pages, 10) || undefined : undefined,
        description: description.trim() || undefined,
        sourceType,
        pdfUrl: nextPdfUrl,
        fileName,
        fileSize,
        uploadedAt,
        coverTone,
        accessTier,
        isCustom: editingBook ? editingBook.isCustom : true,
      };

      await onSaveBook(bookData, mode === 'file' ? selectedFile : null);
      onClose();
    } catch {
      setErrorMsg('کتاب محفوظ کرنے میں مسئلہ آیا۔ براہ کرم دوبارہ کوشش کریں۔');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#E3DBD0] dark:border-[#2E2924] bg-[#FBF9F5] dark:bg-[#1C1916] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-[#E3DBD0] dark:border-[#2E2924] bg-[#FBF9F5] dark:bg-[#1C1916]">
          <div>
            <h2 className="font-display text-xl text-[#1C1917] dark:text-[#F2EDE4]">
              {editingBook ? 'کتاب میں ترمیم اور پی ڈی ایف اپلوڈ' : 'نئی کتاب شامل کریں'}
            </h2>
            <p className="text-xs text-[#5F574E] dark:text-[#A3998E]">
              درجے کے حساب سے پی ڈی ایف فائل اپلوڈ کریں یا Archive.org لنک جوڑیں۔
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="بند کریں"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {errorMsg && (
            <div className="rounded-lg border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-4 py-2.5 text-sm text-red-800 dark:text-red-300">
              {errorMsg}
            </div>
          )}

          {/* PDF Source Switch */}
          <div className="space-y-3">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F3EEE5] dark:bg-[#25201C] text-xs w-fit">
              <button
                type="button"
                onClick={() => setMode('file')}
                className={`px-4 py-2 rounded-md transition-colors whitespace-nowrap ${
                  mode === 'file'
                    ? 'bg-white dark:bg-[#352E28] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm font-medium'
                    : 'text-[#5F574E] dark:text-[#B8AEA2]'
                }`}
              >
                موبائل / لیپ ٹاپ سے PDF اپلوڈ
              </button>
              <button
                type="button"
                onClick={() => setMode('url')}
                className={`px-4 py-2 rounded-md transition-colors whitespace-nowrap ${
                  mode === 'url'
                    ? 'bg-white dark:bg-[#352E28] text-[#1C1917] dark:text-[#F2EDE4] shadow-sm font-medium'
                    : 'text-[#5F574E] dark:text-[#B8AEA2]'
                }`}
              >
                مفت بیرونی PDF لنک
              </button>
            </div>

            {mode === 'file' ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer rounded-xl border border-dashed border-[#8C6239]/55 bg-white dark:bg-[#141210] px-5 py-6 text-center hover:border-[#14532D] transition-colors"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0] ?? null;
                    setSelectedFile(f);
                    if (f && !title.trim()) {
                      setTitle(f.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' '));
                    }
                  }}
                />
                {selectedFile ? (
                  <div className="space-y-1">
                    <FileCheck2 className="w-6 h-6 text-[#14532D] dark:text-[#86EFAC] mx-auto" />
                    <p className="text-sm font-medium">{selectedFile.name}</p>
                    <p className="text-xs text-[#5F574E] tabular-nums">
                      {formatFileSize(selectedFile.size)} · تبدیلی کے لیے کلک کریں
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <Upload className="w-6 h-6 text-[#8C6239] mx-auto" />
                    <p className="text-sm font-medium">
                      پی ڈی ایف فائل منتخب کرنے کے لیے یہاں کلک کریں
                    </p>
                    <p className="text-xs text-[#5F574E] dark:text-[#A3998E]">
                      فائل مفت اور آف لائن آپ کے اسی ڈیوائس پر محفوظ ہوگی
                      {editingBook?.fileName ? ` (موجودہ فائل: ${editingBook.fileName})` : ''}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#5F574E] dark:text-[#B8AEA2]">
                  براہِ راست PDF لنک (Archive.org، Cloudflare R2 وغیرہ)
                </label>
                <div className="relative">
                  <Link2 className="w-4 h-4 text-[#5F574E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="url"
                    dir="ltr"
                    value={pdfUrl}
                    onChange={(e) => setPdfUrl(e.target.value)}
                    placeholder="https://archive.org/download/book-id/book.pdf"
                    className="w-full pr-9 pl-3 py-2.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#141210] text-sm text-left focus:outline-none focus:ring-2 focus:ring-[#14532D]/30"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1.5">کتاب کا نام *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="مثال: ہدایۃ النحو (جدید ایڈیشن)"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#141210] text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]/30"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5">مصنف / مؤلف</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="مثال: علامہ سید شریف جرجانیؒ"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#141210] text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]/30"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5">درجہ / سیکشن</label>
              <select
                value={darjaId}
                onChange={(e) => setDarjaId(e.target.value as DarjaId)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#141210] text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]/30"
              >
                {DARJAAT.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.numberLabel}. {d.title} ({d.wifaqName})
                  </option>
                ))}
                <option value="mufeed">مفید کتب (لغات، شروحات، فتاویٰ وغیرہ)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5">فن / مضمون</label>
              <input
                type="text"
                value={subject}
                list="darulkutub-subjects"
                onChange={(e) => setSubject(e.target.value)}
                placeholder="مثال: نحو، فقہ، حدیث، لغت"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#141210] text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]/30"
              />
              <datalist id="darulkutub-subjects">
                {MUFEED_SUBJECTS.filter((s) => s !== 'سب').map((s) => (
                  <option key={s} value={s} />
                ))}
                <option value="صرف" />
                <option value="نحو" />
                <option value="فقہ" />
                <option value="اصول فقہ" />
                <option value="حدیث" />
                <option value="تفسیر" />
                <option value="بلاغت" />
                <option value="منطق" />
              </datalist>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1.5">کتاب کی نوعیت</label>
                <select
                  value={kind}
                  onChange={(e) => setKind(e.target.value as BookKind)}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#141210] text-sm"
                >
                  {KINDS.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5">صفحات (اختیاری)</label>
                <input
                  type="number"
                  min={1}
                  value={pages}
                  onChange={(e) => setPages(e.target.value)}
                  placeholder="240"
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#141210] text-sm tabular-nums"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-1.5">مختصر تعارف (اختیاری)</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="کتاب کے موضوع یا ایڈیشن کے بارے میں مختصر نوٹ..."
                className="w-full px-3.5 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#141210] text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-2">جلد کا رنگ</label>
              <div className="flex flex-wrap gap-2">
                {TONES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCoverTone(t.id)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-colors ${
                      coverTone === t.id
                        ? 'border-[#14532D] bg-[#14532D]/10 text-[#14532D] dark:text-[#86EFAC] font-medium'
                        : 'border-[#E3DBD0] dark:border-[#2E2924]'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-sm ${t.color}`} />
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium mb-2">رسائی کی قسم (فی الحال تمام کتب مفت ہیں)</label>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setAccessTier('free')}
                  className={`px-3.5 py-2 rounded-lg border text-xs transition-colors ${
                    accessTier === 'free'
                      ? 'border-[#14532D] bg-[#14532D]/10 text-[#14532D] dark:text-[#86EFAC] font-medium'
                      : 'border-[#E3DBD0] dark:border-[#2E2924] text-[#5F574E] dark:text-[#B8AEA2]'
                  }`}
                >
                  مفت (سب طلبہ کے لیے)
                </button>
                <button
                  type="button"
                  onClick={() => setAccessTier('subscription')}
                  className={`px-3.5 py-2 rounded-lg border text-xs transition-colors ${
                    accessTier === 'subscription'
                      ? 'border-[#8C6239] bg-[#8C6239]/10 text-[#8C6239] dark:text-[#D4B087] font-medium'
                      : 'border-[#E3DBD0] dark:border-[#2E2924] text-[#5F574E] dark:text-[#B8AEA2]'
                  }`}
                >
                  سبسکرپشن (بعد کے لیے)
                </button>
              </div>
              <p className="text-[11px] text-[#5F574E] dark:text-[#A3998E] mt-1.5">
                جب تک انتظامی سیٹنگز میں سبسکرپشن بند ہے، تمام کتب ہر طالب علم کے لیے مفت کھلی رہیں گی۔
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E3DBD0] dark:border-[#2E2924]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] text-sm hover:bg-black/5 dark:hover:bg-white/5"
            >
              منسوخ کریں
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 rounded-lg bg-[#14532D] text-white text-sm font-medium hover:bg-[#104224] transition-colors disabled:opacity-60"
            >
              {saving ? 'محفوظ ہو رہا ہے...' : editingBook ? 'تبدیلیاں محفوظ کریں' : 'کتاب محفوظ کریں'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
