import { ExpandIcon } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { galleryCategoryLabel, shapeRatio, type GalleryItem } from "@/data/gallery";

interface GalleryGridProps {
  items: GalleryItem[];
  onOpen: (index: number) => void;
}

/** Responsive masonry-style grid. Each tile opens the image viewer. */
export function GalleryGrid({ items, onOpen }: GalleryGridProps) {
  return (
    <ul className="columns-2 gap-3 sm:gap-5 lg:columns-3">
      {items.map((item, index) => (
        <li
          key={item.id}
          className="animate-fade-up mb-3 break-inside-avoid sm:mb-5"
          style={{ animationDelay: `${Math.min(index, 11) * 45}ms` }}
        >
          <GalleryTile item={item} onOpen={() => onOpen(index)} />
        </li>
      ))}
    </ul>
  );
}

interface GalleryTileProps {
  item: GalleryItem;
  onOpen: () => void;
  /** Override the crop ratio (the homepage preview uses squares). */
  ratio?: number;
  sizes?: string;
}

export function GalleryTile({
  item,
  onOpen,
  ratio,
  sizes = "(min-width: 1024px) 33vw, 50vw",
}: GalleryTileProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View larger: ${item.title} (${galleryCategoryLabel[item.category]})`}
      className="group relative block w-full overflow-hidden text-left"
    >
      <Photo
        photo={item.photo}
        ratio={ratio ?? shapeRatio[item.shape]}
        sizes={sizes}
        imgClassName="transition-[opacity,transform] duration-[900ms] group-hover:scale-[1.04]"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 flex max-w-full translate-y-full items-center gap-3 bg-ivory py-2.5 pr-4 pl-3.5 transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0"
      >
        <ExpandIcon className="shrink-0 text-base text-gold-deep" />
        <span className="min-w-0">
          <span className="block truncate font-serif text-lg leading-tight text-ink">{item.title}</span>
          <span className="block truncate text-[0.625rem] font-medium uppercase tracking-[0.2em] text-muted">
            {galleryCategoryLabel[item.category]}
          </span>
        </span>
      </span>
    </button>
  );
}
