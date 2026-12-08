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

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CLINIC_CONFIG = {
  name: 'Smile Dental Clinic',
  fullName:
    'Smile Dental Clinic | Best Dental Clinic for Implants, Aligners, Tooth Extraction & RCTs',
  shortName: 'Smile Dental',
  tagline: 'CARE THAT MAKES YOU SMILE.',
  doctorName: 'Dr. Sumeet Gupta',
  footerStatement: 'MODERN DENTISTRY. PERSONALIZED CARE. CONFIDENT SMILES.',
  copyrightYear: 2026,
  phoneDisplay: import.meta.env.VITE_CLINIC_PHONE || '+91 82889 29143',
  phoneHref: 'tel:+918288929143',
  whatsappDigits: import.meta.env.VITE_CLINIC_WHATSAPP || '918288929143',
  instagramHandle: '@denthealth38',
  instagramUrl: 'https://www.instagram.com/denthealth38/',
  addressLines: [
    'Community Centre, SCO 167, Market Road,',
    'near Pro Ultimate Gym, Sector 38-D,',
    'Chandigarh, India',
  ],
  fullAddress:
    'Community Centre, SCO 167, Market Road, near Pro Ultimate Gym, Sector 38-D, Chandigarh, India',
  coordinates: {
    lat: 30.7441084,
    lng: 76.7437972,
  },
  googleMapsUrl:
    'https://www.google.com/maps/place/Smile+Dental+Clinic+%7C+Best+Dental+Clinic+for+Implants,+Aligners,+Tooth+Extraction+%26+RCTs/data=!4m7!3m6!1s0x390fed77ca9d7a77:0x90d7e5f60b42dd33!8m2!3d30.7441084!4d76.7437972',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=30.7441084,76.7437972+(Smile%20Dental%20Clinic%20Sector%2038-D%20Chandigarh)&hl=en&z=16&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=30.7441084,76.7437972',
  heroVideoSrc: '/videos/smile-dental-hero.mp4',
  heroPosterSrc: '/images/hero-poster.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Treatments', href: '#treatments', id: 'treatments' },
  { label: 'Technology', href: '#understand-smile', id: 'understand-smile' },
  { label: 'Smile Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Our Doctor', href: '#our-doctor', id: 'our-doctor' },
  { label: 'Contact', href: '#contact', id: 'contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'dental-implants',
    number: '01',
    title: 'Dental Implants',
    description:
      'Explore modern tooth replacement options designed to restore function and appearance.',
    consultationNote: 'Subject to clinical assessment & suitability',
    image: '/images/treatment-implants.jpg',
    alt: 'Minimalist dental implant fixture and ceramic crown studio model',
    reasonValue: 'Dental Implants',
  },
  {
    id: 'clear-aligners',
    number: '02',
    title: 'Clear Aligners',
    description:
      'Discover discreet teeth-straightening options with personalized treatment planning.',
    consultationNote: 'Digital assessment discussed during consultation',
    image: '/images/gallery-lounge.jpg',
    alt: 'Bright modern dental consultation setting for clear aligner planning',
    reasonValue: 'Clear Aligners',
  },
  {
    id: 'root-canal-treatment',
    number: '03',
    title: 'Root Canal Treatment',
    description:
      'Treatment focused on addressing infection and helping preserve natural teeth.',
    consultationNote: 'Evaluated carefully after clinical examination',
    image: '/images/gallery-hygiene.jpg',
    alt: 'Clean modern dental operatory equipped for root canal care',
    reasonValue: 'Root Canal Treatment',
  },
  {
    id: 'teeth-whitening',
    number: '04',
    title: 'Teeth Whitening',
    description:
      'Explore professional options for improving the appearance of stained or discoloured teeth.',
    consultationNote: 'Shade and tooth sensitivity evaluated first',
    image: '/images/treatment-whitening.jpg',
    alt: 'Natural bright smile in clean soft daylight',
    reasonValue: 'Teeth Whitening',
  },
  {
    id: 'braces-orthodontics',
    number: '05',
    title: 'Braces & Orthodontics',
    description:
      'Treatment options designed to improve tooth alignment and bite.',
    consultationNote: 'Individual bite assessment prior to care',
    image: '/images/treatment-general.jpg',
    alt: 'Dentist discussing orthodontic alignment options with a patient',
    reasonValue: 'Braces',
  },
  {
    id: 'tooth-extraction',
    number: '06',
    title: 'Tooth Extraction',
    description:
      'Careful assessment and treatment for teeth that require removal.',
    consultationNote: 'Comfort-focused clinical assessment and guidance',
    image: '/images/treatment-wisdom.jpg',
    alt: 'Calm dental examination suite prepared for tooth assessment',
    reasonValue: 'Tooth Extraction',
  },
  {
    id: 'smile-designing',
    number: '07',
    title: 'Smile Designing',
    description:
      'Explore cosmetic treatment options to improve the appearance of your smile.',
    consultationNote: 'Tailored smile aesthetics discussed personally',
    image: '/images/treatment-cosmetic.jpg',
    alt: 'Natural confident smile photographed in warm natural daylight',
    reasonValue: 'Smile Designing',
  },
  {
    id: 'crowns-bridges-restorative',
    number: '08',
    title: 'Crowns, Bridges & Restorative Care',
    description:
      'Restorative solutions designed to help improve dental function and appearance.',
    consultationNote: 'Restorative options explained clearly before care',
    image: '/images/treatment-dentures.jpg',
    alt: 'Clean ceramic dental restoration model on smooth ivory surface',
    reasonValue: 'Other',
  },
];

