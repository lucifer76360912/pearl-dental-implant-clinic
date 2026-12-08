import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck } from 'lucide-react';

interface FinalCTAProps {
  onBookClick: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onBookClick }) => {
  return (
    <section className="relative overflow-hidden bg-[#142A40] py-24 text-[#FAFAF7] sm:py-32">
      {/* Subtle Ambient Photo & Gradient Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/images/gallery-smile.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#142A40]/92 via-[#142A40]/80 to-[#142A40]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8"
      >
        <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C6A66B] uppercase">
          Smile Dental Clinic · Sector 38-D, Chandigarh
        </p>

        <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-[1.08] font-bold tracking-[-0.02em] text-[#FAFAF7] sm:text-5xl lg:text-6xl">
          A BEAUTIFUL SMILE{' '}
          <span className="font-[family-name:var(--font-editorial)] italic font-medium text-[#D9F0ED]">
            BEGINS WITH CARE.
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#D9F0ED]/85 sm:text-lg">
          Your smile deserves attention. Let us help you take the next step.
        </p>

        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex items-center gap-2.5 rounded-xl bg-[#167C80] px-8 py-4 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.1em] text-white uppercase shadow-[0_14px_30px_-8px_rgba(22,124,128,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1A8F94] cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Your Appointment</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
