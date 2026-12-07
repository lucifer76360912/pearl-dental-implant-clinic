import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
  className = '',
}) => {
  const isDark = theme === 'dark';
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCenter ? 'mx-auto text-center max-w-3xl' : 'max-w-2xl'} ${className}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2.5 ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span
          className={`h-[1px] w-7 ${
            isDark ? 'bg-[#C6A66B]' : 'bg-[#167C80]'
          }`}
          aria-hidden="true"
        />
        <span
          className={`font-[family-name:var(--font-display)] text-[11px] font-semibold tracking-[0.22em] uppercase ${
            isDark ? 'text-[#D9F0ED]' : 'text-[#167C80]'
          }`}
        >
          {label}
        </span>
      </div>

      <h2
        className={`font-[family-name:var(--font-display)] text-3xl leading-[1.12] font-bold tracking-[-0.02em] sm:text-4xl lg:text-[2.85rem] ${
          isDark ? 'text-[#FAFAF7]' : 'text-[#142A40]'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-[#FAFAF7]/80' : 'text-[#28343C]/85'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
