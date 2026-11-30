import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Clock, Calendar, Check, Phone } from "lucide-react";
import { SERVICE_PACKAGES, CLINIC_INFO } from "@/data/clinicData";

export const metadata: Metadata = {
  title: "Healthcare Services & Packages | Aurevia Health & Wellness",
  description: "Structured diagnostic health assessments, longevity roadmaps, digital mole mapping, and executive wellness packages at Aurevia.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#F5F0E8] min-h-screen">
      {/* Header Banner */}
      <section className="py-16 lg:py-24 border-b border-[#E2D7C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#292C29]">
            Services &amp; Health Packages
          </h1>
          <p className="text-[#3F423F] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Transparently structured diagnostic assessments designed to provide deep physiological clarity and actionable wellness strategies.
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {SERVICE_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white rounded-3xl p-8 border border-[#E2D7C8] shadow-soft flex flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-[#76594B] uppercase tracking-wider block">
                      {pkg.tag}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#292C29]">
                      {pkg.title}
                    </h3>
                  </div>

                  {/* Price & Duration */}
                  <div className="p-4 rounded-2xl bg-[#F5F0E8] border border-[#E2D7C8] flex items-center justify-between">
                    <div>
                      <span className="text-xs text-[#666A66] block">Consultation Fee</span>
                      <span className="font-serif text-2xl font-bold text-[#292C29]">
                        {pkg.price}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-[#666A66] block">Duration</span>
                      <span className="text-xs font-semibold text-[#292C29] flex items-center gap-1 justify-end">
                        <Clock className="w-3.5 h-3.5 text-[#B58B70]" />
                        {pkg.duration}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#666A66] leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 pt-2 border-t border-[#E2D7C8]">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#76594B] block">
                      Includes:
                    </span>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#3F423F]">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#B58B70] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-4 border-t border-[#E2D7C8]">
                  <Link
                    href={`/book?message=Inquiry%20regarding%20${encodeURIComponent(pkg.title)}`}
                    className="w-full py-3 px-4 rounded-xl bg-[#B58B70] hover:bg-[#A3785D] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-soft"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Inquire About Package</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Concierge Consultation Strip */}
          <div className="mt-16 bg-white rounded-3xl p-8 sm:p-12 border border-[#E2D7C8] shadow-soft flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left max-w-xl">
              <h3 className="font-serif text-2xl font-bold text-[#292C29]">
                Custom Corporate &amp; Family Assessments
              </h3>
              <p className="text-sm text-[#666A66] leading-relaxed">
                We formulate bespoke healthcare partnerships and executive health screens for private family offices and corporate leadership.
              </p>
            </div>

            <a
              href={CLINIC_INFO.phoneHref}
              className="px-6 py-3.5 rounded-xl bg-[#76594B] text-white text-sm font-semibold hover:bg-[#644A3D] transition-colors inline-flex items-center gap-2 shadow-soft shrink-0"
            >
              <Phone className="w-4 h-4 text-[#EADCD3]" />
              <span>Contact Medical Concierge</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}