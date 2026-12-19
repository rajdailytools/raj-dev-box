import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#DCE4EF] dark:divide-slate-800 rounded-[24px] bg-white dark:bg-[#111827] border border-[#DCE4EF] dark:border-slate-800 overflow-hidden shadow-sm">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#F4F8FF] dark:hover:bg-[#1E293B]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#06B6D4]"
            >
              <span className="text-[15px] sm:text-base font-semibold text-[#172033] dark:text-white leading-snug">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#2563EB] dark:text-[#22D3EE] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm sm:text-[15px] leading-relaxed text-[#64748B] dark:text-slate-300">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
