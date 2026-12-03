import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#faf8f3",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Saravana Travels | Tamil Nadu Taxi Services & Valparai Cab Booking",
    template: "%s | Saravana Travels",
  },
  description:
    "Saravana Travels offers reliable Tamil Nadu taxi services, Valparai cab services, Tamil Nadu cab booking, and Valparai car rentals with driver. Call or WhatsApp +91 94424 10020.",
  keywords: [
    "Saravana Travels",
    "Tamil Nadu Taxi Services",
    "Valparai Cab Services",
    "Tamil Nadu Cab Booking",
    "Valparai Car Rentals",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Saravana Travels | Tamil Nadu Taxi Services & Valparai Cab Booking",
    description:
      "Explore Tamil Nadu with comfortable rides and reliable travel services from Saravana Travels. Contact +91 94424 10020 or WhatsApp.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.shortName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/valparai-misty-hills.webp",
        width: 1200,
        height: 800,
        alt: "Saravana Travels - Valparai & Tamil Nadu Taxi Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saravana Travels | Tamil Nadu Taxi Services & Valparai Cab Booking",
    description:
      "Explore Tamil Nadu with comfortable rides and reliable travel services from Saravana Travels. Call +91 94424 10020.",
    images: ["/images/valparai-misty-hills.webp"],
  },
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Valparai, Tamil Nadu, India",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.siteUrl,
  telephone: siteConfig.phone,
  founder: {
    "@type": "Person",
    name: siteConfig.owner.name,
  },
  areaServed: {
    "@type": "State",
    name: "Tamil Nadu, India",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Valparai",
    addressRegion: "TN",
    addressCountry: "IN",
  },
  sameAs: [siteConfig.socials.instagram],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth`}>
      <body className="font-sans min-h-screen bg-white text-gray-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
