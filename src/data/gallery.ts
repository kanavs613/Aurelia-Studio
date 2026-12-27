import { photos, type PhotoAsset } from "./photos";

export type GalleryCategory = "interiors" | "styling" | "treatments" | "makeup" | "nails" | "beauty";

export type GalleryShape = "tall" | "wide" | "square";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  shape: GalleryShape;
  photo: PhotoAsset;
}

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: "interiors", label: "Salon Interiors" },
  { id: "styling", label: "Haircuts & Styling" },
  { id: "treatments", label: "Hair Treatments" },
  { id: "makeup", label: "Makeup" },
  { id: "nails", label: "Nail Art" },
  { id: "beauty", label: "Beauty Treatments" },
];

export const galleryCategoryLabel = Object.fromEntries(
  galleryCategories.map((category) => [category.id, category.label]),
) as Record<GalleryCategory, string>;

/** Width / height ratio used to crop each shape. */
export const shapeRatio: Record<GalleryShape, number> = {
  tall: 4 / 5,
  wide: 4 / 3,
  square: 1,
};

// Ordered deliberately so the unfiltered grid mixes subjects and shapes.
export const galleryItems: GalleryItem[] = [
  { id: "g-waves", title: "Soft brunette waves", category: "styling", shape: "tall", photo: photos.softWaves },
  { id: "g-floor", title: "The styling floor", category: "interiors", shape: "wide", photo: photos.interiorWide },
  { id: "g-bridal", title: "Bridal look", category: "makeup", shape: "tall", photo: photos.bridalPortrait },
  { id: "g-masque", title: "Clay masque facial", category: "beauty", shape: "tall", photo: photos.facialMasque },
  { id: "g-blush", title: "Blush nail art", category: "nails", shape: "square", photo: photos.nailBlush },
  { id: "g-backwash", title: "Backwash ritual", category: "treatments", shape: "tall", photo: photos.hairWashStylist },
  { id: "g-station", title: "Ring-lit styling station", category: "interiors", shape: "tall", photo: photos.interiorStation },
  { id: "g-updo", title: "Pinned evening updo", category: "styling", shape: "tall", photo: photos.updo },
  { id: "g-eye", title: "Eye detail", category: "makeup", shape: "wide", photo: photos.eyeDetail },
  { id: "g-shade", title: "Shade selection", category: "treatments", shape: "tall", photo: photos.colourSwatch },
  { id: "g-red", title: "Classic red manicure", category: "nails", shape: "tall", photo: photos.manicureRed },
  { id: "g-massage", title: "Facial massage", category: "beauty", shape: "wide", photo: photos.facialMassage },
  { id: "g-trim", title: "Precision trim", category: "styling", shape: "wide", photo: photos.precisionCut },
  { id: "g-lounge", title: "Consultation corner", category: "interiors", shape: "tall", photo: photos.interiorLounge },
  { id: "g-glam", title: "Evening glam", category: "makeup", shape: "tall", photo: photos.eveningGlam },
  { id: "g-colour", title: "Colour application", category: "treatments", shape: "wide", photo: photos.colourApplication },
  { id: "g-print", title: "Animal print accents", category: "nails", shape: "tall", photo: photos.nailPrint },
  { id: "g-sculpt", title: "Sculpting facial massage", category: "beauty", shape: "tall", photo: photos.facialSculpt },
  { id: "g-layers", title: "Glossy long layers", category: "styling", shape: "tall", photo: photos.longLayers },
  { id: "g-open", title: "Open studio floor", category: "interiors", shape: "wide", photo: photos.interiorOpen },
  { id: "g-prep", title: "Bridal preparation", category: "makeup", shape: "wide", photo: photos.bridalPrep },
  { id: "g-rinse", title: "Rinse and condition", category: "treatments", shape: "tall", photo: photos.hairWashClose },
  { id: "g-detail", title: "Detail work", category: "nails", shape: "tall", photo: photos.manicureDetail },
  { id: "g-soak", title: "Foot soak ritual", category: "beauty", shape: "tall", photo: photos.pedicureSoak },
];

/** A short edit of the gallery shown on the homepage. */
export const featuredGalleryIds = ["g-waves", "g-station", "g-bridal", "g-blush", "g-masque"];

export const featuredGallery: GalleryItem[] = featuredGalleryIds
  .map((id) => galleryItems.find((item) => item.id === id))
  .filter((item): item is GalleryItem => Boolean(item));
