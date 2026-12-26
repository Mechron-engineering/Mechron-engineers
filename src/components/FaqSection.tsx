"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { engineeringFaqs } from "@/data/siteContent";

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-28 bg-surface-alt border-t border-border">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block">
              Technical Clarifications
            </span>
            <h2 className="heading-h2 font-serif font-light text-navy">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-body font-light leading-relaxed">
              Direct answers regarding Mechron Engineers&apos; disciplines,
              deliverables, sector coverage, and enquiry workflow.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-border border-y border-border">
            {engineeringFaqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.question} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start justify-between gap-6 text-left cursor-pointer group"
                  >
                    <h3 className="font-serif text-xl md:text-2xl font-light text-navy group-hover:text-electric transition-colors">
                      {faq.question}
                    </h3>
                    <span className="w-8 h-8 rounded-full border border-border flex items-center justify-center shrink-0 text-navy group-hover:border-navy transition-colors mt-0.5">
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-4 text-sm md:text-base text-body font-light leading-relaxed max-w-3xl">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
