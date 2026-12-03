import { Vehicle } from "@/types";

/**
 * Representative vehicle categories and models for travel enquiry.
 * Note: Images below are genuine bright-colored photographs of representative models.
 * Availability, exact models, and seating are confirmed directly with SARAVANA TRAVELS on enquiry.
 */
export const fleetVehicles: Vehicle[] = [
  // HATCHBACK
  {
    id: "hatchback-swift",
    name: "Maruti Suzuki Swift",
    subtitle: "Compact, agile hatchback with driver, well-suited for solo travelers, couples, and short local trips.",
    type: "Hatchback",
    image: "/images/car-swift-white.jpg",
    isRepresentativePhoto: true,
    features: [
      "Compact city & hill road driving",
      "Chauffeur-driven cab enquiry",
      "Confirm seating & availability on WhatsApp",
    ],
    recommendedFor: "Couples & small families",
  },

  // SEDAN
  {
    id: "sedan-dzire",
    name: "Maruti Suzuki Dzire",
    subtitle: "Comfortable compact sedan with driver for local sightseeing, airport transfers, and outstation rides.",
    type: "Sedan",
    image: "/images/car-dzire-vxi.jpg",
    isRepresentativePhoto: true,
    features: [
      "Comfortable sedan seating & boot space",
      "Ideal for sightseeing & transfers",
      "Confirm seating & availability on WhatsApp",
    ],
    recommendedFor: "Couples & small families",
  },
  {
    id: "sedan-amaze",
    name: "Honda Amaze",
    subtitle: "Smooth and refined sedan option for relaxed outstation trips, station pickups, and hill travel.",
    type: "Sedan",
    image: "/images/car-amaze-white.jpg",
    isRepresentativePhoto: true,
    features: [
      "Spacious rear cabin comfort",
      "Suitable for local & outstation travel",
      "Confirm seating & availability on WhatsApp",
    ],
    recommendedFor: "Families & business travelers",
  },
  {
    id: "sedan-aura",
    name: "Hyundai Aura",
    subtitle: "Modern, comfortable sedan choice for point-to-point cab rides and Valparai sightseeing enquiries.",
    type: "Sedan",
    image: "/images/car-aura-white.png",
    isRepresentativePhoto: true,
    features: [
      "Comfortable ride quality",
      "Chauffeur-driven cab enquiry",
      "Confirm seating & availability on WhatsApp",
    ],
    recommendedFor: "Couples & small families",
  },

  // SUV / MUV
  {
    id: "suv-ertiga",
    name: "Maruti Suzuki Ertiga",
    subtitle: "Practical family MUV option offering extra legroom and flexible space for hill-station family trips.",
    type: "SUV / MUV",
    image: "/images/car-ertiga-white.jpg",
    isRepresentativePhoto: true,
    features: [
      "Spacious family MUV category",
      "Suitable for family & sightseeing trips",
      "Confirm seating & availability on WhatsApp",
    ],
    recommendedFor: "Families & small groups",
  },
  {
    id: "suv-innova",
    name: "Toyota Innova",
    subtitle: "Trusted family MUV with spacious seating and luggage room for comfortable Valparai hill journeys.",
    type: "SUV / MUV",
    image: "/images/car-innova-real.jpg",
    isRepresentativePhoto: true,
    features: [
      "Comfortable multi-row seating",
      "Well-suited for hill roads & luggage",
      "Confirm seating & availability on WhatsApp",
    ],
    recommendedFor: "Families & group travel",
  },
  {
    id: "suv-innova-crysta",
    name: "Toyota Innova Crysta",
    subtitle: "Spacious, upscale MPV option for longer family tours, airport pickups, and smooth hill travel.",
    type: "SUV / MUV",
    image: "/images/car-innova-crysta-real.jpg",
    isRepresentativePhoto: true,
    features: [
      "Extra cabin space & comfort",
      "Ideal for long-distance & family tours",
      "Confirm seating & availability on WhatsApp",
    ],
    recommendedFor: "Families seeking extra comfort",
  },

  // LUXURY
  {
    id: "luxury-sedan",
    name: "Premium & Luxury Cars",
    subtitle: "Executive and luxury car options arranged on prior enquiry for VIP guests, special occasions, and corporate travel.",
    type: "Luxury Cars",
    image: "/images/car-luxury-white.jpg",
    isRepresentativePhoto: true,
    features: [
      "Premium executive travel experience",
      "Arranged on advance request",
      "Confirm model & availability on WhatsApp",
    ],
    recommendedFor: "VIPs, corporate guests & special trips",
  },

  // TRAVELLER
  {
    id: "traveller-tempo",
    name: "Force Tempo Traveller",
    subtitle: "Spacious group traveller vehicle for large families, friends, and group sightseeing tours around Valparai.",
    type: "Traveller",
    image: "/images/car-tempo-traveller-real.jpg",
    isRepresentativePhoto: true,
    features: [
      "Chauffeur-driven group vehicle",
      "Built for group tours & family outings",
      "Confirm exact seating option on WhatsApp",
    ],
    recommendedFor: "Large families & group outings",
  },
];
