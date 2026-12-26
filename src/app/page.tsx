"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import {
  RevealLine,
  SectionFadeIn,
  INDUSTRIAL_EASE,
} from "@/components/MotionPrimitives";
import {
  capabilityPillarsStrip,
  serviceCategoriesOverview,
  industriesServed,
  whyMechronPoints,
  portfolioFrameworkScopes,
} from "@/data/siteContent";

export default function HomePage() {
  return (
    <div className="bg-surface min-h-screen">
      {/* ═══════════════════════════════════════
           EDITORIAL HERO (INSPIRED BY REFERENCE)
      ═══════════════════════════════════════ */}
      <section className="pt-36 md:pt-44 pb-16 px-6 md:px-12 w-full bg-surface">
        <div className="max-w-[1600px] mx-auto w-full">
          <div className="max-w-6xl mb-16 md:mb-24">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block mb-6">
              Mechron Engineers &middot; Mechanical, Oil &amp; Gas, BIM &amp; HVAC
            </span>
            <h1 className="heading-hero font-serif font-light text-navy mb-10">
              <RevealLine delay={0.05}>Engineering the</RevealLine>
              <RevealLine delay={0.14}>Systems That Power</RevealLine>
              <RevealLine delay={0.22}>
                <span className="italic text-electric">Industry.</span>
              </RevealLine>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease: INDUSTRIAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end"
            >
              <div className="lg:col-span-7 space-y-4">
                <p className="text-lg md:text-2xl text-navy font-light leading-relaxed max-w-2xl">
                  Mechron Engineers delivers mechanical engineering, industrial
                  design, fabrication and project services for diverse
                  engineering requirements.
                </p>
                <p className="text-sm md:text-base text-body font-light leading-relaxed max-w-2xl">
                  We combine technical expertise, practical engineering and
                  project-focused execution to support industrial and
                  infrastructure requirements.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-5">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-4 text-navy group"
                >
                  <span className="font-sans text-xs font-bold tracking-[0.18em] uppercase">
                    Explore Our Services
                  </span>
                  <span className="w-12 h-12 rounded-full border border-navy flex items-center justify-center group-hover:bg-navy group-hover:text-surface transition-all duration-500">
                    <ArrowRight size={17} />
                  </span>
                </Link>

                <Link
                  href="/contact"
                  className="bg-navy text-surface text-[11px] font-bold uppercase tracking-[0.16em] px-7 py-4 rounded-full hover:bg-electric transition-colors"
                >
                  Discuss Your Project
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Clean Framed Hero Photography — separated from typography */}
          <motion.div
            initial={{ scale: 1.03, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.25, ease: INDUSTRIAL_EASE }}
            className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl bg-navy"
          >
            <Image
              src="/images/hero-refinery.webp"
              alt="Industrial oil and gas refining facility"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
           DISCIPLINE PILLARS STRIP
      ═══════════════════════════════════════ */}
      <section className="py-12 border-y border-border bg-surface-alt">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x divide-border">
            {capabilityPillarsStrip.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.65, delay: i * 0.06 }}
                className="lg:pl-8 first:pl-0 flex flex-col justify-between"
              >
                <span className="font-serif text-2xl md:text-3xl text-navy font-light mb-2">
                  {pillar.title}
                </span>
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-body">
                  {pillar.subtitle}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
           INTRODUCTION
      ═══════════════════════════════════════ */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1600px] mx-auto bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <SectionFadeIn className="lg:col-span-6 space-y-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block">
              Mechron Engineers
            </span>
            <h2 className="heading-h2 font-serif font-light text-navy">
              Engineering Expertise.{" "}
              <span className="italic text-dark-blue">Practical Execution.</span>
            </h2>
            <p className="text-base md:text-lg text-body font-light leading-relaxed max-w-xl">
              Mechron Engineers is an engineering and project-services company
              focused on mechanical engineering, industrial works, engineering
              design, fabrication, oil &amp; gas support, BIM modelling, and
              building services.
            </p>
            <p className="text-sm md:text-base text-body font-light leading-relaxed max-w-xl">
              We unite technical design, clear engineering documentation,
              mechanical execution support, and project coordination—helping
              clients transition smoothly from engineering layouts and BIM
              models to site installation.
            </p>
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-4 text-navy group"
              >
                <span className="font-sans text-xs font-bold tracking-[0.18em] uppercase">
                  About Our Approach
                </span>
                <span className="w-10 h-10 rounded-full border border-navy flex items-center justify-center group-hover:bg-navy group-hover:text-surface transition-all duration-500">
                  <ArrowRight size={15} />
                </span>
              </Link>
            </div>
          </SectionFadeIn>

          <SectionFadeIn delay={0.1} className="lg:col-span-6">
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-border">
              <Image
                src="/images/intro-engineering.webp"
                alt="Structural steel construction with cranes and engineering coordination"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </SectionFadeIn>
        </div>
      </section>

      {/* ═══════════════════════════════════════
           SERVICES OVERVIEW (BENTO GRID)
      ═══════════════════════════════════════ */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-surface-alt border-y border-border">
        <div className="max-w-[1600px] mx-auto">
          <SectionFadeIn className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="heading-h2 font-serif font-light text-navy max-w-3xl">
              Multidisciplinary services built for{" "}
              <span className="italic text-electric">constructible</span>{" "}
              outcomes.
            </h2>
            <Link
              href="/services"
              className="flex items-center gap-4 text-navy group pb-2 shrink-0"
            >
              <span className="font-sans text-xs font-bold tracking-[0.18em] uppercase">
                View All 10 Services
              </span>
              <div className="w-9 h-9 rounded-full border border-navy flex items-center justify-center group-hover:bg-navy group-hover:text-surface transition-all duration-500">
                <ArrowRight size={14} />
              </div>
            </Link>
          </SectionFadeIn>

          <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[320px] gap-6">
            {serviceCategoriesOverview.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.65,
                  delay: i * 0.05,
                  ease: INDUSTRIAL_EASE,
                }}
                className={`relative rounded-3xl overflow-hidden border border-border bg-navy group ${service.colSpan} ${service.rowSpan}`}
              >
                <Link href={service.href} className="block w-full h-full relative">
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                      className="object-cover opacity-80 group-hover:opacity-90 group-hover:scale-105 transition-all duration-[1.8s] ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/55 to-navy/15" />
                  </div>

                  <div className="relative z-10 h-full p-8 md:p-10 flex flex-col justify-end">
                    <h3 className="font-serif text-3xl md:text-4xl font-light text-white mb-3 group-hover:text-white transition-colors">
                      {service.title}
                    </h3>
                    <p className="font-sans text-white/80 max-w-md text-sm leading-relaxed font-light">
                      {service.description}
                    </p>
                    <div className="mt-6 flex items-center gap-3 text-white opacity-85 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                      <span className="font-sans text-xs font-bold uppercase tracking-[0.18em]">
                        Learn More
                      </span>
                      <ArrowRight size={15} className="text-electric" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
           INDUSTRIES SERVED
      ═══════════════════════════════════════ */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1600px] mx-auto bg-surface">
        <SectionFadeIn className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block mb-3">
              Sectors
            </span>
            <h2 className="heading-h2 font-serif font-light text-navy">
              Industries Served
            </h2>
          </div>

          <Link
            href="/industries"
            className="flex items-center gap-4 text-navy group pb-2 shrink-0"
          >
            <span className="font-sans text-xs font-bold tracking-[0.18em] uppercase">
              Sector Capabilities
            </span>
            <div className="w-9 h-9 rounded-full border border-navy flex items-center justify-center group-hover:bg-navy group-hover:text-surface transition-all duration-500">
              <ArrowRight size={14} />
            </div>
          </Link>
        </SectionFadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industriesServed.map((sector, i) => (
            <SectionFadeIn key={sector.id} delay={i * 0.04}>
              <Link
                href={`/industries#${sector.id}`}
                className="group relative block aspect-[4/5] sm:aspect-[5/6] rounded-2xl overflow-hidden bg-navy border border-border"
              >
                <Image
                  src={sector.image}
                  alt={sector.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-white/75 block mb-2">
                    {sector.category}
                  </span>
                  <h3 className="font-serif text-2xl font-light text-white">
                    {sector.name}
                  </h3>
                </div>
              </Link>
            </SectionFadeIn>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════
           WHY MECHRON ENGINEERS?
      ═══════════════════════════════════════ */}
      <section className="py-24 md:py-32 bg-navy text-surface">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <SectionFadeIn className="lg:col-span-5 space-y-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block">
                Why Mechron Engineers
              </span>
              <h2 className="heading-h2 font-serif font-light text-white">
                Disciplined engineering built around real project demands.
              </h2>
              <p className="text-base text-white/75 font-light leading-relaxed max-w-md">
                We focus on sound engineering, coordinated documentation, and
                practical execution—without unnecessary overhead.
              </p>
              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-4 text-white group"
                >
                  <span className="font-sans text-xs font-bold tracking-[0.18em] uppercase">
                    Our Capabilities
                  </span>
                  <span className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-navy transition-all duration-500">
                    <ArrowRight size={15} />
                  </span>
                </Link>
              </div>
            </SectionFadeIn>

            <div className="lg:col-span-7 divide-y divide-white/15 border-y border-white/15">
              {whyMechronPoints.map((point, idx) => (
                <SectionFadeIn key={point.number} delay={idx * 0.04}>
                  <div className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
                    <span className="sm:col-span-1 font-sans text-xs font-bold tracking-widest text-electric">
                      {point.number}
                    </span>
                    <h3 className="sm:col-span-5 font-serif text-2xl font-light text-white">
                      {point.title}
                    </h3>
                    <p className="sm:col-span-6 font-sans text-sm text-white/75 font-light leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </SectionFadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
           PROJECT EXPERIENCE (STRUCTURED PORTFOLIO)
      ═══════════════════════════════════════ */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-surface-alt border-b border-border">
        <div className="max-w-[1600px] mx-auto">
          <SectionFadeIn className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block mb-3">
                Portfolio Structure
              </span>
              <h2 className="heading-h2 font-serif font-light text-navy mb-4">
                Project Experience
              </h2>
              <p className="text-sm md:text-base text-body font-light leading-relaxed">
                Our portfolio is structured to present verified Mechron
                Engineers projects separately from our team&apos;s prior
                individual professional backgrounds.
              </p>
            </div>

            <Link
              href="/projects"
              className="flex items-center gap-4 text-navy group pb-2 shrink-0"
            >
              <span className="font-sans text-xs font-bold tracking-[0.18em] uppercase">
                Explore Portfolio Structure
              </span>
              <div className="w-9 h-9 rounded-full border border-navy flex items-center justify-center group-hover:bg-navy group-hover:text-surface transition-all duration-500">
                <ArrowRight size={14} />
              </div>
            </Link>
          </SectionFadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {portfolioFrameworkScopes.map((item, idx) => (
              <SectionFadeIn key={item.title} delay={idx * 0.06}>
                <div className="bg-surface border border-border rounded-2xl p-8 md:p-10 h-full flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-electric block mb-4">
                      {item.sector}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-light text-navy mb-4">
                      {item.title}
                    </h3>
                    <p className="font-sans text-sm text-body font-light leading-relaxed mb-8">
                      {item.scopeSummary}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-border">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-body/70 mb-3">
                      Core Deliverables
                    </p>
                    <ul className="space-y-2 text-xs font-sans font-medium text-navy">
                      {item.deliverables.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SectionFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
           FINAL CTA
      ═══════════════════════════════════════ */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-surface">
        <div className="max-w-[1600px] mx-auto">
          <SectionFadeIn className="rounded-3xl bg-dark-blue text-surface p-10 md:p-20 text-center shadow-2xl">
            <h2 className="heading-h2 font-serif font-light text-white max-w-3xl mx-auto mb-6">
              Let&apos;s Discuss Your Next Engineering Project.
            </h2>
            <p className="font-sans text-white/75 text-sm md:text-base font-light max-w-xl mx-auto mb-10">
              Share your engineering requirements, drawings, or BOQ scope with
              Mechron Engineers for a structured technical evaluation.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-surface text-navy text-xs font-bold py-4 px-10 rounded-full uppercase tracking-[0.18em] hover:bg-electric hover:text-surface transition-colors"
              >
                <span>Contact Us</span>
                <ArrowRight size={15} />
              </Link>
              <a
                href="tel:+919891446181"
                className="inline-flex items-center gap-2 border border-white/30 text-white text-xs font-bold py-4 px-8 rounded-full uppercase tracking-[0.16em] hover:bg-white hover:text-navy transition-colors"
              >
                <span>Call +91 98914 46181</span>
              </a>
            </div>
          </SectionFadeIn>
        </div>
      </section>
    </div>
  );
}
