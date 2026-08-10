import Image from "next/image";
import { FadeIn } from "@/components/gsap/FadeIn";
import { CoreValues } from "@/components/sections/CoreValues";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#0a192f]/80 mix-blend-multiply z-10" />
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
            alt="Corporate office"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="container relative z-20 mx-auto px-4 text-center text-white pt-20">
          <FadeIn direction="up">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">About Us</h1>
            <div className="w-16 h-1 bg-[#d4af37] mx-auto" />
          </FadeIn>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto">
            <FadeIn direction="up">
              <div className="bg-[#f8fafc] p-10 rounded-2xl border border-gray-100 h-full">
                <h2 className="text-[#0a192f] font-serif font-bold text-3xl mb-6">Our Vision</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To become Africa&apos;s most trusted and innovative diversified business group, creating sustainable value across industries and positively impacting lives through excellence, technology, and entrepreneurship.
                </p>
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <div className="bg-[#0a192f] text-white p-10 rounded-2xl h-full shadow-xl">
                <h2 className="text-white font-serif font-bold text-3xl mb-6">Our Mission</h2>
                <p className="text-lg text-gray-300 leading-relaxed">
                  To develop and manage world-class businesses that provide innovative solutions, exceptional customer experiences, and sustainable growth opportunities while contributing to economic development and social progress.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <CoreValues />
    </>
  );
}
