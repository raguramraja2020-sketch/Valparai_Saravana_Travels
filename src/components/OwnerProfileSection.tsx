"use client";

import React from "react";
import Image from "next/image";
import { siteConfig, buildWhatsAppLink } from "@/config/site";
import { User, Phone, MessageCircle, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/MotionWrapper";

export function OwnerProfileSection() {
  const { owner } = siteConfig;
  const hasPhoto = Boolean(owner.photo);
  const displayName = owner.name.trim() ? owner.name : "Owner — SARAVANA TRAVELS";

  return (
    <section id="owner" className="py-16 sm:py-24 bg-[#f6f9f6] relative border-y border-emerald-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="bg-white rounded-3xl border border-emerald-100 shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Column: Actual Owner Photograph Slot */}
            <div className="lg:col-span-5 bg-[#0c2b1e] p-8 sm:p-10 flex flex-col items-center justify-center text-center h-full">
              {hasPhoto ? (
                <div className="relative w-56 h-64 sm:w-64 sm:h-72 rounded-2xl overflow-hidden border-2 border-amber-400/50 shadow-xl">
                  <Image
                    src={owner.photo}
                    alt={`${displayName} - SARAVANA TRAVELS`}
                    fill
                    sizes="(max-width: 768px) 224px, 256px"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="w-56 h-64 sm:w-64 sm:h-72 rounded-2xl border-2 border-dashed border-amber-400/45 bg-[#081e15] flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-900/70 border border-emerald-700/60 flex items-center justify-center mb-4">
                    <User className="w-8 h-8 text-amber-300" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5">
                    Owner Photograph
                  </p>
                  <p className="text-[11px] text-emerald-100/75 leading-relaxed">
                    Actual photograph of the owner will be placed here once provided.
                  </p>
                </div>
              )}
            </div>

            {/* Right Column: Introduction & Direct Contact */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>Meet the Owner</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0c2b1e] tracking-tight mb-1.5">
                {displayName}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-amber-700 mb-5">
                {owner.role} · {siteConfig.location}
              </p>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                {owner.intro}
              </p>

              <div className="bg-[#f7faf7] border-l-4 border-emerald-700 rounded-r-2xl p-4 mb-7">
                <p className="text-xs sm:text-sm text-gray-700 italic leading-relaxed">
                  &ldquo;{owner.welcomeMessage}&rdquo;
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="inline-flex items-center justify-center gap-2 bg-[#0c2b1e] hover:bg-[#12402d] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Call Owner: {siteConfig.phoneDisplay}</span>
                </a>

                <a
                  href={buildWhatsAppLink(
                    "Hello Saravana Travels, I would like to speak with you regarding a cab booking enquiry."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-white" />
                  <span>WhatsApp Owner</span>
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
