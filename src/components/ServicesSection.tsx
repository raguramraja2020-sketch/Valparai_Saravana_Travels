"use client";

import React from "react";
import Image from "next/image";
import { servicesData } from "@/data/services";
import { buildWhatsAppLink, getServiceWhatsAppMessage } from "@/config/site";
import { Compass, Plane, Navigation, Trees, MapPin, ShieldCheck, Check, MessageCircle, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/MotionWrapper";

export function ServicesSection() {
  const getIcon = (name: string) => {
    switch (name) {
      case "Compass":
        return <Compass className="w-5 h-5 text-emerald-400" />;
      case "Plane":
        return <Plane className="w-5 h-5 text-amber-400" />;
      case "Navigation":
        return <Navigation className="w-5 h-5 text-emerald-400" />;
      case "Trees":
        return <Trees className="w-5 h-5 text-emerald-400" />;
      case "MapPin":
        return <MapPin className="w-5 h-5 text-amber-400" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="services" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200">
            <span>Our Travel Services</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0c2b1e] tracking-tight mb-4">
            Cab &amp; Travel Services in Valparai
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Explore our cab service categories below. Exact availability, routes, and trip quotes are confirmed directly when you enquire.
          </p>
        </FadeIn>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {servicesData.map((service, index) => {
            const waMessage = getServiceWhatsAppMessage(service.title);

            return (
              <FadeIn
                key={service.id}
                delay={index * 0.04}
                className="group bg-[#f9fbf9] hover:bg-white rounded-3xl overflow-hidden border border-emerald-100 hover:border-emerald-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Service Photograph */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-emerald-950/10">
                    <Image
                      src={service.image}
                      alt={`${service.title} by Saravana Travels Valparai`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                    <div className="absolute top-3.5 left-3.5 w-10 h-10 rounded-xl bg-[#0c2b1e]/90 backdrop-blur-md flex items-center justify-center border border-amber-400/30 shadow-md">
                      {getIcon(service.iconName)}
                    </div>

                    <span className="absolute top-3.5 right-3.5 text-[11px] font-semibold text-white bg-[#0c2b1e]/85 backdrop-blur-md px-3 py-1 rounded-full border border-emerald-500/30">
                      {service.tag}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <h3 className="text-lg sm:text-xl font-bold text-[#0c2b1e] mb-2 group-hover:text-emerald-800 transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                      {service.description}
                    </p>

                    <div className="space-y-1.5 mb-2">
                      {service.highlights.map((pt) => (
                        <div key={pt} className="flex items-center gap-2 text-xs text-gray-700">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Enquiry Button */}
                <div className="p-6 pt-0">
                  <a
                    href={buildWhatsAppLink(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-emerald-50 hover:bg-[#0c2b1e] text-emerald-900 hover:text-white font-semibold text-xs sm:text-sm transition-colors duration-200 border border-emerald-200/70"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span>Enquire on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Custom Travel Enquiry Banner */}
        <FadeIn className="mt-12 bg-gradient-to-r from-[#0c2b1e] to-[#12402d] rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-amber-400/30">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1.5">
              Need a Custom Pickup or Multi-Day Travel Plan?
            </h3>
            <p className="text-xs sm:text-sm text-emerald-200/85 max-w-2xl">
              Share your pickup point, destination, and travel dates directly on WhatsApp to check vehicle availability.
            </p>
          </div>
          <a
            href={buildWhatsAppLink(
              "Hello Saravana Travels, I have a custom travel enquiry. Please let me know availability."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-gray-950 font-bold px-6 py-3 rounded-full text-xs sm:text-sm shadow-md transition-transform hover:scale-105"
          >
            <MessageCircle className="w-4 h-4 text-gray-950" />
            <span>Plan on WhatsApp</span>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
