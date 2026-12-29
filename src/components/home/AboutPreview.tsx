import React from 'react';
import {ArrowRight, MapPin} from 'lucide-react';
import {ABOUT_PREVIEW_POINTS} from '../../config/homeData.ts';
import {ROUTES} from '../../config/routes.ts';
import {Button} from '../ui/Button.tsx';
import {Container} from '../ui/Container.tsx';

export function AboutPreview() {
  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-20 lg:py-24 border-b border-[#013230]/15">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Editorial Intro Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C9480A]">
              <span className="h-px w-5 bg-[#FF6A1F]" aria-hidden="true" />
              <span>About Klyia Technology</span>
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-[36px] font-bold leading-[1.2] tracking-[-0.02em] text-[#013230]">
              Technology Built Around <span className="text-[#C9480A]">Your Business.</span>
            </h2>
            <p className="text-base leading-[1.7] text-[#013230]">
              Every growing organization reaches a point where disconnected spreadsheets, generic websites, and manual coordination hold back daily execution.
            </p>
            <p className="text-[15px] leading-[1.7] text-[#2D5452]">
              We combine software engineering, operational ERP architecture, and modern search visibility into one cohesive technology practice—helping businesses run cleanly today and scale confidently tomorrow.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
              <Button href={ROUTES.ABOUT} variant="primary" size="md">
                <span>Discover Klyia Technology</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="pt-4 border-t border-[#013230]/15 flex items-start gap-2.5 text-xs text-[#2D5452]">
              <MapPin className="w-4 h-4 text-[#C9480A] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Based in Risali, Bhilai, Chhattisgarh — serving enterprises regionally and across India.
              </span>
            </div>
          </div>

          {/* 5 Structured Focus Points */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-2xl border border-[#013230]/15 divide-y divide-[#013230]/15 shadow-sm">
            {ABOUT_PREVIEW_POINTS.map((point, index) => (
              <div key={point.title} className="p-6 sm:p-7 flex items-start gap-5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#013230] border border-[#013230] font-[family-name:var(--font-mono)] text-xs font-semibold text-[#FF6A1F] tabular-nums">
                  0{index + 1}
                </span>
                <div>
                  <p className="text-base sm:text-lg font-bold text-[#013230]">
                    {point.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-[1.65] text-[#2D5452]">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
