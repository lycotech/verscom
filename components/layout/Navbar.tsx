"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Subsidiaries", href: "/subsidiaries" },
  { name: "CSR", href: "/csr" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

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
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "relative text-sm font-medium transition-colors duration-300 group py-1",
                pathname === link.href
                  ? "text-[#d4af37]"
                  : isScrolled
                  ? "text-[#0a192f] hover:text-[#d4af37]"
                  : "text-white/85 hover:text-white"
              )}
            >
              {link.name}
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-px bg-[#d4af37] transition-all duration-300",
                  pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                )}
              />
            </Link>
          ))}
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
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "block py-3 text-base font-medium border-b border-gray-50 transition-colors",
                pathname === link.href
                  ? "text-[#d4af37]"
                  : "text-[#0a192f] hover:text-[#d4af37]"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-4 block text-center py-3 bg-[#0a192f] text-white text-sm font-semibold tracking-wider uppercase hover:bg-[#d4af37] hover:text-[#0a192f] transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
}
