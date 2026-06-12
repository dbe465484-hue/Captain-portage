"use client";

import { useState } from "react";
import { ChevronDown, ShieldCheck, FileText, Euro, Clock } from "lucide-react";

const iconMap = {
  shield: ShieldCheck,
  file: FileText,
  euro: Euro,
  clock: Clock,
} as const;

type IconName = keyof typeof iconMap;

interface FAQItem {
  question: string;
  answer: string;
  icon?: IconName;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4 faq-stagger">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const Icon = item.icon ? iconMap[item.icon] : undefined;

        return (
          <div
            key={index}
            data-open={isOpen}
            className="faq-item bg-white rounded-2xl overflow-hidden shadow-sm"
          >
            <button
              onClick={() => toggleItem(index)}
              className="w-full px-6 py-5 text-left flex items-center gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
              aria-expanded={isOpen}
            >
              {/* Number badge */}
              <span className="shrink-0 w-9 h-9 rounded-xl bg-light flex items-center justify-center text-sm font-bold faq-number-badge">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Icon */}
              {Icon && (
                <span
                  className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                    isOpen
                      ? "bg-secondary/15 text-secondary"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
              )}

              <span className="flex-1 font-semibold text-dark text-lg pr-2">
                {item.question}
              </span>

              <span
                className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isOpen
                    ? "bg-secondary/15 rotate-180"
                    : "bg-light"
                }`}
              >
                <ChevronDown
                  className={`w-4 h-4 transition-colors duration-300 ${
                    isOpen ? "text-secondary" : "text-primary"
                  }`}
                />
              </span>
            </button>

            <div
              className={`overflow-hidden transition-all duration-350 ease-in-out ${
                isOpen ? "max-h-96" : "max-h-0"
              }`}
            >
              <div
                className={`px-6 pb-6 text-slate leading-relaxed ${
                  isOpen ? "faq-answer-enter" : ""
                }`}
              >
                {/* Green accent bar */}
                <div className="flex gap-4">
                  <div className="shrink-0 w-0.5 rounded-full bg-linear-to-b from-secondary to-secondary/20" />
                  <p className="text-base">{item.answer}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
