import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

interface SmileShowcaseProps {
  onBookConsultation: () => void;
}

const SMILE_GALLERY_CARDS = [
  {
    id: 'natural-harmony',
    focus: 'Natural Aesthetics',
    title: 'Thoughtful Smile Harmony',
    description:
      'Every smile has distinct proportions and natural character. Consultations focus on understanding what feels authentic and comfortable for you.',
    image: '/images/gallery-smile.jpg',
    alt: 'Natural candid smile portrait in soft morning daylight',
  },
  {
    id: 'calm-consult',
    focus: 'Patient Comfort',
    title: 'Unrushed Clinical Conversations',
    description:
      'Understanding your options clearly before any care begins helps make dental visits calmer and more reassuring.',
    image: '/images/treatment-general.jpg',
    alt: 'Dentist speaking calmly with a patient in a bright consultation room',
  },
  {
    id: 'clean-environment',
    focus: 'Clinical Environment',
    title: 'Calm, Hygienic Spaces',
    description:
      'Designed around soft natural light, tidy treatment spaces, and attentive patient care at every visit.',
    image: '/images/gallery-hygiene.jpg',
    alt: 'Clean modern dental suite with organized clinical instruments',
  },
] as const;

export const SmileShowcase: React.FC<SmileShowcaseProps> = ({
  onBookConsultation,
}) => {
  const [selectedFocus, setSelectedFocus] = useState<string>('All');
  const focuses = ['All', 'Natural Aesthetics', 'Patient Comfort', 'Clinical Environment'];

  const visibleCards =
    selectedFocus === 'All'
      ? SMILE_GALLERY_CARDS
      : SMILE_GALLERY_CARDS.filter((c) => c.focus === selectedFocus);

  return (
    <section
      id="smile-showcase"
      className="relative bg-[#F2F0EA]/65 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            label="Smile-Care Showcase"
            title="EVERY SMILE HAS A STORY."
            subtitle="Explore our approach to natural smile aesthetics, gentle consultations, and everyday oral care."
          />

          {/* Interactive Focus Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Smile care focus filter">
            {focuses.map((focus) => {
              const active = selectedFocus === focus;
              return (
                <button
                  key={focus}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFocus(focus)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 cursor-pointer ${
                    active
                      ? 'bg-[#142A40] text-[#FAFAF7] shadow-sm'
                      : 'border border-[#142A40]/12 bg-[#FAFAF7] text-[#28343C] hover:border-[#167C80]/40 hover:bg-[#D9F0ED]/40'
                  }`}
                >
                  {focus}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {visibleCards.map((card, index) => (
            <motion.article
              key={card.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group overflow-hidden rounded-[1.75rem] border border-[#142A40]/8 bg-[#FFFFFF] shadow-[0_14px_38px_-18px_rgba(20,42,64,0.12)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_54px_-20px_rgba(20,42,64,0.18)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F0EA]">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[#FAFAF7]/92 px-3 py-1 text-[10.5px] font-semibold tracking-[0.14em] text-[#167C80] uppercase backdrop-blur-sm">
                  {card.focus}
                </span>
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#142A40]">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#28343C]/85">
                  {card.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Honest transparent notice */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#142A40]/10 bg-[#FAFAF7] px-6 py-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#167C80]" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-[#28343C]/80 sm:text-sm">
              <strong className="font-semibold text-[#142A40]">
                Patient-First Transparency:
              </strong>{' '}
              Illustrative smile-care visuals are shown above. Suitability and
              individual outcomes vary and are discussed personally during clinical
              consultation.
            </p>
          </div>
          <button
            type="button"
            onClick={onBookConsultation}
            className="inline-flex shrink-0 items-center gap-2 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.08em] text-[#167C80] uppercase transition-colors hover:text-[#142A40] cursor-pointer"
          >
            <span>Request a Consultation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
