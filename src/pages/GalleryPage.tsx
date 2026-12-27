import { useMemo, useState } from "react";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Lightbox } from "@/components/gallery/Lightbox";
import { PageHeader } from "@/components/layout/PageHeader";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { FilterTabs, type FilterOption } from "@/components/ui/FilterTabs";
import { Container } from "@/components/ui/Layout";
import {
  galleryCategories,
  galleryCategoryLabel,
  galleryItems,
  type GalleryCategory,
} from "@/data/gallery";
import { usePageMeta } from "@/hooks/usePageMeta";

type Filter = "all" | GalleryCategory;

const filterOptions: FilterOption<Filter>[] = [
  { id: "all", label: "All", count: galleryItems.length },
  ...galleryCategories.map((category) => ({
    id: category.id as Filter,
    label: category.label,
    count: galleryItems.filter((item) => item.category === category.id).length,
  })),
];

export function GalleryPage() {
  usePageMeta(
    "Gallery",
    "Browse the AURELIA STUDIO gallery: salon interiors, haircuts and styling, hair treatments, makeup, nail art and beauty treatments.",
  );

  const [filter, setFilter] = useState<Filter>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? galleryItems : galleryItems.filter((item) => item.category === filter)),
    [filter],
  );

  const changeFilter = (next: Filter) => {
    setActiveIndex(null);
    setFilter(next);
  };

  return (
    <>
      <PageHeader
        crumb="Gallery"
        title={
          <>
            A look <em className="text-gold-deep">inside.</em>
          </>
        }
        intro="Our space, our craft and the details in between. Select any image to view it larger."
      />

      <section className="py-14 sm:py-20 lg:py-24" aria-label="Image gallery">
        <Container>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <FilterTabs
              label="Filter gallery by category"
              options={filterOptions}
              value={filter}
              onChange={changeFilter}
            />
            <p className="shrink-0 text-sm text-muted" aria-live="polite">
              Showing {visible.length} {visible.length === 1 ? "image" : "images"}
              {filter !== "all" && ` in ${galleryCategoryLabel[filter]}`}
            </p>
          </div>

          <div key={filter} className="mt-10 lg:mt-12">
            <GalleryGrid items={visible} onOpen={setActiveIndex} />
          </div>

          <p className="mt-10 text-center text-sm text-muted">
            Representative photography used for this demonstration website.
          </p>
        </Container>
      </section>

      <BookingCTA />

      {activeIndex !== null && (
        <Lightbox
          items={visible}
          index={activeIndex}
          onNavigate={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </>
  );
}
