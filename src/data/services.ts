import { photos, type PhotoAsset } from "./photos";

export type ServiceCategory = "hair" | "skin" | "nails" | "makeup";

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  /** Sample starting price in INR */
  priceFrom: number;
  duration: string;
  description: string;
  includes: string[];
  photo: PhotoAsset;
  featured?: boolean;
}

export const serviceCategories: { id: ServiceCategory; label: string }[] = [
  { id: "hair", label: "Hair" },
  { id: "skin", label: "Skin" },
  { id: "nails", label: "Nails" },
  { id: "makeup", label: "Makeup" },
];

export const categoryLabel: Record<ServiceCategory, string> = {
  hair: "Hair",
  skin: "Skin",
  nails: "Nails",
  makeup: "Makeup",
};

export const services: Service[] = [
  {
    id: "haircut-styling",
    name: "Haircut & Styling",
    category: "hair",
    priceFrom: 599,
    duration: "45–60 min",
    description:
      "A precision cut shaped around your face, hair texture and daily routine, finished with a professional blow-dry.",
    includes: ["Style consultation", "Wash and condition", "Blow-dry finish"],
    photo: photos.stylistCut,
    featured: true,
  },
  {
    id: "hair-spa",
    name: "Hair Spa",
    category: "hair",
    priceFrom: 999,
    duration: "60 min",
    description:
      "A restorative ritual of deep conditioning, gentle steam and a relaxing scalp massage to bring back softness and shine.",
    includes: ["Scalp and hair analysis", "Nourishing masque with steam", "Head and shoulder massage"],
    photo: photos.hairWashClose,
  },
  {
    id: "hair-colouring",
    name: "Hair Colouring",
    category: "hair",
    priceFrom: 1499,
    duration: "90 min onwards",
    description:
      "From soft root touch-ups to dimensional highlights, colour is mixed to complement your skin tone and applied with care.",
    includes: ["Shade consultation", "Patch test on request", "Aftercare guidance"],
    photo: photos.colourApplication,
    featured: true,
  },
  {
    id: "facial-treatment",
    name: "Facial Treatment",
    category: "skin",
    priceFrom: 899,
    duration: "60 min",
    description:
      "A calming facial tailored to your skin type — cleansing, gentle exfoliation, massage and a treatment masque for a fresh, even glow.",
    includes: ["Skin assessment", "Cleanse, exfoliate and masque", "Face and neck massage"],
    photo: photos.facialBrush,
    featured: true,
  },
  {
    id: "manicure",
    name: "Manicure",
    category: "nails",
    priceFrom: 399,
    duration: "40 min",
    description:
      "Careful shaping, cuticle care and a hydrating hand massage, completed with your choice of polish.",
    includes: ["Nail shaping and cuticle care", "Hand massage", "Polish of your choice"],
    photo: photos.manicureRed,
  },
  {
    id: "pedicure",
    name: "Pedicure",
    category: "nails",
    priceFrom: 499,
    duration: "50 min",
    description:
      "A warm soak, exfoliation and nail care for tired feet, finished with a soothing massage and polish.",
    includes: ["Warm soak and exfoliation", "Nail and cuticle care", "Foot massage and polish"],
    photo: photos.pedicureSoak,
  },
  {
    id: "bridal-makeup",
    name: "Bridal Makeup",
    category: "makeup",
    priceFrom: 4999,
    duration: "By consultation",
    description:
      "Long-wear bridal makeup designed around your outfit, jewellery and the mood of your day, planned together in advance.",
    includes: ["Pre-wedding consultation", "Trial session available", "Hair styling and draping add-ons"],
    photo: photos.bridalPrep,
    featured: true,
  },
  {
    id: "party-makeup",
    name: "Party Makeup",
    category: "makeup",
    priceFrom: 2499,
    duration: "60–75 min",
    description:
      "Camera-ready makeup for receptions, festivals and evenings out — as soft or as defined as you like.",
    includes: ["Look consultation", "Skin prep and long-wear base", "Lashes on request"],
    photo: photos.partyMakeup,
  },
];

const inr = new Intl.NumberFormat("en-IN");

/** Formats 1499 → "1,499" (the ₹ symbol is rendered separately for styling). */
export function formatPrice(amount: number): string {
  return inr.format(amount);
}

export function getService(id: string | null | undefined): Service | undefined {
  return services.find((service) => service.id === id);
}
