import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarCheck, ClipboardCheck, HeartHandshake, Stethoscope } from 'lucide-react';
import { PATIENT_JOURNEY_STEPS } from '../config/clinic';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [CalendarCheck, Stethoscope, ClipboardCheck, HeartHandshake];

export const PatientJourney: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (desktopLineRef.current) {
        gsap.fromTo(
          desktopLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.journey-steps',
              start: 'top 76%',
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        '.journey-step',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.journey-steps',
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative bg-[#D9F0ED]/45 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            label="The Patient Journey"
            title="YOUR JOURNEY TO A HEALTHIER SMILE."
            subtitle="A clear, comfortable four-step pathway from initial discussion to ongoing oral health."
          />
          <p className="max-w-xs text-xs leading-relaxed text-[#28343C]/75 lg:text-right">
            Treatment steps and visits vary depending on your individual dental
            assessment.
          </p>
        </div>

        <div className="journey-steps relative mt-14">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-[6%] right-[6%] h-[2px] bg-[#142A40]/12"
          >
            <div
              ref={desktopLineRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#167C80] via-[#C6A66B] to-[#167C80]"
            />
          </div>

          <div
            aria-hidden="true"
            className="lg:hidden absolute top-4 bottom-4 left-7 w-[2px] bg-gradient-to-b from-[#167C80]/60 via-[#C6A66B]/50 to-[#167C80]/20"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-7">
            {PATIENT_JOURNEY_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <div
                  key={step.number}
                  className="journey-step relative flex items-start gap-5 pl-1 lg:flex-col lg:gap-0 lg:pl-0"
                >
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#167C80]/30 bg-[#FFFFFF] shadow-[0_8px_22px_-8px_rgba(22,124,128,0.4)] lg:h-16 lg:w-16">
                    <Icon className="h-6 w-6 text-[#167C80]" aria-hidden="true" />
                  </div>

                  <div className="flex-1 rounded-2xl border border-[#142A40]/8 bg-[#FFFFFF] p-6 shadow-[0_10px_28px_-16px_rgba(20,42,64,0.1)] lg:mt-7 lg:w-full">
                    <span className="text-[10.5px] font-semibold tracking-[0.2em] text-[#C6A66B] uppercase">
                      Step {step.number}
                    </span>
                    <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold tracking-[0.02em] text-[#142A40] uppercase">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#28343C]/85">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
