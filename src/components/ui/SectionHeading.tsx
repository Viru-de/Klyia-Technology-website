import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const isDark = theme === 'dark';

  return (
    <div className={`max-w-3xl ${alignClass} ${className}`}>
      {eyebrow ? (
        <p
          className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider uppercase mb-3 ${
            isDark ? 'text-[#FF6A1F]' : 'text-[#C9480A]'
          }`}
        >
          <span className="h-0.5 w-5 bg-[#FF6A1F]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
      ) : null}
      <h2
        className={`font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-[36px] font-bold leading-[1.2] tracking-[-0.02em] ${
          isDark ? 'text-[#FFFFFF]' : 'text-[#013230]'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-[1.65] ${
            isDark ? 'text-[#FFFFFF]/80' : 'text-[#2D5452]'
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
