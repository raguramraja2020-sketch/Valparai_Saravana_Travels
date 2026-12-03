"use client";

import React from "react";
import Image from "next/image";
import { destinationsData } from "@/data/destinations";
import { buildWhatsAppLink } from "@/config/site";
import { Camera, MapPin, MessageCircle } from "lucide-react";

export function DestinationsSection() {
  return (
    <section id="destinations" className="py-16 sm:py-24 bg-[#faf8f3] relative overflow-hidden border-y border-[#ece4d3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-[#18593f] text-xs font-bold uppercase tracking-wider mb-3 border border-[#c5a059]/45 shadow-sm">
            <Camera className="w-3.5 h-3.5 text-[#b58d44]" />
            <span>Destinations</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
            Scenic Sightseeing Gallery
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Popular sightseeing spots around Valparai and nearby hill circuits.
          </p>
        </div>

        {/* Clean Image Gallery with Short Location Names */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinationsData.map((dest) => (
            <div
              key={dest.id}
              className="group rounded-3xl overflow-hidden bg-white border border-[#e7dfd0] hover:border-[#c5a059] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                <Image
                  src={dest.image}
                  alt={`${dest.name} sightseeing destination`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <h3 className="text-sm sm:text-base font-bold leading-snug">
                    {dest.name}
                  </h3>
                  <p className="text-[11px] text-amber-200 flex items-center gap-1 mt-0.5 truncate">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{dest.distanceFromTown}</span>
                  </p>
                </div>
              </div>

              <div className="p-3.5 flex items-center justify-between gap-2 bg-white">
                <span className="text-[11px] font-semibold text-gray-600 truncate">
                  {dest.tag}
                </span>
                <a
                  href={buildWhatsAppLink(
                    `Hello Saravana Travels! I would like to include ${dest.name} in my sightseeing enquiry.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-900 px-2.5 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Enquire</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Clean Warm Sightseeing Enquiry Banner */}
        <div className="mt-12 bg-gradient-to-r from-[#faf6eb] to-[#f2ead6] text-gray-900 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-[#c5a059]/45 shadow-md">
          <div>
            <div className="inline-flex items-center gap-2 text-[#9a732a] text-xs font-bold uppercase tracking-wider mb-1.5">
              <Camera className="w-4 h-4" />
              <span>Custom Sightseeing Stops</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1">
              Want to combine multiple sightseeing places?
            </h3>
            <p className="text-xs sm:text-sm text-gray-700 max-w-2xl leading-relaxed">
              Share your preferred places and date on WhatsApp and we will suggest a comfortable cab plan.
            </p>
          </div>
          <a
            href={buildWhatsAppLink(
              "Hello Saravana Travels! Can you help plan a sightseeing itinerary for our trip?"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition-transform hover:scale-105"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Plan Route on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
