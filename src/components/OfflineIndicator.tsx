import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      className="fixed bottom-20 md:bottom-5 left-4 z-50 inline-flex items-center gap-2 rounded-lg border border-[#C8A45D]/50 bg-[#1B1815] text-[#F5EFE2] px-3.5 py-2 text-xs shadow-lg"
      role="status"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#C8A45D]" />
      <span>آف لائن موڈ — محفوظ شدہ کتابیں دستیاب ہیں</span>
    </div>
  );
}
