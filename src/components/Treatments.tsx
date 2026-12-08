import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../config/clinic';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

interface TreatmentsProps {
  onSelectTreatment: (reasonValue: string) => void;
}

export const Treatments: React.FC<TreatmentsProps> = ({ onSelectTreatment }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-card',
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="treatments"
      ref={sectionRef}
      className="relative bg-[#F2F0EA]/70 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            label="Our Dental Treatments"
            title="COMPLETE CARE FOR EVERY SMILE."
            subtitle="Explore implants, clear aligners, root canal care, teeth whitening, orthodontics, and restorative treatments tailored to your needs."
          />

          <p className="max-w-xs text-xs leading-relaxed text-[#28343C]/70 lg:text-right">
            Suitability for each treatment is discussed personally following an
            in-clinic dental assessment.
          </p>
        </div>

        <div className="services-grid mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {SERVICES.map((service: ServiceItem) => (
            <article
              key={service.id}
              onClick={() => onSelectTreatment(service.reasonValue)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTreatment(service.reasonValue);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Explore ${service.title}`}
              className="service-card group flex cursor-pointer flex-col overflow-hidden rounded-[1.5rem] border border-[#142A40]/8 bg-[#FFFFFF] shadow-[0_12px_34px_-16px_rgba(20,42,64,0.1)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#167C80]/25 hover:bg-[#FAFAF7] hover:shadow-[0_26px_54px_-18px_rgba(20,42,64,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167C80]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F0EA]">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142A40]/20 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />

                <span className="absolute top-4 left-4 inline-flex items-center rounded-full bg-[#FAFAF7]/92 px-3 py-1 font-[family-name:var(--font-display)] text-[11px] font-bold tracking-[0.14em] text-[#142A40] backdrop-blur-sm">
                  {service.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.015em] text-[#142A40] transition-colors duration-300 group-hover:text-[#167C80]">
                      {service.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#142A40]/12 bg-[#FAFAF7] text-[#142A40] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#167C80] group-hover:bg-[#167C80] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#28343C]/85">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#142A40]/8 pt-4 text-[11px]">
                  <span className="text-[#28343C]/65">{service.consultationNote}</span>
                  <span className="ml-2 shrink-0 font-[family-name:var(--font-button)] font-semibold tracking-[0.06em] text-[#167C80] uppercase opacity-80 transition-opacity group-hover:opacity-100">
                    Explore
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
