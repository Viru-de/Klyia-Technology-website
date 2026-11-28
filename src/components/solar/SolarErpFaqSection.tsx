import React, {useState} from 'react';
import {ChevronDown, HelpCircle} from 'lucide-react';
import type {FaqEntry} from '../../data/types.ts';

interface SolarErpFaqSectionProps {
  faqs: FaqEntry[];
}

export function SolarErpFaqSection({faqs}: SolarErpFaqSectionProps) {
  const [openSet, setOpenSet] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    faqs.forEach((f) => {
      initial[f.question] = true;
    });
    return initial;
  });

  const toggleFaq = (question: string) => {
    setOpenSet((prev) => ({
      ...prev,
      [question]: !prev[question],
    }));
  };

  return (
    <div className="space-y-8">
      <div className="max-w-3xl space-y-2.5">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D41514]">
          <span className="h-px w-5 bg-[#D41514]" aria-hidden="true" />
          <span>Questions &amp; Clarity</span>
        </p>
        <h2
          id="solar-faq-heading"
          className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#080808] [text-wrap:balance]"
        >
          Solar ERP Software — Frequently Asked Questions
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-[#333333]">
          Straightforward answers on live demo access, custom workflows, inventory and project tracking, existing software modification, and user roles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {faqs.map((item) => {
          const isOpen = openSet[item.question] ?? true;
          return (
            <div
              key={item.question}
              className={`rounded-xl border transition-colors shadow-[0_4px_18px_-8px_rgba(8,8,8,0.08)] ${
                isOpen
                  ? 'border-[#D41514]/50 bg-[#FFFFFF]'
                  : 'border-[#DCDCDC] bg-[#FFFFFF] hover:border-[#D41514]/50'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleFaq(item.question)}
                className="flex w-full items-start justify-between gap-3 rounded-xl bg-[#FFFFFF] p-5 text-left transition-colors hover:bg-[#FAFAFA] cursor-pointer"
              >
                <span className="flex items-start gap-2.5">
                  <HelpCircle className="w-4 h-4 shrink-0 mt-1 text-[#D41514]" aria-hidden="true" />
                  <h3 className="text-base font-semibold leading-snug text-[#080808]">
                    {item.question}
                  </h3>
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 mt-1 text-[#333333] transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#D41514]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen ? (
                <div className="border-t border-[#ECECEC] bg-[#FFFFFF] px-5 pb-5 pt-3 rounded-b-xl">
                  <p className="pl-6 text-sm leading-[1.65] text-[#333333]">{item.answer}</p>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
