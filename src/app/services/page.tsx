import type { Metadata } from "next";
import ServicesClient from "@/components/ServicesClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Mechron Engineers' 10 core service areas: Mechanical Engineering, Oil & Gas Engineering, Fabrication & Industrial Works, Engineering Design, BIM, Scan-to-BIM, 2D Drafting, HVAC, Piping, and BMS Commissioning.",
  alternates: {
    canonical: "https://mechronengineers.com/services",
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
