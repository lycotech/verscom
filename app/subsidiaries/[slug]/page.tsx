import { notFound } from "next/navigation";
import Image from "next/image";
import { FadeIn } from "@/components/gsap/FadeIn";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

const subsidiariesData = {
  "technologies": {
    name: "Verscom Technologies",
    tagline: "Transforming Businesses Through Technology",
    description: "Verscom Technologies delivers innovative technology solutions that help organizations improve efficiency, enhance productivity, and accelerate digital transformation.",
    services: [
      "Software Development",
      "Web & Mobile Applications",
      "Artificial Intelligence Solutions",
      "Cloud Infrastructure",
      "ERP & Business Automation",
      "Cybersecurity Solutions",
      "IT Consulting",
      "Managed Services"
    ],
    goal: "To empower businesses with cutting-edge technology solutions that drive growth and competitiveness in the digital economy.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
  },
  "media": {
    name: "Verscom Media",
    tagline: "Creating Stories That Inspire",
    description: "Verscom Media specializes in branding, content creation, digital marketing, and media production services that help businesses connect with their audiences and strengthen their market presence.",
    services: [
      "Branding & Identity Design",
      "Digital Marketing",
      "Media Production",
      "Photography & Videography",
      "Social Media Management",
      "Advertising Campaigns",
      "Public Relations",
      "Creative Content Development"
    ],
    goal: "To help brands communicate effectively, engage audiences, and achieve measurable business growth.",
    image: "https://images.unsplash.com/photo-1492612235824-c4c8cb406d03?q=80&w=2070&auto=format&fit=crop",
  },
  "hotel-suite": {
    name: "Verscom Hotel & Suite",
    tagline: "Redefining Hospitality Excellence",
    description: "Verscom Hotel & Suite offers premium accommodation and hospitality services designed to provide guests with comfort, convenience, and memorable experiences.",
    services: [
      "Luxury Rooms & Suites",
      "Executive Accommodation",
      "Conference Facilities",
      "Fine Dining",
      "Event Hosting",
      "Corporate Hospitality Services",
      "Airport Transfers",
      "Concierge Services"
    ],
    goal: "To deliver exceptional hospitality experiences that exceed guest expectations.",
    image: "https://images.unsplash.com/photo-1542314831-c6a4d1409e54?q=80&w=2070&auto=format&fit=crop",
  },
  "farms": {
    name: "Verscom Farms",
    tagline: "Growing Prosperity Through Agriculture",
    description: "Verscom Farms is committed to sustainable agricultural practices that enhance food security, support local economies, and contribute to national development.",
    services: [
      "Crop Production",
      "Livestock Farming",
      "Poultry Farming",
      "Aquaculture",
      "Agro-Processing",
      "Agricultural Technology",
      "Food Distribution",
      "Sustainable Farming Practices"
    ],
    goal: "To become a leading agricultural enterprise that delivers quality products while promoting sustainable food production.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2070&auto=format&fit=crop",
  },
  "fun-hub": {
    name: "Verscom Fun Hub",
    tagline: "Entertainment Beyond Expectations",
    description: "Verscom Fun Hub is a modern entertainment and recreation destination designed for families, individuals, and organizations seeking fun, relaxation, and memorable experiences.",
    services: [
      "Gaming Arcade",
      "Virtual Reality Experiences",
      "Family Entertainment Center",
      "Event Spaces",
      "Recreational Activities",
      "Children's Play Areas",
      "E-Sports Competitions",
      "Social Events"
    ],
    goal: "To create exciting entertainment experiences that bring people together and enrich communities.",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2071&auto=format&fit=crop",
  },
  "luxury-apartments": {
    name: "Verscom Luxury Apartments",
    tagline: "Luxury Living Redefined",
    description: "Verscom Luxury Apartments develops and manages premium residential and serviced apartment properties that combine elegance, comfort, and modern living.",
    services: [
      "Luxury Apartments",
      "Serviced Apartments",
      "Short-Term Rentals",
      "Property Management",
      "Corporate Housing",
      "Smart Home Solutions",
      "Premium Residential Developments",
      "Real Estate Investment Opportunities"
    ],
    goal: "To provide exceptional living spaces that deliver comfort, prestige, and long-term value.",
    image: "https://images.unsplash.com/photo-1600607687959-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
  }
};

export async function generateStaticParams() {
  return Object.keys(subsidiariesData).map((slug) => ({
    slug,
  }));
}

export default async function SubsidiaryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const data = subsidiariesData[resolvedParams.slug as keyof typeof subsidiariesData];

  if (!data) {
    notFound();
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#0a192f]/80 mix-blend-multiply z-10" />
          <Image
            src={data.image}
            alt={data.name}
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="container relative z-20 mx-auto px-4 text-center text-white pt-20">
          <FadeIn direction="up">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">{data.name}</h1>
            <div className="w-16 h-1 bg-[#d4af37] mx-auto mb-6" />
            <p className="text-xl max-w-2xl mx-auto text-[#d4af37] font-medium tracking-wide">
              {data.tagline}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Content Section */}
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
                <h2 className="text-[#0a192f] font-serif font-bold text-3xl mb-6">About {data.name}</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-10">
                  {data.description}
                </p>
              </FadeIn>

              <FadeIn direction="up" delay={0.2}>
                <div className="bg-[#f8fafc] p-8 rounded-xl border border-gray-100 mb-10">
                  <h3 className="text-[#0a192f] font-serif font-bold text-xl mb-4">Our Goal</h3>
                  <p className="text-gray-700 italic">
                    "{data.goal}"
                  </p>
                </div>
              </FadeIn>
            </div>

            <div>
              <FadeIn direction="up" delay={0.1}>
                <h2 className="text-[#0a192f] font-serif font-bold text-3xl mb-6">Areas of Focus & Services</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.services.map((service, index) => (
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
