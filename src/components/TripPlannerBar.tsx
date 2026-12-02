"use client";

import React, { useState } from "react";
import { siteConfig, buildWhatsAppLink, getCustomEnquiryWhatsAppMessage } from "@/config/site";
import { MapPin, Calendar, Car, ArrowRight, Sparkles, MessageCircle } from "lucide-react";

export function TripPlannerBar() {
  const [tripType, setTripType] = useState("Sightseeing Trip");
  const [pickup, setPickup] = useState("Coimbatore Airport / Station");
  const [car, setCar] = useState("Maruti Suzuki Dzire (Sedan)");
  const [date, setDate] = useState("");

  const waLink = buildWhatsAppLink(
    getCustomEnquiryWhatsAppMessage({
      tripType,
      pickup,
      drop: "Valparai",
      date: date || "To be decided",
      car,
    })
  );

  return (
    <div id="trip-planner" className="w-full max-w-6xl mx-auto px-4 -mt-8 sm:-mt-10 relative z-30">
      <div className="bg-gradient-to-r from-[#0c2b1e] via-[#0f3827] to-[#0c2b1e] border-2 border-amber-400/40 shadow-2xl shadow-emerald-950/75 rounded-3xl p-4 sm:p-6 lg:p-7 text-white">
        {/* Header bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-emerald-700/60">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center p-2 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/30">
              <Sparkles className="w-4 h-4 text-amber-400" />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-wide">
                Quick Trip Enquiry
              </h2>
              <p className="text-xs text-emerald-200/80">
                Select your trip details below to send an instant enquiry on WhatsApp
              </p>
            </div>
          </div>

          <a
            href={`tel:${siteConfig.phone}`}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/80 border border-emerald-500/50 text-[11px] text-emerald-200 font-semibold self-start sm:self-auto hover:text-white transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Call / WhatsApp: {siteConfig.phoneDisplay}</span>
          </a>
        </div>

        {/* Form controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {/* Trip Type */}
          <div className="flex flex-col gap-1.5 bg-[#071d14] p-3 rounded-2xl border border-emerald-800/60 hover:border-amber-400/50 transition-colors">
            <label
              htmlFor="planner-trip-type"
              className="text-[11px] font-semibold text-amber-300/90 uppercase tracking-wider flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>Service Type</span>
            </label>
            <select
              id="planner-trip-type"
              suppressHydrationWarning
              value={tripType}
              onChange={(e) => setTripType(e.target.value)}
              className="bg-transparent text-xs sm:text-sm text-white font-medium focus:outline-none cursor-pointer"
            >
              <option value="Sightseeing Trip" className="bg-[#0c2b1e]">
                Sightseeing Trip
              </option>
              <option value="Local Cab Service" className="bg-[#0c2b1e]">
                Local Cab Service
              </option>
              <option value="Outstation Cab Service" className="bg-[#0c2b1e]">
                Outstation Cab Service
              </option>
              <option value="Airport Pickup & Drop" className="bg-[#0c2b1e]">
                Airport Pickup &amp; Drop
              </option>
              <option value="Family Trip" className="bg-[#0c2b1e]">
                Family Trip
              </option>
              <option value="Custom Travel Plan" className="bg-[#0c2b1e]">
                Custom Travel Plan
              </option>
            </select>
          </div>

          {/* Pickup Point */}
          <div className="flex flex-col gap-1.5 bg-[#071d14] p-3 rounded-2xl border border-emerald-800/60 hover:border-amber-400/50 transition-colors">
            <label
              htmlFor="planner-pickup"
              className="text-[11px] font-semibold text-amber-300/90 uppercase tracking-wider flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>Pickup Location</span>
            </label>
            <select
              id="planner-pickup"
              suppressHydrationWarning
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="bg-transparent text-xs sm:text-sm text-white font-medium focus:outline-none cursor-pointer"
            >
              <option value="Coimbatore Airport / Station" className="bg-[#0c2b1e]">
                Coimbatore Airport / Station
              </option>
              <option value="Pollachi Junction / Town" className="bg-[#0c2b1e]">
                Pollachi Junction / Town
              </option>
              <option value="Valparai Town / Stay" className="bg-[#0c2b1e]">
                Valparai Town / Stay
              </option>
              <option value="Other Location" className="bg-[#0c2b1e]">
                Other Location
              </option>
            </select>
          </div>

          {/* Vehicle Preference */}
          <div className="flex flex-col gap-1.5 bg-[#071d14] p-3 rounded-2xl border border-emerald-800/60 hover:border-amber-400/50 transition-colors">
            <label
              htmlFor="planner-vehicle"
              className="text-[11px] font-semibold text-amber-300/90 uppercase tracking-wider flex items-center gap-1.5"
            >
              <Car className="w-3.5 h-3.5 text-amber-400" />
              <span>Vehicle</span>
            </label>
            <select
              id="planner-vehicle"
              suppressHydrationWarning
              value={car}
              onChange={(e) => setCar(e.target.value)}
              className="bg-transparent text-xs sm:text-sm text-white font-medium focus:outline-none cursor-pointer"
            >
              <option value="Maruti Suzuki Dzire (Sedan)" className="bg-[#0c2b1e]">
                Dzire Sedan (4 Seater)
              </option>
              <option value="Toyota Innova (SUV / MUV)" className="bg-[#0c2b1e]">
                Toyota Innova (6-7 Seater)
              </option>
              <option value="Toyota Innova Crysta (MPV)" className="bg-[#0c2b1e]">
                Innova Crysta (6-7 Seater)
              </option>
              <option value="Force Tempo Traveller" className="bg-[#0c2b1e]">
                Tempo Traveller (Group)
              </option>
            </select>
          </div>

          {/* Travel Date */}
          <div className="flex flex-col gap-1.5 bg-[#071d14] p-3 rounded-2xl border border-emerald-800/60 hover:border-amber-400/50 transition-colors">
            <label
              htmlFor="planner-date"
              className="text-[11px] font-semibold text-amber-300/90 uppercase tracking-wider flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Travel Date</span>
            </label>
            <input
              id="planner-date"
              suppressHydrationWarning
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-transparent text-xs sm:text-sm text-white font-medium focus:outline-none cursor-pointer [color-scheme:dark]"
            />
          </div>

          {/* Direct WhatsApp CTA Button */}
          <div className="flex items-end">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-[54px] rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/60 transition-all hover:scale-[1.02] border border-emerald-300/40"
            >
              <MessageCircle className="w-4 h-4 text-white" />
              <span>WhatsApp Enquiry</span>
              <ArrowRight className="w-4 h-4 text-amber-300" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
