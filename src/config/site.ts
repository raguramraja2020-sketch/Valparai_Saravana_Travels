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
  name: "SARAVANA TRAVELS",
  shortName: "Saravana Travels",
  tagline: "Valparai Cab Services, Car Rentals with Driver & Travel Services",
  description:
    "Reliable cab services, car rentals with driver, and travel assistance in Valparai. Contact Saravana Travels directly on +91 94424 10020 or WhatsApp for trip enquiries.",
  siteUrl: "https://saravanatravelsvalparai.com",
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
    // Update with the owner's actual name and photo path (e.g. "/images/owner.jpg") when provided
    name: "",
    role: "Owner & Proprietor · SARAVANA TRAVELS",
    photo: "",
    intro:
      "At SARAVANA TRAVELS, we focus on providing safe, comfortable, and punctual cab services with driver for visitors exploring Valparai and nearby routes.",
    welcomeMessage:
      "Whether you are planning a family holiday, sightseeing trip, or pickup and drop, feel free to call or message me directly on WhatsApp to plan your travel.",
  },
};

/**
 * Builds a direct WhatsApp chat URL with a pre-filled, properly encoded message.
 */
export function buildWhatsAppLink(message: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function getPackageWhatsAppMessage(
  packageName: string,
  duration?: string,
  carType?: string
): string {
  return `Hello Saravana Travels,\n\nI would like to enquire about the *${packageName}* (${duration || "Custom Duration"}).\n\nPreferred Vehicle: ${carType || "Any suitable"}\nTravel Date:\nNumber of Passengers:\nPickup Location:\n\nPlease share availability and details. Thank you!`;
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
