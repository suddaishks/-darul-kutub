import React, { useState } from 'react';
import { Lock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { FOUNDER_IMAGE } from '../data/curriculum';
import type { ContactInquiry, FounderProfile } from '../types';

interface AboutContactViewProps {
  profile: FounderProfile;
  onAddInquiry: (inq: ContactInquiry) => void;
  onOpenAdmin: () => void;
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
  const [sentNotice, setSentNotice] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    onAddInquiry({
      id: `inq-${Date.now()}`,
      name: name.trim(),
      contact: contact.trim() || 'درج نہیں',
      topic,
      message: message.trim(),
      createdAt: Date.now(),
    });
    setName('');
    setContact('');
    setMessage('');
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
      {/* Founder & Darul Kutub Introduction */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#E3DBD0] dark:border-[#2E2924] min-h-[280px]">
          <img
            src={FOUNDER_IMAGE}
            alt="مطالعہ کی میز اور کتب خانہ"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
          <div>
            <p className="text-xs text-[#8C6239] dark:text-[#D4B087] font-medium">
              ہمارے بارے میں · بانی کا تعارف
            </p>
            <h1 className="font-heading-clear text-3xl sm:text-4xl text-[#1C1917] dark:text-[#F2EDE4] mt-1">
              {profile.name}
            </h1>
            <p className="text-sm text-[#5F574E] dark:text-[#B8AEA2] mt-1">
              {profile.role} · {profile.madrasa}
            </p>
          </div>

          <p className="text-base text-[#292524] dark:text-[#E5DDD2] leading-[2.05]">
            {profile.bio}
          </p>

          <div className="pt-4 border-t border-[#E3DBD0] dark:border-[#2E2924] space-y-1.5">
            <p className="text-xs font-semibold text-[#8C6239] dark:text-[#D4B087]">
              ہمارا مقصد
            </p>
            <p className="text-sm text-[#5F574E] dark:text-[#B8AEA2] leading-relaxed">
              {profile.mission}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#5F574E] dark:text-[#B8AEA2] pt-2">
            <span className="inline-flex items-center gap-1.5" dir="ltr">
              <Mail className="w-4 h-4 text-[#14532D] dark:text-[#86EFAC]" />
              {profile.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-[#14532D] dark:text-[#86EFAC]" />
              {profile.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#14532D] dark:text-[#86EFAC]" />
              {profile.city}
            </span>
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
            کسی درسی کتاب کی درخواست، تجویز یا تعاون کے لیے اپنا پیغام بھیجیں۔
          </p>
        </div>

        <form
          onSubmit={handleContactSubmit}
          className="rounded-2xl border border-[#E3DBD0] dark:border-[#2E2924] bg-white dark:bg-[#1C1916] p-6 sm:p-8 space-y-4"
        >
          {sentNotice && (
            <div className="rounded-lg bg-[#14532D]/10 text-[#14532D] dark:text-[#86EFAC] px-4 py-3 text-sm text-center">
              آپ کا پیغام محفوظ کر لیا گیا ہے۔ جزاک اللہ خیراً!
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
              <Send className="w-4 h-4" />
              پیغام بھیجیں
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
