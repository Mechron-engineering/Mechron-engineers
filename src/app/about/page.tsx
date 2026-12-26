import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Layers, Wrench, FileText } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { SectionFadeIn } from "@/components/MotionPrimitives";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Us | Mechanical & Industrial Engineering Company",
  description:
    "Learn about Mechron Engineers—our engineering overview, practical approach, vision, mission, core values, and multidisciplinary mechanical, BIM, piping, HVAC, and fabrication capabilities.",
  keywords: [
    "About Mechron Engineers",
    "Mechanical Engineering Company",
    "Industrial Engineering Services",
    "Engineering Design and Execution",
    "MEP BIM and HVAC Engineering",
  ],
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: "About Mechron Engineers",
    description:
      "Practical engineering and dependable technical delivery across mechanical, oil & gas, fabrication, BIM, and building services.",
    url: `${SITE_URL}/about`,
    images: ["/images/about-site.webp"],
  },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
]);

const values = [
  {
    icon: ShieldCheck,
    title: "Technical Integrity",
    description:
      "We base engineering decisions on verifiable calculations, applicable codes, and realistic operating parameters.",
  },
  {
    icon: Wrench,
    title: "Constructability Focus",
    description:
      "Every layout, BIM model, and shop drawing is developed with fabrication, installation access, and maintenance in mind.",
  },
  {
    icon: FileText,
    title: "Documentation Discipline",
    description:
      "Structured revision control, legible drawings, and coordinated schedules reduce ambiguity between design and site execution.",
  },
  {
    icon: Layers,
    title: "Responsive Collaboration",
    description:
      "We integrate smoothly with client engineering teams, EPC contractors, consultants, and site supervisors.",
  },
];

