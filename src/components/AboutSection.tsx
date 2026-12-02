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
      desc: "Quick cab enquiry over phone or WhatsApp with flexible pickup points and timings.",
    },
    {
      title: "Comfortable Journeys",
      desc: "Clean, chauffeur-driven vehicles well suited for families, elders, and group travel.",
    },
    {
      title: "Reliable Travel Service",
      desc: "Punctual pickups and clear trip details discussed upfront before you start.",
    },
    {
      title: "Friendly Customer Support",
      desc: "Speak directly with us whenever you need help planning your Valparai travel.",
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#f8faf8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Real Valparai Photograph */}
          <FadeIn className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[4/3] sm:aspect-[16/11]">
                <Image
                  src="/images/valparai-tea-rows.webp"
                  alt="Green tea plantations along the hills of Valparai"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs uppercase tracking-wider text-amber-300 font-semibold mb-1">
                    Valparai, Western Ghats
                  </p>
                  <p className="text-sm sm:text-base font-bold">
                    Peaceful Hill Journeys With SARAVANA TRAVELS
                  </p>
                </div>
              </div>
              <div className="absolute -top-5 -left-5 w-28 h-28 bg-emerald-100 rounded-3xl -z-10" />
            </div>
          </FadeIn>

          {/* Right Column: Simple, Welcoming English */}
          <FadeIn delay={0.08} className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 text-emerald-900 text-xs font-bold uppercase tracking-wider self-start mb-4 border border-emerald-200">
              <Shield className="w-3.5 h-3.5 text-emerald-700" />
              <span>About Us</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0c2b1e] tracking-tight leading-tight mb-5">
              Welcome to SARAVANA TRAVELS
            </h2>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
              At <strong>SARAVANA TRAVELS</strong>, we offer cab services, car rentals with driver, and travel assistance for guests visiting Valparai and surrounding routes. Our goal is to make your trip simple, smooth, and stress-free from the moment you enquire.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
              Whether you are traveling with family, planning sightseeing around Valparai, or need a pickup and drop cab, we focus on attentive service and a pleasant travel experience.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {pillars.map((item) => (
                <div
                  key={item.title}
                  className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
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
