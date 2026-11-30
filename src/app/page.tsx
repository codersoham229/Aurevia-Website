import React from "react";
import { Hero } from "@/components/home/Hero";
import { IntroSection } from "@/components/home/IntroSection";
import { FeaturedSpecialities } from "@/components/home/FeaturedSpecialities";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { DoctorProfiles } from "@/components/home/DoctorProfiles";
import { CareProcess } from "@/components/home/CareProcess";
import { Testimonials } from "@/components/home/Testimonials";
import { ClinicLocationHours } from "@/components/home/ClinicLocationHours";
import { AppointmentForm } from "@/components/booking/AppointmentForm";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F5F0E8]">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Introduction to the Clinic & Facilities */}
      <IntroSection />

      {/* 3. Clinical Specialities */}
      <FeaturedSpecialities />

      {/* 4. Why Patients Trust Aurevia */}
      <WhyChooseUs />

      {/* 5. Medical Specialists */}
      <DoctorProfiles limit={4} showAllLink={true} />

      {/* 6. Patient Journey */}
      <CareProcess />

      {/* 7. Patient Reflections */}
      <Testimonials />

      {/* 8. Dedicated Consultation Scheduling */}
      <section className="py-20 lg:py-28 bg-[#F5F0E8] border-b border-[#E2D7C8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#292C29]">
              Schedule a Consultation
            </h2>
            <p className="text-[#3F423F] text-base max-w-xl mx-auto leading-relaxed">
              Complete the inquiry form below to reserve an appointment with our consultant team.
            </p>
          </div>

          <AppointmentForm />
        </div>
      </section>

      {/* 9. Clinic Location, Hours & Arrival */}
      <ClinicLocationHours />
    </div>
  );
}