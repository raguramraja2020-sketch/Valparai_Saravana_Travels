"use client";

import React from "react";
import Image from "next/image";
import { siteConfig, buildWhatsAppLink } from "@/config/site";
import { Shield, CheckCircle, ArrowRight, MessageCircle, Phone } from "lucide-react";
import { FadeIn } from "@/components/MotionWrapper";

export function AboutSection() {
  const pillars = [
    {
      title: "Customer Convenience",
      desc: "Quick cab enquiry over phone or WhatsApp with flexible pickup points.",
    },
    {
      title: "Comfortable Journeys",
      desc: "Clean, chauffeur-driven vehicles suited for families and groups.",
    },
    {
      title: "All Over Tamil Nadu",
      desc: "Local, outstation, airport transfer, and intercity cab support.",
    },
    {
      title: "Friendly Support",
      desc: "Speak directly with us whenever you need help planning your travel.",
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#faf8f3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Real Valparai Photograph */}
          <FadeIn className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[4/3] sm:aspect-[16/11]">
                <Image
                  src="/images/valparai-tea-rows.webp"
                  alt="Green tea plantations along the hills of Valparai, Tamil Nadu"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs uppercase tracking-wider text-amber-300 font-semibold mb-1">
                    Valparai &amp; All Over Tamil Nadu
                  </p>
                  <p className="text-sm sm:text-base font-bold">
                    Smooth Journeys With SARAVANA TRAVELS
                  </p>
                </div>
              </div>
              <div className="absolute -top-5 -left-5 w-28 h-28 bg-[#ede4ce] rounded-3xl -z-10" />
            </div>
          </FadeIn>

          {/* Right Column: Simple, Welcoming English */}
          <FadeIn delay={0.08} className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#18593f] text-xs font-bold uppercase tracking-wider self-start mb-4 border border-[#c5a059]/45">
              <Shield className="w-3.5 h-3.5 text-[#b58d44]" />
              <span>About Us</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0c2b1e] tracking-tight leading-tight mb-5">
              Welcome to SARAVANA TRAVELS
            </h2>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
              At <strong>SARAVANA TRAVELS</strong>, we provide cab services, car rentals with driver, and travel support across Valparai and <strong>all over Tamil Nadu</strong>.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
              From local rides and family sightseeing to airport transfers and intercity trips, our focus is punctual service and comfortable travel.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {pillars.map((item) => (
                <div
                  key={item.title}
                  className="bg-white p-4 rounded-2xl border border-[#e7dfd0] shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <CheckCircle className="w-4 h-4 text-[#18593f] shrink-0" />
                    <h3 className="text-xs sm:text-sm font-bold text-[#0c2b1e]">{item.title}</h3>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed pl-6">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={buildWhatsAppLink(
                  "Hello Saravana Travels, I would like to know more about your cab services."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#0c2b1e] hover:bg-[#12402d] text-white px-6 py-3 rounded-full text-xs sm:text-sm font-bold shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Enquiry</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              </a>

              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-emerald-900 bg-emerald-100/80 hover:bg-emerald-200/80 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-700" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
