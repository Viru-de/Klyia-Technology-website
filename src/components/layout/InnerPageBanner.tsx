import React, {useEffect, useState} from 'react';
import {ArrowRight, ChevronRight} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {toWebpAssetPath} from '../../config/banners.ts';
import type {BreadcrumbEntry} from '../../config/seo.ts';
import {Link} from '../../lib/router.tsx';
import {Button} from '../ui/Button.tsx';
import {Container} from '../ui/Container.tsx';

interface InnerPageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbEntry[];
  backgroundImage?: string;
  backgroundWebpImage?: string;
  backgroundAlt?: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaNavigate?: () => void;
  headingClassName?: string;
}

const DEFAULT_BANNER_IMAGE = '/src/assets/images/banner_obsidian_architecture_1795006490317.jpg';

export function InnerPageBanner({
  title,
  subtitle,
  breadcrumbs,
  backgroundImage = DEFAULT_BANNER_IMAGE,
  backgroundWebpImage,
  backgroundAlt = 'Modern dark architectural glass and brushed graphite facade',
  ctaLabel,
  ctaHref,
  onCtaNavigate,
  headingClassName = 'text-white',
}: InnerPageBannerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [backgroundImage]);

  const resolvedWebp = backgroundWebpImage ?? toWebpAssetPath(backgroundImage);

  return (
    <section className="relative flex min-h-[240px] sm:min-h-[290px] lg:min-h-[340px] w-full items-center overflow-hidden bg-[#013230] text-[#FFFFFF] border-b border-[#134E4B]">
      {/* Deep Teal Resilience Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(255,106,31,0.18),rgba(1,50,48,0.92)_48%,#012523_100%)]"
      />

      {/* Full-Width 16:9 Domain-Specific Background Banner Image */}
      {!imageError && backgroundImage ? (
        <picture>
          {resolvedWebp ? <source srcSet={resolvedWebp} type="image/webp" /> : null}
          <img
            src={backgroundImage}
            alt={backgroundAlt}
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35 mix-blend-luminosity"
          />
        </picture>
      ) : null}

      {/* Deep Teal Readability Scrim + Orange Edge Highlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#013230]/96 via-[#013230]/84 to-[#013230]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#012523]/55 via-transparent to-[#013230]/85"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,106,31,0.22),transparent_52%)]"
      />

      <Container className="relative z-10 w-full py-10 sm:py-12 lg:py-14">
        <motion.div
          initial={prefersReducedMotion ? false : {opacity: 0, y: 8}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-3xl"
        >
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#FFFFFF]/80">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={`${crumb.path}-${crumb.name}`} className="inline-flex items-center gap-1.5">
                    {index > 0 ? (
                      <ChevronRight className="w-3.5 h-3.5 text-[#FF6A1F] shrink-0" aria-hidden="true" />
                    ) : null}
                    {isLast ? (
                      <span aria-current="page" className="font-semibold text-[#FFFFFF]">
                        {crumb.name}
                      </span>
                    ) : (
                      <Link
                        href={crumb.path}
                        className="text-[#FFFFFF]/80 hover:text-[#FF6A1F] transition-colors"
                      >
                        {crumb.name}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <h1
            className={`font-[family-name:var(--font-display)] text-[26px] sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-[-0.02em] [text-wrap:balance] ${headingClassName === 'text-white' ? 'text-[#FFFFFF]' : headingClassName}`}
          >
            {title}
          </h1>

          {subtitle ? (
            <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg leading-relaxed text-[#FFFFFF]/90 max-w-2xl">
              {subtitle}
            </p>
          ) : null}

          {ctaLabel && ctaHref ? (
            <div className="mt-5 sm:mt-6">
              <Button href={ctaHref} onNavigate={onCtaNavigate} variant="primary" size="md">
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          ) : null}
        </motion.div>
      </Container>

      {/* Orange bottom architectural accent border */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#FF6A1F] via-[#FF6A1F]/40 to-transparent"
      />
    </section>
  );
}
