"use client";

import React from "react";
import Image from "next/image";
import { CLINIC_INFO } from "@/data/clinicData";

export function FloatingWhatsApp() {
  return (
    <a
      href={CLINIC_INFO.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-xl hover:shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group focus:outline-none focus:ring-4 focus:ring-emerald-400/50"
      aria-label="Chat with Aurevia Concierge on WhatsApp"
    >
      {/* Tooltip on Desktop */}
      <span className="hidden md:block absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-xl bg-[#292C29] text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg border border-[#3F423F]">
        Chat with Concierge
      </span>

      {/* WhatsApp Icon Fitted Edge-to-Edge */}
      <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center">
        <Image
          src="/whatsapp.png"
          alt="WhatsApp Concierge"
          width={64}
          height={64}
          className="w-full h-full object-contain rounded-full drop-shadow-sm select-none"
          priority
        />
      </div>
    </a>
  );
}