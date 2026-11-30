import React from "react";
import { Award, Microscope, HeartHandshake } from "lucide-react";

export function WhyChooseUs() {
  const pillars = [
    {
      icon: Award,
      title: "Senior Consultant Faculty",
      desc: "Every appointment is with a board-certified specialist who holds senior hospital appointments and academic affiliations.",
    },
    {
      icon: Microscope,
      title: "Same-Day Diagnostic Clarity",
      desc: "In-house point-of-care laboratory panels, ultrasonography, and digital dermoscopy provide rapid clinical answers during your visit.",
    },
    {
      icon: HeartHandshake,
      title: "Longitudinal Care Continuum",
      desc: "Care continues beyond your consultation with direct concierge support, digital follow-ups, and proactive health tracking.",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E2D7C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#292C29]">
            Why patients trust Aurevia
          </h2>
          <p className="text-[#3F423F] text-base sm:text-lg leading-relaxed">
            By prioritizing clinical depth and patient time, we deliver healthcare characterized by thoroughness, dignity, and calm.
          </p>
        </div>

        {/* 3 Spacious Pillar Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#F5F0E8] rounded-3xl p-8 border border-[#E2D7C8] shadow-soft flex flex-col justify-between space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#EADCD3] border border-[#D4C5BD] flex items-center justify-center text-[#76594B]">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#292C29]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#666A66] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}