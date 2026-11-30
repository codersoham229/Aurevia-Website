"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Specialities", href: "/specialities" },
    { name: "Doctors", href: "/doctors" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (path: string) => {
    return pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Clean Minimal Header (No cluttered top bar) */}
      <nav 
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? "bg-[#F5F0E8]/95 backdrop-blur-md shadow-soft border-b border-[#E2D7C8] py-4" 
            : "bg-[#F5F0E8] border-b border-[#E2D7C8]/70 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo - Text Only, Expanded */}
          <Link 
            href="/" 
            className="flex flex-col group focus:outline-none focus:ring-2 focus:ring-[#B58B70] rounded-lg py-0.5 shrink-0"
          >
            <span className="font-serif text-2xl sm:text-[32px] font-bold tracking-tight text-[#292C29] leading-none group-hover:text-[#76594B] transition-colors">
              Aurevia
            </span>
            <span className="text-[10px] sm:text-xs font-sans font-medium tracking-[0.2em] uppercase text-[#76594B] mt-0.5">
              Health &amp; Wellness
            </span>
          </Link>

          {/* Clean Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[15px] font-medium transition-colors hover:text-[#B58B70] ${
                  isActive(link.href)
                    ? "text-[#76594B] font-semibold"
                    : "text-[#292C29]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Single Prominent Desktop CTA */}
          <div className="hidden sm:flex items-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-[#B58B70] hover:bg-[#A3785D] text-white text-sm font-medium shadow-soft hover:shadow-soft-lg transition-all active:scale-[0.98]"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex items-center gap-2 shrink-0 lg:hidden">
            <Link
              href="/book"
              className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-[#B58B70] text-white text-xs font-medium"
            >
              Book
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-lg text-[#292C29] hover:bg-[#EFE8DE] focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Clean Mobile Drawer */}
        {isOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[73px] bg-[#F5F0E8] border-b border-[#E2D7C8] shadow-soft-xl px-6 py-6 animate-in slide-in-from-top-2 duration-150">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-base font-medium text-[#292C29] hover:text-[#B58B70] py-1"
              >
                Home
              </Link>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-base font-medium text-[#292C29] hover:text-[#B58B70] py-1"
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-4 border-t border-[#E2D7C8]">
                <Link
                  href="/book"
                  className="w-full py-3 rounded-xl bg-[#B58B70] hover:bg-[#A3785D] text-white font-medium text-sm text-center flex items-center justify-center gap-2 shadow-soft"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}