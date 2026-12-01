import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const CONSENT_KEY = 'gitframe-cookie-consent';

type ConsentChoice = 'accepted' | 'rejected';

function getStoredConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === 'accepted' || value === 'rejected' ? value : null;
  } catch {
    return null;
  }
}

export const CookieConsent: React.FC = () => {
  const [choice, setChoice] = useState<ConsentChoice | null>(() =>
    typeof window === 'undefined' ? null : getStoredConsent()
  );

  if (choice) return null;

  const saveChoice = (nextChoice: ConsentChoice) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, nextChoice);
    } catch {
      // The banner will remain dismissed for this render even if storage is unavailable.
    }
    setChoice(nextChoice);
  };

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      className="fixed z-[150] left-3 right-3 bottom-3 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-[460px]"
    >
      <div className="rounded-2xl border border-[#0E1015]/15 bg-white p-4 sm:p-5 shadow-[0_20px_60px_rgba(14,16,21,0.20)]">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 shrink-0 rounded-xl bg-[#0044FF]/10 text-[#0044FF] flex items-center justify-center">
            <ShieldCheck className="w-4.5 h-4.5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h2
              id="cookie-consent-title"
              className="font-display text-base font-bold text-[#0E1015]"
            >
              Privacy preferences
            </h2>
            <p
              id="cookie-consent-description"
              className="mt-1 text-xs sm:text-sm leading-relaxed text-[#474C59]"
            >
              GitFrame uses local browser storage for essential preferences and may remember this consent choice. It does not use optional analytics or advertising cookies.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-col-reverse xs:flex-row sm:flex-row justify-end gap-2">
          <button
            type="button"
            onClick={() => saveChoice('rejected')}
            className="min-h-[44px] px-4 rounded-full border border-[#0E1015]/15 bg-[#F4F3EE] text-sm font-semibold text-[#0E1015] hover:border-[#0E1015]/35 hover:bg-[#EAE8E0] transition-colors focus-ring cursor-pointer"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => saveChoice('accepted')}
            className="min-h-[44px] px-5 rounded-full bg-[#0044FF] text-sm font-bold text-white hover:bg-[#0036CC] transition-colors focus-ring cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
};
