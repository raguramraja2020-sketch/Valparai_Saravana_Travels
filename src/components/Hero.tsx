"use client";

import React from "react";
import Image from "next/image";
import { siteConfig, buildWhatsAppLink } from "@/config/site";
import { MessageCircle, Phone, CalendarCheck, CheckCircle2, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative bg-gradient-to-b from-[#faf8f3] via-[#f5f1e8] to-[#ffffff] text-[#0c2b1e] pt-8 pb-20 lg:pt-12 lg:pb-24 overflow-hidden border-b border-[#e6decb]"
    >
      {/* Subtle warm ambient accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#c5a059]/12 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Clear Business Introduction & Primary CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#c5a059]/50 text-[#18593f] text-xs font-semibold shadow-sm mb-5">
              <MapPin className="w-3.5 h-3.5 text-[#b58d44] shrink-0" />
              <span>SARAVANA TRAVELS · Cab Services All Over Tamil Nadu</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0c2b1e] tracking-tight leading-[1.16] mb-5">
              Your Trusted Travel Partner{" "}
              <span className="text-[#18593f]">Across Tamil Nadu</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-800 max-w-xl leading-relaxed mb-2">
              Explore Tamil Nadu with comfortable rides and reliable travel services from Saravana Travels.
            </p>
            <p className="text-xs sm:text-sm text-gray-600 max-w-xl leading-relaxed mb-6">
              Taxi and cab services across Tamil Nadu, subject to confirmed service availability.
            </p>

            {/* Simple Highlights */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2.5 sm:gap-3.5 mb-8 w-full max-w-lg">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#0c2b1e] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#18593f] shrink-0" />
                <span>All Over Tamil Nadu Coverage</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#0c2b1e] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#18593f] shrink-0" />
                <span>Local &amp; Outstation Cabs</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#0c2b1e] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#18593f] shrink-0" />
                <span>Airport &amp; Station Transfers</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#0c2b1e] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#18593f] shrink-0" />
                <span>Intercity &amp; Sightseeing Trips</span>
              </div>
            </div>

            {/* Required Three Clear Action Buttons: Book Your Trip, Call Now, WhatsApp */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <a
                href="#contact"
                className="flex-1 sm:flex-none whitespace-nowrap inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#d4af64] to-[#c5a059] hover:from-[#dec07e] hover:to-[#cfa961] text-[#0c2b1e] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <CalendarCheck className="w-4 h-4 text-[#0c2b1e]" />
                <span>Book Your Trip</span>
              </a>

              <a
                href={`tel:${siteConfig.phone}`}
                className="flex-1 sm:flex-none whitespace-nowrap inline-flex items-center justify-center gap-2 bg-[#0c2b1e] hover:bg-[#12402d] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-md transition-all"
              >
                <Phone className="w-4 h-4 text-amber-300" />
                <span>Call Now: {siteConfig.phoneDisplay}</span>
              </a>

              <a
                href={buildWhatsAppLink(
                  "Hello Saravana Travels, I would like to enquire about booking a cab in Tamil Nadu."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean, Unobstructed Tamil Nadu Landscape Photograph */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-xl border-2 border-[#c5a059]/45 bg-[#f4efe4] aspect-[4/3] sm:aspect-[16/11]">
              <Image
                src="/images/valparai-misty-hills.webp"
                alt="Scenic green hills and tea estates in Tamil Nadu with Saravana Travels"
                fill
                priority
                loading="eager"
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061810]/80 via-[#061810]/10 to-transparent" />
              <div className="absolute top-3.5 left-3.5">
                <span className="bg-white/95 backdrop-blur-md text-[#0c2b1e] text-[11px] font-bold px-3 py-1 rounded-full border border-[#c5a059]/50 shadow-sm">
                  All Over Tamil Nadu
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <p className="text-xs sm:text-sm font-bold text-white">
                  Local · Outstation · Airport Transfers · Intercity Travel
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
