import { Vehicle } from "@/types";

/**
 * Representative vehicle categories for cab enquiry.
 * Note: Images below are genuine photographs of representative vehicle models
 * until the owner's actual vehicle photographs are provided.
 */
export const fleetVehicles: Vehicle[] = [
  {
    id: "sedan-dzire",
    name: "Maruti Suzuki Dzire (Sedan)",
    subtitle: "Comfortable compact sedan with driver for couples, small families, and point-to-point cab travel.",
    type: "Sedan",
    capacity: "4 Passengers + Driver",
    luggage: "Standard Sedan Boot Space",
    acType: "Air Conditioned",
    image: "/images/car-dzire-real.jpg",
    isRepresentativePhoto: true,
    features: [
      "Chauffeur-driven cab",
      "Suitable for local sightseeing & transfers",
      "Comfortable seating for up to 4 guests",
    ],
    recommendedFor: "Couples & small families (up to 4 passengers)",
  },
  {
    id: "suv-innova",
    name: "Toyota Innova (SUV / MUV)",
    subtitle: "Spacious family vehicle with driver, well-suited for hill roads, luggage, and comfortable group travel.",
    type: "SUV",
    capacity: "6 to 7 Passengers + Driver",
    luggage: "Ample Family Luggage Space",
    acType: "Air Conditioned",
    image: "/images/car-innova-real.jpg",
    isRepresentativePhoto: true,
    features: [
      "Chauffeur-driven cab",
      "Spacious legroom for family trips",
      "Ideal for Valparai sightseeing & outstation travel",
    ],
    recommendedFor: "Families & small groups (5 to 7 passengers)",
  },
  {
    id: "mpv-innova-crysta",
    name: "Toyota Innova Crysta (MPV)",
    subtitle: "Premium chauffeur-driven MPV offering extra cabin comfort for longer hill journeys and family holidays.",
    type: "Luxury MPV",
    capacity: "6 to 7 Passengers + Driver",
    luggage: "Generous Luggage Space",
    acType: "Air Conditioned",
    image: "/images/car-innova-crysta-real.jpg",
    isRepresentativePhoto: true,
    features: [
      "Chauffeur-driven cab",
      "Comfortable seating for long-distance travel",
      "Suitable for family tours & airport transfers",
    ],
    recommendedFor: "Families & travelers seeking extra cabin comfort",
  },
  {
    id: "tempo-traveller",
    name: "Force Tempo Traveller",
    subtitle: "Spacious group travel vehicle with driver for large families, friends, and group sightseeing trips.",
    type: "Group Traveller",
    capacity: "12+ Passengers + Driver",
    luggage: "Group Luggage Capacity",
    acType: "Air Conditioned (On Request)",
    image: "/images/car-tempo-traveller-real.jpg",
    isRepresentativePhoto: true,
    features: [
      "Chauffeur-driven group vehicle",
      "Designed for group sightseeing & outings",
      "Enquire directly for exact seating options",
    ],
    recommendedFor: "Large families, friends & group outings",
  },
];
