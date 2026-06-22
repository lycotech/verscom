import { FadeIn } from "@/components/gsap/FadeIn";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ChairmansMessage() {
  return (
    <section className="py-40 relative bg-[#0a192f] text-white overflow-hidden">
      {/* Decorative horizontal rules */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/15 to-transparent" />

      {/* Ambient orbs */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full bg-[#d4af37]/4 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] rounded-full bg-[#1e3a8a]/20 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Giant decorative quote mark */}
          <FadeIn direction="up">
            <div className="font-serif text-[11rem] leading-none text-[#d4af37]/8 select-none -mb-20 -ml-4">
              &ldquo;
            </div>
          </FadeIn>

          {/* Blockquote */}
          <FadeIn direction="up" delay={0.2}>
            <blockquote className="font-serif text-2xl md:text-3xl lg:text-[2.4rem] leading-[1.45] text-white/88 mb-16">
              At Verscom Group Limited, we are driven by a simple but powerful
              vision: to build businesses that create opportunities, deliver
              excellence, and{" "}
              <em className="text-[#d4af37] not-italic">
                contribute to Africa&apos;s growth story.
              </em>{" "}
              As we continue to expand across industries, our commitment remains
              unwavering — to innovate, serve with integrity, empower our people,
              and create lasting value for all stakeholders.
            </blockquote>
          </FadeIn>

          {/* Attribution */}
          <FadeIn direction="up" delay={0.4}>
            <div className="flex items-center gap-8 mb-24">
              <div className="w-16 h-[2px] bg-[#d4af37] shrink-0" />
              <div>
                <p className="font-serif font-bold text-lg text-white mb-1">
                  Chairman &amp; Group Chief Executive Officer
                </p>
                <p className="text-[#d4af37]/55 text-sm tracking-widest uppercase">
                  Verscom Group Limited
                </p>
              </div>
            </div>
          </FadeIn>

          {/* CTA panel */}
          <FadeIn direction="up" delay={0.6}>
            <div className="border-t border-white/8 pt-16">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div>
                  <p className="font-serif text-2xl md:text-3xl text-white font-bold mb-2">
                    Ready to Partner with Us?
                  </p>
                  <p className="text-white/35">
                    Join us on the journey to build Africa&apos;s future.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 shrink-0">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 bg-[#d4af37] text-[#070d1a] px-8 py-4 text-sm font-semibold tracking-wider uppercase hover:bg-[#e8c84a] transition-all duration-300"
                  >
                    Get In Touch
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href="/subsidiaries"
                    className="group inline-flex items-center gap-2 border border-white/20 text-white px-8 py-4 text-sm font-semibold tracking-wider uppercase hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-300"
                  >
                    Our Portfolio
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
