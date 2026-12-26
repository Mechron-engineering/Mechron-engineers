import type { Metadata } from "next";
import ServicesClient from "@/components/ServicesClient";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  SITE_URL,
} from "@/lib/seo";
import { allServices } from "@/data/siteContent";

export const metadata: Metadata = {
  title:
    "Engineering Services | Mechanical, Oil & Gas, Fabrication, BIM & HVAC",
  description:
    "Explore Mechron Engineers' 10 engineering disciplines: Mechanical Engineering, Oil & Gas Engineering, Fabrication & Industrial Works, Engineering Design, BIM Design, Scan-to-BIM, 2D Drafting, HVAC & Building Services, Piping Engineering, and BMS & Commissioning.",
  keywords: [
    "Mechanical Engineering Services",
    "Oil and Gas Engineering Design",
    "Industrial Fabrication Works",
    "Engineering Design Calculations",
    "BIM Design MEP",
    "Scan-to-BIM Point Cloud Modelling",
    "2D CAD Drafting Shop Drawings",
    "HVAC Design Load Calculations",
    "Piping Engineering Layouts",
    "BMS and Commissioning Support",
  ],
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: "Engineering Services | Mechron Engineers",
    description:
      "Mechanical engineering, oil & gas, fabrication, engineering design, BIM, Scan-to-BIM, 2D drafting, HVAC, piping, and BMS commissioning.",
    url: `${SITE_URL}/services`,
    images: ["/images/service-mechanical.webp"],
  },
};

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Mechron Engineers Core Services",
  itemListElement: allServices.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.summary,
      url: `${SITE_URL}/services#${service.id}`,
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  })),
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);

const faqSchema = buildFaqSchema();

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([servicesSchema, breadcrumbSchema, faqSchema]),
        }}
      />
      <ServicesClient />
    </>
  );
}
