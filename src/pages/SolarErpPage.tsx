import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Compass,
  ExternalLink,
  Layers,
  Phone,
  ShieldCheck,
  Sliders,
  Users,
  Wrench,
} from 'lucide-react';
import {SolarErpConsultationForm} from '../components/solar/SolarErpConsultationForm.tsx';
import {SolarErpCtaSection} from '../components/solar/SolarErpCtaSection.tsx';
import {SolarErpFaqSection} from '../components/solar/SolarErpFaqSection.tsx';
import {Container} from '../components/ui/Container.tsx';
import {MediaFrame} from '../components/ui/MediaFrame.tsx';
import {toWebpAssetPath} from '../config/banners.ts';
import {BRAND, buildWhatsAppHref} from '../config/brand.ts';
import {ROUTES} from '../config/routes.ts';
import type {BreadcrumbEntry} from '../config/seo.ts';
import {
  SOLAR_DEVELOPMENT_PROCESS,
  SOLAR_ERP_BENEFITS,
  SOLAR_ERP_CUSTOM_SERVICES,
  SOLAR_ERP_PAGE_FAQS,
  SOLAR_ERP_PAGE_HERO,
  SOLAR_LEGACY_ERP_ASSESSMENT,
  SOLAR_PRICING_FACTORS,
  SOLAR_TARGET_SEGMENTS,
  SOLAR_WHY_CHOOSE_KLYIA,
} from '../data/index.ts';
import {saveQuotePrefill} from '../lib/quotePrefill.ts';
import {Link} from '../lib/router.tsx';

interface SolarErpPageProps {
  breadcrumbs: BreadcrumbEntry[];
}

