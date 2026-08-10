"use client";

import Image from "next/image";
import { FadeIn } from "@/components/gsap/FadeIn";
import { Button } from "@/components/ui/Button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#0a192f]/80 mix-blend-multiply z-10" />
          <Image
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop"
            alt="Contact us"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="container relative z-20 mx-auto px-4 text-center text-white pt-20">
          <FadeIn direction="up">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Contact Us</h1>
            <div className="w-16 h-1 bg-[#d4af37] mx-auto mb-6" />
            <p className="text-xl max-w-2xl mx-auto text-gray-200">
              Get in touch with our team for inquiries, partnerships, or support.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-[#f8fafc]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            
            {/* Contact Information */}
            <div>
              <FadeIn direction="right">
                <h2 className="text-[#0a192f] font-serif font-bold text-3xl mb-6">Get in Touch</h2>
                <p className="text-gray-600 mb-10">
                  Whether you&apos;re looking to partner with one of our subsidiaries or have a general inquiry about Verscom Group Limited, our team is ready to assist you.
                </p>

                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#d4af37] shadow-sm flex-shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="font-serif font-semibold text-lg text-[#0a192f] mb-1">Corporate Headquarters</h3>
                      <p className="text-gray-600">123 Corporate Avenue,<br />Business District, Lagos,<br />Nigeria</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#d4af37] shadow-sm flex-shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h3 className="font-serif font-semibold text-lg text-[#0a192f] mb-1">Phone Number</h3>
                      <p className="text-gray-600">+234 (0) 800 VERSCOM<br />+234 (0) 800 837 7266</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#d4af37] shadow-sm flex-shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h3 className="font-serif font-semibold text-lg text-[#0a192f] mb-1">Email Address</h3>
                      <p className="text-gray-600">info@verscomgroup.com<br />support@verscomgroup.com</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#d4af37] shadow-sm flex-shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h3 className="font-serif font-semibold text-lg text-[#0a192f] mb-1">Business Hours</h3>
                      <p className="text-gray-600">Monday - Friday: 8:00 AM - 5:00 PM<br />Saturday & Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Contact Form */}
            <div>
              <FadeIn direction="left" delay={0.2}>
                <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100">
                  <h3 className="font-serif font-bold text-2xl text-[#0a192f] mb-6">Send us a Message</h3>
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="firstName" className="text-sm font-medium text-gray-700">First Name</label>
                        <input 
                          type="text" 
                          id="firstName" 
                          className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0a192f] focus:border-transparent transition-all"
                          placeholder="John"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</label>
                        <input 
                          type="text" 
                          id="lastName" 
                          className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0a192f] focus:border-transparent transition-all"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                      <input 
                        type="email" 
                        id="email" 
                        className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0a192f] focus:border-transparent transition-all"
                        placeholder="john.doe@example.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium text-gray-700">Subject / Subsidiary of Interest</label>
                      <select 
                        id="subject" 
                        className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0a192f] focus:border-transparent transition-all bg-white"
                      >
                        <option value="">General Inquiry</option>
                        <option value="technologies">Verscom Technologies</option>
                        <option value="media">Verscom Media</option>
                        <option value="hotel">Verscom Hotel & Suite</option>
                        <option value="farms">Verscom Farms</option>
                        <option value="funhub">Verscom Fun Hub</option>
                        <option value="apartments">Verscom Luxury Apartments</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                      <textarea 
                        id="message" 
                        rows={5}
                        className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0a192f] focus:border-transparent transition-all resize-none"
                        placeholder="How can we help you?"
                      />
                    </div>

                    <Button type="submit" variant="primary" size="lg" className="w-full">
                      Send Message
                    </Button>
                  </form>
                </div>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
