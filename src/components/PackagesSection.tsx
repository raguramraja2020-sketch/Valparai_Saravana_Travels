"use client";

import React from "react";
import Image from "next/image";
import { tourPackages } from "@/data/packages";
import { buildWhatsAppLink, getPackageWhatsAppMessage } from "@/config/site";
import { useNavigationHistory } from "@/context/NavigationHistoryContext";
import { MapPin, MessageCircle, ArrowRight, Sparkles, Info } from "lucide-react";

type RegionFilter = "all" | "valparai" | "hills" | "kerala";

export function PackagesSection() {
  const { packageFilter, setPackageFilter } = useNavigationHistory();
  const filter: RegionFilter =
    packageFilter === "valparai" || packageFilter === "hills" || packageFilter === "kerala"
      ? packageFilter
      : "all";

  const filteredPackages =
    filter === "all"
      ? tourPackages
      : tourPackages.filter((pkg) => pkg.region === filter);

  return (
    <section id="packages" className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#faf8f3] text-[#18593f] text-xs font-bold uppercase tracking-wider mb-3 border border-[#c5a059]/45 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#b58d44]" />
            <span>Tour Packages</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
            Popular Hill &amp; Intercity Tour Routes
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
            Explore proposed destination routes across Valparai, Tamil Nadu, and Kerala. Tap WhatsApp Booking on any route for schedule options and tariff details.
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#faf5e8] border border-[#e3d2ab] text-gray-800 text-xs">
            <Info className="w-4 h-4 text-[#b58d44] shrink-0" />
            <span>
              Routes listed are proposed tour plans subject to confirmation and vehicle availability with Saravana Travels.
            </span>
          </div>

          {/* Region Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: "all", label: "All Routes" },
              { id: "valparai", label: "Valparai & Pollachi" },
              { id: "hills", label: "Ooty & Kodaikanal" },
              { id: "kerala", label: "Munnar & Kerala" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                suppressHydrationWarning
                onClick={() => setPackageFilter(tab.id as RegionFilter)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  filter === tab.id
                    ? "bg-emerald-700 text-white shadow-md"
                    : "bg-[#faf8f3] text-gray-800 hover:bg-emerald-50 border border-[#e7dfd0]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredPackages.map((pkg) => {
            const waMessage = getPackageWhatsAppMessage(pkg.title);

            return (
              <div
                key={pkg.id}
                className="bg-[#faf8f3] hover:bg-white rounded-3xl overflow-hidden border border-[#e7dfd0] hover:border-[#c5a059] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Card Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                    <Image
                      src={pkg.image}
                      alt={`${pkg.title} tour route by Saravana Travels`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />

                    {pkg.badge && (
                      <div className="absolute top-3.5 left-3.5 bg-white/95 text-gray-900 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1.5 border border-[#c5a059]/45 shadow-sm">
                        <MapPin className="w-3 h-3 text-emerald-700 shrink-0" />
                        <span>{pkg.badge}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6 pb-4">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-800 transition-colors mb-2 leading-snug">
                      {pkg.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {pkg.tagline}
                    </p>
                  </div>
                </div>

                {/* Price on Request & WhatsApp Booking Footer */}
                <div className="px-6 pb-6 pt-3 mt-auto border-t border-[#ece4d3]/80 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Tariff
                    </p>
                    <p className="text-sm font-extrabold text-gray-900">
                      Price on Request
                    </p>
                  </div>

                  <a
                    href={buildWhatsAppLink(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-xs sm:text-sm py-2.5 px-4 rounded-full shadow-md transition-all duration-200 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-white shrink-0" />
                    <span>WhatsApp Booking</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-300 shrink-0" />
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
