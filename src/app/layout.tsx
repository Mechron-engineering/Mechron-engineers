import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { buildOrganizationGraph, SITE_URL } from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Mechron Engineers | Mechanical, Oil & Gas, Fabrication, BIM & HVAC Engineering",
    template: "%s | Mechron Engineers",
  },
  description:
    "Mechron Engineers delivers mechanical engineering, oil & gas engineering, industrial fabrication, engineering design, BIM & Scan-to-BIM modelling, 2D drafting, HVAC & building services, piping engineering, and BMS commissioning.",
  keywords: [
    "Mechron Engineers",
    "mechronengineers.com",
    "Mechanical Engineering",
    "Mechanical System Design",
    "Industrial Engineering",
    "Oil and Gas Engineering",
    "Piping Engineering",
    "Piping Design and Routing",
    "Fabrication and Industrial Works",
    "Mechanical Fabrication",
    "Engineering Design",
    "Engineering Calculations",
    "BIM Design",
    "MEP BIM",
    "Mechanical BIM",
    "Scan-to-BIM",
    "Point Cloud BIM Modelling",
    "As-Built BIM Modelling",
    "2D Drafting",
    "Mechanical Drafting",
    "Shop Drawings",
    "Working Drawings",
    "As-Built Drawings",
    "HVAC Engineering",
    "HVAC and Building Services",
    "Heating and Cooling Load Calculations",
    "Smoke Extraction and Pressurisation",
    "BMS and Commissioning",
    "Building Management Systems",
    "Testing and Commissioning Support",
  ],
  authors: [{ name: "Mechron Engineers", url: SITE_URL }],
  creator: "Mechron Engineers",
  publisher: "Mechron Engineers",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title:
      "Mechron Engineers | Engineering the Systems That Power Industry",
    description:
      "Mechanical engineering, oil & gas engineering, fabrication, engineering design, BIM & Scan-to-BIM, 2D drafting, HVAC, piping, and BMS commissioning.",
    url: SITE_URL,
    siteName: "Mechron Engineers",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/hero-refinery.webp",
        width: 1600,
        height: 900,
        alt: "Mechron Engineers — Industrial and Oil & Gas Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mechron Engineers | Mechanical, Oil & Gas, Fabrication & BIM",
    description:
      "Mechanical engineering, industrial design, fabrication, oil & gas support, BIM modelling, HVAC, piping, and BMS commissioning.",
    images: ["/images/hero-refinery.webp"],
  },
};

const jsonLd = buildOrganizationGraph();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-surface text-navy">
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
