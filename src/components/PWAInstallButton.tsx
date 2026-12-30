import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'hero' | 'footer';
}

export function PWAInstallButton({ variant = 'hero' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;
  if (!isInstallable && !isIOS) return null;

  const baseClass =
    variant === 'hero'
      ? 'inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#C8A45D]/60 bg-[#0E2418]/75 hover:bg-[#123A25] text-[#F5EFE2] text-xs font-medium backdrop-blur-sm transition-colors whitespace-nowrap shrink-0'
      : 'inline-flex items-center gap-1.5 text-[#E6D1A1] hover:text-white transition-colors whitespace-nowrap';

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (isInstallable) {
            void install();
          } else {
            setShowIOSGuide(true);
          }
        }}
        className={baseClass}
      >
        {isInstallable ? (
          <Download className="w-3.5 h-3.5 text-[#C8A45D]" />
        ) : (
          <Share className="w-3.5 h-3.5 text-[#C8A45D]" />
        )}
        <span>ایپ انسٹال کریں</span>
      </button>

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowIOSGuide(false);
          }}
        >
          <div className="w-full max-w-sm rounded-2xl border border-[#C8A45D]/40 bg-[#FBF9F5] dark:bg-[#1B1815] p-6 text-right space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-heading-clear text-lg text-[#1C1917] dark:text-[#FAF4E8]">
                آئی فون پر دارالکتب انسٹال کریں
              </h3>
              <button
                onClick={() => setShowIOSGuide(false)}
                className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10"
                aria-label="بند کریں"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ol className="space-y-2 text-sm text-[#5F574E] dark:text-[#C5BBB0] leading-relaxed list-decimal list-inside">
              <li>سفاری براؤزر میں نیچے <strong>Share</strong> بٹن دبائیں۔</li>
              <li><strong>Add to Home Screen</strong> کا انتخاب کریں۔</li>
              <li>اوپر دائیں کونے سے <strong>Add</strong> دبائیں۔</li>
            </ol>
            <button
              onClick={() => setShowIOSGuide(false)}
              className="w-full py-2.5 rounded-lg bg-[#123A25] text-[#FAF4E8] text-sm font-medium"
            >
              سمجھ گیا
            </button>
          </div>
        </div>
      )}
    </>
  );
}
