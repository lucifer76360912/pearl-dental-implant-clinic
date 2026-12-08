import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3001);
const CLINIC_WHATSAPP_NUMBER = (process.env.CLINIC_WHATSAPP_NUMBER || '918288929143').replace(/\D/g, '');
const DATA_DIR = path.join(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

const ALLOWED_REASONS = new Set([
  'General Dental Consultation',
  'Dental Implants',
  'Clear Aligners',
  'Braces',
  'Root Canal Treatment',
  'Teeth Whitening',
  'Tooth Extraction',
  'Smile Designing',
  'Other',
]);

const ALLOWED_TIMES = new Set([
  'Morning',
  'Afternoon',
  'Evening',
  'Flexible / Call to Confirm',
]);

const recentSubmissions = new Map();

app.use(cors());
app.use(express.json({ limit: '64kb' }));

function normalizeIndianPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    const local = digits.slice(2);
    return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
  }
  if (digits.length === 11 && digits.startsWith('0') && /^[6-9]\d{9}$/.test(digits.slice(1))) {
    const local = digits.slice(1);
    return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
  }
  return null;
}

function isValidOptionalEmail(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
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
    'Hello Smile Dental Clinic (Sector 38-D, Chandigarh),',
    'I would like to request an appointment enquiry:',
    '',
    `Ref: ${referenceId}`,
    `Name: ${payload.fullName}`,
    `Phone: ${payload.phone}`,
  ];
  if (payload.email) lines.push(`Email: ${payload.email}`);
  lines.push(
    `Preferred Treatment: ${payload.reasonForVisit}`,
    `Preferred Date: ${payload.preferredDate}`,
    `Preferred Time: ${payload.preferredTime}`
  );
  if (payload.message) {
    lines.push(`Message: ${payload.message}`);
  }
  lines.push('', 'Please confirm available consultation timings.');
  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function persistEnquiry(record) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    let existing = [];
    if (fs.existsSync(ENQUIRIES_FILE)) {
      const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    }
    existing.push(record);
    fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(existing.slice(-500), null, 2));
  } catch (err) {
    console.warn('[appointments] Could not write enquiry log:', err.message);
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'smile-dental-clinic-api' });
});

app.post('/api/appointments', (req, res) => {
  const body = req.body || {};
  const fullName = String(body.fullName || '').trim();
  const normalizedPhone = normalizeIndianPhone(body.phone);
  const email = String(body.email || '').trim().slice(0, 120);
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
  if (!isValidOptionalEmail(email)) {
    errors.email = 'Please enter a valid email address or leave it blank.';
  }
  if (!isValidFutureOrTodayDate(preferredDate)) {
    errors.preferredDate = 'Please choose a valid date from today up to 6 months ahead.';
  }
  if (!ALLOWED_TIMES.has(preferredTime)) {
    errors.preferredTime = 'Please select a preferred time window.';
  }
  if (!ALLOWED_REASONS.has(reasonForVisit)) {
    errors.reasonForVisit = 'Please select a preferred treatment.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      ok: false,
      error: 'Please review the highlighted fields.',
      errors,
    });
  }

  const dedupeKey = `${normalizedPhone}|${preferredDate}|${reasonForVisit}`;
  const now = Date.now();
  const lastAt = recentSubmissions.get(dedupeKey);
  if (lastAt && now - lastAt < 120_000) {
    return res.status(429).json({
      ok: false,
      error: 'A similar enquiry was just submitted. Please wait a moment or connect directly via WhatsApp.',
    });
  }
  recentSubmissions.set(dedupeKey, now);

  for (const [k, ts] of recentSubmissions.entries()) {
    if (now - ts > 300_000) recentSubmissions.delete(k);
  }

  const referenceId = `SDC-${Math.random().toString(36).slice(2, 6).toUpperCase()}${String(now).slice(-3)}`;
  const record = {
    referenceId,
    fullName,
    phone: normalizedPhone,
    email,
    preferredDate,
    preferredTime,
    reasonForVisit,
    message,
    submittedAt: new Date(now).toISOString(),
  };

  persistEnquiry(record);

  const whatsappUrl = buildWhatsAppUrl(record, referenceId);
  return res.status(201).json({
    ok: true,
    referenceId,
    status: 'enquiry_received',
    note: 'Your appointment request has been received. Smile Dental Clinic will confirm final appointment availability.',
    whatsappUrl,
  });
});

const distDir = path.resolve(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Smile Dental Clinic API listening on http://localhost:${PORT}`);
});
