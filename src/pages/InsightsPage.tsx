import React, {useState} from 'react';
import {ArrowRight, BookOpen, Calendar, Clock} from 'lucide-react';
import {CTASection} from '../components/home/CTASection.tsx';
import {InnerPageBanner} from '../components/layout/InnerPageBanner.tsx';
import {Container} from '../components/ui/Container.tsx';
import {STATIC_PAGE_BANNERS} from '../config/banners.ts';
import type {BreadcrumbEntry} from '../config/seo.ts';
import {ALL_BLOG_ARTICLES} from '../data/index.ts';
import {Link} from '../lib/router.tsx';

interface InsightsPageProps {
  breadcrumbs: BreadcrumbEntry[];
}

export function InsightsPage({breadcrumbs}: InsightsPageProps) {
  const categories = ['All Topics', ...Array.from(new Set(ALL_BLOG_ARTICLES.map((post) => post.category)))];
  const [selectedCategory, setSelectedCategory] = useState<string>('All Topics');

  const visibleArticles =
    selectedCategory === 'All Topics'
      ? ALL_BLOG_ARTICLES
      : ALL_BLOG_ARTICLES.filter((post) => post.category === selectedCategory);

  return (
    <>
      <InnerPageBanner
        title="Blog & Engineering Knowledge Centre"
        subtitle="Practical, honest guides on website pricing factors, Steel & Solar ERP, SEO vs GEO vs AEO, Google Business Profile optimization, and automation."
        breadcrumbs={breadcrumbs}
        backgroundImage={STATIC_PAGE_BANNERS.insights.image}
        backgroundAlt={STATIC_PAGE_BANNERS.insights.alt}
        ctaLabel={STATIC_PAGE_BANNERS.insights.ctaLabel}
        ctaHref={STATIC_PAGE_BANNERS.insights.ctaHref}
      />

      <section className="bg-[#FFFFFF] py-14 sm:py-18 border-b border-[#013230]/15">
        <Container className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#C9480A]">
                <span className="h-px w-5 bg-[#FF6A1F]" aria-hidden="true" />
                <span>{ALL_BLOG_ARTICLES.length} Comprehensive Guides</span>
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#013230]">
                Technology, ERP &amp; Digital Growth Resources
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by topic">
              {categories.map((cat) => {
                const isActive = cat === selectedCategory;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#FF6A1F] bg-[#FF6A1F] text-[#013230] font-bold'
                        : 'border-[#013230]/15 bg-[#FFFFFF] text-[#013230] hover:border-[#FF6A1F] hover:text-[#C9480A]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleArticles.map((article) => (
              <article
                key={article.slug}
                className="relative group flex flex-col justify-between rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-6 transition-all duration-200 hover:border-[#FF6A1F] hover:shadow-[0_14px_34px_-16px_rgba(1,50,48,0.18)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#C9480A]">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{article.category}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#446B68]">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      <span>{article.readTime}</span>
                    </span>
                  </div>

                  <p className="mt-3 text-lg font-bold leading-snug text-[#013230] group-hover:text-[#C9480A] transition-colors">
                    <Link href={article.canonicalPath} className="after:absolute after:inset-0">
                      {article.title}
                    </Link>
                  </p>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#2D5452]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#013230]/15 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#446B68]">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <time dateTime={article.updatedAt}>{article.updatedAt}</time>
                  </span>
                  <span aria-hidden="true" className="inline-flex items-center gap-1 font-semibold text-[#013230]">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C9480A]" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
