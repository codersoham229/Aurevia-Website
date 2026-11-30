import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SPECIALITIES } from "@/data/clinicData";

export function FeaturedSpecialities() {
  return (
    <section className="py-20 lg:py-28 bg-[#F5F0E8] border-b border-[#E2D7C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#292C29]">
              Our Clinical Specialities
            </h2>
            <p className="text-[#3F423F] text-base sm:text-lg leading-relaxed">
              Every department is helmed by distinguished consultant physicians, equipped with modern diagnostic facilities for thorough, coordinated care.
            </p>
          </div>

          <Link
            href="/specialities"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#76594B] hover:text-[#B58B70] transition-colors group shrink-0"
          >
            <span>View All Specialities</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 6 Clean Speciality Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SPECIALITIES.map((spec) => (
            <Link
              key={spec.slug}
              href={`/specialities/${spec.slug}`}
              className="bg-white rounded-3xl overflow-hidden border border-[#E2D7C8] shadow-soft hover:shadow-soft-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
            >
              {/* Image Container with Consistent Ratio */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#EFE8DE]">
                <Image
                  src={spec.image}
                  alt={spec.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* Card Body: Title, One Short Sentence, Subtle Link */}
              <div className="p-7 space-y-3 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-[#292C29] group-hover:text-[#76594B] transition-colors">
                    {spec.name}
                  </h3>
                  <p className="text-sm text-[#666A66] leading-relaxed">
                    {spec.shortDesc}
                  </p>
                </div>

                <div className="pt-4 flex items-center text-sm font-medium text-[#B58B70] group-hover:text-[#76594B] transition-colors">
                  <span>Explore department</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}