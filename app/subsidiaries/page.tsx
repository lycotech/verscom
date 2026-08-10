import Image from "next/image";
import { FadeIn } from "@/components/gsap/FadeIn";
import { SubsidiariesPreview } from "@/components/sections/SubsidiariesPreview";
import { getSubsidiaries } from "@/lib/subsidiaries-content";

export default async function SubsidiariesPage() {
  const subsidiaries = await getSubsidiaries();

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#0a192f]/80 mix-blend-multiply z-10" />
          <Image
            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop"
            alt="Business portfolio"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="container relative z-20 mx-auto px-4 text-center text-white pt-20">
          <FadeIn direction="up">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Our Subsidiaries</h1>
            <div className="w-16 h-1 bg-[#d4af37] mx-auto mb-6" />
            <p className="text-xl max-w-2xl mx-auto text-gray-200">
              Discover our diverse portfolio of companies driving excellence across industries.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Grid Section */}
      <SubsidiariesPreview subsidiaries={subsidiaries} />
    </>
  );
}
