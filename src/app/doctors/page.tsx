import React from "react";
import { Metadata } from "next";
import { DoctorsDirectory } from "@/components/doctors/DoctorsDirectory";

export const metadata: Metadata = {
  title: "Consultant Medical Team | Aurevia Health & Wellness",
  description: "Meet Aurevia's team of board-certified consultants across general medicine, dermatology, dentistry, paediatrics, women's health, and longevity.",
};

export default function DoctorsPage() {
  return (
    <div className="bg-[#F5F0E8] min-h-screen">
      {/* Header Banner */}
      <section className="py-16 lg:py-24 border-b border-[#E2D7C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#292C29]">
            Our Consultant Specialists
          </h1>
          <p className="text-[#3F423F] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Distinguished leaders in their respective fields, united by a dedication to thorough clinical evaluation and unhurried patient care.
          </p>
        </div>
      </section>

      {/* Directory Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DoctorsDirectory />
        </div>
      </section>
    </div>
  );
}