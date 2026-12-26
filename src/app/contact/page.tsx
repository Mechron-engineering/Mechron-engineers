import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Submit your project enquiry, mechanical engineering scope, BIM modelling request, or drawing/BOQ details to Mechron Engineers.",
  alternates: {
    canonical: "https://mechronengineers.com/contact",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
