"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/gsap/FadeIn";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { num: 6, suffix: "", label: "Subsidiaries" },
  { num: 10, suffix: "+", label: "Years of Excellence" },
  { num: 100, suffix: "+", label: "Industry Experts" },
  { num: 6, suffix: "", label: "African Markets" },
];

export function GroupOverview() {
  const statsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      const numEls = statsRef.current?.querySelectorAll("[data-count]");
      numEls?.forEach((el) => {
        const target = parseInt(el.getAttribute("data-count") ?? "0");
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 2.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          onUpdate() {
            el.textContent = Math.round(counter.val).toString();
          },
        });
      });
    },
    { scope: statsRef }
  );

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Stats row */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24 pb-24 border-b border-gray-100"
        >
          {stats.map((s, i) => (
            <FadeIn key={s.label} direction="up" delay={0.07 * i}>
              <div className="text-center">
                <div className="flex items-end justify-center gap-0.5 mb-2">
                  <span
                    className="font-serif text-5xl md:text-6xl text-[#0a192f] font-bold leading-none"
                    data-count={s.num}
                  >
                    0
                  </span>
                  <span className="font-serif text-3xl text-[#d4af37] font-bold leading-none pb-1">
                    {s.suffix}
                  </span>
                </div>
                <div className="text-xs text-gray-400 tracking-widest uppercase">
                  {s.label}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <FadeIn direction="left">
              <div className="relative">
                <div className="relative h-[560px] w-full overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80"
                    alt="Verscom Group business meeting"
                    fill
                    className="object-cover"
                  />
                </div>
                {/* Gold frame */}
                <div className="absolute -bottom-5 -right-5 w-2/3 h-2/3 border-2 border-[#d4af37]/25 -z-10" />
                {/* Floating card */}
                <div className="absolute -left-6 bottom-14 bg-[#0a192f] text-white px-8 py-6 shadow-2xl">
                  <div className="text-[#d4af37] font-serif text-2xl font-bold mb-0.5">
                    Est.
                  </div>
                  <div className="font-serif text-5xl font-bold mb-1">2014</div>
                  <div className="text-white/45 text-xs tracking-widest uppercase">
                    A Decade of Innovation
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <FadeIn direction="up">
              <p className="text-[#d4af37] text-xs font-semibold tracking-[0.35em] uppercase mb-4">
                About the Group
              </p>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl text-[#0a192f] font-bold leading-tight mb-6">
                Driving Innovation Across Industries
              </h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <div className="w-16 h-[3px] bg-[#d4af37] mb-8" />
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Verscom Group Limited is a dynamic conglomerate with interests
                spanning technology, media, hospitality, agriculture,
                entertainment, and real estate. Established with a vision to
                become a leading African enterprise, the Group continuously
                invests in innovative solutions and sustainable ventures.
              </p>
            </FadeIn>
            <FadeIn direction="up" delay={0.4}>
              <p className="text-gray-500 text-base leading-relaxed mb-10">
                By leveraging expertise, innovation, and strategic partnerships,
                Verscom Group delivers exceptional products and services that
                meet the evolving needs of businesses, individuals, and
                communities across Africa.
              </p>
            </FadeIn>
            <FadeIn direction="up" delay={0.5}>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 bg-[#0a192f] text-white px-8 py-4 text-sm font-semibold tracking-wider uppercase hover:bg-[#1e3a8a] transition-all duration-300"
              >
                Learn More About Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
