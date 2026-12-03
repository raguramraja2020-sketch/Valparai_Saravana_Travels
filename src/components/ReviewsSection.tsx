"use client";

import React from "react";
import { reviewsData } from "@/data/reviews";
import { siteConfig, buildWhatsAppLink } from "@/config/site";
import { Star, CheckCircle, MessageSquare, ExternalLink, MessageCircle } from "lucide-react";
import { FadeIn } from "@/components/MotionWrapper";

export function ReviewsSection() {
  const hasReviews = reviewsData.length > 0;

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3 border border-amber-200">
            <MessageSquare className="w-3.5 h-3.5 text-amber-600" />
            <span>Customer Feedback</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0c2b1e] tracking-tight mb-4">
            Genuine Guest Reviews
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            {hasReviews
              ? "Read feedback shared by travelers who have completed journeys with SARAVANA TRAVELS."
              : "We publish only genuine feedback from real travelers. Have you traveled with SARAVANA TRAVELS? We would love to hear about your trip."}
          </p>
        </FadeIn>

        {hasReviews ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviewsData.map((rev) => (
              <div
                key={rev.id}
                className="bg-[#f9fbf9] p-6 rounded-3xl border border-emerald-100 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] text-gray-400 font-medium">{rev.date}</span>
                  </div>

                  <div className="mb-3">
                    <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-100/60 px-2.5 py-0.5 rounded-full">
                      {rev.tripType}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic mb-4">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-[#0c2b1e]">{rev.author}</h3>
                    <p className="text-[11px] text-gray-500">{rev.location}</p>
                  </div>
                  <span title="Verified Customer Review">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <FadeIn className="max-w-2xl mx-auto bg-[#faf8f3] rounded-3xl border border-[#e7dfd0] p-8 sm:p-10 text-center shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#faf5e8] border border-[#e3d2ab] text-emerald-700 flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
              Share Your Trip Experience With Us
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
              Genuine reviews from our guests will appear here as they are shared. If you recently booked a cab with SARAVANA TRAVELS, tap below to send us your feedback directly on WhatsApp.
            </p>
            <a
              href={buildWhatsAppLink(
                "Hello Saravana Travels, I would like to share my genuine review for my recent trip:"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-amber-300" />
              <span>Send Feedback on WhatsApp ({siteConfig.phoneDisplay})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
