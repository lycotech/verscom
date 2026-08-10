import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/gsap/FadeIn";
import { Button } from "@/components/ui/Button";
import type { Subsidiary } from "@/lib/subsidiaries-content";

interface SubsidiaryTemplateProps {
  subsidiary: Subsidiary;
}

export function SubsidiaryTemplate({ subsidiary }: SubsidiaryTemplateProps) {
  return (
    <>
      <section className="relative w-full h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#0a192f]/80 mix-blend-multiply z-10" />
          <Image
            src={subsidiary.image}
            alt={subsidiary.name}
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="container relative z-20 mx-auto px-4 text-center text-white pt-20">
          <FadeIn direction="up">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">{subsidiary.name}</h1>
            <div className="w-16 h-1 bg-[#d4af37] mx-auto mb-6" />
            <p className="text-xl max-w-2xl mx-auto text-[#d4af37] font-medium tracking-wide">
              {subsidiary.tagline}
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-8">
            <Link
              href="/subsidiaries"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#1e3a8a] transition-colors"
            >
              <ArrowLeft size={16} /> Back to Subsidiaries
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <FadeIn direction="up">
                <h2 className="text-[#0a192f] font-serif font-bold text-3xl mb-6">About {subsidiary.name}</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-10">{subsidiary.description}</p>
              </FadeIn>

              <FadeIn direction="up" delay={0.2}>
                <div className="bg-[#f8fafc] p-8 rounded-xl border border-gray-100 mb-10">
                  <h3 className="text-[#0a192f] font-serif font-bold text-xl mb-4">Our Goal</h3>
                  <p className="text-gray-700 italic">&quot;{subsidiary.goal}&quot;</p>
                </div>
              </FadeIn>
            </div>

            <div>
              <FadeIn direction="up" delay={0.1}>
                <h2 className="text-[#0a192f] font-serif font-bold text-3xl mb-6">{subsidiary.focusTitle}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {subsidiary.services.map((service, index) => (
                    <FadeIn key={service} direction="up" delay={0.1 * (index % 4)}>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="text-[#d4af37] flex-shrink-0 mt-0.5" size={20} />
                        <span className="text-gray-700 font-medium">{service}</span>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </FadeIn>

              <FadeIn direction="up" delay={0.4} className="mt-12">
                <Button size="lg" variant="primary" asChild>
                  <Link href="/contact">Inquire About Our Services</Link>
                </Button>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
