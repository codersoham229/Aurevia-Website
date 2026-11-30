import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";

export function Footer() {
  return (
    <footer className="bg-[#292C29] text-[#F5F0E8] border-t border-[#3F423F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Strictly 3-Column Premium Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {/* Column 1 — Brand (Text Only, Expanded) */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex flex-col group">
              <span className="font-serif text-3xl font-bold tracking-tight text-white leading-none group-hover:text-[#EADCD3] transition-colors">
                Aurevia
              </span>
              <span className="text-[11px] font-sans font-medium tracking-[0.2em] uppercase text-[#B58B70] mt-1">
                Health &amp; Wellness
              </span>
            </Link>

            <p className="text-sm font-medium text-[#B58B70]">
              {CLINIC_INFO.tagline}
            </p>

            <p className="text-sm text-[#D4C5BD] leading-relaxed max-w-sm">
              A private medical sanctuary in Kensington offering unhurried consultations, advanced diagnostics, and dedicated specialist care.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold tracking-wider uppercase text-white font-sans">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D4C5BD]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/specialities" className="hover:text-white transition-colors">Specialities</Link>
              </li>
              <li>
                <Link href="/doctors" className="hover:text-white transition-colors">Medical Team</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">About</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
              </li>
              <li>
                <Link href="/book" className="text-[#B58B70] hover:text-[#EADCD3] font-medium transition-colors">
                  Book Appointment &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold tracking-wider uppercase text-white font-sans">
              Contact &amp; Hours
            </h4>
            <div className="space-y-3 text-sm text-[#D4C5BD]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B58B70] shrink-0 mt-1" />
                <span>The Medical Pavilion, 142 Kensington High St, London W8 7RL</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B58B70] shrink-0" />
                <a href={CLINIC_INFO.phoneHref} className="hover:text-white transition-colors font-medium">
                  {CLINIC_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B58B70] shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white transition-colors">
                  {CLINIC_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5 pt-1 text-xs text-[#A8988E]">
                <Clock className="w-4 h-4 text-[#B58B70] shrink-0 mt-0.5" />
                <span>Mon &ndash; Fri: {CLINIC_INFO.openingHours.weekdays} | Sat &ndash; Sun: {CLINIC_INFO.openingHours.saturday}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="mt-12 pt-8 border-t border-[#3F423F] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8988E]">
          <p>
            &copy; {new Date().getFullYear()} Aurevia Health &amp; Wellness. Showcase demonstration project for Smritora.
          </p>

          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}