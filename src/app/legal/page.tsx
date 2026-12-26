import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Website Terms of Use for Mechron Engineers.",
  alternates: {
    canonical: "https://mechronengineers.com/legal",
  },
};

export default function LegalPage() {
  return (
    <div className="bg-surface">
      <PageHeader
        eyebrow="Corporate Governance"
        title="Terms of"
        accentWord="Use."
        description="General terms governing the use of mechronengineers.com and published technical information."
      />
      <section className="py-20 md:py-28 max-w-[1000px] mx-auto px-6 md:px-12 space-y-6 text-sm text-body font-light leading-relaxed">
        <p>
          All content published on{" "}
          <span className="text-navy font-medium">mechronengineers.com</span> is
          provided for general informational purposes regarding the engineering
          and project services offered by Mechron Engineers.
        </p>
        <h2 className="font-serif text-2xl font-light text-navy pt-4">
          1. Engineering Engagement
        </h2>
        <p>
          Submitting an enquiry or downloading capability information does not
          create a binding engineering contract. Formal engineering design,
          drafting, BIM, fabrication, or site services are governed by
          project-specific written agreements and approved technical scopes.
        </p>
        <h2 className="font-serif text-2xl font-light text-navy pt-4">
          2. Intellectual Property &amp; Photography Credits
        </h2>
        <p>
          Mechron Engineers branding and text are the property of Mechron
          Engineers. Third-party editorial and industrial photographs used on
          this site are sourced under free-to-use licenses (Pexels License,
          Creative Commons, and Public Domain) with full source attribution
          maintained in project documentation.
        </p>
      </section>
    </div>
  );
}
