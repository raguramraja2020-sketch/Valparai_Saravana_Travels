"use client";

import React from "react";
import Image from "next/image";
import { siteConfig, buildWhatsAppLink } from "@/config/site";
import { MessageCircle, Phone, CalendarCheck, CheckCircle2, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative bg-gradient-to-b from-[#061810] via-[#092218] to-[#0c2b1e] text-white pt-8 pb-20 lg:pt-12 lg:pb-24 overflow-hidden border-b border-emerald-900/60"
    >
      {/* Subtle ambient glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Clear Business Introduction & Primary CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/90 border border-amber-400/40 text-amber-300 text-xs font-semibold shadow-md mb-5">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>SARAVANA TRAVELS · Valparai Cab Services &amp; Car Rentals</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.18] mb-5">
              Comfortable &amp; Reliable{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-emerald-100 to-amber-300 bg-clip-text text-transparent">
                Valparai Cab Services
              </span>{" "}
              With Driver
            </h1>

            <p className="text-sm sm:text-base text-emerald-100/90 max-w-xl leading-relaxed mb-6">
              Planning a family trip, sightseeing tour, or pickup and drop in Valparai?{" "}
              <strong className="text-white">SARAVANA TRAVELS</strong> provides clean, chauffeur-driven cars for local, outstation, and hill-station travel with friendly support.
            </p>

            {/* Simple Highlights */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2.5 sm:gap-3.5 mb-8 w-full max-w-lg">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-100/95">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Car Rentals with Driver</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-100/95">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Local &amp; Outstation Trips</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-100/95">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Valparai Sightseeing Tours</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-100/95">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Direct Owner Support</span>
              </div>
            </div>

            {/* Required Three Clear Action Buttons: Book Your Trip, Call Now, WhatsApp Enquiry */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <a
                href="#contact"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-gray-950 font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-lg transition-all hover:scale-[1.02]"
              >
                <CalendarCheck className="w-4 h-4 text-gray-950" />
                <span>Book Your Trip</span>
              </a>

              <a
                href={`tel:${siteConfig.phone}`}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#0c2b1e] hover:bg-[#12402d] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full border border-emerald-500/50 transition-all"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Now: {siteConfig.phoneDisplay}</span>
              </a>

              <a
                href={buildWhatsAppLink(
                  "Hello Saravana Travels, I would like to enquire about booking a cab in Valparai."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-lg border border-emerald-300/40 transition-all hover:scale-[1.02]"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean, Unobstructed Valparai Landscape Photograph */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border-2 border-emerald-500/30 bg-[#082218] aspect-[4/3] sm:aspect-[16/11]">
              <Image
                src="/images/valparai-misty-hills.webp"
                alt="Misty green tea plantations and hill roads in Valparai, Tamil Nadu"
                fill
                priority
                loading="eager"
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061810]/85 via-[#061810]/15 to-transparent" />
              <div className="absolute top-3.5 left-3.5">
                <span className="bg-[#061810]/90 backdrop-blur-md text-amber-300 text-[11px] font-bold px-3 py-1 rounded-full border border-amber-400/40">
                  Valparai, Tamil Nadu
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <p className="text-xs sm:text-sm font-bold text-white">
                  Scenic Tea Estates · Hairpin Ghat Roads · Peaceful Sightseeing
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
