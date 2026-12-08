import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, ShieldCheck } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { SectionHeading } from './SectionHeading';

interface DoctorProfileProps {
  onBookConsultation: () => void;
}

export const DoctorProfile: React.FC<DoctorProfileProps> = ({
  onBookConsultation,
}) => {
  const focusAreas = [
    'Dental Implants & Tooth Replacement',
    'Clear Aligners & Orthodontic Care',
    'Root Canal & Restorative Dentistry',
    'Cosmetic & Smile Designing',
  ];

  return (
    <section
      id="our-doctor"
      className="relative overflow-hidden bg-[#FAFAF7] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Clinical Consultation Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative lg:col-span-5"
          >
            <div className="group relative aspect-[4/4.6] w-full overflow-hidden rounded-[2rem] border border-[#142A40]/10 bg-[#F2F0EA] shadow-[0_28px_60px_-22px_rgba(20,42,64,0.16)]">
              <img
                src="/images/treatment-general.jpg"
                alt="Dentist consulting warmly with a patient during an appointment"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142A40]/55 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/25 bg-[#142A40]/80 p-4 text-[#FAFAF7] backdrop-blur-md">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#D9F0ED] uppercase">
                  Smile Dental Clinic · Sector 38-D
                </p>
                <p className="mt-1 font-[family-name:var(--font-editorial)] text-xl italic text-[#FAFAF7]">
                  {CLINIC_CONFIG.doctorName}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Doctor Information */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <SectionHeading
              label="Meet Our Doctor"
              title="YOUR SMILE IS IN CARING HANDS."
            />

            <div
              className="my-6 h-[1.5px] w-24 rounded-full bg-gradient-to-r from-[#C6A66B] to-[#167C80]"
              aria-hidden="true"
            />

            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.01em] text-[#142A40] sm:text-3xl">
              {CLINIC_CONFIG.doctorName}
            </h3>

            <p className="mt-4 text-base leading-[1.85] text-[#28343C]/90 sm:text-lg">
              At Smile Dental Clinic, {CLINIC_CONFIG.doctorName} is associated with
              providing dental care across a range of treatment needs, including
              restorative, cosmetic and implant-related dentistry.
            </p>

            {/* Clinical Focus Areas */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {focusAreas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-3 rounded-xl border border-[#142A40]/10 bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#142A40] shadow-[0_8px_20px_-14px_rgba(20,42,64,0.1)]"
                >
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#167C80]" aria-hidden="true" />
                  <span>{area}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#167C80] px-7 py-4 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.1em] text-white uppercase shadow-[0_14px_30px_-10px_rgba(22,124,128,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#12686B] cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book a Consultation</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
