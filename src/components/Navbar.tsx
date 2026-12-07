import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, Menu, Phone, X } from 'lucide-react';
import { CLINIC_CONFIG, NAV_LINKS } from '../config/clinic';
import { PearlLogo } from './PearlLogo';

interface NavbarProps {
  onNavigate: (targetId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);

      // Active section tracking
      const scrollMid = window.scrollY + window.innerHeight * 0.35;
      let current: string = 'home';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollMid) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'px-3 pt-3 sm:px-6 sm:pt-4' : 'px-3 pt-3 sm:px-6 sm:pt-5'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 py-3 sm:px-6 transition-all duration-500 ${
          isScrolled
            ? 'pearl-glass border-[#142A40]/10 shadow-[0_14px_40px_-14px_rgba(20,42,64,0.14)]'
            : 'border-white/15 bg-[#142A40]/30 backdrop-blur-md shadow-[0_10px_30px_-12px_rgba(0,0,0,0.22)]'
        }`}
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167C80] rounded-xl"
          aria-label="Pearl Dental and Implant Clinic Home"
        >
          <PearlLogo variant={isScrolled ? 'dark' : 'light'} />
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`group relative py-1.5 text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-300 ${
                    isScrolled
                      ? isActive
                        ? 'text-[#167C80]'
                        : 'text-[#28343C] hover:text-[#142A40]'
                      : isActive
                        ? 'text-[#D9F0ED]'
                        : 'text-[#FAFAF7]/90 hover:text-white'
                  }`}
                >
                  {link.label}
                  {/* Active indicator & hover underline */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-300 ${
                      isScrolled ? 'bg-[#167C80]' : 'bg-[#D9F0ED]'
                    } ${
                      isActive
                        ? 'w-full opacity-100'
                        : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-80'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA & Mobile toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={(e) => handleLinkClick(e, 'book')}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#167C80] px-4 py-2.5 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.08em] text-white uppercase shadow-[0_8px_20px_-6px_rgba(22,124,128,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#12686B] hover:shadow-[0_12px_26px_-6px_rgba(22,124,128,0.58)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9F0ED] cursor-pointer"
          >
            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book an Appointment</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
              isScrolled
                ? 'border-[#142A40]/15 bg-[#FAFAF7] text-[#142A40]'
                : 'border-white/25 bg-white/10 text-white'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-[#142A40]/10 bg-[#FAFAF7]/98 p-5 shadow-[0_24px_50px_-14px_rgba(20,42,64,0.22)] backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035 }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.id)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#D9F0ED]/65 text-[#142A40]'
                          : 'text-[#28343C] hover:bg-[#F2F0EA]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#167C80]" />
                      )}
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-[#142A40]/10 pt-4">
              <button
                type="button"
                onClick={(e) => handleLinkClick(e, 'book')}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#167C80] px-5 py-3.5 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.08em] text-white uppercase shadow-md"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book an Appointment</span>
              </button>
              <a
                href={CLINIC_CONFIG.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#142A40]/15 bg-[#F2F0EA] px-5 py-3 text-sm font-medium text-[#142A40]"
              >
                <Phone className="h-4 w-4 text-[#167C80]" aria-hidden="true" />
                <span>Call {CLINIC_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
