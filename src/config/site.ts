export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  siteUrl: string;
  phone: string;
  phoneDisplay: string;
  whatsappNumber: string; // digits only with country code: "919442410020"
  whatsappDisplay: string;
  location: string;
  instagramHandle: string;
  socials: {
    instagram: string;
  };
  owner: {
    name: string;
    role: string;
    photo: string;
    intro: string;
    welcomeMessage: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "SARAVANA TRAVELS VALPARAI",
  shortName: "Saravana Travels Valparai",
  tagline: "Explore More. Travel Comfortably.",
  description:
    "Your trusted travel partner in Valparai for comfortable journeys, sightseeing and outstation trips. Travel services are also available to selected destinations across Tamil Nadu.",
  siteUrl: "https://valparaisaravanatravels.vercel.app",
  phone: "+919442410020",
  phoneDisplay: "+91 94424 10020",
  whatsappNumber: "919442410020",
  whatsappDisplay: "+91 94424 10020",
  location: "Valparai, Tamil Nadu, India",
  instagramHandle: "@saravana_travels_valparai",
  socials: {
    instagram: "https://www.instagram.com/saravana_travels_valparai/",
  },
  owner: {
    name: "SARAVANA.V",
    role: "Founder & Professional Driver – Saravana Travels Valparai",
    photo: "/images/owner-saravana-travels.jpg",
    intro:
      "SARAVANA.V is a passionate and dedicated driver who believes every journey should be safe, comfortable, and memorable. With a genuine love for driving and exploring new destinations, he is committed to providing friendly service, reliable travel, and a pleasant experience for every customer.",
    welcomeMessage:
      "At Saravana Travels, customer satisfaction and comfortable journeys always come first.",
  },
};

/**
 * Builds a direct WhatsApp chat URL with a pre-filled, properly encoded message.
 */
export function buildWhatsAppLink(message: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function getPackageWhatsAppMessage(packageName: string): string {
  return `Hello Saravana Travels! I am interested in the ${packageName} tour. Please share the details and pricing.`;
}

export function getCarBookingWhatsAppMessage(carName: string, seating: string): string {
  return `Hello Saravana Travels,\n\nI would like to enquire about booking a *${carName}* (${seating}).\n\nTrip Type:\nTravel Date:\nPickup Location:\nDestination:\nNumber of Passengers:\n\nPlease share availability and tariff details.`;
}

export function getServiceWhatsAppMessage(serviceTitle: string): string {
  return `Hello Saravana Travels,\n\nI would like to enquire about *${serviceTitle}*.\n\nPickup Location:\nDestination:\nTravel Date:\nNumber of Passengers:\n\nPlease share details and availability.`;
}

export function getCustomEnquiryWhatsAppMessage(params: {
  tripType: string;
  pickup: string;
  drop: string;
  date: string;
  car?: string;
  passengers?: string;
  notes?: string;
}): string {
  return `Hello Saravana Travels,\n\nI would like to enquire about a cab trip:\n\n• Trip / Service: ${params.tripType}\n• Pickup Location: ${params.pickup}\n• Destination: ${params.drop}\n• Travel Date: ${params.date}\n${params.car ? `• Vehicle Preference: ${params.car}\n` : ""}${params.passengers ? `• Number of Passengers: ${params.passengers}\n` : ""}${params.notes ? `• Additional Details: ${params.notes}\n` : ""}\nPlease let me know availability and quote. Thank you!`;
}
