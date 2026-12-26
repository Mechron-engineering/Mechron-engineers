"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { RevealLine } from "@/components/MotionPrimitives";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description: string;
}

export default function PageHeader({
  eyebrow,
  title,
  accentWord,
  description,
}: PageHeaderProps) {
  return (
    <section className="pt-36 md:pt-44 pb-16 md:pb-20 bg-surface border-b border-border">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-3 font-sans text-xs font-bold uppercase tracking-widest text-body hover:text-navy transition-colors group"
          >
            <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:border-navy group-hover:bg-navy group-hover:text-surface transition-all">
              <ArrowLeft size={14} />
            </div>
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="max-w-5xl">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block mb-5">
            {eyebrow}
          </span>

          <h1 className="heading-h1 font-serif font-light text-navy mb-8">
            <RevealLine>
              {title}
              {accentWord ? (
                <>
                  {" "}
                  <span className="italic text-dark-blue">{accentWord}</span>
                </>
              ) : null}
            </RevealLine>
          </h1>

          <p className="text-lg md:text-2xl text-body font-sans font-light leading-relaxed max-w-3xl">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
