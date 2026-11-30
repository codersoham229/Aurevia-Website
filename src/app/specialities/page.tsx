import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { ArrowRight, Calendar } from "lucide-react";
import { SPECIALITIES } from "@/data/clinicData";

export const metadata: Metadata = {
  title: "Clinical Specialities | Aurevia Health & Wellness",
  description: "Explore Aurevia's medical specialities: General Medicine, Dermatology, Dental Care, Paediatrics, Women's Health, and Preventive Health.",
};

export default function SpecialitiesPage() {
  return (
    <div className="bg-[#F5F0E8] min-h-screen">
      {/* Header Banner */}
      <section className="py-16 lg:py-24 border-b border-[#E2D7C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#292C29]">
            Our Clinical Specialities
          </h1>
          <p className="text-[#3F423F] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            From precision preventive diagnostics to restorative treatments and family health, our departments deliver coordinated outpatient medicine in Kensington.
          </p>
        </div>
      </section>

      {/* Specialities List */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {SPECIALITIES.map((spec, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <div
                key={spec.slug}
                id={spec.slug}
                className="bg-white rounded-3xl overflow-hidden border border-[#E2D7C8] shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Image Section */}
                <div className={`lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[300px] bg-[#EFE8DE] ${isReversed ? "lg:order-2" : ""}`}>
                  <Image
                    src={spec.image}
                    alt={spec.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>

                {/* Details Section */}
                <div className={`lg:col-span-7 p-8 sm:p-12 space-y-6 ${isReversed ? "lg:order-1" : ""}`}>
                  <div className="space-y-2">
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#292C29]">
                      {spec.name}
                    </h2>
                    <p className="text-base font-medium text-[#76594B]">
                      {spec.tagline}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#666A66] leading-relaxed">
                    {spec.fullDesc}
                  </p>

                  {/* Conditions Preview */}
                  <div className="pt-2 border-t border-[#E2D7C8] space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#76594B] block">
                      Common Focus Areas:
                    </span>
                    <p className="text-sm text-[#3F423F] leading-relaxed">
                      {spec.commonConditions.slice(0, 4).join(" &bull; ")}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      href={`/specialities/${spec.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B58B70] hover:bg-[#A3785D] text-white text-sm font-semibold transition-colors group"
                    >
                      <span>Explore Department</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    <Link
                      href={`/book?speciality=${spec.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#B58B70]/40 bg-white hover:bg-[#FAF4F0] text-[#76594B] text-sm font-semibold transition-colors"
                    >
                      <Calendar className="w-4 h-4 text-[#76594B]" />
                      <span>Book Consultation</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}