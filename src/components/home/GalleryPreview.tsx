import { useState } from "react";
import { GalleryTile } from "@/components/gallery/GalleryGrid";
import { Lightbox } from "@/components/gallery/Lightbox";
import { ArrowLink } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import { featuredGallery } from "@/data/gallery";
import { cn } from "@/utils/cn";

export function GalleryPreview() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="border-t border-ink/10 py-20 sm:py-28 lg:py-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Selected gallery"
              title={
                <>
                  Moments from <em className="text-gold-deep">the studio.</em>
                </>
              }
            />
          </Reveal>
          <Reveal delay={100} className="shrink-0">
            <ArrowLink to="/gallery">View full gallery</ArrowLink>
          </Reveal>
        </div>

        <Reveal className="mt-12 lg:mt-16">
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
            {featuredGallery.map((item, index) => (
              <li key={item.id} className={cn(index === 0 && "col-span-2 row-span-2")}>
                <GalleryTile
                  item={item}
                  ratio={1}
                  sizes={
                    index === 0
                      ? "(min-width: 768px) 50vw, 100vw"
                      : "(min-width: 768px) 25vw, 50vw"
                  }
                  onOpen={() => setActiveIndex(index)}
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>

      {activeIndex !== null && (
        <Lightbox
          items={featuredGallery}
          index={activeIndex}
          onNavigate={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </section>
  );
}
