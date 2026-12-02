"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig, buildWhatsAppLink } from "@/config/site";
import { Phone, MessageCircle, Menu, X, Compass, Mountain } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = [
        "home",
        "services",
        "fleet",
        "packages",
        "about",
        "owner",
        "contact",
      ];
      const scrollPosition = window.scrollY + 130;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      <div className="bg-[#081e15] text-emerald-100/85 text-xs py-2 px-4 border-b border-emerald-900/40 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-200">
              <Mountain className="w-3.5 h-3.5 text-amber-400" />
              <span>Valparai Cab Services &amp; Car Rentals with Driver</span>
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>Call: {siteConfig.phoneDisplay}</span>
            </a>
            <span className="text-emerald-200/40">|</span>
            <a
              href={buildWhatsAppLink("Hello Saravana Travels, I would like to enquire about cab booking.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white transition-colors font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp: {siteConfig.whatsappDisplay}</span>
            </a>
            <span className="text-emerald-200/40">|</span>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-amber-300 hover:text-white transition-colors"
              title="Follow Saravana Travels on Instagram"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-pink-400" />
              <span>{siteConfig.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header className="sticky top-3 z-50 px-3 sm:px-6 pointer-events-none transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div
            className={`w-full pointer-events-auto flex items-center justify-between px-3 sm:px-5 py-2.5 rounded-full transition-all duration-300 ${
              scrolled
                ? "bg-[#0c2b1e]/95 backdrop-blur-md shadow-2xl border border-emerald-700/40"
                : "bg-[#0c2b1e]/90 backdrop-blur-md shadow-lg border border-emerald-700/30"
            }`}
          >
            {/* Brand Logo */}
            <Link href="#home" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-600 to-emerald-950 p-0.5 flex items-center justify-center shadow-md border border-amber-400/30 group-hover:rotate-6 transition-transform duration-300">
                <div className="w-full h-full rounded-full bg-[#071d14] flex items-center justify-center">
                  <Compass className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-base sm:text-lg font-black tracking-wider text-white">
                    SARAVANA
                  </span>
                  <span className="text-xs sm:text-sm font-semibold tracking-widest text-amber-400">
                    TRAVELS
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-wider text-emerald-300/80 -mt-0.5 hidden sm:block">
                  Valparai Cabs &amp; Travels
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Main navigation" className="hidden lg:flex items-center bg-[#071d14]/70 rounded-full p-1 border border-emerald-800/40">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-emerald-800/90 text-white shadow-inner font-semibold"
                        : "text-emerald-100/80 hover:text-white hover:bg-emerald-900/40"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Quick Call & WhatsApp CTAs */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={`tel:${siteConfig.phone}`}
                aria-label={`Call ${siteConfig.phoneDisplay}`}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-900/70 hover:bg-emerald-800 text-emerald-100 border border-emerald-700/50 text-xs font-semibold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden xl:inline">{siteConfig.phoneDisplay}</span>
                <span className="xl:hidden">Call Now</span>
              </a>

              <a
                href={buildWhatsAppLink("Hello Saravana Travels, I would like to enquire about booking a cab.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white text-xs sm:text-sm font-bold px-4 py-2 sm:px-5 rounded-full shadow-lg shadow-emerald-950/40 border border-emerald-300/40 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span className="hidden sm:inline">WhatsApp</span>
                <span className="sm:hidden">Enquire</span>
              </a>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full bg-emerald-900/70 text-white hover:bg-emerald-800 border border-emerald-700/50"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden pointer-events-auto max-w-7xl mx-auto mt-2">
            <div className="bg-[#0c2b1e]/98 backdrop-blur-xl rounded-2xl p-4 border border-emerald-700/50 shadow-2xl">
              <div className="flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium text-emerald-100 hover:text-white hover:bg-emerald-800/60 transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="text-amber-400 text-xs">→</span>
                  </a>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-emerald-800/60 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-900/70 text-white text-xs font-semibold border border-emerald-700/40"
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-400" />
                    <span>Call {siteConfig.phoneDisplay}</span>
                  </a>
                  <a
                    href={buildWhatsAppLink("Hello Saravana Travels, I would like to book a cab.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2 rounded-xl bg-[#071d14] text-amber-300 text-xs font-medium border border-emerald-800/50"
                >
                  <InstagramIcon className="w-3.5 h-3.5 text-pink-400" />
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
