import React from 'react';

interface GitFrameLoaderProps {
  label?: string;
  variant?: 'fullscreen' | 'inline' | 'compact';
  className?: string;
}

export const GitFrameLoader: React.FC<GitFrameLoaderProps> = ({
  label = 'Initializing GitFrame',
  variant = 'inline',
  className = '',
}) => {
  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`} role="status" aria-live="polite">
        <svg
          className="w-4 h-4 text-[#0044FF]"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            rx="4"
            stroke="currentColor"
            strokeWidth="2"
            className="animate-frame-draw"
          />
          <rect x="6" y="6" width="5" height="5" rx="1" fill="currentColor" opacity="0.85" />
          <rect x="13" y="6" width="5" height="5" rx="1" fill="currentColor" opacity="0.45" />
          <rect x="6" y="13" width="12" height="5" rx="1" fill="currentColor" opacity="0.65" />
        </svg>
        {label && <span className="font-mono text-xs text-current">{label}</span>}
      </span>
    );
  }

  const wrapperClasses =
    variant === 'fullscreen'
      ? 'fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F4F3EE] text-[#0E1015]'
      : `flex flex-col items-center justify-center py-12 px-6 text-[#0E1015] ${className}`;

  return (
    <div className={wrapperClasses} role="status" aria-live="polite">
      <div className="relative flex flex-col items-center gap-4">
        <div className="relative p-4 rounded-2xl border border-[#0E1015]/15 bg-white shadow-[0_20px_50px_rgba(14,16,21,0.08)]">
          <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <rect
              x="3"
              y="3"
              width="42"
              height="42"
              rx="8"
              stroke="#0044FF"
              strokeWidth="2.2"
              className="animate-frame-draw"
            />
            <rect x="9" y="9" width="14" height="12" rx="2.5" fill="#0E1015" fillOpacity="0.1" />
            <rect x="26" y="9" width="13" height="12" rx="2.5" fill="#0E1015" fillOpacity="0.1" />
            <rect x="9" y="24" width="30" height="6" rx="2" fill="#0044FF" fillOpacity="0.18" />
            <rect x="9" y="33" width="30" height="6" rx="2" fill="#059669" fillOpacity="0.22" />
          </svg>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-[#474C59]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0044FF]" aria-hidden="true" />
          <span>{label}</span>
        </div>
      </div>
    </div>
  );
};
