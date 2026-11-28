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
      className="solar-section-dark bg-[#111111] text-[#D0D0D0] py-16 sm:py-20 border-b border-[#303030]"
    >
      <Container>
        <div className="mx-auto max-w-4xl rounded-2xl border border-[#303030] bg-[#181818] p-8 sm:p-12 text-center space-y-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl font-bold leading-[1.2] tracking-[-0.02em] text-[#CDCBCA] [text-wrap:balance]">
            Ready to Streamline Your Solar EPC Business?{' '}
            <span className="text-[#D41514]">Let&apos;s Build Around Your Workflow.</span>
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#D0D0D0] max-w-2xl mx-auto">
            Try the live Solar ERP demo portal or connect with our Bhilai engineering team to discuss custom modules, pricing, or migrating from spreadsheets.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <a
              href={BRAND.solarDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#D41514] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(212,21,20,0.5)] hover:bg-[#E31E1D] transition-colors whitespace-nowrap"
            >
              <span>Explore Live Demo</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <Link
              href={ROUTES.CONTACT}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#3A3A3A] bg-[#080808] px-7 py-3.5 text-[15px] font-semibold text-[#CDCBCA] hover:border-[#D41514] hover:bg-[#222222] hover:text-white transition-colors whitespace-nowrap"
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
