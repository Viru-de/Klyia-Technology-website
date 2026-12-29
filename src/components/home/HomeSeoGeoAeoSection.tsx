import React from 'react';
import {ArrowRight, Compass, MapPin, Search, Sparkles} from 'lucide-react';
import {ROUTES} from '../../config/routes.ts';
import {Link} from '../../lib/router.tsx';
import {Container} from '../ui/Container.tsx';

const SEARCH_PILLARS = [
  {
    title: 'SEO, Technical Crawlability & Analytics Tracking',
    description:
      'Server-rendered HTML, fast mobile Core Web Vitals, clean canonical URLs, and Search Console & GA4 conversion tracking built for sustained Google Search visibility.',
    href: '/services/search-engine-optimization/',
    ctaLabel: 'Explore SEO Services',
    icon: Search,
  },
  {
    title: 'Local SEO & Google Business Profile',
    description:
      'Capture regional buyers searching across Bhilai, Durg, Raipur, and Chhattisgarh through accurate NAP signals, Local SEO categories, and verified location pages.',
    href: '/services/local-seo-services/',
    ctaLabel: 'Local SEO Services',
    icon: MapPin,
  },
  {
    title: 'GEO (Generative Engine Optimization)',
    description:
      'Structure clear Klyia Technology or client entity context, factual capabilities, and regional coverage so generative AI search interfaces interpret your business accurately.',
    href: '/services/geo-generative-engine-optimization/',
    ctaLabel: 'GEO Optimization Services',
    icon: Sparkles,
  },
  {
    title: 'AEO & Schema.org Structured Data',
    description:
      'Publish concise definitions, comparison tables, and valid Organization, LocalBusiness, Service, and FAQ Structured Data so search and answer systems read facts cleanly.',
    href: '/services/aeo-answer-engine-optimization/',
    ctaLabel: 'AEO Optimization Services',
    icon: Compass,
  },
];

export function HomeSeoGeoAeoSection() {
  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-20 border-b border-[#013230]/15">
      <Container className="space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C9480A]">
              <span className="h-px w-5 bg-[#FF6A1F]" aria-hidden="true" />
              <span>Modern Search Architecture</span>
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#013230] leading-[1.18]">
              Engineered for Local SEO, Structured Data, GEO &amp; Performance Tracking
            </h2>
            <p className="text-base leading-relaxed text-[#2D5452]">
              Modern buyers research suppliers across Google Search, Local SEO map packs, and AI assistants. We build every website from Bhilai with valid Structured Data, ethical GEO clarity, and transparent enquiry tracking—never making fake ranking guarantees.
            </p>
          </div>
          <Link
            href="/blog/seo-vs-geo-vs-aeo-difference-explained/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#013230] hover:text-[#C9480A] transition-colors shrink-0"
          >
            <span>Compare SEO vs GEO vs AEO</span>
            <ArrowRight className="w-4 h-4 text-[#C9480A]" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SEARCH_PILLARS.map((item) => {
            const IconComponent = item.icon;
            return (
              <article
                key={item.title}
                className="relative group flex flex-col justify-between rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-6 transition-all duration-200 hover:border-[#FF6A1F]"
              >
                <div className="space-y-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#013230] bg-[#013230] text-[#FF6A1F]">
                    <IconComponent className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#013230] group-hover:text-[#C9480A] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#2D5452]">{item.description}</p>
                </div>
                <Link
                  href={item.href}
                  className="mt-5 pt-3 border-t border-[#013230]/15 inline-flex items-center gap-1.5 text-xs font-semibold text-[#013230] group-hover:text-[#C9480A] after:absolute after:inset-0"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C9480A]" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#134E4B] bg-[#013230] px-6 py-4 text-sm">
          <span className="text-[#FFFFFF]/80">
            Need stronger local calls across Bhilai, Durg &amp; Raipur? Explore our{' '}
            <Link
              href="/services/google-business-profile-optimization/"
              className="font-semibold text-[#FFFFFF] underline underline-offset-4 hover:text-[#FF6A1F]"
            >
              Google Business Profile Optimization
            </Link>{' '}
            or browse{' '}
            <Link
              href={ROUTES.LOCATIONS}
              className="font-semibold text-[#FFFFFF] underline underline-offset-4 hover:text-[#FF6A1F]"
            >
              Regional SEO City Pages
            </Link>
            .
          </span>
        </div>
      </Container>
    </section>
  );
}
