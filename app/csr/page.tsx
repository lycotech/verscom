import Image from "next/image";
import { FadeIn } from "@/components/gsap/FadeIn";
import { CheckCircle2, Heart } from "lucide-react";

const initiatives = [
  "Education and Skills Development",
  "Youth Empowerment",
  "Technology Access",
  "Community Development",
  "Environmental Sustainability",
  "Entrepreneurship Support"
];

export default function CSRPage() {
  return (
    <>
      <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#0a192f]/80 mix-blend-multiply z-10" />
          <Image
            src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=2074&auto=format&fit=crop"
            alt="Corporate Social Responsibility"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="container relative z-20 mx-auto px-4 text-center text-white pt-20">
          <FadeIn direction="up">
            <Heart className="mx-auto text-[#d4af37] mb-6" size={48} />
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Corporate Social Responsibility</h1>
            <div className="w-16 h-1 bg-[#d4af37] mx-auto mb-6" />
            <p className="text-xl max-w-2xl mx-auto text-gray-200">
              Creating meaningful impact for communities and future generations.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <FadeIn direction="right">
                <h2 className="text-[#0a192f] font-serif font-bold text-3xl md:text-4xl mb-6">
                  Our Commitment to Society
                </h2>
                <div className="w-20 h-1 bg-[#d4af37] mb-8" />
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  At Verscom Group Limited, we recognize that successful businesses have a responsibility to contribute positively to society. Our commitment to corporate citizenship reflects our belief that business success should create meaningful impact for communities and future generations.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-10">
                  We actively support initiatives that align with our core values, focusing on sustainable development, education, and empowering the next generation of African leaders.
                </p>
              </FadeIn>

              <FadeIn direction="up" delay={0.2}>
                <h3 className="text-[#0a192f] font-serif font-bold text-2xl mb-6">Key Focus Areas</h3>
                <div className="space-y-4">
                  {initiatives.map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="text-[#d4af37]" size={20} />
                      <span className="text-gray-700 font-medium text-lg">{item}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            <div>
              <FadeIn direction="left" delay={0.3}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative h-64 rounded-xl overflow-hidden mt-8">
                    <Image
                      src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop"
                      alt="Education initiative"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-64 rounded-xl overflow-hidden">
                    <Image
                      src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=2070&auto=format&fit=crop"
                      alt="Community initiative"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
