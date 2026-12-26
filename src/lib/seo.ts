import {
  allServices,
  contactPlaceholders,
  engineeringFaqs,
  industriesServed,
} from "@/data/siteContent";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.mechronengineers.com";

export function buildOrganizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${SITE_URL}/#organization`,
        name: "Mechron Engineers",
        alternateName: ["MECHRON ENGINEERS", "Mechron Engineering"],
        url: SITE_URL,
        logo: `${SITE_URL}/mechron-logo.png`,
        image: `${SITE_URL}/images/hero-refinery.webp`,
        telephone: contactPlaceholders.phone,
        email: contactPlaceholders.email,
        description:
          "Mechron Engineers is an engineering and project-services company delivering mechanical engineering, oil & gas engineering, fabrication & industrial works, engineering design, BIM design, Scan-to-BIM, 2D drafting, HVAC & building services, piping engineering, and BMS & commissioning support.",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: contactPlaceholders.phone,
            email: contactPlaceholders.email,
            contactType: "technical enquiries",
            availableLanguage: ["English"],
          },
        ],
        knowsAbout: [
          "Mechanical Engineering",
          "Mechanical System Design",
          "Oil & Gas Engineering",
          "Fabrication & Industrial Works",
          "Mechanical Fabrication",
          "Engineering Design",
          "Engineering Calculations",
          "BIM Design",
          "MEP BIM",
          "Mechanical BIM",
          "Scan-to-BIM",
          "Point-Cloud Modelling",
          "As-Built BIM Modelling",
          "2D Drafting",
          "Shop Drawings",
          "Working Drawings",
          "As-Built Drawings",
          "HVAC & Building Services",
          "Heating and Cooling Load Calculations",
          "Ventilation and Smoke Extraction",
          "Pressurisation Systems",
          "Piping Engineering",
          "Piping Routing and Layouts",
          "Building Management Systems (BMS)",
          "Testing and Commissioning Support",
        ],
        serviceType: allServices.map((s) => s.title),
        areaServed: industriesServed.map((ind) => ({
          "@type": "Audience",
          audienceType: ind.name,
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Mechron Engineers Technical Services",
          itemListElement: allServices.map((service, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.summary,
              url: `${SITE_URL}/services#${service.id}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Mechron Engineers",
        description:
          "Official website of Mechron Engineers — Mechanical Engineering, Oil & Gas, Fabrication, Engineering Design, BIM, Scan-to-BIM, 2D Drafting, HVAC, Piping, and BMS Commissioning.",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en",
      },
    ],
  };
}

export function buildFaqSchema(
  items: { question: string; answer: string }[] = engineeringFaqs
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  trail: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path}`,
    })),
  };
}
