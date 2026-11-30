import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export function IntroSection() {
  const highlights = [
    {
      title: "45-Minute Consultations",
      desc: "Unhurried appointments with senior consultants ensuring thorough clinical examination.",
    },
    {
      title: "On-Site Diagnostics",
      desc: "Point-of-care blood panels and ultrasound imaging completed during your visit.",
    },
    {
      title: "Direct-to-Suite Privacy",
      desc: "Private acoustic consultation suites with discreet arrival and zero waiting rooms.",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E2D7C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Narrative & 3 Concise Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#292C29] leading-tight">
              A private medical practice centered on time, precision, and personal care.
            </h2>
            <p className="text-base sm:text-lg text-[#3F423F] leading-relaxed">
              Aurevia was founded by London consultant physicians who believed medicine should be collaborative, unhurried, and calm. We combine academic clinical expertise with advanced on-site diagnostic technology in a serene Kensington setting.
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

            <div className="pt-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#76594B] hover:text-[#B58B70] transition-colors"
              >
                <span>Learn more about our clinic philosophy</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right: Attractive Clinic Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft-xl bg-[#EFE8DE] border border-[#E2D7C8]/60">
              <Image
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80"
                alt="Aurevia Clinic Reception and Lounge"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}