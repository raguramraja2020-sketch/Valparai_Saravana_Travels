"use client";

import React from "react";
import { Clock, ShieldCheck, HeartHandshake, PhoneCall } from "lucide-react";
import { FadeIn } from "@/components/MotionWrapper";

const reasons = [
  {
    icon: Clock,
    title: "Easy Booking",
    description:
      "Quick trip quotes by phone or WhatsApp with flexible pickup times from Valparai and nearby hubs.",
  },
  {
    icon: ShieldCheck,
    title: "Comfortable Cars",
    description:
      "Clean, well-maintained vehicles suited for families, elders, and group journeys.",
  },
  {
    icon: HeartHandshake,
    title: "Dependable Service",
    description:
      "Punctual pickups and clear trip details shared upfront for local and intercity trips.",
  },
  {
    icon: PhoneCall,
    title: "Direct Support",
    description:
      "Call or WhatsApp +91 94424 10020 anytime for prompt help with vehicles and routes.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="py-16 sm:py-24 bg-[#f7f4ec] text-[#0c2b1e] relative overflow-hidden border-y border-[#e7dfd0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-[#18593f] text-xs font-bold uppercase tracking-wider mb-3 border border-[#c5a059]/45 shadow-sm">
            <span>Why Choose Us</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0c2b1e] tracking-tight mb-4">
            A Simple, Dependable Way to Travel Across Tamil Nadu
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Safe, punctual cab travel with clear communication from pickup to drop.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, index) => {
            const Icon = item.icon;
            return (
              <FadeIn
                key={item.title}
                delay={index * 0.06}
                className="bg-white rounded-3xl p-6 border border-[#e7dfd0] hover:border-[#c5a059] shadow-sm transition-colors"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#faf5e8] border border-[#e3d2ab] text-[#18593f] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#0c2b1e] mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
