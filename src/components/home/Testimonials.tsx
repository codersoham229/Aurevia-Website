import React from "react";
import { TESTIMONIALS } from "@/data/clinicData";

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-[#F5F0E8] border-b border-[#E2D7C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#292C29]">
            Patient reflections
          </h2>
          <p className="text-[#3F423F] text-base sm:text-lg leading-relaxed">
            Thoughts from patients on our clinical attentiveness, diagnostic clarity, and serene clinic environment.
          </p>
        </div>

        {/* Testimonials 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-8 border border-[#E2D7C8] shadow-soft flex flex-col justify-between space-y-6"
            >
              <p className="text-sm sm:text-base text-[#3F423F] leading-relaxed italic">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="pt-4 border-t border-[#E2D7C8]">
                <div className="font-serif font-bold text-[#292C29] text-base">
                  {item.patientName}
                </div>
                <div className="text-xs text-[#666A66] mt-0.5">
                  {item.treatment} &bull; {item.doctorName}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tasteful demo footnote */}
        <div className="mt-12 text-center text-xs text-[#8D928D]">
          * Illustrative patient narratives presented for demonstration purposes.
        </div>
      </div>
    </section>
  );
}