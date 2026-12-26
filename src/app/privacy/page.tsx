import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Mechron Engineers (mechronengineers.com).",
  alternates: {
    canonical: "https://mechronengineers.com/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="bg-surface">
      <PageHeader
        eyebrow="Corporate Governance"
        title="Privacy"
        accentWord="Policy."
        description="How Mechron Engineers handles project enquiry information and website communications."
      />
      <section className="py-20 md:py-28 max-w-[1000px] mx-auto px-6 md:px-12 space-y-6 text-sm text-body font-light leading-relaxed">
        <p>
          Mechron Engineers respects the confidentiality of technical
          documents, project scopes, and contact details shared through{" "}
          <span className="text-navy font-medium">mechronengineers.com</span>.
        </p>
        <h2 className="font-serif text-2xl font-light text-navy pt-4">
          1. Information Collected
        </h2>
        <p>
          When you submit a project enquiry or send correspondence, we collect
          only the business contact details and project specifications you
          choose to provide (such as name, company, email, phone, project
          location, scope notes, and optional reference drawings or BOQ files).
        </p>
        <h2 className="font-serif text-2xl font-light text-navy pt-4">
          2. Purpose of Use
        </h2>
        <p>
          Submitted information is used strictly to evaluate your engineering
          requirements, prepare technical proposals, and communicate regarding
          your project. We do not sell or distribute client contact records to
          third parties.
        </p>
        <h2 className="font-serif text-2xl font-light text-navy pt-4">
          3. Contact
        </h2>
        <p>
          For privacy enquiries or updates to submitted information, contact
          Mechron Engineers at the email address listed on the Contact Us page.
        </p>
      </section>
    </div>
  );
}
