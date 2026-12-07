const CLINIC_WHATSAPP_NUMBER = (
  process.env.CLINIC_WHATSAPP_NUMBER || '918198841892'
).replace(/\D/g, '');

const ALLOWED_REASONS = new Set([
  'General Dental Consultation',
  'Dental Implants',
  'Cosmetic Dentistry',
  'Teeth Whitening',
  'Wisdom Tooth Concern',
  'Restorative Care',
  'Other',
]);

const ALLOWED_TIMES = new Set([
  'Morning (9:30 AM – 12:30 PM)',
  'Afternoon (12:30 PM – 4:00 PM)',
  'Evening (4:00 PM – 7:30 PM)',
  'Flexible / Call to Confirm',
]);

function normalizeIndianPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  if (
    digits.length === 12 &&
    digits.startsWith('91') &&
    /^[6-9]\d{9}$/.test(digits.slice(2))
  ) {
    const local = digits.slice(2);
    return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
  }
  if (
    digits.length === 11 &&
    digits.startsWith('0') &&
    /^[6-9]\d{9}$/.test(digits.slice(1))
  ) {
    const local = digits.slice(1);
    return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
  }
  return null;
}

function isValidFutureOrTodayDate(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || ''))) return false;
  const [year, month, day] = dateStr.split('-').map(Number);
  const candidate = new Date(year, month - 1, day);
  if (
    candidate.getFullYear() !== year ||
    candidate.getMonth() !== month - 1 ||
    candidate.getDate() !== day
  ) {
    return false;
  }
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const maxDate = new Date(today);
  maxDate.setMonth(maxDate.getMonth() + 6);
  return candidate >= today && candidate <= maxDate;
}

function buildWhatsAppUrl(payload, referenceId) {
  const lines = [
    'Hello Pearl Dental and Implant Clinic,',
    'I would like to request an appointment enquiry:',
    '',
    `Ref: ${referenceId}`,
    `Name: ${payload.fullName}`,
    `Phone: ${payload.phone}`,
    `Preferred Date: ${payload.preferredDate}`,
    `Preferred Time: ${payload.preferredTime}`,
    `Reason for Visit: ${payload.reasonForVisit}`,
  ];
  if (payload.message) {
    lines.push(`Notes: ${payload.message}`);
  }
  lines.push('', 'Please let me know available consultation timings.');
  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const body = req.body || {};
  const fullName = String(body.fullName || '').trim();
  const normalizedPhone = normalizeIndianPhone(body.phone);
  const preferredDate = String(body.preferredDate || '').trim();
  const preferredTime = String(body.preferredTime || '').trim();
  const reasonForVisit = String(body.reasonForVisit || '').trim();
  const message = String(body.message || '').trim().slice(0, 500);

  const errors = {};
  if (fullName.length < 2 || fullName.length > 80) {
    errors.fullName = 'Please enter your full name (2–80 characters).';
  }
  if (!normalizedPhone) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (!isValidFutureOrTodayDate(preferredDate)) {
    errors.preferredDate =
      'Please choose a valid date from today up to 6 months ahead.';
  }
  if (!ALLOWED_TIMES.has(preferredTime)) {
    errors.preferredTime = 'Please select a preferred time window.';
  }
  if (!ALLOWED_REASONS.has(reasonForVisit)) {
    errors.reasonForVisit = 'Please select a reason for your visit.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      ok: false,
      error: 'Please review the highlighted fields.',
      errors,
    });
  }

  const now = Date.now();
  const referenceId = `PD-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}${String(now).slice(-3)}`;

  const record = {
    referenceId,
    fullName,
    phone: normalizedPhone,
    preferredDate,
    preferredTime,
    reasonForVisit,
    message,
    submittedAt: new Date(now).toISOString(),
  };

  const whatsappUrl = buildWhatsAppUrl(record, referenceId);

  return res.status(201).json({
    ok: true,
    referenceId,
    status: 'enquiry_received',
    note: 'Your appointment enquiry has been recorded. Clinic staff will confirm availability—no slot is final until confirmed.',
    whatsappUrl,
  });
}
