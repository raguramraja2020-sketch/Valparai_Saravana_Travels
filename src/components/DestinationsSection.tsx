"use client";

import React, { useState } from "react";
import Image from "next/image";
import { destinationsData } from "@/data/destinations";
import { buildWhatsAppLink } from "@/config/site";
import { MapPin, Clock, Camera, ArrowRight, MessageCircle } from "lucide-react";

export function DestinationsSection() {
  const [selectedPlace, setSelectedPlace] = useState(destinationsData[0]);

  return (
    <section id="destinations" className="py-16 sm:py-24 bg-[#f5f8f5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200">
            <Camera className="w-3.5 h-3.5 text-emerald-700" />
            <span>Valparai Sightseeing Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0c2b1e] tracking-tight mb-4">
            Scenic Places To Visit Around Valparai
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Explore Valparai&apos;s viewpoints, dams, rivers, tea estates, and waterfalls. Tap any spot below to include it in your WhatsApp trip enquiry.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinationsData.map((dest) => {
            const isSelected = selectedPlace.id === dest.id;

            return (
              <div
                key={dest.id}
                onClick={() => setSelectedPlace(dest)}
                className={`group cursor-pointer rounded-3xl overflow-hidden bg-white border transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? "border-emerald-600 shadow-xl ring-2 ring-emerald-500/20"
                    : "border-emerald-100/80 hover:border-emerald-300 shadow-sm hover:shadow-lg"
                }`}
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                    <Image
                      src={dest.image}
                      alt={`${dest.name} in Valparai`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    <div className="absolute top-3 left-3 bg-[#0c2b1e]/90 text-amber-300 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-bold border border-amber-400/30">
                      {dest.tag}
                    </div>

                    <div className="absolute bottom-2.5 left-3 right-3 text-white text-xs font-medium flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                      <span className="truncate">{dest.distanceFromTown}</span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5">
                    <h3 className="text-base font-bold text-[#0c2b1e] mb-2 group-hover:text-emerald-800 transition-colors">
                      {dest.name}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed mb-3">
                      {dest.description}
                    </p>

                    <div className="flex items-center gap-1.5 text-[11px] text-emerald-800 font-medium bg-emerald-50 p-2 rounded-xl border border-emerald-100">
                      <Clock className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span className="truncate">Best time: {dest.bestTime}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <a
                    href={buildWhatsAppLink(
                      `Hello Saravana Travels, I would like to include ${dest.name} in my Valparai sightseeing cab enquiry.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2.5 px-3 rounded-xl bg-emerald-50 group-hover:bg-[#0c2b1e] text-emerald-900 group-hover:text-white transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Enquire About This Spot</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Sightseeing Banner */}
        <div className="mt-12 bg-[#0c2b1e] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-emerald-700/50">
          <div>
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Camera className="w-4 h-4" />
              <span>Custom Sightseeing Stops</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
              Want help planning your Valparai sightseeing route?
            </h3>
            <p className="text-xs sm:text-sm text-emerald-200/85 max-w-2xl leading-relaxed">
              Message us on WhatsApp with your dates and preferred places, and we will help plan a comfortable route.
            </p>
          </div>
          <a
            href={buildWhatsAppLink(
              "Hello Saravana Travels, can you help plan a sightseeing itinerary for our Valparai trip?"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-lg"
          >
            <span>Ask on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
