import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";

const subsidiaryLinks = [
  { name: "Technologies", href: "/subsidiaries/technologies" },
  { name: "Media", href: "/subsidiaries/media" },
  { name: "Hotel & Suite", href: "/subsidiaries/hotel-suite" },
  { name: "Farms", href: "/subsidiaries/farms" },
  { name: "Fun Hub", href: "/subsidiaries/fun-hub" },
  { name: "Luxury Apartments", href: "/subsidiaries/luxury-apartments" },
];

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Our Subsidiaries", href: "/subsidiaries" },
  { name: "CSR", href: "/csr" },
  { name: "Contact Us", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#070d1a] text-white">
      <div className="h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

      <div className="container mx-auto px-6 lg:px-16 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif font-bold text-2xl tracking-tight text-white">
                VERSCOM<span className="text-[#d4af37]">.</span>
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-8">
              Building Africa&apos;s Future Through Innovation &amp; Excellence. A
              diversified conglomerate driving sustainable growth across key
              industries.
            </p>
            <p className="text-[#d4af37]/50 text-xs tracking-[0.2em] uppercase">
              Driving Innovation Across Industries
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#d4af37] text-xs font-semibold tracking-[0.3em] uppercase mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/40 text-sm hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Subsidiaries */}
          <div>
            <h4 className="text-[#d4af37] text-xs font-semibold tracking-[0.3em] uppercase mb-6">
              Our Subsidiaries
            </h4>
            <ul className="space-y-3">
              {subsidiaryLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/40 text-sm hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#d4af37] text-xs font-semibold tracking-[0.3em] uppercase mb-6">
              Contact
            </h4>
            <address className="not-italic space-y-4">
              <div className="flex gap-3 text-sm">
                <MapPin className="w-4 h-4 text-[#d4af37]/60 shrink-0 mt-0.5" />
                <span className="text-white/40 leading-relaxed">
                  123 Corporate Avenue, Business District, Lagos, Nigeria
                </span>
              </div>
              <div className="flex gap-3 text-sm">
                <Mail className="w-4 h-4 text-[#d4af37]/60 shrink-0" />
                <a
                  href="mailto:info@verscomgroup.com"
                  className="text-white/40 hover:text-white transition-colors"
                >
                  info@verscomgroup.com
                </a>
              </div>
              <div className="flex gap-3 text-sm">
                <Phone className="w-4 h-4 text-[#d4af37]/60 shrink-0" />
                <a
                  href="tel:+234800VERSCOM"
                  className="text-white/40 hover:text-white transition-colors"
                >
                  +234 (0) 800 VERSCOM
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/25">
          <p>&copy; {year} Verscom Group Limited. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white/50 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white/50 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
