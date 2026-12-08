import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { DENTAL_FAQS } from '../config/clinic';
import { SectionHeading } from './SectionHeading';

export const DentalFAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(DENTAL_FAQS[0].id);

  return (
    <section
      id="faq"
      className="relative bg-[#FFFFFF] py-20 sm:py-28 lg:py-32 border-t border-[#142A40]/8"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <SectionHeading
            label="Dental Care FAQ"
            title="QUESTIONS ABOUT YOUR DENTAL CARE?"
            subtitle="Helpful general guidance for your visit. For advice specific to your oral health, please consult Dr. Sumeet Gupta in clinic."
            align="center"
          />
        </div>

        <div className="mt-12 space-y-3.5">
          {DENTAL_FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? 'border-[#167C80]/35 bg-[#FAFAF7] shadow-[0_12px_30px_-18px_rgba(20,42,64,0.14)]'
                    : 'border-[#142A40]/10 bg-[#FAFAF7]/65 hover:border-[#167C80]/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167C80]"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-[family-name:var(--font-editorial)] text-lg italic text-[#C6A66B]">
                      0{idx + 1}
                    </span>
                    <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[#142A40] sm:text-lg">
                      {item.question}
                    </span>
                  </div>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#167C80] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#142A40]/8 px-6 pt-4 pb-6 pl-14 text-sm leading-relaxed text-[#28343C]/85 sm:text-[15px]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
