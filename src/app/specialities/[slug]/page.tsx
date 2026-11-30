import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { SPECIALITIES, DOCTORS } from "@/data/clinicData";
import { ArrowLeft, Calendar, Phone } from "lucide-react";
import { AppointmentForm } from "@/components/booking/AppointmentForm";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SPECIALITIES.map((spec) => ({
    slug: spec.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const spec = SPECIALITIES.find((s) => s.slug === slug);
  if (!spec) return { title: "Speciality Not Found" };

  return {
    title: `${spec.name} | Aurevia Health & Wellness`,
    description: spec.shortDesc,
  };
}

export default async function SpecialityDetailPage({ params }: Props) {
  const { slug } = await params;
  const spec = SPECIALITIES.find((s) => s.slug === slug);

  if (!spec) {
    notFound();
  }

  const leadDoctor = DOCTORS.find((d) => d.id === spec.leadDoctorId) || DOCTORS[0];

  return (
    <div className="bg-[#F5F0E8] min-h-screen">
      {/* Breadcrumb Navigation */}
      <div className="bg-[#EFE8DE] py-4 border-b border-[#E2D7C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/specialities"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#76594B] hover:text-[#B58B70] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Specialities</span>
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="py-16 lg:py-20 border-b border-[#E2D7C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#292C29] leading-tight">
                {spec.name}
              </h1>
              <p className="text-base sm:text-lg text-[#76594B] font-medium">
                {spec.tagline}
              </p>
              <p className="text-base text-[#3F423F] leading-relaxed max-w-2xl">
                {spec.fullDesc}
              </p>

              <div className="pt-2">
                <a
                  href="#book-inquiry"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#B58B70] hover:bg-[#A3785D] text-white text-sm font-semibold shadow-soft transition-colors"
                >
                  <Calendar className="w-4 h-4 text-[#EADCD3]" />
                  <span>Book Consultation for {spec.name}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft-xl bg-[#EFE8DE] border border-[#E2D7C8]/60">
                <Image
                  src={spec.image}
                  alt={spec.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
        {/* Procedures & Common Conditions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Treatments */}
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#292C29] mb-2">
                Clinical Treatments &amp; Procedures
              </h2>
              <p className="text-sm text-[#666A66]">
                Evidence-based protocols delivered by consultant specialists using modern diagnostic technology.
              </p>
            </div>

            <div className="space-y-4">
              {spec.keyTreatments.map((treatment, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E2D7C8] shadow-soft"
                >
                  <h3 className="font-serif text-xl font-bold text-[#292C29] mb-2">
                    {treatment.title}
                  </h3>
                  <p className="text-sm text-[#666A66] leading-relaxed">
                    {treatment.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Department Lead Physician */}
            <div className="bg-[#292C29] text-white rounded-3xl p-8 shadow-soft-xl space-y-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#B58B70]">
                Lead Consultant in Charge
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <div className="relative w-28 h-32 rounded-2xl overflow-hidden bg-[#76594B] shrink-0">
                  <Image
                    src={leadDoctor.image}
                    alt={leadDoctor.name}
                    fill
                    className="object-cover object-top"
                    sizes="120px"
                  />
                </div>

                <div className="space-y-2 text-center sm:text-left flex-grow">
                  <h4 className="font-serif text-2xl font-bold text-white">
                    {leadDoctor.name}
                  </h4>
                  <p className="text-sm text-[#D4C5BD]">
                    {leadDoctor.title} &bull; {leadDoctor.qualifications}
                  </p>
                  <p className="text-sm text-[#D4C5BD]/90 leading-relaxed pt-1">
                    {leadDoctor.bio}
                  </p>

                  <div className="pt-3">
                    <Link
                      href={`/book?doctorId=${leadDoctor.id}&speciality=${spec.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B58B70] hover:bg-[#A3785D] text-white text-xs font-semibold transition-colors"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Consult with {leadDoctor.name.split(" ")[1]}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQs */}
            {spec.faqs && spec.faqs.length > 0 && (
              <div className="space-y-6 pt-4">
                <h3 className="font-serif text-2xl font-bold text-[#292C29]">
                  Frequently Asked Questions
                </h3>

                <div className="space-y-4">
                  {spec.faqs.map((faq, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-2xl p-6 border border-[#E2D7C8] shadow-soft space-y-2"
                    >
                      <h4 className="font-serif text-lg font-semibold text-[#292C29]">
                        {faq.question}
                      </h4>
                      <p className="text-sm text-[#666A66] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Conditions Treated & Assistance */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-7 border border-[#E2D7C8] shadow-soft space-y-4">
              <h3 className="font-serif text-xl font-bold text-[#292C29] pb-2 border-b border-[#E2D7C8]">
                Conditions Treated
              </h3>
              <ul className="space-y-2 text-sm text-[#3F423F]">
                {spec.commonConditions.map((condition, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#B58B70] font-bold">&bull;</span>
                    <span>{condition}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-7 border border-[#E2D7C8] space-y-3 shadow-soft">
              <h4 className="font-serif text-lg font-bold text-[#292C29]">
                Concierge Guidance
              </h4>
              <p className="text-sm text-[#666A66] leading-relaxed">
                If you are unsure which specialist or diagnostic package fits your symptoms, our concierge can assist you.
              </p>
              <div className="pt-2">
                <a
                  href="tel:+442079460912"
                  className="w-full py-3 px-4 rounded-xl bg-[#76594B] hover:bg-[#644A3D] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#EADCD3]" />
                  <span>Call +44 (0) 20 7946 0912</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Booking Form */}
        <div id="book-inquiry" className="pt-8 border-t border-[#E2D7C8]">
          <div className="text-center space-y-2 max-w-xl mx-auto mb-10">
            <h3 className="font-serif text-3xl font-bold text-[#292C29]">
              Schedule with {spec.name}
            </h3>
            <p className="text-sm text-[#666A66]">
              Inquire online with our consultant team. Your preferred department is pre-selected below.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <AppointmentForm 
              initialSpeciality={spec.slug}
              initialDoctorId={spec.leadDoctorId}
            />
          </div>
        </div>
      </div>
    </div>
  );
}