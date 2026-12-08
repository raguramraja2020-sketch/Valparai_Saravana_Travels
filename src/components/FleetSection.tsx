"use client";

import React from "react";
import Image from "next/image";
import { fleetVehicles } from "@/data/fleet";
import { siteConfig, buildWhatsAppLink, getCarBookingWhatsAppMessage } from "@/config/site";
import { useNavigationHistory } from "@/context/NavigationHistoryContext";
import { Users, CheckCircle, MessageCircle, ArrowRight, Phone, Info } from "lucide-react";
import { FadeIn } from "@/components/MotionWrapper";

type CategoryFilter = "All Cars" | "Hatchback" | "Sedan" | "SUV / MUV" | "Luxury Cars" | "Traveller";

const filterOptions: CategoryFilter[] = [
  "All Cars",
  "Hatchback",
  "Sedan",
  "SUV / MUV",
  "Luxury Cars",
  "Traveller",
];

export function FleetSection() {
  const { fleetFilter, setFleetFilter } = useNavigationHistory();
  const selectedCategory = filterOptions.includes(fleetFilter as CategoryFilter)
    ? (fleetFilter as CategoryFilter)
    : "All Cars";

  const filteredVehicles =
    selectedCategory === "All Cars"
      ? fleetVehicles
      : fleetVehicles.filter((car) => car.type === selectedCategory);

  return (
    <section id="fleet" className="py-16 sm:py-24 bg-[#faf8f3] relative border-t border-[#ece4d3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-[#18593f] text-xs font-bold uppercase tracking-wider mb-3 border border-[#c5a059]/45 shadow-sm">
            <span>Our Vehicles</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
            Vehicle Categories &amp; Fleet Options
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
            Browse Hatchback, Sedan, SUV / MUV, Luxury Cars, and Traveller options. Contact Saravana Travels to confirm vehicle availability and seating.
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#faf5e8] border border-[#e3d2ab] text-gray-800 text-xs">
            <Info className="w-4 h-4 text-[#b58d44] shrink-0" />
            <span>
              Vehicle images shown are representative model photos for category reference. Exact vehicle availability is confirmed directly on enquiry.
            </span>
          </div>

          {/* Vehicle Category Filters */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {filterOptions.map((category) => (
              <button
                key={category}
                type="button"
                suppressHydrationWarning
                onClick={() => setFleetFilter(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  selectedCategory === category
                    ? "bg-emerald-700 text-white shadow-md"
                    : "bg-white text-gray-800 hover:bg-emerald-50 border border-[#e3d9c3]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredVehicles.map((car) => {
            const seatingLabel = car.capacity || "Confirm seating on enquiry";
            const waMessage = getCarBookingWhatsAppMessage(car.name, car.capacity || car.type);

            return (
              <div
                key={car.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#e7dfd0] hover:border-[#c5a059] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Real Bright-Colored Automotive Photograph */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 border-b border-gray-100">
                    <Image
                      src={car.image}
                      alt={
                        car.isRepresentativePhoto
                          ? `${car.name} (${car.type}) representative vehicle photograph`
                          : `${car.name} (${car.type}) photograph`
                      }
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Vehicle Category Badge */}
                    <div className="absolute top-3.5 left-3.5 bg-[#0c2b1e]/90 text-amber-300 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold border border-amber-400/40 shadow-sm">
                      {car.type}
                    </div>

                    {/* Seating Badge */}
                    <div className="absolute top-3.5 right-3.5 bg-white/95 text-gray-900 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold border border-gray-200 shadow-sm flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{car.capacity || "Enquire for Seating"}</span>
                    </div>

                    {car.isRepresentativePhoto && (
                      <div className="absolute bottom-3 left-3.5 bg-black/70 text-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[10px] font-medium">
                        Representative Model Photo
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#0c2b1e] mb-2">{car.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 mb-4 leading-relaxed">
                      {car.subtitle}
                    </p>

                    <div className="bg-[#f7faf7] p-2.5 rounded-xl border border-emerald-100 flex items-center gap-2 mb-4">
                      <Users className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="text-xs font-semibold text-gray-800 truncate">
                        Seating: {seatingLabel}
                      </span>
                    </div>

                    <div className="space-y-1.5 mb-2">
                      {car.features.map((feat) => (
                        <div key={feat} className="flex items-center gap-2 text-xs text-gray-700">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-6 pt-0 flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={buildWhatsAppLink(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-2xl shadow-md transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-amber-300" />
                    <span>Enquire on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="inline-flex items-center justify-center gap-1.5 bg-[#0c2b1e] hover:bg-[#12402d] text-white font-semibold text-xs py-3 px-4 rounded-2xl transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-400" />
                    <span>Call</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
