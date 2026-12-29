import React from 'react';
import {ArrowRight, CheckCircle2, ExternalLink} from 'lucide-react';
import {BRAND} from '../../config/brand.ts';
import {SOLAR_CORE_VISUAL_SERVICES} from '../../config/homeData.ts';
import {ROUTES} from '../../config/routes.ts';
import {saveQuotePrefill} from '../../lib/quotePrefill.ts';
import {Link} from '../../lib/router.tsx';
import {Button} from '../ui/Button.tsx';
import {Container} from '../ui/Container.tsx';
import {MediaFrame} from '../ui/MediaFrame.tsx';

const PRIORITY_SPOTLIGHTS = [
  {
    badge: 'Priority Focus 01 · Bhilai Industrial Core',
    title: 'Steel & Iron Industry Solutions',
    summary:
      'Comprehensive websites, structural steel grade catalogs, rolling yield & dual-unit (MT + bundles) Steel ERP, weighbridge-ready billing, and WhatsApp dispatch tracking.',
    image: '/src/assets/images/industry_steel_iron_1795005438477.jpg',
    webpImage: '/src/assets/images/industry_steel_iron_1795005438477.webp',
    alt: 'Steel rolling mill and structural steel yard ERP and tracking solutions in Bhilai',
    href: '/industries/steel-iron-industry/',
    ctaLabel: 'Explore Steel & Iron Playbook',
    secondaryLabel: 'Compare Industry Capabilities',
    secondaryHref: '/industries/',
    bullets: [
      'TMT Bars, Structural Steel, MS Plates, Angles, Channels, Beams, Pipes & Coils',
      'Dual weight (MT/kg) & bundle/piece inventory plus credit limit controls',
      'Dealer rate portals & B2B industrial SEO/GEO',
    ],
  },
  {
    badge: 'Priority Focus 02 · Clean Energy EPC',
    title: 'Solar & Renewable Energy Systems',
    summary:
      'Lead-to-commissioning Solar EPC websites, mobile site-survey CRMs, kW proposal/BOM generators, DISCOM net-metering status logs, serial tracking, and AMC schedules.',
    image: '/src/assets/images/industry_solar_energy_1795005439181.jpg',
    webpImage: '/src/assets/images/industry_solar_energy_1795005439181.webp',
    alt: 'Commercial and rooftop Solar EPC engineering software and Solar ERP portals',
    href: ROUTES.SOLAR_ERP,
    ctaLabel: 'Explore Solar ERP',
    secondaryLabel: 'Solar EPC Industry Playbook',
    secondaryHref: '/industries/solar-renewable-energy/',
    isSolarSpotlight: true,
    bullets: [
      'Residential Rooftop & Commercial C&I project trackers',
      'Panel/Inverter serial & warranty BOM inventory control',
      'Local SEO, GBP visibility & automated WhatsApp stage alerts',
    ],
  },
];

export function HomeFeaturedIndustriesSection() {
  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-20 border-b border-[#013230]/15">
      <Container className="space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C9480A]">
            <span className="h-px w-5 bg-[#FF6A1F]" aria-hidden="true" />
            <span>Specialized Sector Focus</span>
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#013230] leading-[1.18]">
            Deep Engineering for Steel &amp; Solar EPC Enterprises
          </h2>
          <p className="text-base leading-relaxed text-[#2D5452]">
            Beyond general IT websites, our Bhilai team designs deeply tailored digital workflows for Chhattisgarh’s industrial backbone and fast-growing Solar EPC sector.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {PRIORITY_SPOTLIGHTS.map((item) => (
            <article
              key={item.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#013230]/15 bg-[#FFFFFF] shadow-sm"
            >
              <div className="aspect-[16/9] w-full bg-[#013230]">
                <MediaFrame
                  src={item.image}
                  webpSrc={item.webpImage}
                  alt={item.alt}
                  width={960}
                  height={540}
                  fallbackLabel={item.title}
                  imgClassName="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 space-y-5">
                <div className="space-y-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C9480A]">
                    {item.badge}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#013230]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#2D5452]">
                    {item.summary}
                  </p>
                  <ul className="space-y-2 pt-2 text-sm text-[#013230]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#C9480A] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#013230]/15 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <Button href={item.href} variant="primary" size="md" nowrap>
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Button>
                    {'isSolarSpotlight' in item && item.isSolarSpotlight ? (
                      <a
                        href={BRAND.solarDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#013230] px-4 py-2 text-sm font-semibold text-[#013230] hover:bg-[#013230] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
                      >
                        <span>Explore Live Demo</span>
                        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                  <Link
                    href={item.secondaryHref}
                    className="text-xs font-semibold text-[#013230] hover:text-[#C9480A] transition-colors"
                  >
                    {item.secondaryLabel}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Dedicated Core Services for Solar & Renewable Energy Visual Grid */}
        <div className="pt-8 border-t border-[#013230]/15 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C9480A]">
                Solar EPC Software &amp; Digital Infrastructure
              </p>
              <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#013230]">
                Core Services for Solar &amp; Renewable Energy
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#2D5452]">
                Dedicated engineering covering solar panel installation pipelines, commercial &amp; industrial Solar EPC execution, Solar ERP project dashboards, and post-commissioning monitoring and maintenance tracking.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              <a
                href={BRAND.solarDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#FF6A1F] px-5 py-2.5 text-sm font-bold text-[#013230] hover:bg-[#E8590C] hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Explore Live Demo</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <Button
                href={ROUTES.CONTACT}
                onNavigate={() => saveQuotePrefill({service: 'Solar ERP', industry: 'Solar & Renewable Energy'})}
                variant="outline"
                size="md"
                nowrap
              >
                <span>Discuss Your Solar ERP</span>
                <ArrowRight className="w-4 h-4 text-[#C9480A]" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SOLAR_CORE_VISUAL_SERVICES.map((solarItem) => (
              <article
                key={solarItem.id}
                className="relative group flex flex-col justify-between overflow-hidden rounded-xl border border-[#013230]/15 bg-[#FFFFFF] transition-all duration-200 hover:border-[#FF6A1F] hover:shadow-[0_14px_34px_-16px_rgba(1,50,48,0.2)]"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#013230]">
                    <MediaFrame
                      src={solarItem.image}
                      webpSrc={solarItem.webpImage}
                      alt={solarItem.alt}
                      width={640}
                      height={400}
                      fallbackLabel={solarItem.title}
                      imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 space-y-2.5">
                    <h4 className="text-[16px] font-bold leading-snug text-[#013230] group-hover:text-[#C9480A] transition-colors">
                      {solarItem.title}
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#2D5452]">
                      {solarItem.summary}
                    </p>
                    <ul className="space-y-1.5 pt-1 text-xs text-[#013230]">
                      {solarItem.highlights.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C9480A] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-3 border-t border-[#013230]/15">
                  <Link
                    href={solarItem.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#013230] group-hover:text-[#C9480A] after:absolute after:inset-0"
                  >
                    <span>{solarItem.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C9480A]" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