export const WHY_CHOOSE_FEATURES: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Patient-Centred Approach',
    description:
      'Careful attention to individual concerns and treatment requirements.',
  },
  {
    number: '02',
    title: 'Modern Dental Care',
    description:
      'Treatment options that reflect contemporary dental practices.',
  },
  {
    number: '03',
    title: 'Comfort-Focused Experience',
    description:
      'A welcoming environment designed to make dental visits more comfortable.',
  },
  {
    number: '04',
    title: 'Comprehensive Treatment Options',
    description: 'Explore a range of dental services in one clinic.',
  },
  {
    number: '05',
    title: 'Clear Communication',
    description:
      'Understand your treatment options and discuss your care before proceeding.',
  },
  {
    number: '06',
    title: 'Hygiene and Safety',
    description:
      'Give appropriate attention to clinical cleanliness and infection-control practices.',
  },
];

export const PATIENT_JOURNEY_STEPS = [
  {
    number: '01',
    title: 'Consultation',
    description: 'Discuss your concerns and dental goals with the clinic.',
  },
  {
    number: '02',
    title: 'Examination',
    description:
      'Get an appropriate clinical assessment of your dental needs.',
  },
  {
    number: '03',
    title: 'Personalized Plan',
    description:
      'Understand the available treatment options and proposed care.',
  },
  {
    number: '04',
    title: 'Continued Care',
    description:
      "Follow your dentist's advice and maintain your oral health.",
  },
] as const;

export const DENTAL_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What treatments are available at Smile Dental Clinic?',
    answer:
      'Smile Dental Clinic offers consultations and care across dental implants, clear aligners, braces and orthodontics, root canal treatment (RCT), tooth extraction, teeth whitening, smile designing, and crowns, bridges & restorative dentistry.',
  },
  {
    id: 'faq-2',
    question: 'How can I book an appointment?',
    answer:
      'You can submit an appointment request using the enquiry form on this website, call us directly on +91 82889 29143, or send a WhatsApp message. Our clinic desk will confirm your consultation timing.',
  },
  {
    id: 'faq-3',
    question: 'Do you provide dental implants?',
    answer:
      'Yes, dental implant consultations and tooth-replacement care are available. Suitability depends on an individual clinical and radiographic assessment performed during your visit with Dr. Sumeet Gupta.',
  },
  {
    id: 'faq-4',
    question: 'Are clear aligners available?',
    answer:
      'Yes, you can consult with the clinic regarding clear aligner options as well as braces to discuss what alignment approach fits your teeth and bite goals.',
  },
  {
    id: 'faq-5',
    question: 'Can I consult about root canal treatment?',
    answer:
      'Yes. If you are experiencing tooth sensitivity, pain, or suspect dental infection, please book an examination so the dentist can assess the tooth and explain whether root canal treatment is appropriate.',
  },
  {
    id: 'faq-6',
    question: 'Do you offer teeth whitening?',
    answer:
      'Yes, professional teeth-whitening consultations are available to discuss safe options for addressing surface staining or discolouration based on your tooth health.',
  },
  {
    id: 'faq-7',
    question: 'How do I prepare for my first dental appointment?',
    answer:
      'Bring any recent dental X-rays or notes if available, along with a list of medications you currently take. Arrive a few minutes early and feel free to share any questions or comfort preferences with our team.',
  },
  {
    id: 'faq-8',
    question: 'What should I do if I have a dental emergency?',
    answer:
      'Please call +91 82889 29143 or message us on WhatsApp immediately to check urgent consultation availability, or seek prompt clinical care if you have severe swelling, uncontrolled bleeding, or trauma.',
  },
];

export const REASON_FOR_VISIT_OPTIONS = [
  'General Dental Consultation',
  'Dental Implants',
  'Clear Aligners',
  'Braces',
  'Root Canal Treatment',
  'Teeth Whitening',
  'Tooth Extraction',
  'Smile Designing',
  'Other',
] as const;

export const PREFERRED_TIME_OPTIONS = [
  'Morning',
  'Afternoon',
  'Evening',
  'Flexible / Call to Confirm',
] as const;

export function buildClinicWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    'Hello Smile Dental Clinic (Sector 38-D, Chandigarh), I would like to enquire about an appointment.';
  return `https://wa.me/${CLINIC_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    customMessage || defaultMessage
  )}`;
}
