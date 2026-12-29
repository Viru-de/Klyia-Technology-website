import React from 'react';
import {PROCESS_STEPS} from '../../config/homeData.ts';
import {Container} from '../ui/Container.tsx';
import {SectionHeading} from '../ui/SectionHeading.tsx';

export function ProcessSection() {
  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-20 lg:py-24 border-b border-[#013230]/15">
      <Container>
        <div className="mb-12 lg:mb-14">
          <SectionHeading
            eyebrow="Structured Delivery"
            title="Our Six-Stage Working Process"
            description="From operational discovery through production deployment and ongoing technical support, every engagement follows clear engineering milestones."
          />
        </div>

        <div className="relative">
          {/* Desktop Horizontal Connecting Track */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-8 right-8 h-px bg-[#013230]/25"
          />

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-5 relative">
            {PROCESS_STEPS.map((item) => (
              <li
                key={item.step}
                className="relative flex flex-col rounded-xl border border-[#013230]/15 bg-[#FFFFFF] p-5 lg:border-0 lg:bg-transparent lg:p-0"
              >
                <div className="flex items-center gap-3 lg:block">
                  <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF6A1F]/60 bg-[#013230] font-[family-name:var(--font-mono)] text-sm font-bold text-[#FF6A1F] tabular-nums shadow-[0_6px_18px_-6px_rgba(1,50,48,0.45)]">
                    {item.step}
                  </span>
                  <p className="text-lg font-bold text-[#013230] lg:mt-5">
                    {item.title}
                  </p>
                </div>
                <p className="mt-2.5 text-sm leading-[1.6] text-[#2D5452]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
