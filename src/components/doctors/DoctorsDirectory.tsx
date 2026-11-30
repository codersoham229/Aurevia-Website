"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Search } from "lucide-react";
import { DOCTORS, SPECIALITIES } from "@/data/clinicData";

export function DoctorsDirectory() {
  const [selectedSpeciality, setSelectedSpeciality] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesSpeciality = 
      selectedSpeciality === "all" || doc.specialitySlug === selectedSpeciality;

    const matchesSearch = 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.speciality.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.qualifications.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSpeciality && matchesSearch;
  });

  return (
    <div className="space-y-12">
      {/* Search and Filter Bar */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C8] shadow-soft space-y-6">
        <div className="relative max-w-xl">
          <Search className="w-5 h-5 text-[#8D928D] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by physician name, specialty, or condition..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-[#E2D7C8] bg-[#F5F0E8] text-[#292C29] text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B58B70] transition-all"
          />
        </div>

        {/* Speciality Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E2D7C8]">
          <button
            onClick={() => setSelectedSpeciality("all")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              selectedSpeciality === "all"
                ? "bg-[#B58B70] text-white shadow-soft-sm"
                : "bg-[#F5F0E8] text-[#292C29] hover:bg-[#EFE8DE]"
            }`}
          >
            All Specialities
          </button>
          {SPECIALITIES.map((spec) => (
            <button
              key={spec.slug}
              onClick={() => setSelectedSpeciality(spec.slug)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedSpeciality === spec.slug
                  ? "bg-[#B58B70] text-white shadow-soft-sm"
                  : "bg-[#F5F0E8] text-[#292C29] hover:bg-[#EFE8DE]"
              }`}
            >
              {spec.name}
            </button>
          ))}
        </div>
      </div>

      {/* Doctors Grid */}
      {filteredDoctors.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#E2D7C8] space-y-3">
          <p className="text-base font-semibold text-[#292C29]">
            No physicians found matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedSpeciality("all");
            }}
            className="px-5 py-2.5 rounded-xl bg-[#B58B70] text-white text-xs font-semibold mt-2"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-3xl border border-[#E2D7C8] shadow-soft overflow-hidden flex flex-col justify-between"
            >
              <div className="p-8 space-y-6">
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  {/* Portrait */}
                  <div className="relative w-28 h-36 sm:w-32 sm:h-40 rounded-2xl overflow-hidden bg-[#EFE8DE] shrink-0">
                    <Image
                      src={doc.image}
                      alt={doc.name}
                      fill
                      className="object-cover object-top"
                      sizes="150px"
                    />
                  </div>

                  {/* Header Details */}
                  <div className="space-y-1.5 flex-grow">
                    <span className="text-xs font-semibold text-[#76594B] block">
                      {doc.speciality}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#292C29]">
                      {doc.name}
                    </h3>
                    <p className="text-sm font-medium text-[#666A66]">
                      {doc.title}
                    </p>
                    <p className="text-xs text-[#8D928D]">
                      {doc.qualifications}
                    </p>
                  </div>
                </div>

                {/* Bio & Availability */}
                <div className="space-y-3 pt-2 border-t border-[#E2D7C8]">
                  <p className="text-sm text-[#3F423F] leading-relaxed">
                    {doc.bio}
                  </p>
                  <p className="text-xs text-[#76594B] font-medium">
                    Available: {doc.availability}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="p-8 pt-0">
                <Link
                  href={`/book?doctorId=${doc.id}&speciality=${doc.specialitySlug}`}
                  className="w-full py-3 px-4 rounded-xl bg-[#B58B70] hover:bg-[#A3785D] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Calendar className="w-4 h-4 text-[#EADCD3]" />
                  <span>Consult with {doc.name.split(" ")[1]}</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}