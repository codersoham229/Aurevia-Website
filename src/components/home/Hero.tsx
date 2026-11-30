import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";

export function Hero() {
  return (
    <section className="bg-[#F5F0E8] pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E2D7C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Headline, Description & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#292C29] font-bold tracking-tight leading-[1.12]">
              Thoughtful, unhurried healthcare tailored to your life.
            </h1>

            <p className="text-base sm:text-lg text-[#3F423F] leading-relaxed max-w-xl mx-auto lg:mx-0">
              Aurevia offers bespoke general medicine, advanced diagnostics, and leading specialist consultations. Experience thorough, unrushed medical care in a private Kensington setting.
            </p>

            {/* Clean, Prominent CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/book"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#B58B70] hover:bg-[#A3785D] text-white font-medium text-base shadow-soft hover:shadow-soft-lg transition-all"
              >
                <Calendar className="w-4 h-4 text-[#EADCD3]" />
                <span>Book Appointment</span>
              </Link>

              <Link
                href="/specialities"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-transparent hover:bg-white/70 text-[#292C29] font-medium text-base border border-[#B58B70]/40 hover:border-[#B58B70] transition-all"
              >
                <span>Explore Specialities</span>
                <ArrowRight className="w-4 h-4 text-[#76594B]" />
              </Link>
            </div>
          </div>

          {/* Right Column: Single Clean High-Quality Clinic Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft-xl bg-[#EFE8DE] border border-[#E2D7C8]/60">
              <Image
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80"
                alt="Aurevia Health & Wellness Consultation Suite"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

        {/* Clean, Spacious Highlights Row */}
        <div className="mt-16 pt-10 border-t border-[#E2D7C8]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center lg:text-left">
            <div>
              <div className="font-serif text-3xl font-bold text-[#292C29]">15,000+</div>
              <div className="text-sm text-[#666A66] mt-0.5">Patient Consultations</div>
            </div>
            <div>
              <div className="font-serif text-3xl font-bold text-[#292C29]">99.4%</div>
              <div className="text-sm text-[#666A66] mt-0.5">Patient Satisfaction</div>
            </div>
            <div>
              <div className="font-serif text-3xl font-bold text-[#292C29]">18+</div>
              <div className="text-sm text-[#666A66] mt-0.5">Consultant Specialists</div>
            </div>
            <div>
              <div className="font-serif text-3xl font-bold text-[#292C29]">Zero-Wait</div>
              <div className="text-sm text-[#666A66] mt-0.5">Direct-to-Suite Privacy</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}