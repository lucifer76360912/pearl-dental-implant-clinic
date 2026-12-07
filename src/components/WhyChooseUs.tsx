import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHY_CHOOSE_FEATURES } from '../config/clinic';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export const WhyChooseUs: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.why-card',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.why-grid',
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.why-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.why-grid',
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#142A40] py-20 text-[#FAFAF7] sm:py-28 lg:py-32"
    >
      {/* Subtle atmospheric pearl/aqua glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-[#167C80]/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-[#C6A66B]/12 blur-[100px]"
      />

      {/* Subtle floating 3D-inspired sculpted pearl rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-16 hidden lg:block opacity-35"
      >
        <div className="relative h-44 w-44">
          <div className="absolute inset-0 rounded-full border border-[#D9F0ED]/25" />
          <div className="absolute inset-5 rounded-full border border-[#C6A66B]/30 rotate-12" />
          <div className="pearl-orb-shimmer absolute right-4 top-8 h-7 w-7 rounded-full opacity-80" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          label="Why Choose Pearl Dental"
          title="CARE THAT PUTS YOU AT EASE."
          subtitle="Thoughtful dental care shaped around comfort, clear communication, and clinical cleanliness."
          theme="dark"
        />

        <div className="why-grid mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {WHY_CHOOSE_FEATURES.map((item) => (
            <div
              key={item.number}
              className="why-card group relative flex flex-col justify-between rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-all duration-400 hover:-translate-y-1 hover:border-[#D9F0ED]/30 hover:bg-white/[0.07]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-editorial)] text-2xl font-medium text-[#C6A66B]">
                    {item.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full bg-[#D9F0ED]/50 transition-transform duration-300 group-hover:scale-125 group-hover:bg-[#D9F0ED]"
                  />
                </div>

                <div
                  className="why-line my-5 h-[1px] w-full origin-left bg-gradient-to-r from-[#C6A66B]/60 via-[#D9F0ED]/35 to-transparent"
                  aria-hidden="true"
                />

                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[0.02em] text-[#FAFAF7] uppercase">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D9F0ED]/85">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
