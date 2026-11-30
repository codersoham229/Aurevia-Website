import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { Calendar, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "About Our Clinic | Aurevia Health & Wellness",
  description: "Learn about Aurevia's founding story, medical governance standards, and patient-centered outpatient medicine in Kensington.",
};

export default function AboutPage() {
  const highlights = [
    {
      title: "45-Minute Standard Consultations",
      desc: "Unhurried appointments ensuring comprehensive history taking and physical examination.",
    },
    {
      title: "Direct-to-Suite Privacy",
      desc: "Private valet arrival and acoustic suites ensuring absolute discretion without waiting rooms.",
    },
    {
      title: "Senior Consultant Faculty",
      desc: "Board-certified UK specialists with senior academic appointments and hospital leadership.",
    },
  ];

  return (
    <div className="bg-[#F5F0E8] min-h-screen">
      {/* Header Banner */}
      <section className="py-16 lg:py-24 border-b border-[#E2D7C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#292C29]">
            A Higher Standard of Medical Care
          </h1>
          <p className="text-[#3F423F] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Founded by consultant physicians in London, Aurevia is a private medical sanctuary where clinical rigor and attentive care coexist.
          </p>
        </div>
      </section>

      {/* Concise About Section */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E2D7C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Narrative & 3 Highlights */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#292C29] leading-tight">
                Medicine should never feel rushed or transactional.
              </h2>
              <p className="text-base sm:text-lg text-[#3F423F] leading-relaxed">
                Aurevia was founded on a simple principle: medical excellence requires unhurried time, attentive listening, and thorough clinical examination. We bring leading London specialists and rapid on-site diagnostics together in a serene, confidential Kensington sanctuary.
              </p>

              <div className="pt-2 space-y-4">
                {highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#EADCD3] flex items-center justify-center text-[#76594B] shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <div>
                      <span className="font-semibold text-[#292C29] text-base">{item.title}: </span>
                      <span className="text-[#666A66] text-sm">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#B58B70] hover:bg-[#A3785D] text-white text-sm font-semibold transition-colors shadow-soft"
                >
                  <Calendar className="w-4 h-4 text-[#EADCD3]" />
                  <span>Book a Consultation</span>
                </Link>
              </div>
            </div>

            {/* Right: Attractive Clinic Image */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft-xl bg-[#EFE8DE] border border-[#E2D7C8]/60">
                <Image
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80"
                  alt="Aurevia Health & Wellness Clinic Lounge"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}