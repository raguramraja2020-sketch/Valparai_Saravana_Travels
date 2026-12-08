"use client";

import React from "react";
import Image from "next/image";

export function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#faf8f3] pt-3 pb-16 sm:pt-5 sm:pb-20 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Full-bleed Destination Hero Canvas inspired by Columbus Travel & Mahesh Travels */}
        <div className="relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl border border-[#e2d8be] min-h-[480px] sm:min-h-[560px] lg:min-h-[620px] flex flex-col justify-start">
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

          {/* Airy upper mist wash preserving clear emerald tea gardens below */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#fbfaf6]/92 via-[#fbfaf6]/35 via-45% to-transparent pointer-events-none" />

          {/* Hero Inner Layout */}
          <div className="relative z-10 p-5 sm:p-10 lg:p-14">
            <div className="max-w-4xl pt-2">
              {/* Wide-spaced Columbus-style Brand Display */}
              <p className="text-[11px] sm:text-xs md:text-sm font-bold uppercase tracking-[0.22em] sm:tracking-[0.32em] text-emerald-900 mb-3">
                SARAVANA TRAVELS VALPARAI
              </p>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-gray-900 tracking-tight leading-[1.08] max-w-2xl">
                Explore More.{" "}
                <span className="text-emerald-800">Travel Comfortably.</span>
              </h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
