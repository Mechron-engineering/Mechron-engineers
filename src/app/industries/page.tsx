import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { SectionFadeIn } from "@/components/MotionPrimitives";
import { industriesServed } from "@/data/siteContent";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Industries Served | Oil & Gas, Petrochemical, Manufacturing & MEP",
  description:
    "Discover how Mechron Engineers applies mechanical engineering, piping, fabrication support, BIM, and HVAC/BMS coordination across Oil & Gas, Petrochemical, Industrial Manufacturing, Infrastructure, Commercial Buildings, Healthcare, Hospitality, and Residential Developments.",
  keywords: [
    "Oil and Gas Engineering Services",
    "Petrochemical Piping Engineering",
    "Industrial Manufacturing Mechanical Works",
    "Infrastructure MEP BIM",
    "Commercial Building HVAC Engineering",
    "Healthcare Hospital Ventilation Pressurisation",
    "Hospitality HVAC BMS Integration",
    "Residential MEP Shop Drawings",
  ],
  alternates: {
    canonical: `${SITE_URL}/industries`,
  },
  openGraph: {
    title: "Industries Served | Mechron Engineers",
    description:
      "Engineering and building services solutions tailored to Oil & Gas, Petrochemical, Manufacturing, Infrastructure, Commercial, Healthcare, Hospitality, and Residential sectors.",
    url: `${SITE_URL}/industries`,
    images: ["/images/industry-oil-gas.webp"],
  },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Industries", path: "/industries" },
]);

export default function IndustriesPage() {
  const industrialSectors = industriesServed.filter(
    (s) => s.category === "Industrial & Energy"
  );
  const builtEnvironmentSectors = industriesServed.filter(
    (s) => s.category === "Built Environment"
  );

  return (
    <div className="bg-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader
        eyebrow="Sector Capabilities"
        title="Industries"
        accentWord="We Serve."
        description="Mechron Engineers adapts its mechanical engineering, piping, fabrication, BIM, and building services capabilities to the technical standards and site realities of each sector."
      />

      {/* Industrial & Energy */}
      <section className="py-20 md:py-28 bg-surface border-b border-border">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <SectionFadeIn className="max-w-2xl mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block mb-3">
              Heavy Industry &amp; Energy
            </span>
            <h2 className="heading-h2 font-serif font-light text-navy">
              Industrial, Oil &amp; Gas, and Infrastructure
            </h2>
          </SectionFadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industrialSectors.map((sector, idx) => (
              <SectionFadeIn key={sector.id} delay={idx * 0.05}>
                <article
                  id={sector.id}
                  className="scroll-mt-32 bg-surface-alt border border-border rounded-3xl overflow-hidden h-full flex flex-col group"
                >
                  <div className="relative aspect-[16/9] bg-navy overflow-hidden">
                    <Image
                      src={sector.image}
                      alt={sector.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8 md:p-10 flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="font-serif text-3xl font-light text-navy mb-3">
                        {sector.name}
                      </h3>
                      <p className="text-sm text-body font-light leading-relaxed mb-6">
                        {sector.summary}
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-body/70 mb-3">
                        Engineering Focus
                      </p>
                      <ul className="space-y-2 text-sm text-navy font-light">
                        {sector.engineeringFocus.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-electric mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </SectionFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Built Environment */}
      <section className="py-20 md:py-28 bg-surface-alt border-b border-border">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <SectionFadeIn className="max-w-2xl mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric block mb-3">
              MEP &amp; Building Services
            </span>
            <h2 className="heading-h2 font-serif font-light text-navy">
              Commercial, Healthcare, Hospitality &amp; Residential
            </h2>
          </SectionFadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {builtEnvironmentSectors.map((sector, idx) => (
              <SectionFadeIn key={sector.id} delay={idx * 0.05}>
                <article
                  id={sector.id}
                  className="scroll-mt-32 bg-surface border border-border rounded-3xl overflow-hidden h-full flex flex-col group"
                >
                  <div className="relative aspect-[16/9] bg-navy overflow-hidden">
                    <Image
                      src={sector.image}
                      alt={sector.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8 md:p-10 flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="font-serif text-3xl font-light text-navy mb-3">
                        {sector.name}
                      </h3>
                      <p className="text-sm text-body font-light leading-relaxed mb-6">
                        {sector.summary}
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-body/70 mb-3">
                        Engineering Focus
                      </p>
                      <ul className="space-y-2 text-sm text-navy font-light">
                        {sector.engineeringFocus.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-electric mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </SectionFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 md:px-12 bg-surface">
        <div className="max-w-[1600px] mx-auto rounded-3xl bg-dark-blue text-surface p-10 md:p-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-light text-white mb-2">
              Planning a project in one of these sectors?
            </h2>
            <p className="text-sm text-white/75 font-light">
              Discuss your discipline scope and drawing requirements with
              Mechron Engineers.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-surface text-navy text-xs font-bold uppercase tracking-[0.16em] px-8 py-4 rounded-full hover:bg-electric hover:text-surface transition-colors shrink-0 self-start"
          >
            <span>Discuss Your Project</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
