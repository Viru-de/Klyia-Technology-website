import React from 'react';
import {ArrowRight, Check, ExternalLink} from 'lucide-react';
import {TECHNOLOGY_SOLUTIONS} from '../../config/homeData.ts';
import {ROUTES} from '../../config/routes.ts';
import {saveQuotePrefill} from '../../lib/quotePrefill.ts';
import {Link} from '../../lib/router.tsx';
import {Container} from '../ui/Container.tsx';
import {SectionHeading} from '../ui/SectionHeading.tsx';

export function SolutionsPreview() {
  const featuredSolutions = TECHNOLOGY_SOLUTIONS.filter((item) => item.featured);
  const standardSolutions = TECHNOLOGY_SOLUTIONS.filter((item) => !item.featured);

  return (
    <section id="solutions" className="bg-[#FFFFFF] py-16 sm:py-20 lg:py-24 border-b border-[#013230]/15">
      <Container>
        <div className="mb-12">
          <SectionHeading
            eyebrow="Integrated Platforms"
            title="Technology Solutions Built for Real Operations"
            description="Modular enterprise systems, industry-specific ERPs, and AI-enabled growth tools designed to unify disconnected workflows."
          />
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Marquee Industrial & Solar ERP Cards (Deep Teal Anchor Cards) */}
          {featuredSolutions.map((solution) => (
            <div
              key={solution.id}
              className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-[#134E4B] bg-[#013230] p-7 sm:p-8 transition-all duration-200 hover:border-[#FF6A1F] hover:shadow-[0_14px_36px_-16px_rgba(1,50,48,0.4)]"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#FF6A1F]">
                  Flagship Solution
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#FFFFFF]">
                  {solution.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#FFFFFF]/80">
                  {solution.summary}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {solution.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-[#FFFFFF]">
                      <Check className="w-4 h-4 text-[#FF6A1F] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#134E4B] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {solution.demoUrl ? (
                    <a
                      href={solution.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#FF6A1F] px-4 py-2 text-xs sm:text-sm font-bold text-[#013230] hover:bg-[#E8590C] hover:text-white transition-colors whitespace-nowrap"
                    >
                      <span>{solution.demoLabel || 'Explore Live Demo'}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ) : null}
                  <Link
                    href={solution.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFFFFF] hover:text-[#FF6A1F] transition-colors whitespace-nowrap"
                  >
                    <span>{solution.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 text-[#FF6A1F]" aria-hidden="true" />
                  </Link>
                </div>
                <Link
                  href={solution.quoteHref || ROUTES.GET_A_QUOTE}
                  onNavigate={() =>
                    saveQuotePrefill({service: solution.quotePrefillService || solution.title})
                  }
                  className="text-xs font-semibold text-[#FFFFFF]/80 hover:text-[#FF6A1F] transition-colors whitespace-nowrap"
                >
                  {solution.quoteLabel || `Request ${solution.title} Quote`}
                </Link>
              </div>
            </div>
          ))}

          {/* Four Complementary Platform Cards */}
          {standardSolutions.map((solution) => (
            <div
              key={solution.id}
              className="lg:col-span-3 sm:col-span-1 flex flex-col justify-between rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6A1F] hover:shadow-[0_14px_34px_-16px_rgba(1,50,48,0.18)]"
            >
              <div>
                <h3 className="text-lg font-bold text-[#013230]">
                  {solution.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.6] text-[#2D5452]">
                  {solution.summary}
                </p>
                <ul className="mt-5 space-y-2">
                  {solution.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-xs leading-relaxed text-[#013230]">
                      <Check className="w-3.5 h-3.5 text-[#C9480A] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={solution.href}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#013230] hover:text-[#C9480A] transition-colors"
              >
                <span>{solution.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 text-[#C9480A]" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
