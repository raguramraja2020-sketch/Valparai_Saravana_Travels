"use client";

import React from "react";
import Image from "next/image";
import { siteConfig, buildWhatsAppLink } from "@/config/site";
import { MessageCircle, Phone, ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#faf8f3] pt-3 pb-16 sm:pt-5 sm:pb-20 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Full-bleed Destination Hero Canvas inspired by Columbus Travel & Mahesh Travels */}
        <div className="relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl border border-[#e2d8be] min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] flex flex-col justify-between">
          {/* Background Destination Landscape */}
          <Image
            src="/images/valparai-clouds-tea.webp"
            alt="Misty Valparai hills, lakes, and emerald tea gardens with Saravana Travels Valparai"
            fill
            priority
            loading="eager"
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center"
          />

          {/* Airy upper mist wash + rich bottom contrast scrim for crisp legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#fbfaf6]/92 via-[#fbfaf6]/45 via-45% to-[#0b1f17]/82 pointer-events-none" />

          {/* Hero Inner Layout */}
          <div className="relative z-10 flex flex-col justify-between h-full min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] p-5 sm:p-10 lg:p-14">
            {/* Upper Zone: Location Tag & Prominent Editorial Headline */}
            <div className="max-w-4xl pt-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#d6c297]/70 text-gray-800 text-[11px] sm:text-xs font-semibold shadow-sm mb-5 sm:mb-7">
                <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>Valparai · Chauffeur-Driven Cab &amp; Travel Services</span>
              </div>

              {/* Wide-spaced Columbus-style Brand Display */}
              <p className="text-[11px] sm:text-xs md:text-sm font-bold uppercase tracking-[0.22em] sm:tracking-[0.32em] text-emerald-900 mb-3">
                SARAVANA TRAVELS VALPARAI
              </p>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-gray-900 tracking-tight leading-[1.08] max-w-2xl">
                Explore More.{" "}
                <span className="text-emerald-800">Travel Comfortably.</span>
              </h1>
            </div>

            {/* Lower Balanced Zone: Action Buttons + Editorial Intro Card */}
            <div className="mt-12 lg:mt-auto pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
              {/* Primary Action Controls */}
              <div className="lg:col-span-6 flex flex-col items-start gap-4">
                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                  <a
                    href="#contact"
                    className="flex-1 sm:flex-none whitespace-nowrap inline-flex items-center justify-center gap-2 bg-white hover:bg-[#faf6ec] text-gray-900 font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-lg border border-white/80 transition-all hover:scale-[1.02]"
                  >
                    <span>Plan Your Trip</span>
                    <ArrowUpRight className="w-4 h-4 text-emerald-700 shrink-0" />
                  </a>

                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="flex-1 sm:flex-none whitespace-nowrap inline-flex items-center justify-center gap-2 bg-gray-900/90 hover:bg-gray-900 backdrop-blur-md text-white font-bold text-xs sm:text-sm px-5 sm:px-6 py-3.5 rounded-full shadow-lg border border-white/20 transition-all"
                  >
                    <Phone className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>Call Now: {siteConfig.phoneDisplay}</span>
                  </a>

                  <a
                    href={buildWhatsAppLink(
                      "Hello Saravana Travels Valparai, I would like to enquire about booking a cab."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-lg border border-emerald-400/30 transition-all hover:scale-[1.02]"
                  >
                    <MessageCircle className="w-4 h-4 text-white shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                {/* Minimal Trust Indicators */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] sm:text-xs font-medium text-white/95">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    Valparai Sightseeing &amp; Ghats
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    Outstation &amp; Airport Transfers
                  </span>
                </div>
              </div>

              {/* Right Column: Clean Editorial Introduction */}
              <div className="lg:col-span-6">
                <div className="bg-white/90 backdrop-blur-md border border-white/80 rounded-3xl p-5 sm:p-6 shadow-xl">
                  <p className="text-sm sm:text-base font-medium text-gray-800 leading-relaxed">
                    Your trusted travel partner in Valparai for comfortable journeys, sightseeing and outstation trips.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
