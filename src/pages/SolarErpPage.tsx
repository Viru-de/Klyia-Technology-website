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
    <div className="solar-erp-page bg-[#013230] text-[#FFFFFF]/80">
      {/* 1. Hero Banner (Deep Teal #013230) */}
      <section className="solar-section-dark relative overflow-hidden bg-[#013230] text-[#FFFFFF]/80 border-b border-[#1D5E5A]">
        <Container className="relative z-10 py-12 sm:py-16 lg:py-20 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              {/* Breadcrumbs */}
              <nav aria-label="Breadcrumb">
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
                          <Link href={crumb.path} className="text-[#FFFFFF]/80 hover:text-[#FF6A1F] transition-colors">
                            {crumb.name}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6A1F]">
                <span className="h-px w-6 bg-[#FF6A1F]" aria-hidden="true" />
                <span>{SOLAR_ERP_PAGE_HERO.eyebrow}</span>
              </p>

              <h1 className="font-[family-name:var(--font-display)] text-[30px] sm:text-4xl lg:text-[46px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#FFFFFF] [text-wrap:balance]">
                {SOLAR_ERP_PAGE_HERO.h1}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#FFFFFF]/80 max-w-2xl">
                {SOLAR_ERP_PAGE_HERO.subheading}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={BRAND.solarDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#FF6A1F] px-6 py-3 text-sm sm:text-[15px] font-bold text-[#013230] shadow-[0_8px_24px_-8px_rgba(255,106,31,0.45)] hover:bg-[#E8590C] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Explore Live Demo</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <Link
                  href={ROUTES.CONTACT}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#1D5E5A] bg-[#012523] px-6 py-3 text-sm sm:text-[15px] font-semibold text-[#FFFFFF] hover:border-[#FF6A1F] hover:bg-[#024542] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Get a Custom ERP Consultation</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-[#FFFFFF]/80 pt-1 max-w-2xl">
                {SOLAR_ERP_PAGE_HERO.availabilityNote}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-[#1D5E5A] bg-[#012523] p-2.5 shadow-[0_24px_60px_-20px_rgba(1,29,27,0.85)]">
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
                    className="overflow-hidden rounded-xl border border-[#1D5E5A] bg-[#012523]"
                  >
                    <div className="aspect-[16/10] w-full bg-[#011D1B]">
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
                    <figcaption className="px-2.5 py-2 text-[11px] font-medium text-[#FFFFFF]/80 leading-snug">
                      {img.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Solar ERP Benefits & Software Features (White #FFFFFF) */}
      <section
        id="solar-erp-benefits"
        aria-labelledby="solar-benefits-heading"
        className="solar-section-light bg-[#FFFFFF] text-[#2D5452] py-14 sm:py-18 border-b border-[#013230]/15"
      >
        <Container className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C9480A]">
                <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Solar EPC Operational Capabilities</span>
              </p>
              <h2
                id="solar-benefits-heading"
                className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-bold text-[#013230] leading-tight [text-wrap:balance]"
              >
                Key Benefits of Klyia Solar ERP Software
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#2D5452]">
                Built to organize solar leads, customer records, installations, inventory, procurement, team responsibilities, and payment tracking inside one reliable operational system. Core workflows are demonstrable in our live portal, while specialized inventory, vendor, and billing modules are configured around your business rules.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={BRAND.solarDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#FF6A1F] px-5 py-2.5 text-sm font-bold text-[#013230] hover:bg-[#E8590C] hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Explore Live Demo</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <Link
                href={ROUTES.CONTACT}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#013230]/25 bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#013230] hover:border-[#FF6A1F] hover:text-[#C9480A] transition-colors whitespace-nowrap"
              >
                <span>Request a Free Demo</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SOLAR_ERP_BENEFITS.map((benefit) => (
              <article
                key={benefit.number}
                className="rounded-2xl border border-[#013230]/15 bg-[#FFFFFF] p-6 space-y-3 hover:border-[#FF6A1F]/70 transition-colors shadow-[0_4px_18px_-8px_rgba(1,50,48,0.1)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#013230] font-mono text-xs font-bold text-[#FFFFFF] shrink-0">
                      {benefit.number}
                    </span>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#013230]">
                      {benefit.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#446B68]">
                    {benefit.availability}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#2D5452]">{benefit.summary}</p>

                <ul className="space-y-1.5 pt-2 border-t border-[#013230]/15">
                  {benefit.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#2D5452]">
                      <CheckCircle2 className="w-4 h-4 text-[#C9480A] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Custom Solar ERP Development & Modification (Deep Teal Dark #012523) */}
      <section
        id="custom-solar-erp"
        aria-labelledby="custom-solar-heading"
        className="solar-section-dark bg-[#012523] text-[#FFFFFF]/80 py-14 sm:py-18 border-b border-[#1D5E5A]"
      >
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6A1F]">
              <Sliders className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Tailored Engineering &amp; Enhancements</span>
            </p>
            <h2
              id="custom-solar-heading"
              className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-bold text-[#FFFFFF] leading-tight [text-wrap:balance]"
            >
              Solar ERP Designed Around Your Business
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#FFFFFF]/80">
              Generic tools force Solar EPC teams to bend commercial rules around fixed templates. Klyia Technology configures and customizes your Solar ERP around how your sales, survey, store, DISCOM, installation, and billing staff work every day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOLAR_ERP_CUSTOM_SERVICES.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-[#1D5E5A] bg-[#013230] p-5 space-y-2.5 hover:border-[#FF6A1F] hover:bg-[#024542] transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#FF6A1F]">{item.number}</span>
                  <h3 className="text-base font-bold text-[#FFFFFF] leading-snug">{item.title}</h3>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#FFFFFF]/80">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Subsection: Already using another Solar ERP? */}
          <div className="rounded-2xl border border-[#FF6A1F]/60 bg-[#013230] p-6 sm:p-8 shadow-[0_18px_45px_rgba(1,29,27,0.45)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF6A1F]">
                  Upgrade, Enhance, or Transition Cleanly
                </p>
                <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                  {SOLAR_LEGACY_ERP_ASSESSMENT.heading}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#FFFFFF]/80">
                  {SOLAR_LEGACY_ERP_ASSESSMENT.summary}
                </p>
                <ul className="space-y-1.5 pt-1">
                  {SOLAR_LEGACY_ERP_ASSESSMENT.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-[#FFFFFF]/80">
                      <CheckCircle2 className="w-4 h-4 text-[#FF6A1F] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  href={ROUTES.CONTACT}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#FF6A1F] px-6 py-3 text-sm font-bold text-[#013230] hover:bg-[#E8590C] hover:text-white transition-colors"
                >
                  <span>Discuss Your Custom ERP Requirements</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href={ROUTES.GET_A_QUOTE}
                  onClick={prefillSolarQuote}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#1D5E5A] bg-[#012523] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:border-[#FF6A1F] hover:bg-[#024542] hover:text-white transition-colors"
                >
                  <span>Submit Workflow Scope</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Who Can Use Solar ERP? (White #FFFFFF) */}
      <section
        aria-labelledby="who-can-use-heading"
        className="solar-section-light bg-[#FFFFFF] text-[#2D5452] py-14 sm:py-16 border-b border-[#013230]/15"
      >
        <Container className="space-y-9">
          <div className="max-w-3xl space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C9480A]">
              <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Built for the Solar Ecosystem</span>
            </p>
            <h2
              id="who-can-use-heading"
              className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#013230] [text-wrap:balance]"
            >
              Who Can Use Klyia Solar ERP?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#2D5452]">
              Flexible project stages, inventory tracking, and user roles allow teams across residential, commercial, and distribution models to run on one clean platform.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOLAR_TARGET_SEGMENTS.map((seg) => (
              <div
                key={seg.title}
                className="rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-5 space-y-2 hover:border-[#FF6A1F]/70 transition-colors shadow-[0_4px_18px_-8px_rgba(1,50,48,0.1)]"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C9480A]">
                  {seg.focus}
                </p>
                <h3 className="text-base font-bold text-[#013230]">{seg.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#2D5452]">{seg.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Why Choose Klyia Technology? (Deep Teal #013230) */}
      <section
        aria-labelledby="why-klyia-solar-heading"
        className="solar-section-dark bg-[#013230] text-[#FFFFFF]/80 py-14 sm:py-16 border-b border-[#1D5E5A]"
      >
        <Container className="space-y-9">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6A1F]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Engineering &amp; Domain Focus</span>
              </p>
              <h2
                id="why-klyia-solar-heading"
                className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#FFFFFF] [text-wrap:balance]"
              >
                Why Choose Klyia Technology for Solar ERP?
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#FFFFFF]/80">
                Practical software engineering from our Risali, Bhilai team focused on usability for field staff, workflow accuracy, and long-term adaptability across India.
              </p>
            </div>
            <Link
              href="/industries/solar-renewable-energy/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFFFFF] hover:text-[#FF6A1F] transition-colors whitespace-nowrap"
            >
              <span>Explore Solar EPC Industry Solutions</span>
              <ArrowRight className="w-4 h-4 text-[#FF6A1F]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOLAR_WHY_CHOOSE_KLYIA.map((point, idx) => (
              <div
                key={point.title}
                className="rounded-xl border border-[#1D5E5A] bg-[#012523] p-5 space-y-2.5 hover:border-[#FF6A1F]/70 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#FF6A1F] font-mono text-xs font-bold text-[#013230] shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base font-bold text-[#FFFFFF] leading-snug">{point.title}</h3>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#FFFFFF]/80 pl-10">{point.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. 6-Step Solar ERP Development Process (White #FFFFFF) */}
      <section
        aria-labelledby="solar-process-heading"
        className="solar-section-light bg-[#FFFFFF] text-[#2D5452] py-14 sm:py-16 border-b border-[#013230]/15"
      >
        <Container className="space-y-9">
          <div className="max-w-3xl space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C9480A]">
              <Wrench className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Transparent Delivery Methodology</span>
            </p>
            <h2
              id="solar-process-heading"
              className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#013230] [text-wrap:balance]"
            >
              Our 6-Step Solar ERP Implementation &amp; Development Process
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#2D5452]">
              From initial workflow discovery to operator training and ongoing enhancements, every step is structured to avoid disruption to active installations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOLAR_DEVELOPMENT_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-6 space-y-2.5 hover:border-[#FF6A1F]/70 transition-colors shadow-[0_4px_18px_-8px_rgba(1,50,48,0.1)]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF6A1F] font-mono text-xs font-bold text-[#013230]">
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-[#013230] leading-snug">{item.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#2D5452]">{item.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Pricing Enquiry & Consultation Form (Deep Teal Dark #012523) */}
      <section
        id="solar-erp-pricing"
        aria-labelledby="solar-pricing-heading"
        className="solar-section-dark bg-[#012523] text-[#FFFFFF]/80 py-14 sm:py-16 border-b border-[#1D5E5A]"
      >
        <Container className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-2xl border border-[#1D5E5A] bg-[#013230] p-7 sm:p-9 space-y-4">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6A1F]">
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Tailored Scope &amp; Investment</span>
              </p>
              <h2
                id="solar-pricing-heading"
                className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#FFFFFF] [text-wrap:balance]"
              >
                Get a Solar ERP Plan for Your Business
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#FFFFFF]/80">
                Because a growing 5-person rooftop installer and a multi-branch C&amp;I Solar EPC company have different module, user, and customization requirements, we prepare transparent proposals tailored around your scope:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {SOLAR_PRICING_FACTORS.map((factor) => (
                  <li key={factor} className="flex items-start gap-2 text-xs sm:text-sm text-[#FFFFFF]/80">
                    <CheckCircle2 className="w-4 h-4 text-[#FF6A1F] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#1D5E5A] bg-[#013230] p-7 sm:p-9 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-[#FFFFFF]">Ready to Scope Your Solar ERP?</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#FFFFFF]/80">
                  Try the live portal or reach out to our Bhilai engineering desk for a clear discussion on modules, timeline, and investment.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  href={ROUTES.CONTACT}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#FF6A1F] px-6 py-3 text-sm font-bold text-[#013230] hover:bg-[#E8590C] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Request Pricing</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <a
                  href={BRAND.solarDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#1D5E5A] bg-[#012523] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:border-[#FF6A1F] hover:bg-[#024542] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Explore Live Demo</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={solarWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-[#FFFFFF]/80 hover:text-[#FF6A1F] pt-1 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FF6A1F]" aria-hidden="true" />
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

      {/* 8. FAQ Section (White #FFFFFF) */}
      <section
        aria-labelledby="solar-faq-heading"
        className="solar-section-light bg-[#FFFFFF] text-[#2D5452] py-14 sm:py-16 border-b border-[#013230]/15"
      >
        <Container>
          <SolarErpFaqSection faqs={SOLAR_ERP_PAGE_FAQS} />
        </Container>
      </section>

      {/* 9. Final CTA Section (Deep Teal #013230 transitioning into Footer) */}
      <SolarErpCtaSection />
    </div>
  );
}
