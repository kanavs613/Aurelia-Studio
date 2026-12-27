import { FeaturedServices } from "@/components/home/FeaturedServices";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { WhyChoose } from "@/components/home/WhyChoose";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { Testimonials } from "@/components/sections/Testimonials";
import { usePageMeta } from "@/hooks/usePageMeta";

export function HomePage() {
  usePageMeta(
    null,
    "AURELIA STUDIO is a premium beauty salon and hair studio offering personal styling, hair, skin, nail and makeup services. Your Style. Your Signature.",
  );

  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedServices />
      <WhyChoose />
      <GalleryPreview />
      <Testimonials />
      <BookingCTA />
    </>
  );
}
