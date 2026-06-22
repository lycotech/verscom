import { FadeIn } from "@/components/gsap/FadeIn";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Monitor,
  PlaySquare,
  Building,
  Tractor,
  Gamepad2,
  Home,
} from "lucide-react";

const subsidiaries = [
  {
    title: "Verscom Technologies",
    slug: "technologies",
    tagline: "Transforming Businesses Through Technology",
    category: "Technology",
    icon: Monitor,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
  },
  {
    title: "Verscom Media",
    slug: "media",
    tagline: "Creating Stories That Inspire",
    category: "Media",
    icon: PlaySquare,
    image:
      "https://images.unsplash.com/photo-1492612235824-c4c8cb406d03?w=800&q=80",
  },
  {
    title: "Verscom Hotel & Suite",
    slug: "hotel-suite",
    tagline: "Redefining Hospitality Excellence",
    category: "Hospitality",
    icon: Building,
    image:
      "https://images.unsplash.com/photo-1542314831-c6a4d1409e54?w=800&q=80",
  },
  {
    title: "Verscom Farms",
    slug: "farms",
    tagline: "Growing Prosperity Through Agriculture",
    category: "Agriculture",
    icon: Tractor,
    image:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=80",
  },
  {
    title: "Verscom Fun Hub",
    slug: "fun-hub",
    tagline: "Entertainment Beyond Expectations",
    category: "Entertainment",
    icon: Gamepad2,
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80",
  },
  {
    title: "Verscom Luxury Apartments",
    slug: "luxury-apartments",
    tagline: "Luxury Living Redefined",
    category: "Real Estate",
    icon: Home,
    image:
      "https://images.unsplash.com/photo-1600607687959-ce8a6c25118c?w=800&q=80",
  },
];

export function SubsidiariesPreview() {
  return (
    <section className="py-32 bg-[#f8fafc]">
      <div className="container mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <FadeIn direction="up">
              <p className="text-[#d4af37] text-xs font-semibold tracking-[0.35em] uppercase mb-4">
                Our Portfolio
              </p>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl text-[#0a192f] font-bold leading-tight">
                Six Pillars of Excellence
              </h2>
            </FadeIn>
          </div>
          <FadeIn direction="up" delay={0.2}>
            <Link
              href="/subsidiaries"
              className="group inline-flex items-center gap-2 text-[#0a192f] border-b border-[#0a192f]/25 pb-0.5 text-sm font-semibold hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-300 whitespace-nowrap"
            >
              View All Subsidiaries
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeIn>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subsidiaries.map((sub, index) => {
            const Icon = sub.icon;
            return (
              <FadeIn key={sub.slug} direction="up" delay={0.07 * index}>
                <Link href={`/subsidiaries/${sub.slug}`} className="group block">
                  <div className="relative h-80 overflow-hidden bg-[#0a192f]">
                    {/* Image with zoom on hover */}
                    <Image
                      src={sub.image}
                      alt={sub.title}
                      fill
                      className="object-cover opacity-55 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070d1a] via-[#070d1a]/30 to-transparent" />

                    {/* Category badge */}
                    <div className="absolute top-5 left-5">
                      <span className="text-[10px] font-semibold tracking-widest uppercase text-white/65 border border-white/20 px-3 py-1 backdrop-blur-sm">
                        {sub.category}
                      </span>
                    </div>

                    {/* Icon — turns gold on hover */}
                    <div className="absolute top-5 right-5 w-10 h-10 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/65 group-hover:bg-[#d4af37] group-hover:text-[#070d1a] transition-all duration-300">
                      <Icon size={18} />
                    </div>

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-serif text-xl text-white font-bold mb-1.5 group-hover:text-[#d4af37] transition-colors duration-300">
                        {sub.title}
                      </h3>
                      <p className="text-white/55 text-sm mb-4 line-clamp-1">
                        {sub.tagline}
                      </p>
                      {/* Reveal on hover */}
                      <div className="flex items-center gap-2 text-[#d4af37] text-xs font-semibold tracking-widest uppercase translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
