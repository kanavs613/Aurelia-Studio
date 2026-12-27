/**
 * Fictional testimonials written for this demonstration website.
 * Replace with genuine, permission-granted client feedback before launch.
 */

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  service: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "My stylist actually listened. We talked through how I wear my hair day to day, and I left with a cut that still falls into place weeks later.",
    name: "Ananya R.",
    service: "Haircut & Styling",
  },
  {
    id: "t2",
    quote:
      "Calm, unhurried and spotless. The facial was explained step by step and nothing was pushed on me — I simply felt looked after.",
    name: "Meera K.",
    service: "Facial Treatment",
  },
  {
    id: "t3",
    quote:
      "For my wedding the team planned every detail in advance. The makeup felt like me, only more polished, and it lasted through the night.",
    name: "Priya S.",
    service: "Bridal Makeup",
  },
];
