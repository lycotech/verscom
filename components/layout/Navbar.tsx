"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import subsidiaries from "@/data/subsidiaries.json";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "CSR", href: "/csr" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [subsidiariesOpen, setSubsidiariesOpen] = React.useState(false);
  const [mobileSubsidiariesOpen, setMobileSubsidiariesOpen] = React.useState(false);
  const pathname = usePathname();
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  const isSubsidiariesActive = pathname.startsWith("/subsidiaries");

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setSubsidiariesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3 border-b border-gray-100"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 lg:px-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="relative z-10">
          <span
            className={cn(
              "font-serif font-bold text-xl md:text-2xl tracking-tight transition-colors duration-300",
              isScrolled ? "text-[#0a192f]" : "text-white"
            )}
          >
            VERSCOM<span className="text-[#d4af37]">.</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          <Link
            href={navLinks[0].href}
            className={cn(
              "relative text-sm font-medium transition-colors duration-300 group py-1",
              pathname === navLinks[0].href
                ? "text-[#d4af37]"
                : isScrolled
                ? "text-[#0a192f] hover:text-[#d4af37]"
                : "text-white/85 hover:text-white"
            )}
          >
            {navLinks[0].name}
            <span
              className={cn(
                "absolute bottom-0 left-0 h-px bg-[#d4af37] transition-all duration-300",
                pathname === navLinks[0].href ? "w-full" : "w-0 group-hover:w-full"
              )}
            />
          </Link>

          <Link
            href={navLinks[1].href}
            className={cn(
              "relative text-sm font-medium transition-colors duration-300 group py-1",
              pathname === navLinks[1].href
                ? "text-[#d4af37]"
                : isScrolled
                ? "text-[#0a192f] hover:text-[#d4af37]"
                : "text-white/85 hover:text-white"
            )}
          >
            {navLinks[1].name}
            <span
              className={cn(
                "absolute bottom-0 left-0 h-px bg-[#d4af37] transition-all duration-300",
                pathname === navLinks[1].href ? "w-full" : "w-0 group-hover:w-full"
              )}
            />
          </Link>

          {/* Subsidiaries dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setSubsidiariesOpen((v) => !v)}
              className={cn(
                "relative flex items-center gap-1.5 text-sm font-medium transition-colors duration-300 group py-1",
                isSubsidiariesActive
                  ? "text-[#d4af37]"
                  : isScrolled
                  ? "text-[#0a192f] hover:text-[#d4af37]"
                  : "text-white/85 hover:text-white"
              )}
              aria-expanded={subsidiariesOpen}
              aria-haspopup="true"
            >
              Subsidiaries
              <ChevronDown
                size={15}
                className={cn("transition-transform duration-300", subsidiariesOpen ? "rotate-180" : "")}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-px bg-[#d4af37] transition-all duration-300",
                  isSubsidiariesActive ? "w-full" : "w-0 group-hover:w-full"
                )}
              />
            </button>

            <div
              className={cn(
                "absolute left-1/2 -translate-x-1/2 top-full mt-3 w-72 bg-white border border-gray-100 shadow-xl rounded-lg py-2 transition-all duration-200 origin-top",
                subsidiariesOpen
                  ? "opacity-100 scale-100 pointer-events-auto"
                  : "opacity-0 scale-95 pointer-events-none"
              )}
            >
              {subsidiaries.map((item) => (
                <Link
                  key={item.slug}
                  href={`/subsidiaries/${item.slug}`}
                  onClick={() => setSubsidiariesOpen(false)}
                  className="flex flex-col px-4 py-2.5 hover:bg-[#f8fafc] transition-colors duration-200 group/item"
                >
                  <span className="text-sm font-medium text-[#0a192f] group-hover/item:text-[#d4af37] transition-colors">
                    {item.name}
                  </span>
                  <span className="text-xs text-gray-500">{item.category}</span>
                </Link>
              ))}
              <div className="mt-1 pt-2 border-t border-gray-100">
                <Link
                  href="/subsidiaries"
                  onClick={() => setSubsidiariesOpen(false)}
                  className="block px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#d4af37] hover:text-[#0a192f] transition-colors"
                >
                  View All Subsidiaries
                </Link>
              </div>
            </div>
          </div>

          <Link
            href={navLinks[2].href}
            className={cn(
              "relative text-sm font-medium transition-colors duration-300 group py-1",
              pathname === navLinks[2].href
                ? "text-[#d4af37]"
                : isScrolled
                ? "text-[#0a192f] hover:text-[#d4af37]"
                : "text-white/85 hover:text-white"
            )}
          >
            {navLinks[2].name}
            <span
              className={cn(
                "absolute bottom-0 left-0 h-px bg-[#d4af37] transition-all duration-300",
                pathname === navLinks[2].href ? "w-full" : "w-0 group-hover:w-full"
              )}
            />
          </Link>

          <Link
            href="/contact"
            className={cn(
              "inline-flex items-center px-6 py-2.5 text-sm font-semibold tracking-wider uppercase transition-all duration-300",
              isScrolled
                ? "bg-[#0a192f] text-white hover:bg-[#d4af37] hover:text-[#0a192f]"
                : "bg-[#d4af37] text-[#0a192f] hover:bg-white hover:text-[#0a192f]"
            )}
          >
            Contact Us
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className={cn(
            "md:hidden p-2 transition-colors duration-300",
            isScrolled ? "text-[#0a192f]" : "text-white"
          )}
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 transition-all duration-300 overflow-hidden",
          mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-6 py-6 flex flex-col gap-1">
          <Link
            href={navLinks[0].href}
            onClick={() => setMobileMenuOpen(false)}
            className={cn(
              "block py-3 text-base font-medium border-b border-gray-50 transition-colors",
              pathname === navLinks[0].href
                ? "text-[#d4af37]"
                : "text-[#0a192f] hover:text-[#d4af37]"
            )}
          >
            {navLinks[0].name}
          </Link>
          <Link
            href={navLinks[1].href}
            onClick={() => setMobileMenuOpen(false)}
            className={cn(
              "block py-3 text-base font-medium border-b border-gray-50 transition-colors",
              pathname === navLinks[1].href
                ? "text-[#d4af37]"
                : "text-[#0a192f] hover:text-[#d4af37]"
            )}
          >
            {navLinks[1].name}
          </Link>

          {/* Subsidiaries accordion */}
          <div className="border-b border-gray-50">
            <button
              type="button"
              onClick={() => setMobileSubsidiariesOpen((v) => !v)}
              className={cn(
                "w-full flex items-center justify-between py-3 text-base font-medium transition-colors",
                isSubsidiariesActive ? "text-[#d4af37]" : "text-[#0a192f] hover:text-[#d4af37]"
              )}
              aria-expanded={mobileSubsidiariesOpen}
            >
              Subsidiaries
              <ChevronDown
                size={18}
                className={cn("transition-transform duration-300", mobileSubsidiariesOpen ? "rotate-180" : "")}
              />
            </button>
            <div
              className={cn(
                "overflow-hidden transition-all duration-300",
                mobileSubsidiariesOpen ? "max-h-96 opacity-100 pb-2" : "max-h-0 opacity-0"
              )}
            >
              {subsidiaries.map((item) => (
                <Link
                  key={item.slug}
                  href={`/subsidiaries/${item.slug}`}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setMobileSubsidiariesOpen(false);
                  }}
                  className="block py-2 pl-4 text-sm text-gray-600 hover:text-[#d4af37] transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/subsidiaries"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setMobileSubsidiariesOpen(false);
                }}
                className="block py-2 pl-4 text-sm font-semibold uppercase tracking-wider text-[#d4af37]"
              >
                View All
              </Link>
            </div>
          </div>

          <Link
            href={navLinks[2].href}
            onClick={() => setMobileMenuOpen(false)}
            className={cn(
              "block py-3 text-base font-medium border-b border-gray-50 transition-colors",
              pathname === navLinks[2].href
                ? "text-[#d4af37]"
                : "text-[#0a192f] hover:text-[#d4af37]"
            )}
          >
            {navLinks[2].name}
          </Link>

          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 block text-center py-3 bg-[#0a192f] text-white text-sm font-semibold tracking-wider uppercase hover:bg-[#d4af37] hover:text-[#0a192f] transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
}
