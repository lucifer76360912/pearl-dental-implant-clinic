import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick, onExploreClick }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-kicker',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7, delay: 0.15 }
      )
        .fromTo(
          '.hero-word',
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.08,
          },
          '-=0.35'
        )
        .fromTo(
          '.hero-accent-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.75 },
          '-=0.45'
        )
        .fromTo(
          '.hero-sub',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75 },
          '-=0.45'
        )
        .fromTo(
          '.hero-cta',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 },
          '-=0.45'
        )
        .fromTo(
          '.hero-floating-pill',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.75 },
          '-=0.45'
        );

      if (videoWrapRef.current && window.matchMedia('(min-width: 768px)').matches) {
        gsap.to(videoWrapRef.current, {
          yPercent: 14,
          scale: 1.07,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const line1Words = ['YOUR', 'SMILE.'];
  const line2Words = ['OUR', 'PASSION.'];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#142A40] text-[#FAFAF7]"
    >
      {/* Fullscreen Background Video + Poster Fallback */}
      <div
        ref={videoWrapRef}
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        <img
          src={CLINIC_CONFIG.heroPosterSrc}
          alt="Dentist consulting warmly with a patient in a bright modern dental studio"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
            videoReady && !videoFailed ? 'opacity-0' : 'opacity-100 scale-[1.03]'
          }`}
        />

        {!videoFailed && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={CLINIC_CONFIG.heroPosterSrc}
            onCanPlay={() => setVideoReady(true)}
            onLoadedData={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
            aria-label="Modern dental consultation video"
            className={`h-full w-full object-cover object-center transition-opacity duration-1000 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              filter: 'saturate(0.92) contrast(1.03) brightness(0.9)',
            }}
          >
            <source src={CLINIC_CONFIG.heroVideoSrc} type="video/mp4" />
          </video>
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-[#142A40]/88 via-[#142A40]/58 to-[#142A40]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#142A40]/80 via-transparent to-[#142A40]/45" />
      </div>

      {/* Subtle floating pearl particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute right-[14%] top-[22%] h-3 w-3 rounded-full bg-white/35 blur-[0.5px] animate-pulse" />
        <div className="hidden md:block absolute right-[28%] bottom-[26%] h-4 w-4 rounded-full bg-[#D9F0ED]/30 shadow-[0_0_20px_rgba(217,240,237,0.45)] animate-pulse" />
        <div className="hidden lg:block absolute right-[8%] top-[52%] h-2 w-2 rounded-full bg-[#C6A66B]/60" />
      </div>

      {/* Main Hero Composition */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-24 sm:px-8 lg:px-10"
      >
        <div className="max-w-2xl lg:max-w-3xl">
          <div className="hero-kicker mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#D9F0ED]" />
            <span className="font-[family-name:var(--font-display)] text-[11px] font-semibold tracking-[0.22em] text-[#FAFAF7] uppercase">
              SMILE DENTAL CLINIC | CHANDIGARH
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-[2.75rem] leading-[1.04] font-bold tracking-[-0.025em] text-[#FAFAF7] sm:text-6xl md:text-7xl lg:text-[4.75rem]">
            <span className="block overflow-hidden pb-1">
              {line1Words.map((word, idx) => (
                <span
                  key={word + idx}
                  className="hero-word mr-[0.26em] inline-block will-change-transform"
                >
                  {word}
                </span>
              ))}
            </span>
            <span className="block overflow-hidden pt-1 text-[#D9F0ED]">
              {line2Words.map((word, idx) => (
                <span
                  key={word + idx}
                  className={`hero-word inline-block will-change-transform ${
                    word === 'PASSION.'
                      ? 'font-[family-name:var(--font-editorial)] italic font-medium text-[#FAFAF7]'
                      : 'mr-[0.26em]'
                  }`}
                >
                  {word}
                </span>
              ))}
            </span>
          </h1>

          <div
            className="hero-accent-line mt-6 h-[2px] w-24 origin-left rounded-full bg-gradient-to-r from-[#D9F0ED] to-[#C6A66B]"
            aria-hidden="true"
          />

          <p className="hero-sub mt-5 text-xs font-semibold tracking-[0.24em] text-[#D9F0ED] uppercase">
            MODERN DENTISTRY. PERSONALIZED CARE.
          </p>

          <p className="hero-sub mt-4 max-w-xl text-base leading-relaxed text-[#FAFAF7]/88 sm:text-lg md:text-[1.15rem]">
            Every smile deserves thoughtful care. Discover modern dental treatments designed
            around your comfort, confidence, and long-term oral health.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-9 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={onBookClick}
              className="hero-cta group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#167C80] px-7 py-4 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.1em] text-white uppercase shadow-[0_14px_30px_-8px_rgba(22,124,128,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1A8F94] cursor-pointer"
            >
              <span>Book Your Appointment</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onExploreClick}
              className="hero-cta inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-4 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.1em] text-[#FAFAF7] uppercase backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-white/18 cursor-pointer"
            >
              <span>Explore Our Treatments</span>
            </button>
          </div>

          <div className="hero-floating-pill mt-10 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-[#142A40]/55 px-4 py-2.5 backdrop-blur-md">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D9F0ED]/20 text-[#D9F0ED]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="flex flex-col">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#FAFAF7] uppercase">
                CREATING CONFIDENT SMILES.
              </span>
              <span className="text-[11px] text-[#D9F0ED]/80">
                Dr. Sumeet Gupta · Sector 38-D, Chandigarh
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <button
        type="button"
        onClick={() => {
          const about = document.getElementById('about');
          about?.scrollIntoView({ behavior: 'smooth' });
        }}
        aria-label="Scroll to clinic introduction"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[#FAFAF7]/75 transition-colors hover:text-white cursor-pointer"
      >
        <span className="text-[10px] font-medium tracking-[0.24em] uppercase">
          Scroll
        </span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/30 p-1">
          <ChevronDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
        </span>
      </button>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#FAFAF7] to-transparent"
      />
    </section>
  );
};
