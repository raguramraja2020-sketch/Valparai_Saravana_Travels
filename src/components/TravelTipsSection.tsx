"use client";

import React, { useState } from "react";
import { faqsData } from "@/data/faqs";
import { buildWhatsAppLink } from "@/config/site";
import { HelpCircle, ChevronDown, ChevronUp, ShieldCheck, Clock, SunMedium, MessageCircle } from "lucide-react";

export function TravelTipsSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-16 sm:py-24 bg-[#faf8f3] relative border-t border-[#ece4d3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-[#18593f] text-xs font-bold uppercase tracking-wider mb-3 border border-[#c5a059]/45 shadow-sm">
            <HelpCircle className="w-3.5 h-3.5 text-[#b58d44]" />
            <span>Valparai Travel Information</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
            Helpful Travel Tips &amp; Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Useful guidelines for planning your Valparai hill journey and booking a cab with SARAVANA TRAVELS.
          </p>
        </div>

        {/* Helpful Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          <div className="bg-white p-6 rounded-3xl border border-amber-200 shadow-sm">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-2">
              Forest Checkpost Timings
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              The <strong>Aliyar Checkpost</strong> operates between <strong>06:00 AM and 06:00 PM</strong>. Planning your ascent within checkpost hours keeps your journey smooth.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-emerald-200 shadow-sm">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-2">
              Ghat Road Travel
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              The route to Valparai includes winding ghat turns and hairpin bends. Taking breaks when needed makes the drive comfortable for children and elders.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-emerald-200 shadow-sm">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
              <SunMedium className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-2">
              Weather &amp; Essentials
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Mornings and evenings in Valparai are cool and misty. Carrying a light sweater and an umbrella or raincoat during rainy months is helpful.
            </p>
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xl sm:text-2xl font-bold text-[#0c2b1e] text-center mb-8">
            Frequently Asked Questions
          </h3>

          <div className="space-y-4">
            {faqsData.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-2xl border border-emerald-100/90 shadow-sm overflow-hidden transition-all duration-200"
                >
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-emerald-50/50 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#0c2b1e]">
                      {faq.question}
                    </span>
                    <span className="shrink-0 p-1 rounded-full bg-emerald-100/80 text-emerald-900">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <a
              href={buildWhatsAppLink("Hello Saravana Travels, I have a question regarding booking a cab.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-800 hover:text-emerald-950 bg-white px-5 py-2.5 rounded-full border border-emerald-200 shadow-sm hover:shadow"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Ask Your Question on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
