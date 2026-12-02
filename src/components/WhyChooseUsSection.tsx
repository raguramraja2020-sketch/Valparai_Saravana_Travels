"use client";

import React from "react";
import { Clock, ShieldCheck, HeartHandshake, PhoneCall } from "lucide-react";
import { FadeIn } from "@/components/MotionWrapper";

const reasons = [
  {
    icon: Clock,
    title: "Customer Convenience",
    description:
      "Simple booking enquiry by phone or WhatsApp with flexible pickup locations and timing tailored to your travel plan.",
  },
  {
    icon: ShieldCheck,
    title: "Comfortable Journeys",
    description:
      "Well-kept, chauffeur-driven cabs so families, elders, and small or large groups can enjoy the hill drive at ease.",
  },
  {
    icon: HeartHandshake,
    title: "Reliable Travel Service",
    description:
      "Dependable local and outstation cab support with clear trip details discussed upfront before your journey begins.",
  },
  {
    icon: PhoneCall,
    title: "Friendly Customer Support",
    description:
      "Speak directly with us on +91 94424 10020 or WhatsApp anytime for prompt help with routes, vehicles, and quotes.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="py-16 sm:py-24 bg-[#081e15] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-900/70 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3 border border-amber-400/30">
            <span>Why Choose Us</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
            A Simple, Dependable Way To Travel in Valparai
          </h2>
          <p className="text-sm sm:text-base text-emerald-100/80 leading-relaxed">
            Every trip with SARAVANA TRAVELS is focused on your comfort, clear communication, and peace of mind.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, index) => {
            const Icon = item.icon;
            return (
              <FadeIn
                key={item.title}
                delay={index * 0.06}
                className="bg-[#0c2b1e] rounded-3xl p-6 border border-emerald-800/70 hover:border-amber-400/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-2xl bg-amber-400/15 border border-amber-400/30 text-amber-300 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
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
