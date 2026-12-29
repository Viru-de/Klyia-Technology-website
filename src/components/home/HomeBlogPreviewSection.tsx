import React from 'react';
import {ArrowRight, BookOpen} from 'lucide-react';
import {ROUTES} from '../../config/routes.ts';
import {ALL_BLOG_ARTICLES} from '../../data/index.ts';
import {Link} from '../../lib/router.tsx';
import {Container} from '../ui/Container.tsx';

const FEATURED_SLUGS = [
  'website-development-cost-in-india-what-affects-pricing',
  'erp-software-for-steel-trading-and-manufacturing',
  'seo-vs-geo-vs-aeo-difference-explained',
  'solar-epc-erp-and-crm-software-guide',
  'custom-software-vs-ready-made-software',
  'how-whatsapp-business-automation-helps-increase-lead-response',
];

export function HomeBlogPreviewSection() {
  const featured = FEATURED_SLUGS.map((slug) =>
    ALL_BLOG_ARTICLES.find((item) => item.slug === slug),
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-20 border-b border-[#013230]/15">
      <Container className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-3">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C9480A]">
              <span className="h-px w-5 bg-[#FF6A1F]" aria-hidden="true" />
              <span>Knowledge Centre</span>
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#013230] leading-[1.18]">
              Practical Technology &amp; Growth Guides for Indian Businesses
            </h2>
            <p className="text-base leading-relaxed text-[#2D5452]">
              Transparent articles helping founders, plant directors, and marketing leads compare software costs, Steel &amp; Solar ERPs, and SEO vs GEO vs AEO.
            </p>
          </div>
          <Link
            href={ROUTES.INSIGHTS}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#013230] hover:text-[#C9480A] transition-colors shrink-0"
          >
            <span>Browse All {ALL_BLOG_ARTICLES.length} Articles</span>
            <ArrowRight className="w-4 h-4 text-[#C9480A]" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((article) => (
            <article
              key={article.slug}
              className="relative group flex flex-col justify-between rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-6 hover:border-[#FF6A1F] transition-colors"
            >
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9480A]">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{article.category}</span>
                </span>
                <p className="text-lg font-bold leading-snug text-[#013230] group-hover:text-[#C9480A] transition-colors">
                  <Link href={article.canonicalPath} className="after:absolute after:inset-0">
                    {article.title}
                  </Link>
                </p>
                <p className="text-sm leading-relaxed text-[#2D5452]">{article.excerpt}</p>
              </div>
              <span
                aria-hidden="true"
                className="mt-5 pt-3 border-t border-[#013230]/15 inline-flex items-center gap-1.5 text-xs font-semibold text-[#013230]"
              >
                <span>Read Guide ({article.readTime})</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C9480A]" />
              </span>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
