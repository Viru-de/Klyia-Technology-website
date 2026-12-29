import React from 'react';
import {TRUST_PILLARS} from '../../config/homeData.ts';
import {Container} from '../ui/Container.tsx';

export function TrustSection() {
  return (
    <section className="bg-[#FFFFFF] py-14 sm:py-16 lg:py-20 border-b border-[#013230]/15">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C9480A]">
              <span className="h-px w-5 bg-[#FF6A1F]" aria-hidden="true" />
              <span>Long-Term Engineering Partnership</span>
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-[34px] font-bold leading-[1.2] tracking-[-0.02em] text-[#013230]">
              Your Technology Partner for the Next Stage of Growth
            </h2>
            <p className="text-base leading-[1.7] text-[#2D5452]">
              Klyia Technology works alongside manufacturers, industrial suppliers, service providers, and growing commercial enterprises across Bhilai, Chhattisgarh, and India to build practical, scalable digital systems.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#013230]/15 rounded-xl overflow-hidden bg-[#FFFFFF] shadow-sm">
            {TRUST_PILLARS.map((pillar, index) => (
              <div
                key={pillar.title}
                className="p-6 sm:p-7 bg-[#FFFFFF] border-r border-b border-[#013230]/15 transition-colors duration-150 hover:bg-[#013230]/[0.03]"
              >
                <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#C9480A] tabular-nums">
                  0{index + 1}
                </span>
                <p className="mt-2 text-lg font-bold text-[#013230]">
                  {pillar.title}
                </p>
                <p className="mt-2 text-sm leading-[1.65] text-[#2D5452]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
