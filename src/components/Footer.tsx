import React from 'react';
import { ArrowUpRight, CalendarCheck, Instagram, MapPin, Phone } from 'lucide-react';
import { CLINIC_CONFIG, NAV_LINKS, SERVICES } from '../config/clinic';
import { SmileLogo } from './SmileLogo';

interface FooterProps {
  onNavigate: (targetId: string) => void;
  onSelectTreatment: (reasonValue: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectTreatment,
}) => {
  return (
    <footer className="bg-[#142A40] text-[#FAFAF7] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <SmileLogo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FAFAF7]/78">
              Comprehensive dental consultations, implants, clear aligners, root canal
              care, and smile aesthetics in Sector 38-D, Chandigarh.
            </p>
            <p className="mt-5 font-[family-name:var(--font-editorial)] italic text-lg text-[#D9F0ED]">
              &ldquo;{CLINIC_CONFIG.footerStatement}&rdquo;
            </p>

            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#167C80] px-5 py-3 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#1A8F94] cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.2em] text-[#C6A66B] uppercase">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-[#FAFAF7]/80 transition-colors hover:text-[#D9F0ED]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Dental Treatments */}
          <div className="lg:col-span-3">
            <h3 className="font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.2em] text-[#C6A66B] uppercase">
              Dental Treatments
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(service.reasonValue)}
                    className="text-left text-[#FAFAF7]/80 transition-colors hover:text-[#D9F0ED] cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact, Instagram & Maps */}
          <div className="lg:col-span-3">
            <h3 className="font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.2em] text-[#C6A66B] uppercase">
              Visit &amp; Connect
            </h3>
            <div className="mt-5 space-y-4 text-sm text-[#FAFAF7]/82">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9F0ED]" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {CLINIC_CONFIG.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#D9F0ED]" aria-hidden="true" />
                <a
                  href={CLINIC_CONFIG.phoneHref}
                  className="font-medium text-[#FAFAF7] transition-colors hover:text-[#D9F0ED]"
                >
                  {CLINIC_CONFIG.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Instagram className="h-4 w-4 shrink-0 text-[#D9F0ED]" aria-hidden="true" />
                <a
                  href={CLINIC_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#FAFAF7] transition-colors hover:text-[#D9F0ED]"
                >
                  {CLINIC_CONFIG.instagramHandle}
                </a>
              </div>

              <a
                href={CLINIC_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-[#D9F0ED] uppercase transition-colors hover:text-white"
              >
                <span>Open Google Maps Directions</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-8 text-xs text-[#FAFAF7]/65 sm:flex-row sm:items-center">
          <p>
            &copy; {CLINIC_CONFIG.copyrightYear} {CLINIC_CONFIG.name}. All rights
            reserved.
          </p>
          <p>{CLINIC_CONFIG.footerStatement}</p>
        </div>
      </div>
    </footer>
  );
};
