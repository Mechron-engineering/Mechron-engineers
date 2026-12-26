import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { SectionFadeIn } from "@/components/MotionPrimitives";
import {
  portfolioFrameworkScopes,
  teamPriorExperience,
} from "@/data/siteContent";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Projects & Experience | Portfolio Framework & Team Background",
  description:
    "Explore Mechron Engineers' structured project portfolio framework and the prior individual engineering experience of our team across oil & gas, industrial piping, fabrication, BIM, Scan-to-BIM, and HVAC/BMS.",
  keywords: [
    "Mechron Engineers Projects",
    "Mechanical Engineering Experience",
    "Piping Engineering Package",
    "Scan-to-BIM MEP Model",
    "HVAC Shop Drawings BMS Coordination",
  ],
  alternates: {
    canonical: `${SITE_URL}/projects`,
  },
  openGraph: {
    title: "Projects & Experience | Mechron Engineers",
    description:
      "Transparent portfolio structure and team engineering background across industrial and building services sectors.",
    url: `${SITE_URL}/projects`,
  },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Projects & Experience", path: "/projects" },
]);

export default function ProjectsPage() {
  return (
    <div className="bg-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader
        eyebrow="Track Record & Capability Structure"
        title="Projects &"
        accentWord="Experience."
        description="A transparent view of Mechron Engineers' project portfolio structure alongside our team members' prior professional engineering background."
      />

      {/* Transparency Note */}
      <section className="py-8 bg-surface-alt border-b border-border">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <p className="text-sm text-body font-light leading-relaxed max-w-4xl">
            <strong className="text-navy font-semibold">
              Portfolio Distinction:
            </strong>{" "}
            Mechron Engineers maintains a strict separation between{" "}
            <span className="text-navy font-medium">
              company-contracted projects
            </span>{" "}
            and{" "}
            <span className="text-navy font-medium">
              individual team members&apos; prior professional experience
            </span>
            . Previous employers&apos; projects are never presented as Mechron
            Engineers projects. Verified company case studies will be published
            in Section 01 as client-authorized engagements complete.
          </p>
        </div>
      </section>

      {/* Section 1: Company Portfolio Structure */}
      <section className="py-20 md:py-28 bg-surface border-b border-border">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <SectionFadeIn className="max-w-3xl mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block mb-3">
              Company Portfolio
            </span>
            <h2 className="heading-h2 font-serif font-light text-navy mb-4">
              Mechron Engineers Project Framework
            </h2>
            <p className="text-sm md:text-base text-body font-light leading-relaxed">
              Structured engagement templates prepared for incoming verified
              Mechron Engineers project records—outlining scope, discipline
              coverage, and standard technical deliverables.
            </p>
          </SectionFadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {portfolioFrameworkScopes.map((item, idx) => (
              <SectionFadeIn key={item.title} delay={idx * 0.06}>
                <article className="bg-surface-alt border border-border rounded-3xl p-8 md:p-10 h-full flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-electric block mb-4">
                      {item.sector}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-light text-navy mb-4">
                      {item.title}
                    </h3>
                    <p className="text-sm text-body font-light leading-relaxed mb-8">
                      {item.scopeSummary}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-border space-y-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-body/70">
                      Included Deliverables
                    </p>
                    <ul className="space-y-2 text-xs font-sans font-medium text-navy">
                      {item.deliverables.map((del) => (
                        <li key={del}>{del}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </SectionFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Team Members' Prior Professional Experience */}
      <section className="py-20 md:py-28 bg-navy text-surface">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <SectionFadeIn className="max-w-3xl mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block mb-3">
              Individual Team Background
            </span>
            <h2 className="heading-h2 font-serif font-light text-white mb-4">
              Prior Professional Experience of Our Engineers
            </h2>
            <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
              Prior to joining Mechron Engineers, our engineers and drafters
              developed hands-on expertise across industrial, oil &amp; gas,
              fabrication, and building-services roles. The summaries below
              describe individual technical backgrounds rather than corporate
              Mechron projects.
            </p>
          </SectionFadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamPriorExperience.map((exp, idx) => (
              <SectionFadeIn key={exp.domain} delay={idx * 0.05}>
                <div className="bg-dark-blue border border-white/10 rounded-3xl p-8 md:p-10 h-full flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-electric block mb-3">
                      {exp.roleContext}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-light text-white mb-4">
                      {exp.domain}
                    </h3>
                    <p className="text-sm text-white/75 font-light leading-relaxed mb-8">
                      {exp.summary}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 mb-3">
                      Typical Scope Handled
                    </p>
                    <ul className="space-y-2 text-sm text-white/90 font-light">
                      {exp.typicalTasks.map((t) => (
                        <li key={t} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-electric mt-2 shrink-0" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SectionFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-6 md:px-12 bg-surface">
        <div className="max-w-[1600px] mx-auto rounded-3xl bg-surface-alt border border-border p-10 md:p-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-light text-navy mb-2">
              Need technical capability details for an upcoming bid or tender?
            </h2>
            <p className="text-sm text-body font-light">
              Contact us to request a project-specific capability overview or
              resource plan.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-navy text-surface text-xs font-bold uppercase tracking-[0.16em] px-8 py-4 rounded-full hover:bg-electric transition-colors shrink-0 self-start"
          >
            <span>Request Capability Overview</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
