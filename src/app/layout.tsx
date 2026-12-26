import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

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
  metadataBase: new URL("https://mechronengineers.com"),
  title: {
    default:
      "Mechron Engineers | Mechanical, Oil & Gas, Fabrication & BIM Engineering",
    template: "%s | Mechron Engineers",
  },
  description:
    "Mechron Engineers delivers mechanical engineering, industrial design, fabrication works, oil & gas engineering, BIM modelling, HVAC, piping, and BMS commissioning support.",
  keywords: [
    "Mechron Engineers",
    "Mechanical Engineering",
    "Oil and Gas Engineering",
    "Industrial Fabrication",
    "Engineering Design",
    "BIM Design",
    "Scan-to-BIM",
    "2D Drafting",
    "HVAC Engineering",
    "Piping Engineering",
    "BMS and Commissioning",
  ],
  authors: [{ name: "Mechron Engineers", url: "https://mechronengineers.com" }],
  creator: "Mechron Engineers",
  publisher: "Mechron Engineers",
  alternates: {
    canonical: "https://mechronengineers.com",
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
      "Mechanical engineering, industrial design, fabrication, oil & gas support, BIM modelling, and building services project execution.",
    url: "https://mechronengineers.com",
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
    title: "Mechron Engineers | Mechanical & Industrial Engineering Services",
    description:
      "Mechanical engineering, industrial design, fabrication, oil & gas support, BIM, and building services.",
    images: ["/images/hero-refinery.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://mechronengineers.com/#organization",
      name: "Mechron Engineers",
      url: "https://mechronengineers.com",
      logo: "https://mechronengineers.com/mechron-logo.png",
      description:
        "Engineering and project-services company focused on mechanical engineering, industrial works, engineering design, fabrication, oil & gas engineering, BIM, and building services.",
      knowsAbout: [
        "Mechanical Engineering",
        "Oil & Gas Engineering",
        "Fabrication & Industrial Works",
        "Engineering Design",
        "BIM Design",
        "Scan-to-BIM",
        "2D Drafting",
        "HVAC & Building Services",
        "Piping Engineering",
        "BMS & Commissioning",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://mechronengineers.com/#website",
      url: "https://mechronengineers.com",
      name: "Mechron Engineers",
      publisher: {
        "@id": "https://mechronengineers.com/#organization",
      },
    },
  ],
};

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
