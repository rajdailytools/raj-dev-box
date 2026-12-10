import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-violet-100 dark:divide-violet-900/50 rounded-[24px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 overflow-hidden shadow-sm">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#F5F3FF]/60 dark:hover:bg-violet-950/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7C3AED]"
            >
              <span className="text-[15px] sm:text-base font-semibold text-[#1E1B4B] dark:text-white leading-snug">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
