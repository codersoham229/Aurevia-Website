import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { DOCTORS } from "@/data/clinicData";

interface DoctorProfilesProps {
  limit?: number;
  showAllLink?: boolean;
}

export function DoctorProfiles({ limit = 4, showAllLink = true }: DoctorProfilesProps) {
  const displayedDoctors = limit ? DOCTORS.slice(0, limit) : DOCTORS;

  return (
    <section className="py-20 lg:py-28 bg-[#F5F0E8] border-b border-[#E2D7C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#292C29]">
              Our Consultant Specialists
            </h2>
            <p className="text-[#3F423F] text-base sm:text-lg leading-relaxed">
              Distinguished clinical leaders dedicated to unhurried listening, rigorous diagnostics, and collaborative patient care.
            </p>
          </div>

          {showAllLink && (
            <Link
              href="/doctors"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#76594B] hover:text-[#B58B70] transition-colors group shrink-0"
            >
              <span>View All Specialists</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>

        {/* Doctor Grid - 4 Columns Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayedDoctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#E2D7C8] shadow-soft hover:shadow-soft-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Doctor Portrait */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#EFE8DE]">
                  <Image
                    src={doc.image}
                    alt={doc.name}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>

                {/* Doctor Details */}
                <div className="p-6 space-y-2">
                  <div className="text-xs font-semibold text-[#76594B]">
                    {doc.speciality}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#292C29]">
                    {doc.name}
                  </h3>
                  <p className="text-xs text-[#666A66] font-medium">
                    {doc.qualifications}
                  </p>
                  <p className="text-sm text-[#3F423F] leading-relaxed pt-2 line-clamp-3">
                    {doc.bio}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <Link
                  href={`/book?doctorId=${doc.id}&speciality=${doc.specialitySlug}`}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#B58B70] hover:bg-[#A3785D] text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors shadow-soft-sm"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#EADCD3]" />
                  <span>Book Consultation</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}