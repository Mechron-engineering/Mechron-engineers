"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { SectionFadeIn } from "@/components/MotionPrimitives";
import { allServices, ServiceItem } from "@/data/siteContent";
import FaqSection from "@/components/FaqSection";

const divisions: Array<"All" | ServiceItem["division"]> = [
  "All",
  "Mechanical & Piping",
  "Oil & Gas & Fabrication",
  "Design, CAD & BIM",
  "HVAC, BMS & Commissioning",
];

export default function ServicesClient() {
  const [activeDivision, setActiveDivision] =
    useState<"All" | ServiceItem["division"]>("All");

  const filtered =
    activeDivision === "All"
      ? allServices
      : allServices.filter((s) => s.division === activeDivision);

  return (
    <div className="bg-surface">
      <PageHeader
        eyebrow="Engineering & Project Services"
        title="Technical Services"
        accentWord="Across Disciplines."
        description="Mechron Engineers delivers focused engineering design, drafting, BIM modelling, fabrication support, oil & gas coordination, and building services across ten core technical areas."
      />

      {/* Discipline Filter */}
      <section className="bg-surface-alt border-b border-border">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-6 flex flex-wrap items-center gap-3">
          {divisions.map((div) => (
            <button
              key={div}
              type="button"
              onClick={() => setActiveDivision(div)}
              className={`px-5 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                activeDivision === div
                  ? "bg-navy text-surface"
                  : "bg-surface text-body border border-border hover:border-navy hover:text-navy"
              }`}
            >
              {div}
            </button>
          ))}
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-20 md:py-28 bg-surface">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 space-y-20">
          {filtered.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <SectionFadeIn key={service.id}>
                <article
                  id={service.id}
                  className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch bg-surface-alt border border-border rounded-3xl overflow-hidden"
                >
                  <div
                    className={`lg:col-span-5 relative min-h-[280px] lg:min-h-[420px] bg-navy ${
                      isReversed ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>

                  <div
                    className={`lg:col-span-7 p-8 md:p-12 flex flex-col justify-between ${
                      isReversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-electric block mb-3">
                        {service.division}
                      </span>
                      <h2 className="font-serif text-3xl md:text-4xl font-light text-navy mb-5">
                        {service.title}
                      </h2>
                      <p className="text-base text-navy font-normal leading-relaxed mb-3">
                        {service.summary}
                      </p>
                      <p className="text-sm text-body font-light leading-relaxed mb-8">
                        {service.description}
                      </p>

                      <div className="pt-6 border-t border-border">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-body/70 mb-4">
                          Key Scope &amp; Deliverables
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                          {service.deliverables.map((item) => (
                            <div
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-body font-light"
                            >
                              <Check
                                size={15}
                                className="text-electric mt-0.5 shrink-0"
                              />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-8 mt-8 border-t border-border">
                      <Link
                        href={`/contact?service=${encodeURIComponent(
                          service.title
                        )}`}
                        className="inline-flex items-center gap-3 bg-navy text-surface font-sans text-xs font-bold uppercase tracking-[0.16em] px-7 py-3.5 rounded-full hover:bg-electric transition-colors"
                      >
                        <span>Request {service.shortTitle} Support</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              </SectionFadeIn>
            );
          })}
        </div>
      </section>

      <FaqSection />
    </div>
  );
}
