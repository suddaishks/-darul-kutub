import React, { useState } from 'react';
import {
  Globe,
  Instagram,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { FOUNDER_IMAGE } from '../data/curriculum';
import type { ContactInquiry, FounderProfile } from '../types';

interface AboutContactViewProps {
  profile: FounderProfile;
  onAddInquiry: (inq: ContactInquiry) => void;
  onOpenAdmin: () => void;
}

function toWhatsAppHref(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) return `https://wa.me/92${digits.slice(1)}`;
  return `https://wa.me/${digits}`;
}

function buildWhatsAppMessageHref(
  rawPhone: string,
  payload: { name: string; contact: string; topic: string; message: string },
): string {
  const base = toWhatsAppHref(rawPhone || '03182187575');
  const lines = [
    'السلام علیکم! دارالکتب ویب سائٹ سے پیغام:',
    '',
    `نام: ${payload.name}`,
    `رابطہ نمبر / ای میل: ${payload.contact}`,
    `موضوع: ${payload.topic}`,
    `پیغام:`,
    payload.message,
  ];
  return `${base}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function toInstagramHref(handle: string): string {
  const cleaned = handle.replace(/^@/, '').trim();
  return `https://instagram.com/${cleaned}`;
}

export function AboutContactView({
  profile,
  onAddInquiry,
  onOpenAdmin,
}: AboutContactViewProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('کتاب کی درخواست');
  const [message, setMessage] = useState('');
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  const whatsappNumber = profile.phone?.trim() || '0318-2187575';

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const cleanName = name.trim();
    const cleanContact = contact.trim() || 'درج نہیں';
    const cleanMessage = message.trim();

    onAddInquiry({
      id: `inq-${Date.now()}`,
      name: cleanName,
      contact: cleanContact,
      topic,
      message: cleanMessage,
      createdAt: Date.now(),
    });

    const waUrl = buildWhatsAppMessageHref(whatsappNumber, {
      name: cleanName,
      contact: cleanContact,
      topic,
      message: cleanMessage,
    });

    setLastWhatsAppUrl(waUrl);

    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
      {/* Founder & Darul Kutub Introduction */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#C8A45D]/40 min-h-[280px] shadow-md">
          <img
            src={FOUNDER_IMAGE}
            alt="مطالعہ کی میز اور کتب خانہ"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
          <div>
            <p className="text-xs text-[#8C6239] dark:text-[#C8A45D] font-medium">
              ہمارے بارے میں · بانی و ڈویلپر
            </p>
            <h1 className="font-heading-clear text-3xl sm:text-4xl text-[#1C1917] dark:text-[#FAF4E8] mt-1">
              {profile.name}
            </h1>
            <p className="text-sm text-[#5F574E] dark:text-[#B8AEA2] mt-1">
              {profile.role} · {profile.madrasa}
            </p>
          </div>

          <p className="text-base text-[#292524] dark:text-[#E5DDD2] leading-[2.0]">
            {profile.bio}
          </p>

          <div className="pt-4 border-t border-[#DFD6C7] dark:border-[#2E2924] grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {profile.phone && (
              <a
                href={toWhatsAppHref(profile.phone)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl border border-[#DFD6C7] dark:border-[#2E2924] bg-white dark:bg-[#1B1815] hover:border-[#C8A45D] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#123A25] dark:text-[#86EFAC] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B6156] dark:text-[#A3998E]">واٹس ایپ</p>
                  <p dir="ltr" className="text-right font-medium tabular-nums truncate">
                    {profile.phone}
                  </p>
                </div>
              </a>
            )}

            {profile.secondaryPhone && (
              <a
                href={`tel:${profile.secondaryPhone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 p-3 rounded-xl border border-[#DFD6C7] dark:border-[#2E2924] bg-white dark:bg-[#1B1815] hover:border-[#C8A45D] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#123A25] dark:text-[#86EFAC] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B6156] dark:text-[#A3998E]">دوسرا رابطہ</p>
                  <p dir="ltr" className="text-right font-medium tabular-nums truncate">
                    {profile.secondaryPhone}
                  </p>
                </div>
              </a>
            )}

            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2.5 p-3 rounded-xl border border-[#DFD6C7] dark:border-[#2E2924] bg-white dark:bg-[#1B1815] hover:border-[#C8A45D] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#123A25] dark:text-[#86EFAC] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B6156] dark:text-[#A3998E]">ای میل</p>
                  <p dir="ltr" className="text-right font-medium truncate">
                    {profile.email}
                  </p>
                </div>
              </a>
            )}

            {profile.city && (
              <div className="flex items-center gap-2.5 p-3 rounded-xl border border-[#DFD6C7] dark:border-[#2E2924] bg-white dark:bg-[#1B1815]">
                <MapPin className="w-4 h-4 text-[#123A25] dark:text-[#86EFAC] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B6156] dark:text-[#A3998E]">شہر</p>
                  <p className="font-medium truncate">{profile.city}</p>
                </div>
              </div>
            )}

            {profile.instagram && (
              <a
                href={toInstagramHref(profile.instagram)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl border border-[#DFD6C7] dark:border-[#2E2924] bg-white dark:bg-[#1B1815] hover:border-[#C8A45D] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#8C6239] dark:text-[#C8A45D] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B6156] dark:text-[#A3998E]">انسٹاگرام</p>
                  <p dir="ltr" className="text-right font-medium truncate">
                    {profile.instagram}
                  </p>
                </div>
              </a>
            )}

            {profile.portfolioUrl && (
              <a
                href={profile.portfolioUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl border border-[#DFD6C7] dark:border-[#2E2924] bg-white dark:bg-[#1B1815] hover:border-[#C8A45D] transition-colors"
              >
                <Globe className="w-4 h-4 text-[#8C6239] dark:text-[#C8A45D] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B6156] dark:text-[#A3998E]">پورٹ فولیو</p>
                  <p dir="ltr" className="text-right font-medium truncate">
                    suddais-portfolio
                  </p>
                </div>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Clean Public Contact Form */}
      <section className="max-w-3xl mx-auto space-y-5 pt-6 border-t border-[#E3DBD0] dark:border-[#2E2924]">
        <div className="text-center space-y-1">
          <h2 className="font-heading-clear text-2xl sm:text-3xl text-[#1C1917] dark:text-[#F2EDE4]">
            ہم سے رابطہ کریں
          </h2>
          <p className="text-sm text-[#5F574E] dark:text-[#B8AEA2]">
            فارم پُر کر کے بھیجیں — آپ کا پیغام براہِ راست واٹس ایپ ({whatsappNumber}) پر تیار ہو کر کھل جائے گا۔
          </p>
        </div>

        <form
          onSubmit={handleContactSubmit}
          className="rounded-2xl border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] p-6 sm:p-8 space-y-4"
        >
          {lastWhatsAppUrl && (
            <div className="rounded-lg bg-[#14532D]/10 text-[#14532D] dark:text-[#86EFAC] px-4 py-3 text-sm text-center space-y-2">
              <p>آپ کا پیغام واٹس ایپ کے لیے تیار ہے! جزاک اللہ خیراً۔</p>
              <a
                href={lastWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#14532D] text-white text-xs font-medium hover:bg-[#104224] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                اگر واٹس ایپ نہ کھلا ہو تو یہاں کلک کریں
              </a>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5">نام *</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="آپ کا اسمِ گرامی"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]/25"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5">فون یا ای میل</label>
              <input
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="0300... یا ای میل"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-[#14532D]/25"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5">موضوع</label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] text-sm"
            >
              <option>کتاب کی درخواست</option>
              <option>درجہ یا نصاب سے متعلق مشورہ</option>
              <option>تکنیکی مسئلہ / خرابی کی اطلاع</option>
              <option>تعاون اور شرکت</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5">پیغام *</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="اپنا پیغام یا مطلوبہ کتاب کا نام اور درجہ لکھیں..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3DBD0] dark:border-[#2E2924] bg-transparent text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#14532D]/25"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#14532D] text-white text-sm font-medium hover:bg-[#104224] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              واٹس ایپ پر پیغام بھیجیں
            </button>

            {profile.email && (
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(`دارالکتب: ${topic}`)}`}
                className="text-xs text-[#14532D] dark:text-[#86EFAC] hover:underline"
              >
                براہِ راست ای میل کریں
              </a>
            )}
          </div>
        </form>

        <div className="text-center pt-4">
          <button
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 text-xs text-[#5F574E] dark:text-[#A3998E] hover:text-[#14532D] dark:hover:text-[#86EFAC] transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            منتظم لاگ ان (انتظامی پورٹل)
          </button>
        </div>
      </section>
    </div>
  );
}
