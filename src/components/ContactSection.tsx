"use client";

import React, { useState } from "react";
import { siteConfig, buildWhatsAppLink, getCustomEnquiryWhatsAppMessage } from "@/config/site";
import { Phone, MessageCircle, MapPin, Send, Info, AlertCircle } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";

interface FormErrors {
  name?: string;
  phone?: string;
  pickup?: string;
  destination?: string;
  date?: string;
  passengers?: string;
}

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    pickup: "",
    destination: "",
    date: "",
    passengers: "",
    notes: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [whatsappOpened, setWhatsappOpened] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = "Please enter your name (at least 2 characters).";
    }

    const digitsOnly = formData.phone.replace(/[^0-9]/g, "");
    if (!digitsOnly || digitsOnly.length < 10 || digitsOnly.length > 13) {
      newErrors.phone = "Please enter a valid 10-digit mobile number.";
    }

    if (!formData.pickup.trim()) {
      newErrors.pickup = "Please enter your pickup location.";
    }

    if (!formData.destination.trim()) {
      newErrors.destination = "Please enter your destination.";
    }

    if (!formData.date) {
      newErrors.date = "Please choose your travel date.";
    }

    const paxCount = Number(formData.passengers);
    if (!formData.passengers.trim() || Number.isNaN(paxCount) || paxCount < 1 || paxCount > 50) {
      newErrors.passengers = "Please enter a valid number of passengers (1–50).";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = getCustomEnquiryWhatsAppMessage({
      tripType: "Cab Enquiry",
      pickup: formData.pickup.trim(),
      drop: formData.destination.trim(),
      date: formData.date,
      passengers: `${formData.passengers.trim()} person(s)`,
      notes: `Customer Name: ${formData.name.trim()} | Mobile: ${formData.phone.trim()}${
        formData.notes.trim() ? ` | Requirements: ${formData.notes.trim()}` : ""
      }`,
    });

    setWhatsappOpened(true);
    const waUrl = buildWhatsAppLink(message);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-200">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
                <span>Contact &amp; Enquiry</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0c2b1e] tracking-tight mb-4">
                Book or Enquire With SARAVANA TRAVELS
              </h2>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-8">
                Contact us directly by phone or WhatsApp, or fill out the enquiry form to send your trip details in one tap.
              </p>

              {/* Contact Channels */}
              <div className="space-y-4 mb-8">
                {/* Call Now */}
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#0c2b1e] text-white border border-emerald-800 hover:bg-[#12402d] transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      Call Now
                    </p>
                    <p className="text-lg font-extrabold text-white">
                      {siteConfig.phoneDisplay}
                    </p>
                    <p className="text-xs text-emerald-200/85">Tap to open your phone dialer</p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={buildWhatsAppLink("Hello Saravana Travels, I would like to enquire about booking a cab.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                      WhatsApp Enquiry
                    </p>
                    <p className="text-base font-bold text-[#0c2b1e]">
                      {siteConfig.whatsappDisplay}
                    </p>
                    <p className="text-xs text-emerald-700">Message directly for quotes &amp; availability</p>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-pink-50 to-rose-50 hover:from-pink-100 hover:to-rose-100 border border-pink-200 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <InstagramIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-pink-700">
                      Instagram
                    </p>
                    <p className="text-base font-bold text-[#0c2b1e]">
                      {siteConfig.instagramHandle}
                    </p>
                    <p className="text-xs text-pink-700">Follow our updates &amp; travel photos</p>
                  </div>
                </a>
              </div>

              {/* Location Info */}
              <div className="p-4 rounded-2xl bg-[#f7faf7] border border-emerald-100">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-[#0c2b1e] mb-0.5">Service Location</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{siteConfig.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Travel Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#f9fbf9] p-6 sm:p-8 rounded-3xl border border-emerald-100 shadow-lg">
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-[#0c2b1e] mb-1">
                  Travel Enquiry Form
                </h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Fill in your trip details below. Submitting prepares your enquiry message in WhatsApp so you can send it directly to us.
                </p>
              </div>

              <form noValidate onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Customer Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="contact-name"
                      suppressHydrationWarning
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm text-gray-900 outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="contact-phone"
                      suppressHydrationWarning
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm text-gray-900 outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Pickup Location */}
                  <div>
                    <label
                      htmlFor="contact-pickup"
                      className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5"
                    >
                      Pickup Location *
                    </label>
                    <input
                      id="contact-pickup"
                      suppressHydrationWarning
                      type="text"
                      required
                      placeholder="e.g. Coimbatore Airport / Pollachi"
                      value={formData.pickup}
                      onChange={(e) => {
                        setFormData({ ...formData, pickup: e.target.value });
                        if (errors.pickup) setErrors({ ...errors, pickup: undefined });
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm text-gray-900 outline-none"
                    />
                    {errors.pickup && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.pickup}</span>
                      </p>
                    )}
                  </div>

                  {/* Destination */}
                  <div>
                    <label
                      htmlFor="contact-destination"
                      className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5"
                    >
                      Destination *
                    </label>
                    <input
                      id="contact-destination"
                      suppressHydrationWarning
                      type="text"
                      required
                      placeholder="e.g. Valparai Sightseeing / Resort"
                      value={formData.destination}
                      onChange={(e) => {
                        setFormData({ ...formData, destination: e.target.value });
                        if (errors.destination) setErrors({ ...errors, destination: undefined });
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm text-gray-900 outline-none"
                    />
                    {errors.destination && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.destination}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Travel Date */}
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5"
                    >
                      Travel Date *
                    </label>
                    <input
                      id="contact-date"
                      suppressHydrationWarning
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => {
                        setFormData({ ...formData, date: e.target.value });
                        if (errors.date) setErrors({ ...errors, date: undefined });
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm text-gray-900 outline-none cursor-pointer"
                    />
                    {errors.date && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.date}</span>
                      </p>
                    )}
                  </div>

                  {/* Number of Passengers */}
                  <div>
                    <label
                      htmlFor="contact-passengers"
                      className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5"
                    >
                      Number of Passengers *
                    </label>
                    <input
                      id="contact-passengers"
                      suppressHydrationWarning
                      type="number"
                      min={1}
                      max={50}
                      required
                      placeholder="e.g. 4"
                      value={formData.passengers}
                      onChange={(e) => {
                        setFormData({ ...formData, passengers: e.target.value });
                        if (errors.passengers) setErrors({ ...errors, passengers: undefined });
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm text-gray-900 outline-none"
                    />
                    {errors.passengers && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.passengers}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Additional Requirements */}
                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5"
                  >
                    Additional Requirements (Optional)
                  </label>
                  <textarea
                    id="contact-notes"
                    suppressHydrationWarning
                    rows={3}
                    placeholder="e.g. Preferred vehicle type, return date, pickup time, or sightseeing stops..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm text-gray-900 outline-none resize-none"
                  />
                </div>

                {/* Submit to WhatsApp */}
                <button
                  type="submit"
                  suppressHydrationWarning
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4 text-amber-300" />
                  <span>Send Enquiry on WhatsApp</span>
                </button>

                {whatsappOpened && (
                  <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs flex items-start gap-2">
                    <Info className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>
                      Your enquiry message has been prepared in WhatsApp for{" "}
                      <strong>{siteConfig.phoneDisplay}</strong>. Please press Send in WhatsApp so our team can reply with availability and quote (this form does not auto-confirm a booking).
                    </span>
                  </div>
                )}

                <p className="text-[11px] text-gray-500 text-center">
                  Need immediate assistance? Call{" "}
                  <a href={`tel:${siteConfig.phone}`} className="font-semibold text-emerald-800 underline">
                    {siteConfig.phoneDisplay}
                  </a>{" "}
                  directly.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
