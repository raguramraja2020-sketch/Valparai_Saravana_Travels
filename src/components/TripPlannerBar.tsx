"use client";

import React, { useEffect, useState } from "react";
import { siteConfig, buildWhatsAppLink, getCustomEnquiryWhatsAppMessage } from "@/config/site";
import { fleetVehicles } from "@/data/fleet";
import { MapPin, Calendar, Car, ArrowRight, Sparkles, MessageCircle } from "lucide-react";

const PLANNER_STORAGE_KEY = "saravana_travels_trip_planner_v1";

const DEFAULT_PLANNER = {
  tripType: "Local Cab Service",
  pickup: "Coimbatore Airport / Station",
  car: "Toyota Etios (Sedan)",
  date: "",
};

export function TripPlannerBar() {
  const [planner, setPlanner] = useState(DEFAULT_PLANNER);

  useEffect(() => {
    const restorePlanner = () => {
      try {
        const raw = sessionStorage.getItem(PLANNER_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<typeof DEFAULT_PLANNER>;
          setPlanner((prev) => ({ ...DEFAULT_PLANNER, ...prev, ...parsed }));
        }
      } catch {
        // Ignore invalid storage
      }
    };
    restorePlanner();
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) restorePlanner();
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  const updatePlanner = (patch: Partial<typeof DEFAULT_PLANNER>) => {
    setPlanner((prev) => {
      const next = { ...prev, ...patch };
      try {
        sessionStorage.setItem(PLANNER_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const { tripType, pickup, car, date } = planner;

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
      <div className="bg-white border-2 border-[#c5a059]/45 shadow-xl shadow-[#0c2b1e]/10 rounded-3xl p-4 sm:p-6 lg:p-7 text-[#0c2b1e]">
        {/* Header bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-[#ece4d3]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center p-2 rounded-xl bg-[#faf5e8] text-[#b58d44] border border-[#e3d2ab]">
              <Sparkles className="w-4 h-4 text-[#b58d44]" />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#0c2b1e] tracking-wide">
                Quick Trip Enquiry
              </h2>
              <p className="text-xs text-gray-600">
                Select your trip details for an instant WhatsApp enquiry
              </p>
            </div>
          </div>

          <a
            href={`tel:${siteConfig.phone}`}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#faf8f3] border border-[#e3d9c3] text-[11px] text-[#18593f] font-semibold self-start sm:self-auto hover:border-[#c5a059] transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Call / WhatsApp: {siteConfig.phoneDisplay}</span>
          </a>
        </div>

        {/* Form controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {/* Trip Type */}
          <div className="flex flex-col gap-1.5 bg-[#faf8f3] p-3 rounded-2xl border border-[#e6decb] hover:border-[#c5a059] transition-colors">
            <label
              htmlFor="planner-trip-type"
              className="text-[11px] font-semibold text-[#9a732a] uppercase tracking-wider flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-[#18593f]" />
              <span>Service Type</span>
            </label>
            <select
              id="planner-trip-type"
              suppressHydrationWarning
              value={tripType}
              onChange={(e) => updatePlanner({ tripType: e.target.value })}
              className="bg-transparent text-xs sm:text-sm text-[#0c2b1e] font-medium focus:outline-none cursor-pointer"
            >
              <option value="Local Cab Service" className="bg-white text-[#0c2b1e]">
                Local Cab Service
              </option>
              <option value="Outstation Cab Service" className="bg-white text-[#0c2b1e]">
                Outstation Cab Service
              </option>
              <option value="Airport Pickup & Drop" className="bg-white text-[#0c2b1e]">
                Airport Pickup &amp; Drop
              </option>
              <option value="Intercity Travel" className="bg-white text-[#0c2b1e]">
                Intercity Travel
              </option>
              <option value="Sightseeing Trip" className="bg-white text-[#0c2b1e]">
                Sightseeing Trip
              </option>
              <option value="Family Trip" className="bg-white text-[#0c2b1e]">
                Family Trip
              </option>
            </select>
          </div>

          {/* Pickup Point */}
          <div className="flex flex-col gap-1.5 bg-[#faf8f3] p-3 rounded-2xl border border-[#e6decb] hover:border-[#c5a059] transition-colors">
            <label
              htmlFor="planner-pickup"
              className="text-[11px] font-semibold text-[#9a732a] uppercase tracking-wider flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-[#18593f]" />
              <span>Pickup Location</span>
            </label>
            <select
              id="planner-pickup"
              suppressHydrationWarning
              value={pickup}
              onChange={(e) => updatePlanner({ pickup: e.target.value })}
              className="bg-transparent text-xs sm:text-sm text-[#0c2b1e] font-medium focus:outline-none cursor-pointer"
            >
              <option value="Coimbatore Airport / Station" className="bg-white text-[#0c2b1e]">
                Coimbatore Airport / Station
              </option>
              <option value="Valparai Town / Stay" className="bg-white text-[#0c2b1e]">
                Valparai Town / Stay
              </option>
              <option value="Pollachi Junction / Town" className="bg-white text-[#0c2b1e]">
                Pollachi Junction / Town
              </option>
              <option value="Chennai / Madurai / Trichy" className="bg-white text-[#0c2b1e]">
                Chennai / Madurai / Trichy
              </option>
              <option value="Other Tamil Nadu City" className="bg-white text-[#0c2b1e]">
                Other Tamil Nadu City
              </option>
            </select>
          </div>

          {/* Vehicle Preference */}
          <div className="flex flex-col gap-1.5 bg-[#faf8f3] p-3 rounded-2xl border border-[#e6decb] hover:border-[#c5a059] transition-colors">
            <label
              htmlFor="planner-vehicle"
              className="text-[11px] font-semibold text-[#9a732a] uppercase tracking-wider flex items-center gap-1.5"
            >
              <Car className="w-3.5 h-3.5 text-[#18593f]" />
              <span>Vehicle</span>
            </label>
            <select
              id="planner-vehicle"
              suppressHydrationWarning
              value={car}
              onChange={(e) => updatePlanner({ car: e.target.value })}
              className="bg-transparent text-xs sm:text-sm text-[#0c2b1e] font-medium focus:outline-none cursor-pointer w-full"
            >
              {fleetVehicles.map((vehicle) => {
                const label = `${vehicle.name} (${vehicle.type})`;
                return (
                  <option key={vehicle.id} value={label} className="bg-white text-[#0c2b1e]">
                    {label}
                  </option>
                );
              })}
            </select>
          </div>

          {/* Travel Date */}
          <div className="flex flex-col gap-1.5 bg-[#faf8f3] p-3 rounded-2xl border border-[#e6decb] hover:border-[#c5a059] transition-colors">
            <label
              htmlFor="planner-date"
              className="text-[11px] font-semibold text-[#9a732a] uppercase tracking-wider flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#18593f]" />
              <span>Travel Date</span>
            </label>
            <input
              id="planner-date"
              suppressHydrationWarning
              type="date"
              value={date}
              onChange={(e) => updatePlanner({ date: e.target.value })}
              className="bg-transparent text-xs sm:text-sm text-[#0c2b1e] font-medium focus:outline-none cursor-pointer"
            />
          </div>

          {/* Direct WhatsApp CTA Button */}
          <div className="flex items-end">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-[54px] rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.02]"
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
