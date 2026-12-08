import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, MessageSquareHeart } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { SectionHeading } from './SectionHeading';

export const PatientReviews: React.FC = () => {
  return (
    <section
      id="reviews"
      className="relative bg-[#FAFAF7] py-20 sm:py-24 lg:py-28 border-t border-[#142A40]/8"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              label="Patient Feedback"
              title="TRUST BUILT ONE SMILE AT A TIME."
              subtitle="We rely strictly on genuine, verified patient experiences rather than fabricated testimonials. Read feedback shared directly by patients on Google Maps."
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <div className="rounded-[2rem] border border-[#142A40]/10 bg-[#FFFFFF] p-7 sm:p-8 shadow-[0_20px_50px_-22px_rgba(20,42,64,0.14)]">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D9F0ED] text-[#167C80]">
                <MessageSquareHeart className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-bold text-[#142A40]">
                Verified Google Maps Profile
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#28343C]/85">
                Explore authentic patient reviews, clinic photos, and location details
                directly on Smile Dental Clinic&apos;s official Google Maps listing.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={CLINIC_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#142A40] px-5 py-3.5 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.08em] text-[#FAFAF7] uppercase transition-colors hover:bg-[#167C80]"
                >
                  <span>View Google Reviews</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={CLINIC_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#142A40]/15 bg-[#F2F0EA] px-5 py-3.5 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.08em] text-[#142A40] uppercase transition-colors hover:bg-[#D9F0ED]"
                >
                  <Instagram className="h-4 w-4 text-[#167C80]" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
