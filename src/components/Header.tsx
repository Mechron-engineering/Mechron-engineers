"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { clsx } from "clsx";
import MechronLogo from "@/components/MechronLogo";

const navLinks = [
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Industries", href: "/industries" },
  { name: "Projects", href: "/projects" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenuForPath, setOpenMenuForPath] = useState<string | null>(null);
  const mobileMenuOpen = openMenuForPath === pathname;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b",
          scrolled
            ? "bg-surface/92 backdrop-blur-xl py-4 border-border"
            : "bg-surface/80 backdrop-blur-md py-6 border-transparent"
        )}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="Mechron Engineers Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-electric rounded-sm shrink-0"
          >
            <MechronLogo className="h-6 sm:h-7 w-auto" priority />
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-10"
          >
            {navLinks.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "font-sans text-[11px] font-bold uppercase tracking-[0.2em] transition-colors",
                    active ? "text-electric" : "text-body hover:text-navy"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="ml-2 bg-navy text-surface text-[10px] font-bold py-3 px-6 rounded-full uppercase tracking-[0.18em] hover:bg-electric transition-colors"
            >
              Discuss Your Project
            </Link>
          </nav>

          {/* Mobile Burger */}
          <button
            type="button"
            className="md:hidden text-navy p-1.5"
            onClick={() =>
              setOpenMenuForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[72px] bottom-0 bg-surface z-[60] p-8 flex flex-col justify-between md:hidden border-t border-border overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-6 pt-4">
              <Link
                href="/"
                className="font-serif text-3xl font-light text-navy hover:text-electric transition-colors"
                onClick={() => setOpenMenuForPath(null)}
              >
                Home
              </Link>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-serif text-3xl font-light text-navy hover:text-electric transition-colors"
                  onClick={() => setOpenMenuForPath(null)}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="pt-8">
              <Link
                href="/contact"
                onClick={() => setOpenMenuForPath(null)}
                className="block w-full bg-navy text-surface text-center py-4 rounded-full font-sans font-bold text-xs uppercase tracking-[0.18em] hover:bg-electric transition-colors"
              >
                Discuss Your Project
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
