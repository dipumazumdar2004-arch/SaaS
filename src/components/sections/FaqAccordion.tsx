import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../../data/siteContent';

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
}

export function FaqAccordion({ items, heading = 'Frequently asked questions' }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" aria-labelledby="faq-heading" className="space-y-8">
      <div className="max-w-2xl space-y-2">
        <p className="text-sm font-medium text-blue-700">Questions &amp; Answers</p>
        <h2 id="faq-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          {heading}
        </h2>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  id={`faq-trigger-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-5 sm:px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-700"
                >
                  <span className="text-base font-semibold text-slate-900">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-700' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
