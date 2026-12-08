import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface BrandIntroProps {
  onDiscoverClick: () => void;
}

export const BrandIntro: React.FC<BrandIntroProps> = ({ onDiscoverClick }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const pearlRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: 'inset(8% 0% 8% 0% round 1.75rem)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 1.75rem)',
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.1 },
          {
            scale: 1,
            duration: 1.3,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      if (pearlRef.current) {
        gsap.to(pearlRef.current, {
          y: -14,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      gsap.fromTo(
        '.intro-reveal',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAFAF7] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Clinic consultation visual + floating label */}
          <div className="relative lg:col-span-6">
            <div
              ref={imageWrapRef}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-[#F2F0EA] shadow-[0_28px_60px_-20px_rgba(20,42,64,0.16)]"
            >
              <img
                ref={imageRef}
                src="/images/gallery-lounge.jpg"
                alt="Bright modern dental clinic aesthetic in warm ivory and natural daylight"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142A40]/20 via-transparent to-transparent" />
            </div>

            <div
              ref={pearlRef}
              aria-hidden="true"
              className="pearl-orb-shimmer absolute -right-4 -bottom-5 hidden sm:flex h-20 w-20 items-center justify-center rounded-full border border-white/80"
            >
              <div className="h-3 w-3 rounded-full bg-[#C6A66B]/45" />
            </div>

            <div className="intro-reveal absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-xs rounded-2xl border border-white/60 bg-[#FAFAF7]/92 p-4 shadow-[0_14px_34px_-12px_rgba(20,42,64,0.18)] backdrop-blur-md">
              <p className="font-[family-name:var(--font-editorial)] italic text-base text-[#142A40]">
                &ldquo;Your Dental Care Partner.&rdquo;
              </p>
              <p className="mt-1 text-[11px] font-medium tracking-[0.14em] text-[#167C80] uppercase">
                Calm · Transparent · Patient-First
              </p>
            </div>
          </div>

          {/* Right: Editorial Brand Copy */}
          <div className="lg:col-span-6">
            <div className="intro-reveal mb-4 inline-flex items-center gap-2.5">
              <span className="h-[1px] w-7 bg-[#167C80]" aria-hidden="true" />
              <span className="font-[family-name:var(--font-display)] text-[11px] font-semibold tracking-[0.22em] text-[#167C80] uppercase">
                Welcome to Smile Dental Clinic
              </span>
            </div>

            <h2 className="intro-reveal font-[family-name:var(--font-display)] text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-[#142A40] sm:text-4xl lg:text-[3rem]">
              A HEALTHIER SMILE{' '}
              <span className="font-[family-name:var(--font-editorial)] italic font-medium text-[#167C80]">
                STARTS HERE.
              </span>
            </h2>

            <p className="intro-reveal mt-6 text-base leading-[1.8] text-[#28343C]/90 sm:text-lg">
              At Smile Dental Clinic, we believe dental care should be comfortable,
              transparent, and centered around every patient&apos;s needs. Led by Dr.
              Sumeet Gupta, our clinic brings together modern dental treatments and a
              patient-focused approach to help individuals and families care for their
              smiles.
            </p>

            {/* Three Clinic Values */}
            <div className="intro-reveal mt-8 grid grid-cols-1 gap-4 border-y border-[#142A40]/10 py-6 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C6A66B] uppercase">
                  01 —
                </p>
                <p className="mt-1 text-sm font-semibold text-[#142A40] uppercase tracking-[0.04em]">
                  Patient Comfort.
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C6A66B] uppercase">
                  02 —
                </p>
                <p className="mt-1 text-sm font-semibold text-[#142A40] uppercase tracking-[0.04em]">
                  Modern Dentistry.
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C6A66B] uppercase">
                  03 —
                </p>
                <p className="mt-1 text-sm font-semibold text-[#142A40] uppercase tracking-[0.04em]">
                  Personalized Care.
                </p>
              </div>
            </div>

            <div className="intro-reveal mt-8">
              <button
                type="button"
                onClick={onDiscoverClick}
                className="group inline-flex items-center gap-3 rounded-xl bg-[#142A40] px-7 py-4 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.1em] text-[#FAFAF7] uppercase shadow-[0_14px_28px_-10px_rgba(20,42,64,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#167C80] cursor-pointer"
              >
                <span>Get to Know Us</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
