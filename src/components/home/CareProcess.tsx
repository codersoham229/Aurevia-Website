import React from "react";
import { CARE_PROCESS_STEPS } from "@/data/clinicData";

export function CareProcess() {
  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E2D7C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#292C29]">
            A seamless patient journey
          </h2>
          <p className="text-[#3F423F] text-base sm:text-lg leading-relaxed">
            From initial consultation through longitudinal vitality tracking, every phase is orchestrated with clinical precision and attentive care.
          </p>
        </div>

        {/* 4 Steps Flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CARE_PROCESS_STEPS.map((step) => (
            <div
              key={step.step}
              className="bg-[#F5F0E8] rounded-3xl p-8 border border-[#E2D7C8] shadow-soft space-y-4"
            >
              <div className="font-serif text-2xl font-bold text-[#B58B70]">
                {step.step}
              </div>
              <h3 className="font-serif text-xl font-bold text-[#292C29]">
                {step.title}
              </h3>
              <p className="text-sm text-[#666A66] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}