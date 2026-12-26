import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Us | Call +91 98914 46181 or Submit Enquiry",
  description:
    "Contact Mechron Engineers at +91 98914 46181 or submit your mechanical engineering scope, BIM modelling request, 2D drafting package, or BOQ/drawing details.",
  keywords: [
    "Contact Mechron Engineers",
    "+91 98914 46181",
    "Engineering Project Enquiry",
    "Request BIM Drafting Quote",
    "Mechanical Engineering Consultation",
  ],
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Contact Mechron Engineers | +91 98914 46181",
    description:
      "Reach Mechron Engineers at +91 98914 46181 or submit your project enquiry online.",
    url: `${SITE_URL}/contact`,
  },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Contact Us", path: "/contact" },
]);

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactClient />
    </>
  );
}
