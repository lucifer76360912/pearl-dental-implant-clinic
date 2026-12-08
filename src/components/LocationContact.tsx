import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { CLINIC_CONFIG, buildClinicWhatsAppUrl } from '../config/clinic';
import { SectionHeading } from './SectionHeading';

export const LocationContact: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative bg-[#FAFAF7] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          label="Location & Contact"
          title="VISIT SMILE DENTAL CLINIC."
          subtitle="Located at Community Centre, SCO 167, Market Road, near Pro Ultimate Gym, Sector 38-D, Chandigarh."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="flex flex-col justify-between rounded-[2rem] border border-[#142A40]/10 bg-[#FFFFFF] p-7 sm:p-9 shadow-[0_20px_50px_-24px_rgba(20,42,64,0.14)] lg:col-span-5"
          >
            <div>
              <span className="inline-block rounded-full bg-[#D9F0ED] px-3.5 py-1 text-[10.5px] font-semibold tracking-[0.18em] text-[#142A40] uppercase">
                Sector 38-D · Chandigarh
              </span>

              <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#142A40]">
                {CLINIC_CONFIG.name}
              </h3>

              <div className="mt-5 flex items-start gap-3.5 text-sm leading-relaxed text-[#28343C]/90 sm:text-base">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-[#167C80]"
                  aria-hidden="true"
                />
                <address className="not-italic">
                  {CLINIC_CONFIG.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="mt-6 border-t border-[#142A40]/10 pt-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C6A66B] uppercase">
                  Phone &amp; WhatsApp
                </p>
                <a
                  href={CLINIC_CONFIG.phoneHref}
                  className="mt-2 inline-flex items-center gap-2.5 font-[family-name:var(--font-display)] text-xl font-bold text-[#142A40] transition-colors hover:text-[#167C80]"
                >
                  <Phone className="h-5 w-5 text-[#167C80]" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.phoneDisplay}</span>
                </a>
                <p className="mt-2 text-xs text-[#28343C]/70">
                  Please call or message on WhatsApp to confirm consultation timings and
                  availability.
                </p>
              </div>
            </div>

            {/* 4 Action Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={CLINIC_CONFIG.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#142A40] px-4 py-3.5 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.08em] text-[#FAFAF7] uppercase shadow-md transition-colors hover:bg-[#167C80]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={CLINIC_CONFIG.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#167C80] px-4 py-3.5 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#12686B]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={buildClinicWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#167C80]/35 bg-[#D9F0ED]/45 px-4 py-3.5 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.08em] text-[#142A40] uppercase transition-colors hover:bg-[#D9F0ED]"
              >
                <MessageCircle className="h-4 w-4 text-[#167C80]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={CLINIC_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#142A40]/15 bg-[#F2F0EA] px-4 py-3.5 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.08em] text-[#142A40] uppercase transition-colors hover:bg-[#D9F0ED]"
              >
                <Instagram className="h-4 w-4 text-[#167C80]" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Embedded Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="relative min-h-[360px] overflow-hidden rounded-[2rem] border border-[#142A40]/10 bg-[#F2F0EA] shadow-[0_20px_50px_-24px_rgba(20,42,64,0.14)] lg:col-span-7"
          >
            <iframe
              title="Smile Dental Clinic Location on Google Maps — Sector 38-D, Chandigarh"
              src={CLINIC_CONFIG.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[360px] w-full border-0 lg:min-h-[460px]"
            />
            <a
              href={CLINIC_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 rounded-full border border-[#142A40]/15 bg-[#FAFAF7]/95 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#142A40] shadow-md backdrop-blur-sm transition-colors hover:bg-[#142A40] hover:text-[#FAFAF7]"
            >
              Open Sector 38-D in Google Maps ↗
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
