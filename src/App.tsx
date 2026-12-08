import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Hero } from './components/Hero';
import { BrandIntro } from './components/BrandIntro';
import { Treatments } from './components/Treatments';
import { WhyChooseUs } from './components/WhyChooseUs';
import { DoctorProfile } from './components/DoctorProfile';
import { InteractiveTooth3D } from './components/InteractiveTooth3D';
import { PatientJourney } from './components/PatientJourney';
import { ClinicGallery } from './components/ClinicGallery';
import { PatientReviews } from './components/PatientReviews';
import { DentalFAQ } from './components/DentalFAQ';
import { AppointmentSection } from './components/AppointmentSection';
import { LocationContact } from './components/LocationContact';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [preselectedReason, setPreselectedReason] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((targetId: string) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectTreatment = useCallback(
    (reasonValue: string) => {
      setPreselectedReason(reasonValue);
      scrollToSection('book');
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAF7] text-[#28343C]">
        <ScrollProgressBar />
        <Navbar onNavigate={scrollToSection} />

        <main>
          <Hero
            onBookClick={() => scrollToSection('book')}
            onExploreClick={() => scrollToSection('treatments')}
          />

          <BrandIntro onDiscoverClick={() => scrollToSection('why-choose-us')} />

          <Treatments onSelectTreatment={handleSelectTreatment} />

          <WhyChooseUs />

          <DoctorProfile onBookConsultation={() => scrollToSection('book')} />

          <InteractiveTooth3D />

          <PatientJourney />

          <ClinicGallery />

          <PatientReviews />

          <DentalFAQ />

          <AppointmentSection preselectedReason={preselectedReason} />

          <LocationContact />

          <FinalCTA onBookClick={() => scrollToSection('book')} />
        </main>

        <Footer
          onNavigate={scrollToSection}
          onSelectTreatment={handleSelectTreatment}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
