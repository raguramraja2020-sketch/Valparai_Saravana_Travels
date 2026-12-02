"use client";

import React, { useState } from "react";
import Image from "next/image";
import { tourPackages } from "@/data/packages";
import { siteConfig, buildWhatsAppLink, getPackageWhatsAppMessage } from "@/config/site";
import { Clock, Users, Check, MessageCircle, Sparkles, Car, Shield, ArrowRight } from "lucide-react";

export function PackagesSection() {
  const [filter, setFilter] = useState<string>("all");

  const filteredPackages = tourPackages.filter((pkg) => {
    if (filter === "all") return true;
    if (filter === "1day") return pkg.id.includes("1-day");
    if (filter === "multiday") return pkg.duration.includes("2") || pkg.duration.includes("3");
    if (filter === "group") return pkg.id.includes("group") || pkg.id.includes("tempo");
    return true;
  });

  return (
    <section id="packages" className="py-16 sm:py-24 bg-[#f5f8f5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Valparai Tour Ideas</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0c2b1e] tracking-tight mb-4">
            Valparai Sightseeing &amp; Tour Plans
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Browse sample 1-day and multi-day Valparai routes. Click &apos;Enquire on WhatsApp&apos; to discuss custom stops, vehicle choice, and tariff directly with us.
          </p>

          {/* Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: "all", label: "All Tour Plans" },
              { id: "1day", label: "1-Day Trips" },
              { id: "multiday", label: "2D & 3D Stays" },
              { id: "group", label: "Group Outings" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                suppressHydrationWarning
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  filter === tab.id
                    ? "bg-[#0c2b1e] text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-emerald-50 border border-emerald-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.map((pkg) => {
            const waMessage = getPackageWhatsAppMessage(pkg.title, pkg.duration);

            return (
              <div
                key={pkg.id}
                className="bg-white rounded-3xl overflow-hidden border border-emerald-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Card Image Banner */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 bg-[#0c2b1e]/90 text-white backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 border border-emerald-500/30">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>{pkg.duration}</span>
                    </div>

                    {pkg.badge && (
                      <div className="absolute top-3.5 right-3.5 bg-amber-400 text-gray-950 font-bold px-3 py-1 rounded-full text-[11px] shadow-md">
                        {pkg.badge}
                      </div>
                    )}

                    <div className="absolute bottom-3 left-3.5 right-3.5 text-white text-xs flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span className="truncate text-emerald-100">{pkg.idealFor}</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <h3 className="text-lg sm:text-xl font-bold text-[#0c2b1e] group-hover:text-emerald-800 transition-colors mb-2">
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                      {pkg.tagline}
                    </p>

                    <div className="space-y-2 mb-5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                        Sightseeing Highlights:
                      </p>
                      {pkg.highlights.slice(0, 4).map((h) => (
                        <div key={h} className="flex items-start gap-2 text-xs text-gray-700">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="leading-tight">{h}</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-[#f2f7f3] rounded-2xl p-3 border border-emerald-100 mb-4">
                      <p className="text-[11px] font-semibold text-emerald-900 flex items-center gap-1.5 mb-1">
                        <Car className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Vehicle Options:</span>
                      </p>
                      <p className="text-xs text-gray-600 truncate">
                        {pkg.vehicleOptions.join(" • ")}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-gray-500">
                      <Shield className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Private cab with driver · Enquire for quote</span>
                    </div>
                  </div>
                </div>

                {/* Direct WhatsApp Action Button */}
                <div className="p-6 pt-0">
                  <a
                    href={buildWhatsAppLink(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    <MessageCircle className="w-4 h-4 text-white" />
                    <span>Enquire on WhatsApp · {siteConfig.phoneDisplay}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center text-xs text-gray-500">
          <p>
            * No online payment required. Confirm exact itinerary, vehicle availability, and tariff directly via WhatsApp or phone ({siteConfig.phoneDisplay}).
          </p>
        </div>
      </div>
    </section>
  );
}
