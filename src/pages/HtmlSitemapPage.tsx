import React from 'react';
import {CTASection} from '../components/home/CTASection.tsx';
import {InnerPageBanner} from '../components/layout/InnerPageBanner.tsx';
import {Container} from '../components/ui/Container.tsx';
import {STATIC_PAGE_BANNERS} from '../config/banners.ts';
import {ROUTES} from '../config/routes.ts';
import type {BreadcrumbEntry} from '../config/seo.ts';
import {
  ALL_BLOG_ARTICLES,
  ALL_INDUSTRIES,
  ALL_LOCATIONS,
  ERP_PRODUCTS,
  SERVICE_CATEGORIES,
  getServicesByCategory,
} from '../data/index.ts';
import {Link} from '../lib/router.tsx';

interface HtmlSitemapPageProps {
  breadcrumbs: BreadcrumbEntry[];
}

const CORE_LINKS = [
  {label: 'Home', href: ROUTES.HOME},
  {label: 'About Us', href: ROUTES.ABOUT},
  {label: 'ERP Software Solutions', href: ROUTES.ERP_HUB},
  {label: 'Solar ERP Software (Flagship)', href: ROUTES.SOLAR_ERP},
  {label: 'Services Hub', href: ROUTES.SERVICES},
  {label: 'Industries Hub', href: ROUTES.INDUSTRIES},
  {label: 'Locations Hub', href: ROUTES.LOCATIONS},
  {label: 'Our Work & Architecture', href: ROUTES.OUR_WORK},
  {label: 'Blog & Knowledge Centre', href: ROUTES.INSIGHTS},
  {label: 'Contact Us', href: ROUTES.CONTACT},
  {label: 'Get a Quote', href: ROUTES.GET_A_QUOTE},
  {label: 'Privacy Policy', href: ROUTES.PRIVACY_POLICY},
  {label: 'Terms & Conditions', href: ROUTES.TERMS},
];

export function HtmlSitemapPage({breadcrumbs}: HtmlSitemapPageProps) {
  return (
    <>
      <InnerPageBanner
        title="Website Sitemap & Directory"
        subtitle="Complete human-friendly navigation across all services, industry pages, location guides, and Knowledge Centre articles."
        breadcrumbs={breadcrumbs}
        backgroundImage={STATIC_PAGE_BANNERS.sitemap.image}
        backgroundAlt={STATIC_PAGE_BANNERS.sitemap.alt}
      />

      <section className="bg-[#FFFFFF] py-14 sm:py-16 border-b border-[#013230]/15">
        <Container className="space-y-12">
          {/* Core Pages */}
          <div className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#013230]">
              Core Company Pages
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
              {CORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-lg border border-[#013230]/15 bg-[#FFFFFF] px-4 py-3 text-[#013230] hover:border-[#FF6A1F] hover:text-[#C9480A] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dedicated ERP Solutions */}
          <div className="rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-6 space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#013230]">
              Industry-Specific ERP Solutions ({ERP_PRODUCTS.length + 1})
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-sm">
              <li>
                <Link
                  href={ROUTES.ERP_HUB}
                  className="font-semibold text-[#C9480A] hover:underline underline-offset-4 transition-colors"
                >
                  ERP Software Development Overview
                </Link>
              </li>
              {ERP_PRODUCTS.map((erp) => (
                <li key={erp.slug}>
                  <Link
                    href={erp.canonicalPath}
                    className="text-[#013230] hover:text-[#C9480A] hover:underline underline-offset-4 transition-colors"
                  >
                    {erp.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* All 6 Service Categories */}
          <div className="space-y-6">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#013230]">
              Specialized Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICE_CATEGORIES.map((category) => {
                const items = getServicesByCategory(category.id);
                return (
                  <div
                    key={category.id}
                    className="rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-6 space-y-3"
                  >
                    <p className="text-base font-bold text-[#C9480A]">{category.title}</p>
                    <ul className="space-y-1.5 text-sm">
                      {items.map((srv) => (
                        <li key={srv.slug}>
                          <Link
                            href={srv.canonicalPath}
                            className="text-[#013230] hover:text-[#C9480A] hover:underline underline-offset-4 transition-colors"
                          >
                            {srv.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Industries & Locations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-6 space-y-4">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#013230]">
                Industries We Serve ({ALL_INDUSTRIES.length})
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                {ALL_INDUSTRIES.map((ind) => (
                  <li key={ind.slug}>
                    <Link
                      href={ind.canonicalPath}
                      className="text-[#013230] hover:text-[#C9480A] hover:underline underline-offset-4 transition-colors"
                    >
                      {ind.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-6 space-y-4">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#013230]">
                Locations Served ({ALL_LOCATIONS.length})
              </h2>
              <ul className="grid grid-cols-1 gap-2 text-sm">
                {ALL_LOCATIONS.map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      href={loc.canonicalPath}
                      className="text-[#013230] hover:text-[#C9480A] hover:underline underline-offset-4 transition-colors"
                    >
                      {loc.serviceFocus} in {loc.city}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Blog Articles */}
          <div className="rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-6 space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#013230]">
              Knowledge Centre &amp; Educational Guides ({ALL_BLOG_ARTICLES.length})
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              {ALL_BLOG_ARTICLES.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={post.canonicalPath}
                    className="text-[#013230] hover:text-[#C9480A] hover:underline underline-offset-4 transition-colors"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
