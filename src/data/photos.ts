/**
 * Photography used across the site (Pexels, free to use).
 * `id` is the Pexels photo id — see `lib/images.ts` for URL generation.
 */

export interface PhotoAsset {
  id: number;
  alt: string;
}

export const photos = {
  // Interiors
  interiorHero: {
    id: 7750115,
    alt: "Bright salon interior with illuminated round mirrors and styling chairs",
  },
  interiorWide: {
    id: 7750124,
    alt: "Row of styling stations with round illuminated mirrors",
  },
  interiorStation: {
    id: 7750144,
    alt: "Styling station with a ring-lit mirror and a black salon chair",
  },
  interiorOpen: {
    id: 7750109,
    alt: "Open-plan salon floor with styling stations and natural light",
  },
  interiorLounge: {
    id: 10317450,
    alt: "Consultation corner with a tan leather armchair and a gilt-framed mirror",
  },

  // Hair
  stylistCut: {
    id: 3993443,
    alt: "Stylist sectioning a client's hair with a comb before cutting",
  },
  stylistFocus: {
    id: 3993470,
    alt: "Stylist concentrating while cutting a client's hair",
  },
  precisionCut: {
    id: 10593034,
    alt: "Close-up of scissors trimming freshly combed hair",
  },
  softWaves: {
    id: 20046793,
    alt: "Smiling client with soft brunette waves seated in the salon",
  },
  updo: {
    id: 39142946,
    alt: "Profile of a woman with an elegant pinned updo",
  },
  longLayers: {
    id: 6213186,
    alt: "Studio portrait of a woman with long glossy waves",
  },
  hairWashClose: {
    id: 23349910,
    alt: "Client relaxing while her hair is rinsed at the backwash",
  },
  hairWashStylist: {
    id: 7755460,
    alt: "Stylist washing a client's hair at the basin",
  },
  colourApplication: {
    id: 8468125,
    alt: "Colourist applying hair colour with a brush",
  },
  colourSwatch: {
    id: 28868043,
    alt: "Choosing a shade from a hair colour swatch book",
  },

  // Skin
  facialBrush: {
    id: 37229301,
    alt: "Facial masque being applied with a soft brush",
  },
  facialMasque: {
    id: 37229299,
    alt: "Client resting during a clay masque facial",
  },
  facialMassage: {
    id: 12115040,
    alt: "Therapist giving a facial massage",
  },
  facialSculpt: {
    id: 37240340,
    alt: "Black and white photograph of a relaxing facial massage",
  },

  // Nails
  manicureRed: {
    id: 3997384,
    alt: "Hands with a classic red manicure resting on a white towel",
  },
  manicureDetail: {
    id: 22668317,
    alt: "Nail technician carefully shaping a client's nails",
  },
  pedicureSoak: {
    id: 32306096,
    alt: "Warm foot soak with flower petals during a pedicure",
  },
  nailBlush: {
    id: 34885844,
    alt: "Hand with blush pink nail art and a gold ring",
  },
  nailPrint: {
    id: 34835304,
    alt: "Hand with black and animal print nail art",
  },

  // Makeup
  bridalPrep: {
    id: 29516468,
    alt: "Bride having her makeup applied before the ceremony",
  },
  bridalPortrait: {
    id: 29370687,
    alt: "Bride in traditional attire with finished bridal makeup and jewellery",
  },
  partyMakeup: {
    id: 39190650,
    alt: "Makeup artist applying powder to a client with a brush",
  },
  eyeDetail: {
    id: 6954005,
    alt: "Makeup artist applying eyeshadow to a client's eyelid",
  },
  eveningGlam: {
    id: 20459105,
    alt: "Studio portrait of a woman wearing evening makeup",
  },
} satisfies Record<string, PhotoAsset>;
