import React from "react";
import { MapPin, Phone, MessageCircle, ArrowUpRight, Clock } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";

export function ClinicLocationHours() {
  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Location & Hours */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#292C29]">
                Visiting our Kensington clinic
              </h2>
              <p className="text-[#3F423F] text-base leading-relaxed">
                Conveniently situated on Kensington High Street, Aurevia provides quiet, discreet access with private underground parking and tranquil consultation suites.
              </p>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#76594B] font-serif font-bold text-lg">
                <MapPin className="w-5 h-5 text-[#B58B70]" />
                <span>Sanctuary Address</span>
              </div>
              <p className="text-sm text-[#3F423F] leading-relaxed pl-7">
                The Medical Pavilion, Suite 400<br />
                142 Kensington High Street, London W8 7RL
              </p>
              <div className="pl-7 pt-1">
                <a
                  href={CLINIC_INFO.googleMapsDemoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#76594B] hover:text-[#B58B70] inline-flex items-center gap-1.5 underline"
                >
                  <span>View location on Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="space-y-3 pt-4 border-t border-[#E2D7C8]">
              <div className="flex items-center gap-2 text-[#76594B] font-serif font-bold text-lg">
                <Clock className="w-5 h-5 text-[#B58B70]" />
                <span>Consultation Hours</span>
              </div>
              <div className="space-y-2 text-sm text-[#3F423F] pl-7 max-w-md">
                <div className="flex justify-between py-1 border-b border-[#E2D7C8]/70">
                  <span className="text-[#666A66]">Monday &ndash; Friday</span>
                  <span className="font-medium text-[#292C29]">{CLINIC_INFO.openingHours.weekdays}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E2D7C8]/70">
                  <span className="text-[#666A66]">Saturday</span>
                  <span className="font-medium text-[#292C29]">{CLINIC_INFO.openingHours.saturday}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#666A66]">Sunday</span>
                  <span className="font-medium text-[#292C29]">{CLINIC_INFO.openingHours.sunday}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Arrival & Direct Concierge */}
          <div className="lg:col-span-6 bg-[#F5F0E8] rounded-3xl p-8 sm:p-10 border border-[#E2D7C8] shadow-soft space-y-6">
            <h3 className="font-serif text-2xl font-bold text-[#292C29]">
              Concierge Desk &amp; Inquiries
            </h3>
            <p className="text-sm text-[#666A66] leading-relaxed">
              Our medical concierge team is available 7 days a week to arrange private suite preparations, same-day physician reviews, and transportation coordination.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={CLINIC_INFO.phoneHref}
                className="w-full py-3.5 px-5 rounded-xl bg-[#76594B] hover:bg-[#644A3D] text-white text-sm font-semibold flex items-center justify-center gap-2.5 transition-colors shadow-soft"
              >
                <Phone className="w-4 h-4 text-[#EADCD3]" />
                <span>Call Concierge: {CLINIC_INFO.phone}</span>
              </a>

              <a
                href={CLINIC_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl border border-[#B58B70]/50 bg-white hover:bg-[#FAF4F0] text-[#292C29] text-sm font-semibold flex items-center justify-center gap-2.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#76594B]" />
                <span>Connect via WhatsApp</span>
              </a>
            </div>

            <div className="pt-4 border-t border-[#E2D7C8] text-xs text-[#666A66] space-y-1">
              <p><strong>Transit:</strong> 3 minutes walk from High Street Kensington Station.</p>
              <p><strong>Parking:</strong> Secure private valet parking available in our courtyard.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}