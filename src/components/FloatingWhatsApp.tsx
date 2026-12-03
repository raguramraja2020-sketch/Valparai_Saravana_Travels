"use client";

import React from "react";
import { siteConfig, buildWhatsAppLink } from "@/config/site";
import { MessageCircle, Phone } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <>
      {/* Desktop Floating WhatsApp Action Button (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-3">
        <a
          href={buildWhatsAppLink("Hello Saravana Travels, I would like to enquire about booking a cab.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp Saravana Travels on ${siteConfig.phoneDisplay}`}
          className="flex items-center gap-2.5 bg-white hover:bg-[#faf8f3] text-gray-900 text-xs font-bold pl-4 pr-2 py-2 rounded-full shadow-2xl border border-[#c5a059]/60 transition-transform hover:scale-105"
        >
          <span>WhatsApp: {siteConfig.phoneDisplay}</span>
          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-500 text-white shadow-md">
            <MessageCircle className="w-5 h-5" />
          </span>
        </a>
      </div>

      {/* Mobile Bottom Fixed Quick-Contact Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-lg border-t border-[#e7dfd0] p-2.5 px-3 shadow-2xl">
        <div className="flex items-center gap-2.5">
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#faf6ec] text-gray-900 font-bold text-xs border border-[#d8c49a] active:scale-95 transition-transform"
          >
            <Phone className="w-4 h-4 text-emerald-700" />
            <span>Call Now</span>
          </a>

          <a
            href={buildWhatsAppLink("Hello Saravana Travels, I would like to enquire about booking a cab.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-[1.4] flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-bold text-xs shadow-md active:scale-95 transition-transform"
          >
            <MessageCircle className="w-4 h-4 text-white" />
            <span>WhatsApp Now</span>
          </a>
        </div>
      </div>
    </>
  );
}
