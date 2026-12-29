import React from 'react';
import {ArrowRight, Calendar, CheckCircle2, Clock, User} from 'lucide-react';
import {CTASection} from '../components/home/CTASection.tsx';
import {InnerPageBanner} from '../components/layout/InnerPageBanner.tsx';
import {VisibleFaqBlock} from '../components/shared/VisibleFaqBlock.tsx';
import {Button} from '../components/ui/Button.tsx';
import {Container} from '../components/ui/Container.tsx';
import {ROUTES} from '../config/routes.ts';
import type {BreadcrumbEntry} from '../config/seo.ts';
import {
  getBlogArticleBySlug,
  getIndustryBySlug,
  getServiceBySlug,
  type BlogArticleData,
} from '../data/index.ts';
import {Link} from '../lib/router.tsx';

interface BlogPostPageProps {
  article: BlogArticleData;
  breadcrumbs: BreadcrumbEntry[];
}

export function BlogPostPage({article, breadcrumbs}: BlogPostPageProps) {
  const relatedServices = article.relatedServiceSlugs
    .map((slug) => getServiceBySlug(slug) ?? getIndustryBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedArticles = article.relatedArticleSlugs
    .map((slug) => getBlogArticleBySlug(slug))
    .filter((item): item is BlogArticleData => Boolean(item));

  return (
    <>
      <InnerPageBanner
        title={article.h1}
        subtitle={article.excerpt}
        breadcrumbs={breadcrumbs}
        backgroundImage={article.heroImage}
        backgroundAlt={article.heroImageAlt}
      />

      <section className="bg-[#FFFFFF] py-14 sm:py-16 border-b border-[#013230]/15">
        <Container className="space-y-12">
          {/* Article Metadata Strip */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#013230]/15 pb-5 text-xs sm:text-sm text-[#446B68]">
            <span className="font-semibold text-[#C9480A]">{article.category}</span>
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-[#013230]" aria-hidden="true" />
              <span>
                {article.authorName} ({article.authorRole})
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#013230]" aria-hidden="true" />
              <time dateTime={article.updatedAt}>Updated {article.updatedAt}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#013230]" aria-hidden="true" />
              <span>{article.readTime}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <article className="lg:col-span-8 space-y-10">
              {article.sections.map((section) => (
                <section key={section.heading} className="space-y-4">
                  <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#013230]">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((p) => (
                    <p key={p} className="text-base leading-[1.75] text-[#2D5452]">
                      {p}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 ? (
                    <ul className="space-y-3 rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-5 text-sm sm:text-base text-[#2D5452]">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#C9480A] shrink-0 mt-1" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {section.table ? (
                    <div className="overflow-x-auto rounded-xl border border-[#013230]/15 bg-[#FFFFFF]">
                      <table className="w-full text-left text-sm border-collapse">
                        <thead>
                          <tr className="border-b border-[#134E4B] bg-[#013230]">
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                className="px-4 py-3 font-semibold text-[#FFFFFF] whitespace-nowrap"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr key={row.join('|')} className="border-b border-[#013230]/15 last:border-b-0 even:bg-[#013230]/[0.03]">
                              {row.map((cell, idx) => (
                                <td
                                  key={`${idx}-${cell}`}
                                  className={`px-4 py-3 align-top leading-relaxed ${
                                    idx === 0 ? 'font-semibold text-[#013230]' : 'text-[#2D5452]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </section>
              ))}

              {article.practicalChecklist && article.practicalChecklist.length > 0 ? (
                <div className="rounded-xl border border-[#FF6A1F]/50 bg-[#FFFFFF] p-6 space-y-3">
                  <h2 className="text-lg font-bold text-[#013230]">Actionable Checklist</h2>
                  <ul className="space-y-2.5 text-sm text-[#2D5452]">
                    {article.practicalChecklist.map((step) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#C9480A] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </article>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-xl border border-[#134E4B] bg-[#013230] p-6 space-y-4">
                <h2 className="text-lg font-bold text-[#FFFFFF]">Need Practical Implementation?</h2>
                <p className="text-sm leading-relaxed text-[#FFFFFF]/80">
                  Speak directly with Klyia Technology in Risali, Bhilai (+91 8296887643) to plan custom software, ERP, website architecture, or SEO/GEO/AEO execution.
                </p>
                <Button href={ROUTES.GET_A_QUOTE} variant="primary" size="md" className="w-full">
                  <span>Request Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>

              {relatedServices.length > 0 ? (
                <div className="rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-6 space-y-3">
                  <h2 className="text-base font-bold text-[#013230]">Related Services</h2>
                  <ul className="space-y-2">
                    {relatedServices.map((srv) => (
                      <li key={srv.slug}>
                        <Link
                          href={srv.canonicalPath}
                          className="flex items-center justify-between text-sm text-[#2D5452] hover:text-[#C9480A] transition-colors py-1"
                        >
                          <span>{srv.name}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C9480A]" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {relatedArticles.length > 0 ? (
                <div className="rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-6 space-y-3">
                  <h2 className="text-base font-bold text-[#013230]">Keep Reading</h2>
                  <ul className="space-y-3">
                    {relatedArticles.map((rel) => (
                      <li key={rel.slug}>
                        <Link
                          href={rel.canonicalPath}
                          className="block space-y-1 group"
                        >
                          <span className="text-[11px] font-semibold text-[#C9480A]">{rel.category}</span>
                          <p className="text-sm font-semibold text-[#013230] group-hover:text-[#C9480A] transition-colors">
                            {rel.title}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          </div>

          <VisibleFaqBlock
            heading="Key Questions About This Topic"
            faqs={article.faqs}
          />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
