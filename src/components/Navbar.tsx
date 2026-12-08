"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig, buildWhatsAppLink } from "@/config/site";
import { useNavigationHistory } from "@/context/NavigationHistoryContext";
import { Phone, MessageCircle, Menu, X, Compass, Mountain } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { activeSection, mobileMenuOpen, toggleMobileMenu, setPassiveSection } =
    useNavigationHistory();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = [
        "home",
        "services",
        "fleet",
        "packages",
        "destinations",
        "about",
        "owner",
        "reviews",
        "faqs",
        "contact",
      ];
      const scrollPosition = window.scrollY + 130;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setPassiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setPassiveSection]);

  const navLinks = [
    { label: "Home", href: "#home", id: "home" },
    { label: "Services", href: "#services", id: "services" },
    { label: "Vehicles", href: "#fleet", id: "fleet" },
    { label: "Packages", href: "#packages", id: "packages" },
    { label: "About", href: "#about", id: "about" },
    { label: "Owner", href: "#owner", id: "owner" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  return (
    <>
      {/* Top Contact Strip */}
      <div className="bg-[#faf6ec] text-gray-800 text-xs py-2 px-4 border-b border-[#e7dfd0] hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium text-gray-700">
              <Mountain className="w-3.5 h-3.5 text-[#b58d44]" />
              <span>SARAVANA TRAVELS VALPARAI · Cab Services &amp; Outstation Travel</span>
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-1.5 hover:text-emerald-700 transition-colors font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-700" />
              <span>Call: {siteConfig.phoneDisplay}</span>
            </a>
            <span className="text-gray-300">|</span>
            <a
              href={buildWhatsAppLink("Hello Saravana Travels, I would like to enquire about cab booking.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-emerald-700 transition-colors font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp: {siteConfig.whatsappDisplay}</span>
            </a>
            <span className="text-gray-300">|</span>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-gray-700 hover:text-pink-600 transition-colors font-medium"
              title="Follow Saravana Travels on Instagram"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-pink-500" />
              <span>{siteConfig.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header className="sticky top-3 z-50 px-2 sm:px-6 pointer-events-none transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div
            className={`w-full min-w-0 pointer-events-auto flex items-center justify-between gap-1.5 sm:gap-2 px-2 sm:px-4 xl:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 bg-white/95 backdrop-blur-md border ${
              scrolled
                ? "shadow-xl border-[#d8ccb2]"
                : "shadow-md border-[#e7dfd0]"
            }`}
          >
            {/* Brand Logo */}
            <Link href="#home" className="flex items-center gap-1.5 sm:gap-2.5 group shrink-0 min-w-0">
              <div className="w-7 h-7 min-[360px]:w-8 min-[360px]:h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-emerald-600 to-emerald-800 p-0.5 flex items-center justify-center shadow-sm border border-[#c5a059]/60 group-hover:rotate-6 transition-transform duration-300 shrink-0">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-700" />
                </div>
              </div>
              <div className="flex flex-col min-w-0 leading-tight">
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-1.5 whitespace-nowrap">
                  <span className="text-[12px] min-[360px]:text-xs sm:text-base xl:text-lg font-black tracking-normal sm:tracking-wide text-gray-900">
                    SARAVANA <span className="sm:hidden font-bold text-[#b58d44]">TRAVELS</span>
                  </span>
                  <span className="hidden sm:inline text-sm font-bold tracking-wide text-[#b58d44]">
                    TRAVELS VALPARAI
                  </span>
                  <span className="sm:hidden text-[9px] font-bold tracking-[0.2em] text-gray-600 uppercase">
                    VALPARAI
                  </span>
                </div>
                <span className="text-[9.5px] uppercase tracking-wider text-gray-500 font-semibold hidden sm:block">
                  Valparai Cabs &amp; Sightseeing
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Main navigation" className="hidden lg:flex items-center bg-[#faf8f3] rounded-full p-1 border border-[#e7dfd0]">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    className={`px-2.5 xl:px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                      isActive
                        ? "bg-emerald-700 text-white shadow-sm"
                        : "text-gray-700 hover:text-emerald-800 hover:bg-emerald-50"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Quick Call & WhatsApp CTAs */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <a
                href={`tel:${siteConfig.phone}`}
                aria-label={`Call ${siteConfig.phoneDisplay}`}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 xl:px-3.5 py-2 rounded-full bg-[#faf6ec] hover:bg-[#f2ead6] text-gray-900 border border-[#dfd2b5] text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-700" />
                <span className="hidden xl:inline">{siteConfig.phoneDisplay}</span>
                <span className="xl:hidden">Call Now</span>
              </a>

              <a
                href="#contact"
                className="flex items-center gap-1 sm:gap-1.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white text-[10.5px] min-[360px]:text-xs sm:text-sm font-bold px-2.5 min-[360px]:px-3 py-1.5 lg:px-3.5 xl:px-5 sm:py-2 rounded-full shadow-md transition-all whitespace-nowrap"
              >
                <span className="hidden sm:inline">Plan Your Trip</span>
                <span className="sm:hidden">Book Now</span>
              </a>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                suppressHydrationWarning
                onClick={toggleMobileMenu}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="lg:hidden flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#faf8f3] text-gray-800 hover:bg-emerald-50 border border-[#e7dfd0] shrink-0"
              >
                {mobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden pointer-events-auto max-w-7xl mx-auto mt-2">
            <div className="bg-white/98 backdrop-blur-xl rounded-2xl p-4 border border-[#e7dfd0] shadow-2xl">
              <div className="flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-800 hover:text-emerald-800 hover:bg-[#faf8f3] transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="text-[#b58d44] text-xs">→</span>
                  </a>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-[#ece4d3] flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#faf6ec] text-gray-900 text-xs font-bold border border-[#e3d2ab]"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={buildWhatsAppLink("Hello Saravana Travels, I would like to book a cab.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2 rounded-xl bg-[#faf8f3] text-gray-800 text-xs font-medium border border-[#e7dfd0]"
                >
                  <InstagramIcon className="w-3.5 h-3.5 text-pink-500" />
                  <span>Instagram: {siteConfig.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
