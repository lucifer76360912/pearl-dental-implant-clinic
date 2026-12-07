export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  consultationNote: string;
  image: string;
  alt: string;
  reasonValue: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
  aspect: 'tall' | 'wide' | 'square';
}

export const CLINIC_CONFIG = {
  name: 'Pearl Dental and Implant Clinic',
  shortName: 'Pearl Dental',
  subtitle: 'ADVANCED DENTAL CARE',
  tagline: 'Confidence begins with your smile.',
  footerStatement: 'Healthy smiles. Confident lives.',
  copyrightYear: 2026,
  phoneDisplay: import.meta.env.VITE_CLINIC_PHONE || '+91 81988 41892',
  phoneHref: 'tel:+918198841892',
  whatsappDigits: import.meta.env.VITE_CLINIC_WHATSAPP || '918198841892',
  addressLines: [
    'Bus Stop, Chandigarh Road,',
    'Near Virat Dairy,',
    'Kurali, Punjab 140103, India',
  ],
  fullAddress: 'Bus Stop, Chandigarh Road, near Virat Dairy, Kurali, Punjab 140103, India',
  coordinates: {
    lat: 30.8301203,
    lng: 76.5806669,
  },
  googleMapsUrl:
    'https://www.google.com/maps/place/Pearl+dental+and+implant+clinic/data=!4m7!3m6!1s0x390ffbf77f10f46d:0x33511d2f71fa40f4!8m2!3d30.8301203!4d76.5806669',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=30.8301203,76.5806669&z=16&output=embed',
  heroVideoSrc: '/videos/dentist-hero.mp4',
  heroPosterSrc: '/images/hero-poster.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Treatments', href: '#treatments', id: 'treatments' },
  { label: 'Why Choose Us', href: '#why-choose-us', id: 'why-choose-us' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'dental-implants',
    number: '01',
    title: 'Dental Implants',
    description:
      'Explore tooth-replacement options and implant-based restorative care through professional consultation.',
    consultationNote: 'Subject to clinical examination & suitability assessment',
    image: '/images/treatment-implants.jpg',
    alt: 'Minimalist studio illustration of a pearl-white dental crown and titanium implant fixture',
    reasonValue: 'Dental Implants',
  },
  {
    id: 'cosmetic-dentistry',
    number: '02',
    title: 'Cosmetic Dentistry',
    description:
      'Discover treatment options focused on improving the appearance of your smile.',
    consultationNote: 'Tailored smile aesthetics discussed during consultation',
    image: '/images/treatment-cosmetic.jpg',
    alt: 'Natural confident smile photographed in warm natural daylight',
    reasonValue: 'Cosmetic Dentistry',
  },
  {
    id: 'teeth-whitening',
    number: '03',
    title: 'Teeth Whitening',
    description:
      'Explore professional teeth-whitening options and discuss what is appropriate for your teeth.',
    consultationNote: 'Individual tooth sensitivity and shade evaluated first',
    image: '/images/treatment-whitening.jpg',
    alt: 'Bright natural smile in soft sunlit studio backdrop',
    reasonValue: 'Teeth Whitening',
  },
  {
    id: 'wisdom-tooth-care',
    number: '04',
    title: 'Wisdom Tooth Care',
    description:
      'Get your dental concerns assessed and understand the available treatment options.',
    consultationNote: 'Evaluated carefully for comfort and clinical need',
    image: '/images/treatment-wisdom.jpg',
    alt: 'Calm dental examination suite with modern ergonomic dental chair',
    reasonValue: 'Wisdom Tooth Concern',
  },
  {
    id: 'dentures-restorative',
    number: '05',
    title: 'Dentures and Restorative Care',
    description:
      'Explore restorative options designed to support tooth replacement and everyday function.',
    consultationNote: 'Restorative pathways explained clearly prior to care',
    image: '/images/treatment-dentures.jpg',
    alt: 'Clean ceramic dental restoration model on smooth ivory marble',
    reasonValue: 'Restorative Care',
  },
  {
    id: 'general-dental-care',
    number: '06',
    title: 'General Dental Care',
    description:
      'Regular dental examinations and professional guidance for maintaining oral health.',
    consultationNote: 'Routine check-ups and preventive oral health guidance',
    image: '/images/treatment-general.jpg',
    alt: 'Dentist consulting attentively with a patient in a sunlit treatment room',
    reasonValue: 'General Dental Consultation',
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    number: '01',
    title: 'Patient-Centred Approach',
    description: 'Clear communication and attention to patient comfort.',
  },
  {
    number: '02',
    title: 'Clinical Hygiene',
    description: 'An environment where cleanliness and appropriate clinical practices matter.',
  },
  {
    number: '03',
    title: 'Modern Dental Care',
    description: 'Explore suitable dental treatment options with professional guidance.',
  },
  {
    number: '04',
    title: 'Personalized Consultation',
    description: 'Understand your dental concerns and discuss possible treatment plans.',
  },
] as const;

export const PATIENT_JOURNEY_STEPS = [
  {
    number: '01',
    title: 'Book',
    description: 'Connect with our clinic to request an appointment.',
  },
  {
    number: '02',
    title: 'Consult',
    description: 'Discuss your concerns and undergo an appropriate dental examination.',
  },
  {
    number: '03',
    title: 'Understand',
    description: 'Learn about suitable treatment options and the recommended next steps.',
  },
  {
    number: '04',
    title: 'Care',
    description: 'Proceed with the agreed treatment plan and follow-up guidance.',
  },
] as const;

export const REASON_FOR_VISIT_OPTIONS = [
  'General Dental Consultation',
  'Dental Implants',
  'Cosmetic Dentistry',
  'Teeth Whitening',
  'Wisdom Tooth Concern',
  'Restorative Care',
  'Other',
] as const;

export const PREFERRED_TIME_OPTIONS = [
  'Morning (9:30 AM – 12:30 PM)',
  'Afternoon (12:30 PM – 4:00 PM)',
  'Evening (4:00 PM – 7:30 PM)',
  'Flexible / Call to Confirm',
] as const;

export function buildClinicWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    'Hello Pearl Dental and Implant Clinic, I would like to enquire about an appointment.';
  return `https://wa.me/${CLINIC_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    customMessage || defaultMessage
  )}`;
}