const capabilitiesMatrix = [
  {
    group: "Mechanical & Industrial Works",
    items: [
      "Mechanical engineering works & system design",
      "Equipment layouts & mechanical assemblies",
      "Fabrication drawing support & industrial works",
      "Mechanical installation & site execution support",
    ],
  },
  {
    group: "Oil & Gas & Piping Engineering",
    items: [
      "Oil & gas engineering design & project support",
      "Process & utility piping layouts and routing",
      "Mechanical piping support coordination",
      "Testing & commissioning assistance",
    ],
  },
  {
    group: "Design, Drafting & Digital BIM",
    items: [
      "Engineering calculations & design development",
      "2D shop, working, and as-built drafting",
      "Mechanical & MEP BIM modelling and coordination",
      "Point-cloud Scan-to-BIM & existing-condition models",
    ],
  },
  {
    group: "HVAC, Building Services & BMS",
    items: [
      "Heating and cooling load calculations",
      "Ventilation, pressurisation, and smoke extraction",
      "Ducting and HVAC piping layouts",
      "BMS controls coordination & commissioning support",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="bg-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader
        eyebrow="About Mechron Engineers"
        title="Practical Engineering."
        accentWord="Dependable Delivery."
        description="Mechron Engineers is a growing engineering and project-services company uniting mechanical engineering, industrial design, fabrication support, oil & gas engineering, BIM modelling, and building services."
      />

      {/* Company Overview */}
      <section className="py-20 md:py-28 bg-surface border-b border-border">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <SectionFadeIn className="lg:col-span-6 space-y-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block">
                Company Overview
              </span>
              <h2 className="heading-h2 font-serif font-light text-navy">
                Bridging Engineering Design and Field Execution
              </h2>
              <p className="text-base md:text-lg text-body font-light leading-relaxed">
                Mechron Engineers was established to provide industrial and
                built-environment projects with responsive, technically grounded
                engineering support. Many projects experience friction where
                conceptual engineering ends and detailed drafting, fabrication,
                coordination, and installation begin.
              </p>
              <p className="text-sm md:text-base text-body font-light leading-relaxed">
                Our company brings these interconnected phases together. Whether
                supporting an industrial facility with piping layouts and
                fabrication drawings, converting site point-cloud scans into
                as-built BIM models, or coordinating HVAC and BMS packages for a
                commercial development, we focus on clear documentation and
                practical execution.
              </p>
            </SectionFadeIn>

            <SectionFadeIn delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden shadow-xl border border-border">
                <Image
                  src="/images/about-site.webp"
                  alt="Industrial evaporative cooling towers and steel plant structure"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </SectionFadeIn>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 md:py-28 bg-surface-alt border-b border-border">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <SectionFadeIn className="max-w-3xl mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block mb-3">
              How We Work
            </span>
            <h2 className="heading-h2 font-serif font-light text-navy">
              Our Engineering Approach
            </h2>
          </SectionFadeIn>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Scope & Basis Review",
                body: "Confirm project parameters, design criteria, site conditions, and applicable technical standards before modelling or drafting.",
              },
              {
                step: "02",
                title: "Engineering & Modelling",
                body: "Develop calculations, equipment selections, coordinated 3D BIM / Scan-to-BIM geometry, and routing layouts.",
              },
              {
                step: "03",
                title: "Detailed Documentation",
                body: "Issue clean 2D working drawings, fabrication details, shop drawings, and BMS/commissioning schedules with tracked revisions.",
              },
              {
                step: "04",
                title: "Execution & T&C Support",
                body: "Support fabrication fit-up, mechanical installation coordination, site queries, testing, commissioning, and as-built closeout.",
              },
            ].map((item, idx) => (
              <SectionFadeIn key={item.step} delay={idx * 0.06}>
                <div className="bg-surface border border-border rounded-2xl p-8 h-full">
                  <span className="text-xs font-bold tracking-[0.2em] text-electric block mb-4">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-2xl font-light text-navy mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-body font-light leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </SectionFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 md:py-28 bg-navy text-surface">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          <SectionFadeIn className="bg-dark-blue border border-white/10 p-10 md:p-12 rounded-3xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block mb-4">
              Vision
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-light text-white mb-5">
              A Trusted Technical Partner for Industry &amp; Infrastructure
            </h2>
            <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
              To grow as a dependable mechanical and multidisciplinary
              engineering partner recognized for practical problem-solving,
              clear technical documentation, and disciplined project execution
              across industrial, energy, and building sectors.
            </p>
          </SectionFadeIn>

          <SectionFadeIn
            delay={0.08}
            className="bg-dark-blue border border-white/10 p-10 md:p-12 rounded-3xl"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block mb-4">
              Mission
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-light text-white mb-5">
              Delivering Constructible Engineering Without Complexity
            </h2>
            <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
              To support clients with responsive engineering design, CAD/BIM
              modelling, fabrication engineering, and site coordination—aligned
              to project-specific resource plans and real-world site
              conditions.
            </p>
          </SectionFadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-surface border-b border-border">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <SectionFadeIn className="max-w-2xl mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block mb-3">
              Values
            </span>
            <h2 className="heading-h2 font-serif font-light text-navy">
              Principles That Guide Our Work
            </h2>
          </SectionFadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <SectionFadeIn key={val.title} delay={idx * 0.05}>
                  <div className="bg-surface-alt border border-border rounded-2xl p-8 h-full">
                    <div className="w-11 h-11 rounded-xl bg-navy/5 text-navy flex items-center justify-center mb-6">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-serif text-2xl font-light text-navy mb-3">
                      {val.title}
                    </h3>
                    <p className="text-sm text-body font-light leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </SectionFadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technical Capabilities */}
      <section className="py-20 md:py-28 bg-surface-alt">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <SectionFadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block mb-3">
                Capabilities
              </span>
              <h2 className="heading-h2 font-serif font-light text-navy">
                Technical Capabilities
              </h2>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-3 bg-navy text-surface text-xs font-bold uppercase tracking-[0.16em] px-7 py-4 rounded-full hover:bg-electric transition-colors self-start"
            >
              <span>Explore Detailed Services</span>
              <ArrowRight size={14} />
            </Link>
          </SectionFadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {capabilitiesMatrix.map((cap, idx) => (
              <SectionFadeIn key={cap.group} delay={idx * 0.05}>
                <div className="bg-surface border border-border rounded-2xl p-8 md:p-10 h-full">
                  <h3 className="font-serif text-2xl md:text-3xl font-light text-navy mb-5 pb-4 border-b border-border">
                    {cap.group}
                  </h3>
                  <ul className="space-y-3">
                    {cap.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-body font-light"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-electric mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionFadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
