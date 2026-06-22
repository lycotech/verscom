import { FadeIn } from "@/components/gsap/FadeIn";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap, Zap, Users, Leaf } from "lucide-react";

const initiatives = [
  {
    icon: GraduationCap,
    title: "Education & Skills",
    desc: "Empowering the next generation with knowledge and capabilities.",
  },
  {
    icon: Users,
    title: "Youth Empowerment",
    desc: "Creating pathways for young Africans to thrive and lead.",
  },
  {
    icon: Zap,
    title: "Technology Access",
    desc: "Bridging the digital divide across underserved communities.",
  },
  {
    icon: Leaf,
    title: "Environmental Care",
    desc: "Protecting our environment for generations to come.",
  },
];

export function CSRPreview() {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image mosaic */}
          <div className="relative order-2 lg:order-1">
            <FadeIn direction="left">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&q=80"
                    alt="Community development"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-64 overflow-hidden mt-10">
                  <Image
                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80"
                    alt="Youth empowerment"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80"
                    alt="Education"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-48 overflow-hidden -mt-4">
                  <Image
                    src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&q=80"
                    alt="Environmental sustainability"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              {/* Gold accent frame */}
              <div className="absolute -bottom-5 -left-5 w-1/2 h-1/2 border-2 border-[#d4af37]/20 -z-10" />
            </FadeIn>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <FadeIn direction="up">
              <p className="text-[#d4af37] text-xs font-semibold tracking-[0.35em] uppercase mb-4">
                Corporate Social Responsibility
              </p>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl text-[#0a192f] font-bold leading-tight mb-6">
                Making a Meaningful Impact
              </h2>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <div className="w-16 h-[3px] bg-[#d4af37] mb-8" />
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <p className="text-gray-600 text-lg leading-relaxed mb-12">
                At Verscom Group Limited, we recognize that successful businesses
                have a responsibility to contribute positively to society. Our
                commitment to corporate citizenship reflects our belief that
                business success must create meaningful impact for communities
                and future generations.
              </p>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
              {initiatives.map((item, index) => {
                const Icon = item.icon;
                return (
                  <FadeIn key={item.title} direction="up" delay={0.09 * (index + 4)}>
                    <div className="group p-5 border border-gray-100 hover:border-[#d4af37]/30 hover:shadow-sm transition-all duration-300">
                      <div className="w-10 h-10 bg-[#0a192f]/5 flex items-center justify-center mb-4 text-[#d4af37] group-hover:bg-[#0a192f] transition-all duration-300">
                        <Icon size={20} />
                      </div>
                      <h4 className="font-semibold text-[#0a192f] mb-1.5 text-sm">
                        {item.title}
                      </h4>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>

            <FadeIn direction="up" delay={0.9}>
              <Link
                href="/csr"
                className="group inline-flex items-center gap-2 bg-[#0a192f] text-white px-8 py-4 text-sm font-semibold tracking-wider uppercase hover:bg-[#1e3a8a] transition-all duration-300"
              >
                Read Our Full CSR Report
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
