import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Info, X } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

interface GalleryEntry {
  id: string;
  category: 'Clinic Interiors' | 'Treatment Rooms' | 'Consultation' | 'Smile Photography';
  title: string;
  caption: string;
  image: string;
  alt: string;
  spanClass: string;
}

const GALLERY_ENTRIES: GalleryEntry[] = [
  {
    id: 'lounge',
    category: 'Clinic Interiors',
    title: 'Calm Arrival & Reception Lounge',
    caption: 'Warm ivory tones and soft daylight designed to put patients at ease.',
    image: '/images/gallery-lounge.jpg',
    alt: 'Minimalist sunlit dental clinic lounge aesthetic in warm ivory and natural stone',
    spanClass: 'md:col-span-5 md:row-span-2 aspect-[4/5] md:aspect-auto',
  },
  {
    id: 'hygiene',
    category: 'Treatment Rooms',
    title: 'Clinical Hygiene & Treatment Suite',
    caption: 'Clean, organized instrumentation and uncluttered treatment spaces.',
    image: '/images/gallery-hygiene.jpg',
    alt: 'Spotless modern dental treatment room with clinical instrumentation tray',
    spanClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    id: 'smile-natural',
    category: 'Smile Photography',
    title: 'Natural, Confident Smiles',
    caption: 'Respecting individual facial harmony and natural tooth texture.',
    image: '/images/gallery-smile.jpg',
    alt: 'Warm natural smile portrait in morning window light',
    spanClass: 'md:col-span-4 aspect-square',
  },
  {
    id: 'consultation',
    category: 'Consultation',
    title: 'Attentive Dentist Consultation',
    caption: 'Clear explanations so you can explore dental options with confidence.',
    image: '/images/treatment-general.jpg',
    alt: 'Dentist speaking reassuringly with a patient during consultation',
    spanClass: 'md:col-span-3 aspect-[4/3] md:aspect-auto',
  },
  {
    id: 'smile-editorial',
    category: 'Smile Photography',
    title: 'Everyday Comfort & Function',
    caption: 'Care focused on healthy oral function and comfort.',
    image: '/images/treatment-cosmetic.jpg',
    alt: 'Candid natural smile portrait in soft daylight',
    spanClass: 'md:col-span-6 aspect-[16/10]',
  },
  {
    id: 'examination',
    category: 'Treatment Rooms',
    title: 'Restorative & Diagnostic Care',
    caption: 'Thoughtful clinical assessment before recommending next steps.',
    image: '/images/treatment-wisdom.jpg',
    alt: 'Modern dental examination setting with patient and dentist',
    spanClass: 'md:col-span-6 aspect-[16/10]',
  },
];

export const ClinicGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    'All',
    'Clinic Interiors',
    'Treatment Rooms',
    'Consultation',
    'Smile Photography',
  ];

  const filteredEntries =
    activeCategory === 'All'
      ? GALLERY_ENTRIES
      : GALLERY_ENTRIES.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredEntries.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredEntries.length) % filteredEntries.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredEntries.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredEntries[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="relative bg-[#F2F0EA]/70 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            label="Clinic Gallery"
            title="A CLOSER LOOK AT PEARL."
            subtitle="Step inside an atmosphere shaped by natural light, calm spaces, and attentive care."
          />

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter gallery by category"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[#142A40] text-[#FAFAF7]'
                      : 'border border-[#142A40]/12 bg-[#FAFAF7] text-[#28343C] hover:border-[#167C80]/40'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Masonry Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12 md:auto-rows-[minmax(220px,auto)]">
          {filteredEntries.map((item, idx) => (
            <motion.figure
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className={`group relative overflow-hidden rounded-[1.5rem] border border-[#142A40]/8 bg-[#FAFAF7] shadow-[0_14px_34px_-18px_rgba(20,42,64,0.14)] ${
                activeCategory === 'All'
                  ? item.spanClass
                  : 'md:col-span-6 aspect-[16/10]'
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.title} in full-screen gallery`}
                className="relative block h-full w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#167C80] cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142A40]/75 via-[#142A40]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#142A40]/45 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>

                <figcaption className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <span className="inline-block rounded-full bg-[#D9F0ED]/20 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-[#D9F0ED] uppercase backdrop-blur-sm">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-bold text-[#FAFAF7] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#FAFAF7]/80 line-clamp-2">
                    {item.caption}
                  </p>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>

        {/* Transparent note on visual assets */}
        <div className="mt-8 flex items-center gap-2.5 text-xs text-[#28343C]/70">
          <Info className="h-4 w-4 shrink-0 text-[#167C80]" aria-hidden="true" />
          <p>
            Editorial clinic-environment and smile-care visuals are presented for
            atmospheric preview; on-site clinic photographs can be updated directly via
            clinic configuration.
          </p>
        </div>
      </div>

      {/* Accessible Full-Screen Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#142A40]/92 p-4 sm:p-8 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#142A40] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#142A40]/75 text-white border border-white/20 transition-colors hover:bg-[#167C80] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex max-h-[70vh] items-center justify-center bg-[#0D1E2E]">
                <img
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.alt}
                  className="max-h-[70vh] w-auto object-contain"
                />

                {filteredEntries.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredEntries.length) %
                            filteredEntries.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#142A40]/75 text-white border border-white/20 hover:bg-[#167C80] cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filteredEntries.length)
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#142A40]/75 text-white border border-white/20 hover:bg-[#167C80] cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-2 px-6 py-5 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[10.5px] font-semibold tracking-[0.18em] text-[#D9F0ED] uppercase">
                    {activeLightboxItem.category}
                  </span>
                  <h4 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[#FAFAF7]">
                    {activeLightboxItem.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-[#FAFAF7]/75">
                    {activeLightboxItem.caption}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#C6A66B]">
                  {lightboxIndex + 1} / {filteredEntries.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
