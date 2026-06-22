import { FadeIn } from "@/components/gsap/FadeIn";
import { Award, ShieldCheck, Lightbulb, Users, Leaf, Handshake } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description:
      "We pursue the highest standards in everything we do, consistently delivering quality that exceeds expectations.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We conduct our business with honesty, transparency, and accountability in every interaction.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We embrace creativity and technology to solve complex problems and create new opportunities.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description:
      "Our customers remain at the heart of every decision, driving us to constantly improve.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description:
      "We are committed to responsible business practices that benefit current and future generations.",
  },
  {
    icon: Handshake,
    title: "Collaboration",
    description:
      "We believe success is achieved through teamwork, strategic partnerships, and shared goals.",
  },
];

export function CoreValues() {
  return (
    <section className="py-32 bg-[#070d1a] overflow-hidden">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="max-w-2xl mb-20">
          <FadeIn direction="up">
            <p className="text-[#d4af37] text-xs font-semibold tracking-[0.35em] uppercase mb-4">
              Our Foundation
            </p>
          </FadeIn>
          <FadeIn direction="up" delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl text-white font-bold leading-tight mb-6">
              Core Values That Define Us
            </h2>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="text-white/45 text-lg leading-relaxed">
              The fundamental principles guiding every decision, action, and
              relationship across all our subsidiaries.
            </p>
          </FadeIn>
        </div>

        {/* Grid — separated by 1px lines using bg-white/5 gap trick */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <FadeIn key={value.title} direction="up" delay={0.07 * index}>
                <div className="group bg-[#070d1a] p-10 hover:bg-[#0c1628] transition-colors duration-500 h-full cursor-default">
                  <div className="w-14 h-14 flex items-center justify-center mb-8 border border-white/10 text-[#d4af37] group-hover:border-[#d4af37]/50 group-hover:bg-[#d4af37]/8 transition-all duration-500">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-serif text-xl text-white font-semibold mb-4">
                    {value.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed group-hover:text-white/60 transition-colors duration-500">
                    {value.description}
                  </p>
                  <div className="mt-8 h-px bg-[#d4af37]/0 group-hover:bg-[#d4af37]/50 transition-all duration-500 w-0 group-hover:w-12" />
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
