import { FadeIn } from "@/components/gsap/FadeIn";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const reasons = [
  {
    number: "01",
    title: "Diversified Expertise",
    description:
      "Our businesses span multiple industries, enabling us to provide comprehensive solutions and create synergies that drive exceptional growth.",
  },
  {
    number: "02",
    title: "Innovation-Led Growth",
    description:
      "We continuously invest in technology, talent, and new opportunities to stay at the forefront of industry evolution.",
  },
  {
    number: "03",
    title: "Commitment to Quality",
    description:
      "Every subsidiary operates with a shared commitment to excellence, professionalism, and lasting customer satisfaction.",
  },
  {
    number: "04",
    title: "Sustainable Development",
    description:
      "We build businesses that generate long-term economic, social, and environmental value for communities.",
  },
  {
    number: "05",
    title: "Trusted Partnerships",
    description:
      "We cultivate strong relationships with customers, investors, and communities built on trust and mutual success.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-32 bg-[#0a192f] text-white overflow-hidden">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Image side */}
          <div className="relative order-2 lg:order-1">
            <FadeIn direction="left">
              <div className="relative h-[680px] w-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=80"
                  alt="Verscom Group business professionals"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f] via-transparent to-transparent" />
              </div>
              {/* Gold frame accent */}
              <div className="absolute -top-5 -left-5 w-2/3 h-2/3 border border-[#d4af37]/20 -z-10" />
            </FadeIn>

            {/* Achievement callout */}
            <FadeIn direction="up" delay={0.4}>
              <div className="absolute bottom-12 right-0 lg:translate-x-8 bg-[#d4af37] text-[#070d1a] p-8 max-w-[220px] shadow-2xl">
                <p className="font-serif text-4xl font-bold mb-2">A Decade+</p>
                <p className="text-xs font-semibold uppercase tracking-widest opacity-70">
                  of African Innovation &amp; Growth
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Content side */}
          <div className="order-1 lg:order-2">
            <FadeIn direction="up">
              <p className="text-[#d4af37] text-xs font-semibold tracking-[0.35em] uppercase mb-4">
                Why Verscom
              </p>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-6">
                Why Choose <br />
                Verscom Group?
              </h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <p className="text-white/45 text-lg leading-relaxed mb-12">
                A leading diversified conglomerate combining deep industry
                expertise with a relentless focus on delivering outstanding value
                to clients, partners, and stakeholders.
              </p>
            </FadeIn>

            <div className="space-y-0">
              {reasons.map((reason, index) => (
                <FadeIn key={reason.number} direction="up" delay={0.08 * (index + 3)}>
                  <div className="group flex gap-6 py-6 border-b border-white/8 hover:border-[#d4af37]/30 transition-colors duration-300">
                    <span className="text-[#d4af37]/25 font-serif text-2xl font-bold pt-0.5 group-hover:text-[#d4af37]/60 transition-colors duration-300 shrink-0">
                      {reason.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold mb-2 group-hover:text-[#d4af37] transition-colors duration-300">
                        {reason.title}
                      </h3>
                      <p className="text-white/40 text-sm leading-relaxed group-hover:text-white/60 transition-colors duration-300">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn direction="up" delay={0.9}>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-[#d4af37] text-sm font-semibold tracking-wider uppercase mt-10 border-b border-[#d4af37]/35 pb-0.5 hover:border-[#d4af37] transition-all duration-300"
              >
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
