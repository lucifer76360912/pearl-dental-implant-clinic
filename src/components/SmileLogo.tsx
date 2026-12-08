import React from 'react';
import { CLINIC_CONFIG } from '../config/clinic';

interface SmileLogoProps {
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
  className?: string;
}

export const SmileLogo: React.FC<SmileLogoProps> = ({
  variant = 'dark',
  showSubtitle = true,
  className = '',
}) => {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border transition-colors duration-300 ${
          isLight
            ? 'border-white/20 bg-white/10 text-[#FAFAF7]'
            : 'border-[#142A40]/10 bg-[#142A40] text-[#FAFAF7]'
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          className="h-6 w-6"
          fill="none"
          aria-hidden="true"
        >
          {/* Minimal tooth + gentle smile arc symbol */}
          <path
            d="M20 7C13.8 7 10.5 11.2 10.5 16.4C10.5 20.6 12.4 24.8 13.8 31.1C14.3 33.1 16.2 33.7 17.4 32.1C18.4 30.8 19.2 27.9 20 27.9C20.8 27.9 21.6 30.8 22.6 32.1C23.8 33.7 25.7 33.1 26.2 31.1C27.6 24.8 29.5 20.6 29.5 16.4C29.5 11.2 26.2 7 20 7Z"
            fill="currentColor"
            fillOpacity="0.96"
          />
          <path
            d="M15.2 16.5C16.5 18.6 23.5 18.6 24.8 16.5"
            stroke="#167C80"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="26.5" cy="11.5" r="2" fill="#C6A66B" />
        </svg>
      </div>

      <div className="flex flex-col leading-tight">
        <span
          className={`font-[family-name:var(--font-display)] text-[13px] sm:text-sm font-bold tracking-[0.06em] uppercase transition-colors duration-300 ${
            isLight ? 'text-[#FAFAF7]' : 'text-[#142A40]'
          }`}
        >
          {CLINIC_CONFIG.name}
        </span>
        {showSubtitle && (
          <span
            className={`mt-0.5 text-[9.5px] font-medium tracking-[0.22em] uppercase transition-colors duration-300 ${
              isLight ? 'text-[#D9F0ED]/90' : 'text-[#167C80]'
            }`}
          >
            {CLINIC_CONFIG.tagline}
          </span>
        )}
      </div>
    </div>
  );
};
