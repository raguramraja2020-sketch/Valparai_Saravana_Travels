import React from "react";
import { MotionProvider } from "@/components/MotionWrapper";
import { NavigationHistoryProvider } from "@/context/NavigationHistoryContext";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TripPlannerBar } from "@/components/TripPlannerBar";
import { ServicesSection } from "@/components/ServicesSection";
import { FleetSection } from "@/components/FleetSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { PackagesSection } from "@/components/PackagesSection";
import { DestinationsSection } from "@/components/DestinationsSection";
import { AboutSection } from "@/components/AboutSection";
import { OwnerProfileSection } from "@/components/OwnerProfileSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { TravelTipsSection } from "@/components/TravelTipsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <MotionProvider>
      <NavigationHistoryProvider>
        <div className="min-h-screen flex flex-col bg-white text-gray-900 selection:bg-emerald-900 selection:text-white">
          <Navbar />

          <main className="flex-1">
            <Hero />
            <TripPlannerBar />
            <ServicesSection />
            <FleetSection />
            <WhyChooseUsSection />
            <PackagesSection />
            <DestinationsSection />
            <AboutSection />
            <OwnerProfileSection />
            <ReviewsSection />
            <TravelTipsSection />
            <ContactSection />
          </main>

          <Footer />
          <FloatingWhatsApp />
        </div>
      </NavigationHistoryProvider>
    </MotionProvider>
  );
}
