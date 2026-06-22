"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "6+", label: "Business Divisions" },
  { value: "100+", label: "Industry Experts" },
  { value: "Pan-African", label: "Market Reach" },
  { value: "10+", label: "Years of Growth" },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-badge",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7 }
      )
        .fromTo(
          ".hero-word",
          { opacity: 0, y: 70 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.09 },
          "-=0.3"
        )
        .fromTo(
          ".hero-line",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, transformOrigin: "left" },
          "-=0.5"
        )
        .fromTo(
          ".hero-sub",
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.45"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.13 },
          "-=0.4"
        )
        .fromTo(
          ".hero-stat",
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.09 },
          "-=0.35"
        );

      gsap.to(".hero-bg-img", {
        yPercent: 22,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-scroll-hint", {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "8% top",
          end: "18% top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#070d1a]"
    >
      {/* Parallax background */}
      <div className="hero-bg-img absolute inset-0 scale-110">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
          alt="Verscom Group corporate buildings"
          fill
          priority
          className="object-cover opacity-25"
        />
      </div>

      {/* Layered gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#070d1a] via-[#070d1a]/90 to-[#070d1a]/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070d1a] via-transparent to-[#070d1a]/40" />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

      {/* Decorative orbs */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[#1e3a8a]/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/6 w-72 h-72 rounded-full bg-[#d4af37]/6 blur-3xl pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-16 pb-20 pt-36">
        {/* Badge */}
        <div className="hero-badge flex items-center gap-3 mb-10 opacity-0">
          <div className="h-px w-10 bg-[#d4af37]" />
          <span className="text-[#d4af37] text-xs font-semibold tracking-[0.35em] uppercase">
            Verscom Group Limited
          </span>
        </div>

        {/* Headline — split across lines for word animation */}
        <div className="overflow-hidden mb-2">
          <h1 className="font-serif font-bold text-[clamp(3rem,8vw,7rem)] leading-[1.0] text-white">
            <span className="hero-word inline-block opacity-0">Building</span>{" "}
            <span className="hero-word inline-block opacity-0 text-[#d4af37]">
              Africa&apos;s
            </span>
          </h1>
        </div>
        <div className="overflow-hidden mb-2">
          <h1 className="font-serif font-bold text-[clamp(3rem,8vw,7rem)] leading-[1.0] text-white">
            <span className="hero-word inline-block opacity-0">Future</span>{" "}
            <span className="hero-word inline-block opacity-0">Through</span>
          </h1>
        </div>
        <div className="overflow-hidden mb-8">
          <h1 className="font-serif font-bold text-[clamp(3rem,8vw,7rem)] leading-[1.0] italic text-[#d4af37]">
            <span className="hero-word inline-block opacity-0">Innovation</span>
          </h1>
        </div>

        {/* Separator */}
        <div className="hero-line h-px w-24 bg-[#d4af37] mb-8 scale-x-0" />

        {/* Subheading */}
        <p className="hero-sub text-white/60 text-lg md:text-xl max-w-lg leading-relaxed mb-12 opacity-0">
          A diversified conglomerate driving innovation, economic growth, and
          sustainable development across six key industries in Africa.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 mb-20">
          <Link
            href="/about"
            className="hero-cta group inline-flex items-center gap-2 bg-[#d4af37] text-[#070d1a] px-8 py-4 text-sm font-semibold tracking-wider uppercase hover:bg-[#e8c84a] transition-all duration-300 opacity-0"
          >
            Discover Our Vision
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/subsidiaries"
            className="hero-cta group inline-flex items-center gap-2 border border-white/25 text-white px-8 py-4 text-sm font-semibold tracking-wider uppercase hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-300 opacity-0"
          >
            Explore Subsidiaries
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-x-12 gap-y-6 pt-10 border-t border-white/8">
          {stats.map((s) => (
            <div key={s.label} className="hero-stat opacity-0">
              <div className="font-serif text-3xl md:text-4xl text-[#d4af37] font-bold mb-1">
                {s.value}
              </div>
              <div className="text-white/40 text-xs tracking-widest uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll-hint absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#070d1a] to-transparent" />
    </section>
  );
}
