import React from "react";
import Link from "next/link";
import { siteConfig, buildWhatsAppLink } from "@/config/site";
import { Compass, Phone, MessageCircle, MapPin, Shield } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";

export function Footer() {
  return (
    <footer className="bg-[#181d1a] text-gray-300 pt-16 pb-24 md:pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand Column */}
          <div>
            <Link href="#home" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-600 to-emerald-800 p-0.5 flex items-center justify-center border border-[#c5a059]/60">
                <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                  <Compass className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-lg font-black tracking-wider text-white">SARAVANA</span>
                  <span className="text-sm font-semibold tracking-widest text-amber-400">
                    TRAVELS VALPARAI
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-wider text-gray-400 mt-0.5">
                  Valparai Cab Services &amp; Travel
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm mb-5">
              Your trusted travel partner in Valparai for comfortable journeys, sightseeing and outstation trips, with services available to selected destinations across Tamil Nadu.
            </p>

            <div className="p-3.5 rounded-2xl bg-gray-800/70 border border-gray-700/80 max-w-sm">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold mb-1">
                <Shield className="w-3.5 h-3.5" />
                <span>Traveler Note</span>
              </div>
              <p className="text-[11px] text-gray-300 leading-relaxed">
                Aliyar Forest Checkpost operates from 06:00 AM to 06:00 PM. Plan Valparai hill travel accordingly.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#home" className="hover:text-amber-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors">
                  Travel Services
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-amber-400 transition-colors">
                  Vehicle Fleet
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-amber-400 transition-colors">
                  Tour Packages
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#owner" className="hover:text-amber-400 transition-colors">
                  Owner Profile
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-400 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Service Categories */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
              Services
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
              <li>• Local Taxi Services</li>
              <li>• Outstation Travel</li>
              <li>• Airport Transfers</li>
              <li>• Family Trips</li>
              <li>• Sightseeing Trips</li>
              <li>• Tamil Nadu Intercity Travel</li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
              Contact Us
            </h3>
            <div className="space-y-3 text-xs sm:text-sm">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-2 text-white hover:text-amber-300 transition-colors font-semibold"
              >
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>

              <a
                href={buildWhatsAppLink("Hello Saravana Travels, I would like to enquire about booking a cab.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WhatsApp: {siteConfig.whatsappDisplay}</span>
              </a>

              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-pink-400 hover:text-white transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-pink-400 shrink-0" />
                <span>{siteConfig.instagramHandle}</span>
              </a>

              <div className="flex items-start gap-2 text-gray-400 pt-1">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed">{siteConfig.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© 2026 SARAVANA TRAVELS VALPARAI · Founder: {siteConfig.owner.name}</p>
          <p className="text-[11px]">Valparai Cab Services &amp; Outstation Travel</p>
        </div>
      </div>
    </footer>
  );
}
