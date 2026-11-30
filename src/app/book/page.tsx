import React from "react";
import { Metadata } from "next";
import { AppointmentForm } from "@/components/booking/AppointmentForm";
import { Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";

export const metadata: Metadata = {
  title: "Book an Appointment | Aurevia Health & Wellness",
  description: "Schedule a consultation with our consultant specialists at Aurevia Health & Wellness in Kensington, London.",
};

interface BookPageProps {
  searchParams: Promise<{
    speciality?: string;
    doctorId?: string;
  }>;
}

export default async function BookPage({ searchParams }: BookPageProps) {
  const resolvedParams = await searchParams;

  return (
    <div className="bg-[#F5F0E8] min-h-screen py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#292C29]">
            Book an Appointment
          </h1>
          <p className="text-[#3F423F] text-base sm:text-lg leading-relaxed">
            Select your speciality, preferred physician, and preferred timing. Our medical concierge will confirm your private suite.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Booking Form Column */}
          <div className="lg:col-span-8">
            <AppointmentForm 
              initialSpeciality={resolvedParams?.speciality}
              initialDoctorId={resolvedParams?.doctorId}
            />
          </div>

          {/* Right Sidebar: Key Arrival Guidance */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-[#E2D7C8] shadow-soft space-y-5">
              <h3 className="font-serif text-xl font-bold text-[#292C29] pb-2 border-b border-[#E2D7C8]">
                What to Expect
              </h3>

              <div className="space-y-4 text-sm text-[#666A66]">
                <div className="space-y-1">
                  <span className="font-semibold text-[#292C29] block">Direct-to-Suite Privacy</span>
                  <p>Step directly from private valet parking into your dedicated suite. No waiting rooms.</p>
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-[#292C29] block">45-Minute Consultations</span>
                  <p>Every consultation is unhurried, providing ample time for history taking and examination.</p>
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-[#292C29] block">On-Site Diagnostics</span>
                  <p>Phlebotomy, ultrasonography, and rapid pathology panels are conducted during your visit.</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-[#E2D7C8] space-y-3 text-sm shadow-soft">
              <h4 className="font-serif text-lg font-bold text-[#292C29]">
                Telephone Concierge
              </h4>
              <p className="text-[#666A66] leading-relaxed">
                Prefer to arrange your visit by phone? Our concierge desk is available 7 days a week.
              </p>
              <div className="pt-2">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="w-full py-3 px-4 rounded-xl bg-[#76594B] hover:bg-[#644A3D] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-soft"
                >
                  <Phone className="w-3.5 h-3.5 text-[#EADCD3]" />
                  <span>Call {CLINIC_INFO.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}