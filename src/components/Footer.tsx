import Link from "next/link";
import MechronLogo from "@/components/MechronLogo";
import { contactPlaceholders } from "@/data/siteContent";

export default function Footer() {
  return (
    <footer className="bg-surface text-navy py-20 md:py-24 border-t border-border">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-14 md:gap-16 mb-20">
          <div className="md:col-span-6">
            <Link href="/" className="inline-block mb-8">
              <MechronLogo className="h-7 w-auto" />
            </Link>
            <p className="text-body max-w-md mb-8 text-base md:text-lg font-sans font-light leading-relaxed">
              Mechanical engineering, industrial design, fabrication works, oil
              &amp; gas engineering, BIM modelling, and building services
              coordination.
            </p>
            <div className="space-y-2 text-sm font-sans text-body">
              <p>
                <a
                  href={`mailto:${contactPlaceholders.email}`}
                  className="text-navy font-semibold tracking-wider uppercase text-xs hover:text-electric transition-colors"
                >
                  {contactPlaceholders.email}
                </a>
              </p>
              <p>
                <a
                  href={contactPlaceholders.phoneHref}
                  className="text-xs text-navy font-medium hover:text-electric transition-colors"
                >
                  {contactPlaceholders.phone}
                </a>
              </p>
              <p className="text-xs text-body/80">{contactPlaceholders.address}</p>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-body/70 mb-8">
              Services
            </p>
            <nav
              aria-label="Footer Services"
              className="flex flex-col gap-4 font-sans text-sm text-body"
            >
              <Link
                href="/services#mechanical-engineering"
                className="hover:text-electric transition-colors"
              >
                Mechanical Engineering
              </Link>
              <Link
                href="/services#oil-gas-engineering"
                className="hover:text-electric transition-colors"
              >
                Oil &amp; Gas Engineering
              </Link>
              <Link
                href="/services#fabrication-industrial"
                className="hover:text-electric transition-colors"
              >
                Fabrication &amp; Industrial Works
              </Link>
              <Link
                href="/services#bim-design"
                className="hover:text-electric transition-colors"
              >
                BIM &amp; Scan-to-BIM
              </Link>
              <Link
                href="/services#hvac-building-services"
                className="hover:text-electric transition-colors"
              >
                HVAC, Piping &amp; BMS
              </Link>
            </nav>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-body/70 mb-8">
              Company
            </p>
            <nav
              aria-label="Footer Company"
              className="flex flex-col gap-4 font-sans text-sm text-body"
            >
              <Link href="/about" className="hover:text-electric transition-colors">
                About Us
              </Link>
              <Link href="/services" className="hover:text-electric transition-colors">
                Services
              </Link>
              <Link href="/industries" className="hover:text-electric transition-colors">
                Industries
              </Link>
              <Link href="/projects" className="hover:text-electric transition-colors">
                Projects &amp; Experience
              </Link>
              <Link href="/contact" className="hover:text-electric transition-colors">
                Contact Us
              </Link>
            </nav>
          </div>
        </div>

        <div className="pt-10 border-t border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-body/75 font-sans text-[10px] font-bold uppercase tracking-[0.2em]">
          <p>
            &copy; {new Date().getFullYear()} Mechron Engineers. All rights
            reserved.
          </p>
          <div className="flex gap-10">
            <Link href="/privacy" className="hover:text-navy transition-colors">
              Privacy Policy
            </Link>
            <Link href="/legal" className="hover:text-navy transition-colors">
              Legal Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
