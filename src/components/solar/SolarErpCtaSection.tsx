import React from 'react';
import {ArrowRight, ExternalLink} from 'lucide-react';
import {BRAND} from '../../config/brand.ts';
import {ROUTES} from '../../config/routes.ts';
import {Link} from '../../lib/router.tsx';
import {Container} from '../ui/Container.tsx';

export function SolarErpCtaSection() {
  return (
    <section
      aria-label="Solar ERP Next Steps"
      className="solar-section-dark bg-[#013230] text-[#FFFFFF]/80 py-16 sm:py-20 border-b border-[#1D5E5A]"
    >
      <Container>
        <div className="mx-auto max-w-4xl rounded-2xl border border-[#1D5E5A] bg-[#012523] p-8 sm:p-12 text-center space-y-5 shadow-[0_24px_60px_-20px_rgba(1,29,27,0.65)]">
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-bold leading-[1.2] tracking-[-0.02em] text-[#FFFFFF] [text-wrap:balance]">
            Ready to Streamline Your Solar EPC Business?{' '}
            <span className="text-[#FF6A1F]">Let&apos;s Build Around Your Workflow.</span>
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#FFFFFF]/80 max-w-2xl mx-auto">
            Try the live Solar ERP demo portal or connect with our Bhilai engineering team to discuss custom modules, pricing, or migrating from spreadsheets.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <a
              href={BRAND.solarDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#FF6A1F] px-7 py-3.5 text-[15px] font-bold text-[#013230] shadow-[0_8px_24px_-8px_rgba(255,106,31,0.45)] hover:bg-[#E8590C] hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Explore Live Demo</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <Link
              href={ROUTES.CONTACT}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#1D5E5A] bg-[#013230] px-7 py-3.5 text-[15px] font-semibold text-[#FFFFFF] hover:border-[#FF6A1F] hover:bg-[#024542] hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
