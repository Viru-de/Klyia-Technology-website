import React from 'react';
import {ArrowRight, CheckCircle2, MapPin, Phone} from 'lucide-react';
import {CTASection} from '../components/home/CTASection.tsx';
import {InnerPageBanner} from '../components/layout/InnerPageBanner.tsx';
import {VisibleFaqBlock} from '../components/shared/VisibleFaqBlock.tsx';
import {Button} from '../components/ui/Button.tsx';
import {Container} from '../components/ui/Container.tsx';
import {WhatsAppIcon} from '../components/ui/WhatsAppIcon.tsx';
import {BRAND, buildWhatsAppHref} from '../config/brand.ts';
import {ROUTES} from '../config/routes.ts';
import type {BreadcrumbEntry} from '../config/seo.ts';
import {
  getIndustryBySlug,
  getLocationBySlug,
  getServiceBySlug,
  type LocationPageData,
} from '../data/index.ts';
import {saveQuotePrefill} from '../lib/quotePrefill.ts';
import {Link} from '../lib/router.tsx';

interface LocationDetailPageProps {
  location: LocationPageData;
  breadcrumbs: BreadcrumbEntry[];
}

export function LocationDetailPage({location, breadcrumbs}: LocationDetailPageProps) {
  const relatedServices = location.relatedServiceSlugs
    .map((slug) => getServiceBySlug(slug) ?? getIndustryBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedLocations = location.relatedLocationSlugs
    .map((slug) => getLocationBySlug(slug))
    .filter((item): item is LocationPageData => Boolean(item));

  const whatsappUrl = buildWhatsAppHref(
    `Hello Klyia Technology, we are looking for ${location.serviceFocus} in ${location.city}.`,
  );

  const prefillLocationQuote = () =>
    saveQuotePrefill({city: location.city, service: location.serviceFocus});

  return (
    <>
      <InnerPageBanner
        title={location.h1}
        subtitle={location.heroSubtitle}
        breadcrumbs={breadcrumbs}
        backgroundImage={location.heroImage}
        backgroundAlt={location.heroImageAlt}
        ctaLabel={`Consult for ${location.city}`}
        ctaHref={ROUTES.GET_A_QUOTE}
        onCtaNavigate={prefillLocationQuote}
      />

      <section className="bg-[#FFFFFF] py-14 sm:py-16 border-b border-[#013230]/15">
        <Container className="space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#C9480A]">
                <span className="h-px w-5 bg-[#FF6A1F]" aria-hidden="true" />
                <span>{location.regionLabel}</span>
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#013230]">
                Serving {location.city} With Engineering Reliability
              </h2>
              <div className="space-y-3 text-base leading-[1.7] text-[#2D5452]">
                {location.localContext.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-4 rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-4 text-sm text-[#013230] flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9480A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{location.officeTransparencyNote}</span>
              </div>
            </div>

            <aside className="lg:col-span-4 rounded-xl border border-[#1D5E5A] bg-[#013230] p-6 space-y-4 text-[#FFFFFF]">
              <p className="text-lg font-bold text-[#FFFFFF]">
                Consult Our Team for {location.city}
              </p>
              <p className="text-sm leading-relaxed text-[#FFFFFF]/80">
                Call or WhatsApp {BRAND.phoneDisplay} or submit your project brief to arrange an on-site (Bhilai/Durg/Raipur) or online consultation.
              </p>
              <div className="flex flex-col gap-3">
                <Button
                  href={ROUTES.GET_A_QUOTE}
                  onNavigate={prefillLocationQuote}
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  <span>Request {location.city} Proposal</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#1D5E5A] bg-[#012523] px-4 py-3 text-sm font-semibold text-[#FFFFFF] hover:border-[#25D366] hover:text-white transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#1D5E5A] bg-[#012523] px-4 py-3 text-sm font-semibold text-[#FFFFFF] hover:border-[#FF6A1F] hover:text-[#FF6A1F] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#FF6A1F]" aria-hidden="true" />
                  <span>Call Now ({BRAND.phoneDisplay})</span>
                </a>
              </div>
            </aside>
          </div>

          <div className="rounded-xl border border-[#1D5E5A] bg-[#013230] p-6 sm:p-8 space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#FFFFFF]">
              What Businesses in {location.city} Typically Require
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-[#FFFFFF]/80">
              {location.businessRequirements.map((reqItem) => (
                <li
                  key={reqItem}
                  className="rounded-lg border border-[#1D5E5A] bg-[#012523] p-4 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FF6A1F] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{reqItem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#013230]">
              Core Solutions Delivered for {location.city} Organizations
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {location.deliveredServices.map((item) => (
                <article
                  key={item.title}
                  className="relative group rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-5 hover:border-[#FF6A1F] transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="text-base font-bold text-[#013230] group-hover:text-[#C9480A] transition-colors">
                      <Link href={`/services/${item.serviceSlug}/`} className="after:absolute after:inset-0">
                        {item.title}
                      </Link>
                    </p>
                    <p className="mt-2 text-sm text-[#2D5452]">{item.detail}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#013230]"
                  >
                    <span>Explore {item.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C9480A]" />
                  </span>
                </article>
              ))}
            </div>
          </div>

          {relatedServices.length > 0 ? (
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-[#013230]">Related Services</h2>
              <div className="flex flex-wrap gap-3">
                {relatedServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={srv.canonicalPath}
                    className="rounded-lg border border-[#013230]/15 bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#013230] hover:border-[#FF6A1F] hover:text-[#C9480A] transition-colors"
                  >
                    {srv.name}
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          {relatedLocations.length > 0 ? (
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-[#013230]">Nearby &amp; Regional Service Pages</h2>
              <div className="flex flex-wrap gap-3">
                {relatedLocations.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={loc.canonicalPath}
                    className="rounded-lg border border-[#013230]/15 bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#013230] hover:border-[#FF6A1F] hover:text-[#C9480A] transition-colors"
                  >
                    {loc.serviceFocus} in {loc.city}
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          <VisibleFaqBlock
            heading={`${location.serviceFocus} in ${location.city} — FAQs`}
            faqs={location.faqs}
          />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
