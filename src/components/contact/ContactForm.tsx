"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Please enter your name.";
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = "Please write a message with at least 10 characters.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 900);
  };

  return (
    <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2D7C8] shadow-soft">
      <div className="space-y-1 mb-8">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#292C29]">
          Send a Message
        </h3>
        <p className="text-sm text-[#666A66]">
          Our concierge team will respond within two business hours.
        </p>
      </div>

      {isSubmitted ? (
        <div className="py-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#EADCD3] text-[#76594B] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="font-serif text-2xl font-bold text-[#292C29]">
            Message Received
          </h4>
          <p className="text-sm text-[#666A66] max-w-sm mx-auto">
            Thank you, {formData.name}. Your message has been safely registered in this demonstration showcase.
          </p>
          <button
            onClick={() => {
              setFormData({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" });
              setIsSubmitted(false);
            }}
            className="px-5 py-2.5 rounded-xl bg-[#B58B70] text-white text-xs font-semibold hover:bg-[#A3785D] transition-colors"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-[#292C29] mb-1">
                Your Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="contact-name"
                placeholder="e.g. Charlotte Hayes"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F5F0E8] text-[#292C29] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                  errors.name ? "border-rose-400 focus:ring-rose-200" : "border-[#E2D7C8] focus:ring-[#B58B70]"
                }`}
              />
              {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-[#292C29] mb-1">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                id="contact-email"
                placeholder="e.g. charlotte@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F5F0E8] text-[#292C29] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                  errors.email ? "border-rose-400 focus:ring-rose-200" : "border-[#E2D7C8] focus:ring-[#B58B70]"
                }`}
              />
              {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#292C29] mb-1">
                Telephone (Optional)
              </label>
              <input
                type="tel"
                id="contact-phone"
                placeholder="e.g. +44 20 7946 0912"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-[#E2D7C8] text-sm bg-[#F5F0E8] text-[#292C29] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B58B70] transition-all"
              />
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#292C29] mb-1">
                Topic
              </label>
              <select
                id="contact-subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-[#E2D7C8] text-sm bg-[#F5F0E8] text-[#292C29] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B58B70] transition-all"
              >
                <option value="General Inquiry">General Clinical Inquiry</option>
                <option value="Specialist Consultation">Specialist Consultation</option>
                <option value="Diagnostic Packages">Diagnostic Packages</option>
                <option value="Private Prescriptions">Private Prescriptions</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-semibold text-[#292C29] mb-1">
              Your Message <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={4}
              placeholder="How can our clinical team assist you?"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F5F0E8] text-[#292C29] focus:bg-white focus:outline-none focus:ring-2 transition-all resize-none ${
                errors.message ? "border-rose-400 focus:ring-rose-200" : "border-[#E2D7C8] focus:ring-[#B58B70]"
              }`}
            />
            {errors.message && <p className="text-xs text-rose-500 mt-1">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-6 rounded-xl bg-[#B58B70] hover:bg-[#A3785D] disabled:bg-[#D4C5BD] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-soft transition-all"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#EADCD3]" />
                <span>Sending Message...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 text-[#EADCD3]" />
                <span>Send Message</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}