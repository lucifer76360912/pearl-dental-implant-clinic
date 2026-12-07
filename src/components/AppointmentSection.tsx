import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import {
  CLINIC_CONFIG,
  PREFERRED_TIME_OPTIONS,
  REASON_FOR_VISIT_OPTIONS,
  buildClinicWhatsAppUrl,
} from '../config/clinic';
import { SectionHeading } from './SectionHeading';

interface AppointmentSectionProps {
  preselectedReason?: string;
}

interface FormState {
  fullName: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  reasonForVisit: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  preferredDate?: string;
  preferredTime?: string;
  reasonForVisit?: string;
}

interface SubmissionSuccess {
  referenceId?: string;
  whatsappUrl: string;
  mode: 'backend' | 'whatsapp-fallback';
  summary: FormState;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getMaxIsoDate(): string {
  const now = new Date();
  now.setMonth(now.getMonth() + 6);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isValidIndianMobile(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits);
  if (digits.length === 12 && digits.startsWith('91')) {
    return /^[6-9]\d{9}$/.test(digits.slice(2));
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return /^[6-9]\d{9}$/.test(digits.slice(1));
  }
  return false;
}

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({
  preselectedReason,
}) => {
  const todayIso = useMemo(() => getTodayIsoDate(), []);
  const maxIso = useMemo(() => getMaxIsoDate(), []);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    preferredDate: '',
    preferredTime: PREFERRED_TIME_OPTIONS[0],
    reasonForVisit: preselectedReason || REASON_FOR_VISIT_OPTIONS[0],
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmissionSuccess | null>(null);
  const [lastSubmittedSignature, setLastSubmittedSignature] = useState<string>('');

  useEffect(() => {
    if (preselectedReason) {
      setForm((prev) => ({ ...prev, reasonForVisit: preselectedReason }));
    }
  }, [preselectedReason]);

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    const name = data.fullName.trim();
    if (name.length < 2 || name.length > 80) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidIndianMobile(data.phone)) {
      next.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!data.preferredDate) {
      next.preferredDate = 'Please select your preferred date.';
    } else if (data.preferredDate < todayIso || data.preferredDate > maxIso) {
      next.preferredDate = 'Please pick a date between today and 6 months ahead.';
    }
    if (!data.preferredTime) {
      next.preferredTime = 'Please select a preferred time window.';
    }
    if (!data.reasonForVisit) {
      next.reasonForVisit = 'Please choose a reason for your visit.';
    }
    return next;
  };

  const buildLocalWhatsAppFallbackUrl = (data: FormState) => {
    const lines = [
      'Hello Pearl Dental and Implant Clinic,',
      'I would like to request an appointment enquiry:',
      '',
      `Name: ${data.fullName.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `Preferred Date: ${data.preferredDate}`,
      `Preferred Time: ${data.preferredTime}`,
      `Reason for Visit: ${data.reasonForVisit}`,
    ];
    if (data.message.trim()) {
      lines.push(`Message: ${data.message.trim()}`);
    }
    lines.push('', 'Please share available consultation timings.');
    return buildClinicWhatsAppUrl(lines.join('\n'));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    const signature = `${form.phone.replace(/\D/g, '')}|${form.preferredDate}|${form.reasonForVisit}`;
    if (signature === lastSubmittedSignature && submitted) {
      setSubmitError(
        'This enquiry was already submitted. You can open WhatsApp below or update your details for a new request.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('BACKEND_UNAVAILABLE');
      }

      const payload = await response.json();
      if (!response.ok) {
        if (payload?.errors) {
          setErrors(payload.errors);
        }
        setSubmitError(
          payload?.error || 'Could not submit your enquiry. Please review the form.'
        );
        return;
      }

      setLastSubmittedSignature(signature);
      setSubmitted({
        referenceId: payload.referenceId,
        whatsappUrl: payload.whatsappUrl || buildLocalWhatsAppFallbackUrl(form),
        mode: 'backend',
        summary: { ...form },
      });
    } catch {
      // Functional WhatsApp enquiry fallback when API backend isn't running (e.g. static host)
      const fallbackUrl = buildLocalWhatsAppFallbackUrl(form);
      setLastSubmittedSignature(signature);
      setSubmitted({
        whatsappUrl: fallbackUrl,
        mode: 'whatsapp-fallback',
        summary: { ...form },
      });
      window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="book"
      className="relative overflow-hidden bg-gradient-to-br from-[#D9F0ED]/55 via-[#FAFAF7] to-[#F2F0EA]/90 py-20 sm:py-28 lg:py-32"
    >
      {/* Decorative calm pearl backdrop orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-[#167C80]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left column: Reassurance copy & direct contact options */}
          <div className="lg:col-span-5">
            <SectionHeading
              label="Appointment Enquiry"
              title="LET'S TAKE CARE OF YOUR SMILE."
              subtitle="Have a dental concern or want to explore your treatment options? Get in touch with our clinic to request an appointment."
            />

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-[#142A40]/10 bg-[#FFFFFF]/90 p-5 shadow-[0_12px_30px_-18px_rgba(20,42,64,0.12)]">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#167C80] uppercase">
                  Direct Clinic Desk
                </p>
                <a
                  href={CLINIC_CONFIG.phoneHref}
                  className="mt-2 inline-flex items-center gap-2.5 font-[family-name:var(--font-display)] text-xl font-bold text-[#142A40] transition-colors hover:text-[#167C80]"
                >
                  <Phone className="h-5 w-5 text-[#167C80]" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.phoneDisplay}</span>
                </a>
                <p className="mt-2 text-xs leading-relaxed text-[#28343C]/75">
                  Prefer a quick message? Send your preferred date and concern directly
                  to our clinic WhatsApp desk.
                </p>
                <a
                  href={buildClinicWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#167C80]/30 bg-[#D9F0ED]/50 px-4 py-2.5 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.06em] text-[#142A40] uppercase transition-colors hover:bg-[#167C80] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#142A40]/8 bg-[#FAFAF7]/80 p-5 text-xs leading-relaxed text-[#28343C]/80">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#167C80]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#142A40]">Your Privacy Matters</p>
                  <p className="mt-1">
                    Your contact details and preferred time are used solely to respond
                    to your appointment enquiry. Please avoid sharing sensitive medical
                    records here; clinical history is discussed confidentially in
                    person.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Enquiry Form Card */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="rounded-[2rem] border border-[#142A40]/10 bg-[#FFFFFF] p-6 sm:p-9 shadow-[0_28px_64px_-24px_rgba(20,42,64,0.16)]"
            >
              {submitted ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D9F0ED] text-[#167C80]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#142A40]">
                    {submitted.mode === 'backend'
                      ? 'Appointment Enquiry Received'
                      : 'WhatsApp Enquiry Ready'}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#28343C]/85">
                    {submitted.mode === 'backend'
                      ? 'Thank you for reaching out to Pearl Dental and Implant Clinic. Your enquiry has been recorded. Please note that your appointment slot is not final until confirmed by our clinic team.'
                      : 'Your appointment enquiry message has been prepared for WhatsApp. Please send the message in WhatsApp so our clinic team can confirm available consultation timings.'}
                  </p>

                  <div className="mt-6 rounded-2xl border border-[#142A40]/10 bg-[#FAFAF7] p-5 text-sm">
                    {submitted.referenceId && (
                      <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-[#167C80] uppercase">
                        Enquiry Reference: {submitted.referenceId}
                      </p>
                    )}
                    <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs">
                      <div>
                        <dt className="text-[#28343C]/60">Patient Name</dt>
                        <dd className="font-semibold text-[#142A40]">
                          {submitted.summary.fullName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#28343C]/60">Phone Number</dt>
                        <dd className="font-semibold text-[#142A40]">
                          {submitted.summary.phone}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#28343C]/60">Preferred Date &amp; Time</dt>
                        <dd className="font-semibold text-[#142A40]">
                          {submitted.summary.preferredDate} · {submitted.summary.preferredTime}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#28343C]/60">Reason for Visit</dt>
                        <dd className="font-semibold text-[#142A40]">
                          {submitted.summary.reasonForVisit}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={submitted.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#167C80] px-6 py-3.5 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.08em] text-white uppercase shadow-md transition-colors hover:bg-[#12686B]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setForm({
                          fullName: '',
                          phone: '',
                          preferredDate: '',
                          preferredTime: PREFERRED_TIME_OPTIONS[0],
                          reasonForVisit: REASON_FOR_VISIT_OPTIONS[0],
                          message: '',
                        });
                      }}
                      className="inline-flex items-center justify-center rounded-xl border border-[#142A40]/15 bg-[#F2F0EA] px-5 py-3.5 text-xs font-semibold text-[#142A40] transition-colors hover:bg-[#D9F0ED]/50 cursor-pointer"
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="booking-full-name"
                        className="mb-1.5 block text-xs font-semibold tracking-[0.06em] text-[#142A40] uppercase"
                      >
                        Full Name <span className="text-[#167C80]">*</span>
                      </label>
                      <div className="relative">
                        <User
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#167C80]/70"
                          aria-hidden="true"
                        />
                        <input
                          id="booking-full-name"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Your full name"
                          value={form.fullName}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, fullName: e.target.value }))
                          }
                          aria-invalid={Boolean(errors.fullName)}
                          className={`w-full rounded-xl border bg-[#FAFAF7] py-3 pr-4 pl-10 text-sm text-[#142A40] placeholder:text-[#28343C]/45 focus:border-[#167C80] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D9F0ED] ${
                            errors.fullName ? 'border-red-400' : 'border-[#142A40]/15'
                          }`}
                        />
                      </div>
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="mb-1.5 block text-xs font-semibold tracking-[0.06em] text-[#142A40] uppercase"
                      >
                        Phone Number <span className="text-[#167C80]">*</span>
                      </label>
                      <div className="relative">
                        <Phone
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#167C80]/70"
                          aria-hidden="true"
                        />
                        <input
                          id="booking-phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          inputMode="tel"
                          placeholder="+91 98XXX XXXXX"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, phone: e.target.value }))
                          }
                          aria-invalid={Boolean(errors.phone)}
                          className={`w-full rounded-xl border bg-[#FAFAF7] py-3 pr-4 pl-10 text-sm text-[#142A40] placeholder:text-[#28343C]/45 focus:border-[#167C80] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D9F0ED] ${
                            errors.phone ? 'border-red-400' : 'border-[#142A40]/15'
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Preferred Date */}
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="mb-1.5 block text-xs font-semibold tracking-[0.06em] text-[#142A40] uppercase"
                      >
                        Preferred Date <span className="text-[#167C80]">*</span>
                      </label>
                      <div className="relative">
                        <Calendar
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#167C80]/70"
                          aria-hidden="true"
                        />
                        <input
                          id="booking-date"
                          name="preferredDate"
                          type="date"
                          required
                          min={todayIso}
                          max={maxIso}
                          value={form.preferredDate}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, preferredDate: e.target.value }))
                          }
                          aria-invalid={Boolean(errors.preferredDate)}
                          className={`w-full rounded-xl border bg-[#FAFAF7] py-3 pr-4 pl-10 text-sm text-[#142A40] focus:border-[#167C80] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D9F0ED] ${
                            errors.preferredDate
                              ? 'border-red-400'
                              : 'border-[#142A40]/15'
                          }`}
                        />
                      </div>
                      {errors.preferredDate && (
                        <p className="mt-1.5 text-xs text-red-600">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    {/* Preferred Time */}
                    <div>
                      <label
                        htmlFor="booking-time"
                        className="mb-1.5 block text-xs font-semibold tracking-[0.06em] text-[#142A40] uppercase"
                      >
                        Preferred Time <span className="text-[#167C80]">*</span>
                      </label>
                      <div className="relative">
                        <Clock
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#167C80]/70"
                          aria-hidden="true"
                        />
                        <select
                          id="booking-time"
                          name="preferredTime"
                          value={form.preferredTime}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, preferredTime: e.target.value }))
                          }
                          className="w-full rounded-xl border border-[#142A40]/15 bg-[#FAFAF7] py-3 pr-4 pl-10 text-sm text-[#142A40] focus:border-[#167C80] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D9F0ED]"
                        >
                          {PREFERRED_TIME_OPTIONS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Reason for Visit */}
                  <div>
                    <label
                      htmlFor="booking-reason"
                      className="mb-1.5 block text-xs font-semibold tracking-[0.06em] text-[#142A40] uppercase"
                    >
                      Reason for Visit <span className="text-[#167C80]">*</span>
                    </label>
                    <select
                      id="booking-reason"
                      name="reasonForVisit"
                      value={form.reasonForVisit}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, reasonForVisit: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#142A40]/15 bg-[#FAFAF7] px-4 py-3 text-sm text-[#142A40] focus:border-[#167C80] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D9F0ED]"
                    >
                      {REASON_FOR_VISIT_OPTIONS.map((reason) => (
                        <option key={reason} value={reason}>
                          {reason}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Additional Message */}
                  <div>
                    <label
                      htmlFor="booking-message"
                      className="mb-1.5 block text-xs font-semibold tracking-[0.06em] text-[#142A40] uppercase"
                    >
                      Additional Message{' '}
                      <span className="font-normal normal-case text-[#28343C]/60">
                        (Optional)
                      </span>
                    </label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows={3}
                      maxLength={500}
                      placeholder="Briefly let us know how we can help or any scheduling preference..."
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      className="w-full resize-y rounded-xl border border-[#142A40]/15 bg-[#FAFAF7] px-4 py-3 text-sm text-[#142A40] placeholder:text-[#28343C]/45 focus:border-[#167C80] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D9F0ED]"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#167C80] px-7 py-4 font-[family-name:var(--font-button)] text-xs font-semibold tracking-[0.1em] text-white uppercase shadow-[0_14px_30px_-10px_rgba(22,124,128,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#12686B] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {isSubmitting
                          ? 'Sending Enquiry...'
                          : 'Request an Appointment'}
                      </span>
                    </button>
                    <p className="mt-3 text-center text-[11.5px] text-[#28343C]/65">
                      Submitting sends an appointment enquiry—final timing is confirmed
                      directly by our clinic desk.
                    </p>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
