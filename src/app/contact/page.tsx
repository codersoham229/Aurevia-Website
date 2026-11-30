import React from "react";
import { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle, ArrowUpRight } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Hours | Aurevia Health & Wellness",
  description: "Connect with Aurevia's medical concierge. Direct telephone, WhatsApp, consultation hours, transit directions, and clinic inquiries.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F5F0E8] min-h-screen">
      {/* Header Banner */}
      <section className="py-16 lg:py-24 border-b border-[#E2D7C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#292C29]">
            Contact &amp; Clinical Hours
          </h1>
          <p className="text-[#3F423F] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Our medical concierge desk is on hand 7 days a week to assist with specialist appointments, second opinions, and general inquiries.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Direct Access Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#292C29]">
                  Concierge Desk
                </h2>
                <p className="text-sm text-[#666A66] leading-relaxed">
                  Reach our clinical coordinators directly for scheduling assistance or confidential questions.
                </p>
              </div>

              {/* Direct Channels */}
              <div className="space-y-4">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="p-5 rounded-2xl bg-white border border-[#E2D7C8] shadow-soft flex items-center justify-between hover:bg-[#FAF4F0] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#76594B] text-white flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#EADCD3]" />
                    </div>
                    <div>
                      <div className="text-xs text-[#666A66]">Telephone</div>
                      <div className="text-base font-bold text-[#292C29]">{CLINIC_INFO.phone}</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#76594B]">Call</span>
                </a>

                <a
                  href={CLINIC_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-2xl bg-white border border-[#E2D7C8] shadow-soft flex items-center justify-between hover:bg-[#FAF4F0] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#76594B] text-white flex items-center justify-center shrink-0">
                      <MessageCircle className="w-4 h-4 text-[#EADCD3]" />
                    </div>
                    <div>
                      <div className="text-xs text-[#666A66]">Instant Messaging</div>
                      <div className="text-base font-bold text-[#292C29]">WhatsApp Concierge</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#76594B]">Chat</span>
                </a>

                <div className="p-5 rounded-2xl bg-white border border-[#E2D7C8] shadow-soft flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#76594B] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#EADCD3]" />
                  </div>
                  <div>
                    <div className="text-xs text-[#666A66]">Confidential Email</div>
                    <a href={`mailto:${CLINIC_INFO.email}`} className="text-base font-bold text-[#292C29] hover:underline">
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Address & Hours */}
              <div className="space-y-4 pt-4 border-t border-[#E2D7C8]">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#292C29]">
                    <MapPin className="w-4 h-4 text-[#B58B70]" />
                    <span>Clinic Address</span>
                  </div>
                  <p className="text-sm text-[#3F423F] leading-relaxed pl-6">
                    {CLINIC_INFO.fullAddress}
                  </p>
                  <div className="pl-6 pt-1">
                    <a
                      href={CLINIC_INFO.googleMapsDemoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#76594B] hover:text-[#B58B70] underline inline-flex items-center gap-1"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#292C29]">
                    <Clock className="w-4 h-4 text-[#B58B70]" />
                    <span>Consultation Hours</span>
                  </div>
                  <div className="text-xs text-[#666A66] pl-6 space-y-1">
                    <p>Monday &ndash; Friday: {CLINIC_INFO.openingHours.weekdays}</p>
                    <p>Saturday: {CLINIC_INFO.openingHours.saturday}</p>
                    <p>Sunday: {CLINIC_INFO.openingHours.sunday}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}