import React, {useState} from 'react';
import {ArrowRight, BookOpen, CheckCircle2} from 'lucide-react';
import {ERP_RESOURCE_GUIDES} from '../../data/index.ts';
import {Link} from '../../lib/router.tsx';

export function ErpResourcesSection() {
  const [selectedSlug, setSelectedSlug] = useState(ERP_RESOURCE_GUIDES[0].slug);
  const activeGuide =
    ERP_RESOURCE_GUIDES.find((g) => g.slug === selectedSlug) ?? ERP_RESOURCE_GUIDES[0];

  return (
    <section
      id="erp-learning-resources"
      aria-labelledby="erp-resources-heading"
      className="bg-[#FFFFFF] py-14 sm:py-16 border-b border-[#013230]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C9480A]">
            <span className="h-px w-5 bg-[#FF6A1F]" aria-hidden="true" />
            <span>ERP Learning &amp; Decision Guides</span>
          </p>
          <h2
            id="erp-resources-heading"
            className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#013230]"
          >
            ERP Learning &amp; Business Automation Resources
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#2D5452]">
            Practical, vendor-neutral engineering guides explaining custom ERP concepts, deployment choices, implementation stages, and sector workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Guide Topics Selector */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {ERP_RESOURCE_GUIDES.map((guide, index) => {
              const isSelected = guide.slug === activeGuide.slug;
              return (
                <button
                  key={guide.slug}
                  type="button"
                  onClick={() => setSelectedSlug(guide.slug)}
                  className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#013230] bg-[#013230] text-[#FFFFFF] shadow-sm'
                      : 'border-[#013230]/15 bg-[#FFFFFF] text-[#013230] hover:border-[#FF6A1F]'
                  }`}
                >
                  <div className="space-y-0.5">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-wider ${
                        isSelected ? 'text-[#FF6A1F]' : 'text-[#C9480A]'
                      }`}
                    >
                      0{index + 1} · {guide.category}
                    </span>
                    <p className="text-sm font-bold leading-snug">{guide.title}</p>
                  </div>
                  <BookOpen
                    className={`w-4 h-4 shrink-0 mt-1 ${
                      isSelected ? 'text-[#FF6A1F]' : 'text-[#446B68]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Active Guide Reader Panel */}
          <article className="lg:col-span-7 rounded-2xl border border-[#013230]/15 bg-[#FFFFFF] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-2 border-b border-[#013230]/15 pb-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C9480A]">
                {activeGuide.category}
              </p>
              <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-[#013230]">
                {activeGuide.title}
              </h3>
              <p className="text-sm font-medium text-[#2D5452]">{activeGuide.summary}</p>
            </div>

            <div className="space-y-4">
              {activeGuide.fullContent.map((para) => (
                <p key={para} className="text-sm sm:text-base leading-relaxed text-[#2D5452]">
                  {para}
                </p>
              ))}
            </div>

            <div className="rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#013230]">
                Key Engineering Takeaways
              </p>
              <ul className="space-y-2">
                {activeGuide.keyTakeaways.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#013230]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#C9480A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#013230]/15">
              <Link
                href={`/erp/${activeGuide.relatedErpSlug}/`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF6A1F] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#013230] hover:bg-[#E8590C] hover:text-white transition-colors"
              >
                <span>Explore Matching ERP Solution</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              {activeGuide.relatedBlogSlug && (
                <Link
                  href={`/blog/${activeGuide.relatedBlogSlug}/`}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#013230] hover:text-[#C9480A]"
                >
                  <span>Read In-Depth Article in Knowledge Centre</span>
                  <ArrowRight className="w-4 h-4 text-[#C9480A]" aria-hidden="true" />
                </Link>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
