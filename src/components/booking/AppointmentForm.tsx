"use client";

import React, { useState } from "react";
import { 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Download,
  RotateCcw
} from "lucide-react";
import { SPECIALITIES, DOCTORS } from "@/data/clinicData";

interface AppointmentFormProps {
  initialSpeciality?: string;
  initialDoctorId?: string;
  className?: string;
}

export function AppointmentForm({ 
  initialSpeciality, 
  initialDoctorId,
  className = "" 
}: AppointmentFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    speciality: initialSpeciality || "",
    doctorId: initialDoctorId || "",
    preferredDate: "",
    preferredTimeSlot: "10:00 AM",
    visitType: "new",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingReference, setBookingReference] = useState("");

  const timeSlots = [
    "08:30 AM",
    "10:00 AM",
    "11:30 AM",
    "02:00 PM",
    "03:30 PM",
    "05:00 PM",
    "06:30 PM",
  ];

  const filteredDoctors = formData.speciality
    ? DOCTORS.filter((doc) => doc.specialitySlug === formData.speciality)
    : DOCTORS;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 3) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim() || !/^[0-9+() -]{7,20}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid contact phone number.";
    }

    if (!formData.speciality) {
      newErrors.speciality = "Please select a medical speciality.";
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate = "Please choose a preferred consultation date.";
    } else {
      const selectedDate = new Date(formData.preferredDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.preferredDate = "Consultation date cannot be in the past.";
      }
    }

    if (!formData.preferredTimeSlot) {
      newErrors.preferredTimeSlot = "Please choose a preferred time slot.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const randomRef = `AUR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      setBookingReference(randomRef);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 900);
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      speciality: initialSpeciality || "",
      doctorId: initialDoctorId || "",
      preferredDate: "",
      preferredTimeSlot: "10:00 AM",
      visitType: "new",
      message: "",
    });
    setErrors({});
    setIsSubmitted(false);
    setBookingReference("");
  };

  const handleDownloadCalendar = () => {
    const selectedSpec = SPECIALITIES.find((s) => s.slug === formData.speciality)?.name || "Consultation";
    const selectedDoc = DOCTORS.find((d) => d.id === formData.doctorId)?.name || "Aurevia Specialist";
    
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Aurevia Health//Appointment Inquiry//EN",
      "BEGIN:VEVENT",
      `SUMMARY:Aurevia Clinic Consultation (${selectedSpec})`,
      `DESCRIPTION:Inquiry Reference: ${bookingReference}. Consultation with ${selectedDoc}.`,
      `LOCATION:The Medical Pavilion, Suite 400, 142 Kensington High St, London W8 7RL`,
      `STATUS:CONFIRMED`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `aurevia-consultation-${bookingReference}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDateString = tomorrow.toISOString().split("T")[0];

  return (
    <div className={`bg-white rounded-3xl shadow-soft-xl border border-[#E2D7C8] p-8 sm:p-12 ${className}`}>
      {/* Clean Form Header */}
      <div className="space-y-2 mb-8 text-center sm:text-left">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#292C29]">
          Request an Appointment
        </h3>
        <p className="text-sm text-[#666A66] leading-relaxed max-w-xl">
          Select your speciality, preferred physician, and preferred timing. Our medical concierge will confirm your private suite.
        </p>
      </div>

      {isSubmitted ? (
        /* Confirmation Screen */
        <div className="py-6 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#EADCD3] text-[#76594B] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#76594B]">
              Inquiry Registered &bull; Reference {bookingReference}
            </div>
            <h4 className="font-serif text-2xl font-bold text-[#292C29]">
              Thank you, {formData.fullName.split(" ")[0]}
            </h4>
            <p className="text-sm text-[#666A66] max-w-md mx-auto">
              Your consultation request has been received. Our clinical concierge will contact you within two business hours to finalize your itinerary.
            </p>
          </div>

          {/* Summary Box */}
          <div className="bg-[#F5F0E8] rounded-2xl p-6 max-w-lg mx-auto text-left text-sm space-y-3 border border-[#E2D7C8]">
            <div className="flex justify-between border-b border-[#E2D7C8] pb-2">
              <span className="text-[#666A66]">Speciality</span>
              <span className="font-semibold text-[#292C29]">
                {SPECIALITIES.find((s) => s.slug === formData.speciality)?.name || formData.speciality}
              </span>
            </div>
            <div className="flex justify-between border-b border-[#E2D7C8] pb-2">
              <span className="text-[#666A66]">Preferred Date &amp; Time</span>
              <span className="font-semibold text-[#292C29]">
                {formData.preferredDate} at {formData.preferredTimeSlot}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#666A66]">Contact Telephone</span>
              <span className="font-semibold text-[#292C29]">{formData.phone}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={handleDownloadCalendar}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#B58B70] hover:bg-[#A3785D] text-white text-xs font-medium transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Save Calendar (.ics)</span>
            </button>
            <button
              onClick={handleReset}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl border border-[#B58B70]/40 hover:bg-[#F5F0E8] text-[#76594B] text-xs font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Submit Another Request</span>
            </button>
          </div>
        </div>
      ) : (
        /* Active Form */
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Consultation Type Selector */}
          <div>
            <label className="block text-xs font-semibold text-[#292C29] mb-2">
              Consultation Type
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: "new", label: "New Patient" },
                { id: "followup", label: "Follow-Up" },
                { id: "second_opinion", label: "Second Opinion" },
              ].map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, visitType: type.id })}
                  className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-all ${
                    formData.visitType === type.id
                      ? "bg-[#B58B70] text-white border-[#B58B70] shadow-soft-sm"
                      : "bg-[#F5F0E8] text-[#292C29] border-[#E2D7C8] hover:bg-[#EFE8DE]"
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Speciality & Physician Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="speciality" className="block text-xs font-semibold text-[#292C29] mb-1.5">
                Medical Speciality <span className="text-rose-500">*</span>
              </label>
              <select
                id="speciality"
                value={formData.speciality}
                onChange={(e) => setFormData({ ...formData, speciality: e.target.value, doctorId: "" })}
                className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F5F0E8] text-[#292C29] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                  errors.speciality 
                    ? "border-rose-400 focus:ring-rose-200" 
                    : "border-[#E2D7C8] focus:ring-[#B58B70]"
                }`}
              >
                <option value="">Select Speciality...</option>
                {SPECIALITIES.map((spec) => (
                  <option key={spec.slug} value={spec.slug}>
                    {spec.name}
                  </option>
                ))}
              </select>
              {errors.speciality && (
                <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.speciality}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="doctorId" className="block text-xs font-semibold text-[#292C29] mb-1.5">
                Preferred Physician (Optional)
              </label>
              <select
                id="doctorId"
                value={formData.doctorId}
                onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-[#E2D7C8] text-sm bg-[#F5F0E8] text-[#292C29] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B58B70] transition-all"
              >
                <option value="">Any Available Senior Specialist</option>
                {filteredDoctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name} — {doc.speciality}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date & Time Slot Picker */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="preferredDate" className="block text-xs font-semibold text-[#292C29] mb-1.5">
                Preferred Date <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                id="preferredDate"
                min={minDateString}
                value={formData.preferredDate}
                onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F5F0E8] text-[#292C29] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                  errors.preferredDate 
                    ? "border-rose-400 focus:ring-rose-200" 
                    : "border-[#E2D7C8] focus:ring-[#B58B70]"
                }`}
              />
              {errors.preferredDate && (
                <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.preferredDate}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#292C29] mb-1.5">
                Preferred Time Slot <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setFormData({ ...formData, preferredTimeSlot: slot })}
                    className={`py-2 px-1 text-center text-xs rounded-lg border transition-all ${
                      formData.preferredTimeSlot === slot
                        ? "bg-[#76594B] text-white font-medium border-[#76594B] shadow-soft-sm"
                        : "bg-[#F5F0E8] text-[#292C29] border-[#E2D7C8] hover:bg-[#EFE8DE]"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Patient Details */}
          <div className="pt-2 border-t border-[#E2D7C8] space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-xs font-semibold text-[#292C29] mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  placeholder="e.g. Eleanor Vance"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-[#F5F0E8] text-[#292C29] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                    errors.fullName ? "border-rose-400 focus:ring-rose-200" : "border-[#E2D7C8] focus:ring-[#B58B70]"
                  }`}
                />
                {errors.fullName && <p className="text-xs text-rose-500 mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-[#292C29] mb-1">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="e.g. eleanor@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-[#F5F0E8] text-[#292C29] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                    errors.email ? "border-rose-400 focus:ring-rose-200" : "border-[#E2D7C8] focus:ring-[#B58B70]"
                  }`}
                />
                {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-semibold text-[#292C29] mb-1">
                  Telephone <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="e.g. +44 7911 123456"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-[#F5F0E8] text-[#292C29] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                    errors.phone ? "border-rose-400 focus:ring-rose-200" : "border-[#E2D7C8] focus:ring-[#B58B70]"
                  }`}
                />
                {errors.phone && <p className="text-xs text-rose-500 mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-semibold text-[#292C29] mb-1">
                Medical Notes or Reason for Visit (Optional)
              </label>
              <textarea
                id="message"
                rows={3}
                placeholder="Briefly describe your symptoms or goals for your physician..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E2D7C8] text-sm bg-[#F5F0E8] text-[#292C29] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B58B70] transition-all resize-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-xl bg-[#B58B70] hover:bg-[#A3785D] disabled:bg-[#D4C5BD] text-white font-medium text-sm shadow-soft transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#EADCD3]" />
                  <span>Processing Consultation Request...</span>
                </>
              ) : (
                <>
                  <CalendarIcon className="w-4 h-4 text-[#EADCD3]" />
                  <span>Submit Appointment Inquiry</span>
                </>
              )}
            </button>
            <p className="text-xs text-[#8D928D] text-center mt-2.5">
              * Demonstration booking form for concept showcase.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}