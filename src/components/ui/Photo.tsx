import { useEffect, useRef, useState } from "react";
import type { PhotoAsset } from "@/data/photos";
import { photoSrcSet, photoUrl } from "@/lib/images";
import { cn } from "@/utils/cn";

interface PhotoProps {
  photo: PhotoAsset;
  /** Width / height crop ratio. The CDN crops to this and the box reserves the space. */
  ratio?: number;
  /** Fill the parent instead of reserving an aspect ratio (parent must set the size). */
  fill?: boolean;
  /** Responsive `sizes` attribute describing the rendered width. */
  sizes: string;
  widths?: number[];
  /** Above-the-fold images: load eagerly with high priority. */
  priority?: boolean;
  alt?: string;
  className?: string;
  imgClassName?: string;
}

const DEFAULT_WIDTHS = [400, 640, 960, 1280];

/**
 * Responsive, lazy-loaded photograph.
 * - Reserves its space up front (no layout shift)
 * - Serves an appropriately sized file via srcset
 * - Fades in once decoded, and degrades gracefully if the file fails to load
 */
export function Photo({
  photo,
  ratio,
  fill = false,
  sizes,
  widths = DEFAULT_WIDTHS,
  priority = false,
  alt,
  className,
  imgClassName,
}: PhotoProps) {
  const [state, setState] = useState<"loading" | "loaded" | "error">("loading");
  const imgRef = useRef<HTMLImageElement>(null);

  // Covers images that finished loading from cache before React attached handlers.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) setState("loaded");
  }, []);

  const fallbackWidth = widths[Math.min(2, widths.length - 1)];

  return (
    <div
      className={cn("relative overflow-hidden bg-sand", fill && "h-full w-full", className)}
      style={!fill && ratio ? { aspectRatio: String(ratio) } : undefined}
    >
      {state === "error" ? (
        <div
          role="img"
          aria-label={alt ?? photo.alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-sand text-center"
        >
          <span className="font-serif text-4xl text-stone" aria-hidden="true">
            A
          </span>
          <span className="px-4 text-xs uppercase tracking-[0.2em] text-muted">Image unavailable</span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={photoUrl(photo.id, fallbackWidth, ratio)}
          srcSet={photoSrcSet(photo.id, widths, ratio)}
          sizes={sizes}
          alt={alt ?? photo.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          onLoad={() => setState("loaded")}
          onError={() => setState("error")}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out",
            state === "loaded" ? "opacity-100" : "opacity-0",
            imgClassName,
          )}
        />
      )}
    </div>
  );
}
