/**
 * Single source of truth for business details.
 *
 * AURELIA STUDIO is a fictional brand. Every contact detail below is a
 * placeholder — replace these values when adapting the site for a real salon.
 */

export interface DayHours {
  /** 0 = Sunday … 6 = Saturday (matches Date#getDay) */
  day: number;
  label: string;
  /** 24h "HH:MM" */
  open: string;
  close: string;
}

export const site = {
  name: "AURELIA STUDIO",
  shortName: "AURELIA",
  tagline: "Your Style. Your Signature.",
  descriptor: "Premium Beauty Salon & Hair Studio",

  // Placeholder contact details (not real)
  phoneDisplay: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  whatsappNumber: "910000000000",
  whatsappDisplay: "+91 00000 00000",
  email: "hello@aureliastudio.example",

  // Fictional address for demonstration only
  addressLines: [
    "Studio 12, First Floor, Linden Court",
    "100 Sample Avenue, Demo District",
    "Bengaluru 560 000, India",
  ],
  mapUrl: "https://www.google.com/maps/search/?api=1&query=beauty+salon+Bengaluru",

  agency: "Nexora Webworks",
} as const;

export const openingHours: DayHours[] = [
  { day: 1, label: "Monday", open: "10:00", close: "20:00" },
  { day: 2, label: "Tuesday", open: "10:00", close: "20:00" },
  { day: 3, label: "Wednesday", open: "10:00", close: "20:00" },
  { day: 4, label: "Thursday", open: "10:00", close: "20:00" },
  { day: 5, label: "Friday", open: "10:00", close: "20:00" },
  { day: 6, label: "Saturday", open: "10:00", close: "20:00" },
  { day: 0, label: "Sunday", open: "11:00", close: "18:00" },
];

export const hoursSummary = [
  { label: "Monday – Saturday", value: "10:00 AM – 8:00 PM" },
  { label: "Sunday", value: "11:00 AM – 6:00 PM" },
];

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;
