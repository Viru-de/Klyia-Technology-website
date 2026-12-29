import React from 'react';
import {ArrowRight, Building2, CheckCircle2, ExternalLink, MapPin} from 'lucide-react';
import {CTASection} from '../components/home/CTASection.tsx';
import {InnerPageBanner} from '../components/layout/InnerPageBanner.tsx';
import {Button} from '../components/ui/Button.tsx';
import {Container} from '../components/ui/Container.tsx';
import {SocialLinks} from '../components/ui/SocialLinks.tsx';
import {STATIC_PAGE_BANNERS} from '../config/banners.ts';
import {BRAND} from '../config/brand.ts';
import {ROUTES} from '../config/routes.ts';
import type {BreadcrumbEntry} from '../config/seo.ts';
import {Link} from '../lib/router.tsx';

interface AboutPageProps {
  breadcrumbs: BreadcrumbEntry[];
}

const CORE_PRINCIPLES = [
  {
    title: 'Operational Understanding First',
    detail:
      'We examine real factory, billing, inventory, and sales workflows before recommending custom software or ERP architecture.',
  },
  {
    title: 'Custom-Engineered Reliability',
    detail:
      'Systems are developed in clean, modular TypeScript architectures built with live operational tracking to evolve alongside growing business needs.',
  },
  {
    title: 'Search, Structured Data & AI-Era Discoverability',
    detail:
      'Every public web platform integrates semantic HTML, Local SEO, GEO, AEO, and valid Schema.org Structured Data from the start.',
  },
  {
    title: 'Long-Term Partnership Model',
    detail:
      'Headquartered in Risali, Bhilai, our team stays accountable through deployment, training, and continuous technical support across Chhattisgarh and India.',
  },
];

export function AboutPage({breadcrumbs}: AboutPageProps) {
  return (
    <>
      <InnerPageBanner
        title="About Klyia Technology"
        subtitle="A software development, Solar ERP, website engineering, Local SEO, and GEO company in Bhilai serving businesses across Chhattisgarh and India."
        breadcrumbs={breadcrumbs}
        backgroundImage={STATIC_PAGE_BANNERS.about.image}
        backgroundAlt={STATIC_PAGE_BANNERS.about.alt}
        ctaLabel={STATIC_PAGE_BANNERS.about.ctaLabel}
        ctaHref={STATIC_PAGE_BANNERS.about.ctaHref}
      />

      <section className="bg-[#FFFFFF] py-16 sm:py-20 border-b border-[#013230]/15">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C9480A]">
                <span className="h-px w-5 bg-[#FF6A1F]" aria-hidden="true" />
                <span>Who We Are</span>
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#013230]">
                Technology Built Around Real Industrial &amp; Commercial Operations
              </h2>
              <p className="text-base leading-[1.7] text-[#013230]">
                Headquartered in Risali, Bhilai, Klyia Technology partners with manufacturers, steel mills, Solar EPC contractors, wholesale distributors, mandis, healthcare clinics, and service enterprises across Bhilai, Durg, Raipur, Chhattisgarh, and India to replace fragmented workflows with dependable software systems.
              </p>
              <p className="text-[15px] leading-[1.7] text-[#2D5452]">
                Rather than treating custom software and digital visibility as disconnected silos, we align bespoke{' '}
                <Link href="/services/solar-erp-software/" className="font-semibold text-[#013230] underline decoration-[#FF6A1F] underline-offset-4 hover:text-[#C9480A]">
                  Solar ERP
                </Link>
                ,{' '}
                <Link href="/services/erp-software-development/" className="font-semibold text-[#013230] underline decoration-[#FF6A1F] underline-offset-4 hover:text-[#C9480A]">
                  Industrial ERP
                </Link>
                , and{' '}
                <Link href="/services/website-development-services/" className="font-semibold text-[#013230] underline decoration-[#FF6A1F] underline-offset-4 hover:text-[#C9480A]">
                  website development
                </Link>{' '}
                with{' '}
                <Link href="/services/local-seo-services/" className="font-semibold text-[#013230] underline decoration-[#FF6A1F] underline-offset-4 hover:text-[#C9480A]">
                  Local SEO
                </Link>
                ,{' '}
                <Link href="/services/geo-generative-engine-optimization/" className="font-semibold text-[#013230] underline decoration-[#FF6A1F] underline-offset-4 hover:text-[#C9480A]">
                  GEO (Generative Engine Optimization)
                </Link>
                , valid Structured Data, and measurable conversion tracking.
              </p>

              <div className="pt-2 flex flex-wrap gap-3.5">
                <Button href={ROUTES.SERVICES} variant="primary" size="md">
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button href={ROUTES.INDUSTRIES} variant="outline" size="md">
                  Industries We Serve
                </Button>
                <Button href={ROUTES.CONTACT} variant="outline" size="md">
                  Contact Our Team
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="rounded-2xl border border-[#013230]/15 bg-[#FFFFFF] p-6 sm:p-8 space-y-5 shadow-[0_6px_24px_-12px_rgba(1,50,48,0.12)]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#013230] text-[#FF6A1F]">
                    <Building2 className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-lg font-bold text-[#013230]">
                      How We Work With Organizations
                    </p>
                    <p className="text-xs text-[#446B68]">
                      Core principles guiding every engagement
                    </p>
                  </div>
                </div>

                <ul className="space-y-4">
                  {CORE_PRINCIPLES.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[#C9480A] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#013230]">{item.title}</p>
                        <p className="text-sm leading-relaxed text-[#2D5452] mt-0.5">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#1D5E5A] bg-[#013230] p-5 space-y-4 text-[#FFFFFF]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#FF6A1F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm space-y-1.5">
                    <p className="font-bold text-[#FFFFFF]">{BRAND.name} — Bhilai Office</p>
                    <address className="not-italic text-[#FFFFFF]/80">
                      {BRAND.address.full}
                    </address>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs">
                      <a
                        href={BRAND.phoneHref}
                        className="font-semibold text-[#FFFFFF] hover:text-[#FF6A1F] transition-colors tabular-nums"
                      >
                        {BRAND.phoneDisplay}
                      </a>
                      <a
                        href={BRAND.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#FF6A1F] hover:text-white transition-colors"
                      >
                        <span>Directions on Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1D5E5A] space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]/80">
                    Connect With Klyia Technology
                  </p>
                  <SocialLinks variant="card" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