export function SolarErpPage({breadcrumbs}: SolarErpPageProps) {
  const solarWhatsappUrl = buildWhatsAppHref(
    'Hello Klyia Technology, I viewed your Solar ERP Software page and would like to discuss a demo or custom Solar ERP setup.',
  );

  const prefillSolarQuote = () =>
    saveQuotePrefill({
      service: 'Solar ERP',
      industry: 'Solar & Renewable Energy',
    });

  return (
    <div className="solar-erp-page bg-[#080808] text-[#D0D0D0]">
      {/* 1. Hero Banner (Obsidian Black #080808) */}
      <section className="solar-section-dark relative overflow-hidden bg-[#080808] text-[#D0D0D0] border-b border-[#303030]">
        <Container className="relative z-10 py-12 sm:py-16 lg:py-20 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              {/* Breadcrumbs */}
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#D0D0D0]">
                  {breadcrumbs.map((crumb, index) => {
                    const isLast = index === breadcrumbs.length - 1;
                    return (
                      <li key={`${crumb.path}-${crumb.name}`} className="inline-flex items-center gap-1.5">
                        {index > 0 ? (
                          <ChevronRight className="w-3.5 h-3.5 text-[#D41514] shrink-0" aria-hidden="true" />
                        ) : null}
                        {isLast ? (
                          <span aria-current="page" className="font-semibold text-[#CDCBCA]">
                            {crumb.name}
                          </span>
                        ) : (
                          <Link href={crumb.path} className="text-[#D0D0D0] hover:text-white transition-colors">
                            {crumb.name}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D41514]">
                <span className="h-px w-6 bg-[#D41514]" aria-hidden="true" />
                <span>{SOLAR_ERP_PAGE_HERO.eyebrow}</span>
              </p>

              <h1 className="font-[family-name:var(--font-display)] text-[30px] sm:text-4xl lg:text-[46px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#CDCBCA] [text-wrap:balance]">
                {SOLAR_ERP_PAGE_HERO.h1}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#D0D0D0] max-w-2xl">
                {SOLAR_ERP_PAGE_HERO.subheading}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={BRAND.solarDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#D41514] px-6 py-3 text-sm sm:text-[15px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(212,21,20,0.5)] hover:bg-[#E31E1D] transition-colors whitespace-nowrap"
                >
                  <span>Explore Live Demo</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <Link
                  href={ROUTES.CONTACT}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#383838] bg-[#181818] px-6 py-3 text-sm sm:text-[15px] font-semibold text-[#CDCBCA] hover:border-[#D41514] hover:bg-[#222222] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Get a Custom ERP Consultation</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-[#D0D0D0] pt-1 max-w-2xl">
                {SOLAR_ERP_PAGE_HERO.availabilityNote}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-[#303030] bg-[#181818] p-2.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
                <MediaFrame
                  src={SOLAR_ERP_PAGE_HERO.image}
                  webpSrc={toWebpAssetPath(SOLAR_ERP_PAGE_HERO.image)}
                  alt={SOLAR_ERP_PAGE_HERO.imageAlt}
                  width={1200}
                  height={675}
                  lazy={false}
                  fallbackLabel="Klyia Solar ERP Platform"
                  imgClassName="w-full h-auto rounded-xl object-cover"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {SOLAR_ERP_PAGE_HERO.supportingImages.map((img) => (
                  <figure
                    key={img.src}
                    className="overflow-hidden rounded-xl border border-[#303030] bg-[#181818]"
                  >
                    <div className="aspect-[16/10] w-full bg-[#111111]">
                      <MediaFrame
                        src={img.src}
                        webpSrc={toWebpAssetPath(img.src)}
                        alt={img.alt}
                        width={480}
                        height={300}
                        fallbackLabel={img.caption}
                        imgClassName="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="px-2.5 py-2 text-[11px] font-medium text-[#D0D0D0] leading-snug">
                      {img.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Solar ERP Benefits & Software Features (Alternate Light Section #F5F5F5) */}
      <section
        id="solar-erp-benefits"
        aria-labelledby="solar-benefits-heading"
        className="solar-section-light bg-[#F5F5F5] text-[#333333] py-14 sm:py-18 border-b border-[#DCDCDC]"
      >
        <Container className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D41514]">
                <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Solar EPC Operational Capabilities</span>
              </p>
              <h2
                id="solar-benefits-heading"
                className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-bold text-[#080808] leading-tight [text-wrap:balance]"
              >
                Key Benefits of Klyia Solar ERP Software
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#333333]">
                Built to organize solar leads, customer records, installations, inventory, procurement, team responsibilities, and payment tracking inside one reliable operational system. Core workflows are demonstrable in our live portal, while specialized inventory, vendor, and billing modules are configured around your business rules.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={BRAND.solarDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#D41514] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#E31E1D] transition-colors whitespace-nowrap"
              >
                <span>Explore Live Demo</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <Link
                href={ROUTES.CONTACT}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#CCCCCC] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#080808] hover:border-[#D41514] hover:text-[#D41514] transition-colors whitespace-nowrap"
              >
                <span>Request a Free Demo</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SOLAR_ERP_BENEFITS.map((benefit) => (
              <article
                key={benefit.number}
                className="rounded-2xl border border-[#E0E0E0] bg-[#FFFFFF] p-6 space-y-3 hover:border-[#D41514]/60 transition-colors shadow-[0_4px_18px_-8px_rgba(8,8,8,0.08)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#080808] font-mono text-xs font-bold text-white shrink-0">
                      {benefit.number}
                    </span>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#080808]">
                      {benefit.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#555555]">
                    {benefit.availability}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#333333]">{benefit.summary}</p>

                <ul className="space-y-1.5 pt-2 border-t border-[#ECECEC]">
                  {benefit.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#333333]">
                      <CheckCircle2 className="w-4 h-4 text-[#D41514] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Custom Solar ERP Development & Modification (Dark Section #111111) */}
      <section
        id="custom-solar-erp"
        aria-labelledby="custom-solar-heading"
        className="solar-section-dark bg-[#111111] text-[#D0D0D0] py-14 sm:py-18 border-b border-[#303030]"
      >
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D41514]">
              <Sliders className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Tailored Engineering &amp; Enhancements</span>
            </p>
            <h2
              id="custom-solar-heading"
              className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-bold text-[#CDCBCA] leading-tight [text-wrap:balance]"
            >
              Solar ERP Designed Around Your Business
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#D0D0D0]">
              Generic tools force Solar EPC teams to bend commercial rules around fixed templates. Klyia Technology configures and customizes your Solar ERP around how your sales, survey, store, DISCOM, installation, and billing staff work every day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOLAR_ERP_CUSTOM_SERVICES.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-[#303030] bg-[#181818] p-5 space-y-2.5 hover:border-[#D41514] hover:bg-[#1E1E1E] transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#D41514]">{item.number}</span>
                  <h3 className="text-base font-bold text-[#CDCBCA] leading-snug">{item.title}</h3>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#D0D0D0]">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Subsection: Already using another Solar ERP? */}
          <div className="rounded-2xl border border-[#D41514]/55 bg-[#181818] p-6 sm:p-8 shadow-[0_18px_45px_rgba(0,0,0,0.4)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#D41514]">
                  Upgrade, Enhance, or Transition Cleanly
                </p>
                <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#CDCBCA]">
                  {SOLAR_LEGACY_ERP_ASSESSMENT.heading}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#D0D0D0]">
                  {SOLAR_LEGACY_ERP_ASSESSMENT.summary}
                </p>
                <ul className="space-y-1.5 pt-1">
                  {SOLAR_LEGACY_ERP_ASSESSMENT.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-[#D0D0D0]">
                      <CheckCircle2 className="w-4 h-4 text-[#D41514] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  href={ROUTES.CONTACT}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#D41514] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E31E1D] transition-colors"
                >
                  <span>Discuss Your Custom ERP Requirements</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href={ROUTES.GET_A_QUOTE}
                  onClick={prefillSolarQuote}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#383838] bg-[#080808] px-5 py-2.5 text-sm font-semibold text-[#CDCBCA] hover:border-[#D41514] hover:bg-[#222222] hover:text-white transition-colors"
                >
                  <span>Submit Workflow Scope</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Who Can Use Solar ERP? (Alternate Light Section #F5F5F5) */}
      <section
        aria-labelledby="who-can-use-heading"
        className="solar-section-light bg-[#F5F5F5] text-[#333333] py-14 sm:py-16 border-b border-[#DCDCDC]"
      >
        <Container className="space-y-9">
          <div className="max-w-3xl space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D41514]">
              <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Built for the Solar Ecosystem</span>
            </p>
            <h2
              id="who-can-use-heading"
              className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#080808] [text-wrap:balance]"
            >
              Who Can Use Klyia Solar ERP?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#333333]">
              Flexible project stages, inventory tracking, and user roles allow teams across residential, commercial, and distribution models to run on one clean platform.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOLAR_TARGET_SEGMENTS.map((seg) => (
              <div
                key={seg.title}
                className="rounded-xl border border-[#E0E0E0] bg-[#FFFFFF] p-5 space-y-2 hover:border-[#D41514]/60 transition-colors shadow-[0_4px_18px_-8px_rgba(8,8,8,0.08)]"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D41514]">
                  {seg.focus}
                </p>
                <h3 className="text-base font-bold text-[#080808]">{seg.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#333333]">{seg.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Why Choose Klyia Technology? (Dark Section #111111) */}
      <section
        aria-labelledby="why-klyia-solar-heading"
        className="solar-section-dark bg-[#111111] text-[#D0D0D0] py-14 sm:py-16 border-b border-[#303030]"
      >
        <Container className="space-y-9">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D41514]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Engineering &amp; Domain Focus</span>
              </p>
              <h2
                id="why-klyia-solar-heading"
                className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#CDCBCA] [text-wrap:balance]"
              >
                Why Choose Klyia Technology for Solar ERP?
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#D0D0D0]">
                Practical software engineering from our Risali, Bhilai team focused on usability for field staff, workflow accuracy, and long-term adaptability across India.
              </p>
            </div>
            <Link
              href="/industries/solar-renewable-energy/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#CDCBCA] hover:text-[#D41514] transition-colors whitespace-nowrap"
            >
              <span>Explore Solar EPC Industry Solutions</span>
              <ArrowRight className="w-4 h-4 text-[#D41514]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOLAR_WHY_CHOOSE_KLYIA.map((point, idx) => (
              <div
                key={point.title}
                className="rounded-xl border border-[#303030] bg-[#181818] p-5 space-y-2.5 hover:border-[#D41514]/60 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#D41514] font-mono text-xs font-bold text-white shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base font-bold text-[#CDCBCA] leading-snug">{point.title}</h3>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#D0D0D0] pl-10">{point.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. 6-Step Solar ERP Development Process (Alternate Light Section #F5F5F5) */}
      <section
        aria-labelledby="solar-process-heading"
        className="solar-section-light bg-[#F5F5F5] text-[#333333] py-14 sm:py-16 border-b border-[#DCDCDC]"
      >
        <Container className="space-y-9">
          <div className="max-w-3xl space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D41514]">
              <Wrench className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Transparent Delivery Methodology</span>
            </p>
            <h2
              id="solar-process-heading"
              className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#080808] [text-wrap:balance]"
            >
              Our 6-Step Solar ERP Implementation &amp; Development Process
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#333333]">
              From initial workflow discovery to operator training and ongoing enhancements, every step is structured to avoid disruption to active installations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOLAR_DEVELOPMENT_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#E0E0E0] bg-[#FFFFFF] p-6 space-y-2.5 hover:border-[#D41514]/60 transition-colors shadow-[0_4px_18px_-8px_rgba(8,8,8,0.08)]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#D41514] font-mono text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-[#080808] leading-snug">{item.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#333333]">{item.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Pricing Enquiry & Consultation Form (Dark Section #111111) */}
      <section
        id="solar-erp-pricing"
        aria-labelledby="solar-pricing-heading"
        className="solar-section-dark bg-[#111111] text-[#D0D0D0] py-14 sm:py-16 border-b border-[#303030]"
      >
        <Container className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-2xl border border-[#303030] bg-[#181818] p-7 sm:p-9 space-y-4">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D41514]">
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Tailored Scope &amp; Investment</span>
              </p>
              <h2
                id="solar-pricing-heading"
                className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#CDCBCA] [text-wrap:balance]"
              >
                Get a Solar ERP Plan for Your Business
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#D0D0D0]">
                Because a growing 5-person rooftop installer and a multi-branch C&amp;I Solar EPC company have different module, user, and customization requirements, we prepare transparent proposals tailored around your scope:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {SOLAR_PRICING_FACTORS.map((factor) => (
                  <li key={factor} className="flex items-start gap-2 text-xs sm:text-sm text-[#D0D0D0]">
                    <CheckCircle2 className="w-4 h-4 text-[#D41514] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#303030] bg-[#181818] p-7 sm:p-9 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-[#CDCBCA]">Ready to Scope Your Solar ERP?</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#D0D0D0]">
                  Try the live portal or reach out to our Bhilai engineering desk for a clear discussion on modules, timeline, and investment.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  href={ROUTES.CONTACT}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#D41514] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E31E1D] transition-colors whitespace-nowrap"
                >
                  <span>Request Pricing</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <a
                  href={BRAND.solarDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#383838] bg-[#080808] px-5 py-2.5 text-sm font-semibold text-[#CDCBCA] hover:border-[#D41514] hover:bg-[#222222] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Explore Live Demo</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={solarWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-[#D0D0D0] hover:text-[#D41514] pt-1 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D41514]" aria-hidden="true" />
                  <span>Or Call / WhatsApp {BRAND.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          <div id="solar-erp-consultation" className="scroll-mt-20">
            <SolarErpConsultationForm sourcePage={ROUTES.SOLAR_ERP} />
          </div>
        </Container>
      </section>

      {/* 8. FAQ Section (Alternate Light Section #F5F5F5) */}
      <section
        aria-labelledby="solar-faq-heading"
        className="solar-section-light bg-[#F5F5F5] text-[#333333] py-14 sm:py-16 border-b border-[#DCDCDC]"
      >
        <Container>
          <SolarErpFaqSection faqs={SOLAR_ERP_PAGE_FAQS} />
        </Container>
      </section>

      {/* 9. Final CTA Section (Dark Section #111111 transitioning into #080808 Footer) */}
      <SolarErpCtaSection />
    </div>
  );
}
