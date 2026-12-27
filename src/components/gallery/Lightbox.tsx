import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, SpinnerIcon } from "@/components/ui/Icons";
import { galleryCategoryLabel, type GalleryItem } from "@/data/gallery";
import { useFocusTrap, useScrollLock } from "@/hooks/useOverlay";
import { photoUrl } from "@/lib/images";
import { cn } from "@/utils/cn";

interface LightboxProps {
  items: GalleryItem[];
  index: number;
  onNavigate: (index: number) => void;
  onClose: () => void;
}

const pad = (value: number) => String(value).padStart(2, "0");

const navButtonClass =
  "inline-flex h-12 w-12 items-center justify-center border border-ivory/30 text-xl text-ivory transition-colors duration-300 hover:border-ivory hover:bg-ivory hover:text-ink";

/**
 * Full-screen image viewer.
 * Keyboard: ← / → to move, Esc to close. Touch: swipe left / right.
 * Focus is trapped while open and returned to the thumbnail on close.
 */
export function Lightbox({ items, index, onNavigate, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [closing, setClosing] = useState(false);
  const [loadedId, setLoadedId] = useState<string | null>(null);

  const count = items.length;
  const item = items[index];

  useFocusTrap(dialogRef, true);
  useScrollLock(true);

  // Request one sensible size for the viewport rather than the original file.
  const width = useMemo(() => {
    const target = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
    return Math.min(1600, Math.max(800, Math.ceil(target / 400) * 400));
  }, []);

  const requestClose = useCallback(() => {
    setClosing(true);
    window.setTimeout(onClose, 180);
  }, [onClose]);

  const step = useCallback(
    (delta: number) => onNavigate((index + delta + count) % count),
    [index, count, onNavigate],
  );

  // Move focus in, and hand it back to the trigger on close.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previous?.focus?.();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") requestClose();
      else if (event.key === "ArrowRight") step(1);
      else if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [requestClose, step]);

  // Warm the cache for the neighbouring images so navigation feels instant.
  useEffect(() => {
    if (count < 2) return;
    [1, -1].forEach((delta) => {
      const neighbour = items[(index + delta + count) % count];
      const image = new Image();
      image.src = photoUrl(neighbour.photo.id, width);
    });
  }, [index, items, count, width]);

  const onTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };
  const onTouchEnd = (event: TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
  };

  if (!item) return null;
  const loaded = loadedId === item.id;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer — ${item.title}`}
      className={cn(
        "fixed inset-0 z-50 flex flex-col bg-[#211f1e] text-ivory",
        closing ? "animate-fade-out" : "animate-fade-in",
      )}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="flex h-16 shrink-0 items-center justify-between px-4 sm:px-8">
        <p className="text-xs font-medium tracking-[0.24em] text-ivory/60" aria-live="polite">
          <span className="sr-only">Image </span>
          <span className="text-ivory">{pad(index + 1)}</span>
          <span aria-hidden="true"> / </span>
          <span className="sr-only"> of </span>
          {pad(count)}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={requestClose}
          aria-label="Close image viewer"
          className="-mr-2 inline-flex h-11 items-center gap-2 px-2 text-xs font-medium uppercase tracking-[0.2em] text-ivory/80 transition-colors hover:text-ivory"
        >
          Close
          <CloseIcon className="text-xl" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <div
          className="absolute inset-x-4 inset-y-0 flex items-center justify-center sm:inset-x-24"
          onClick={(event) => {
            if (event.target === event.currentTarget) requestClose();
          }}
        >
          {!loaded && <SpinnerIcon className="absolute text-3xl text-gold-light" />}
          <img
            key={item.id}
            src={photoUrl(item.photo.id, width)}
            alt={item.photo.alt}
            onLoad={() => setLoadedId(item.id)}
            onError={() => setLoadedId(item.id)}
            draggable={false}
            className={cn(
              "max-h-full max-w-full object-contain transition-opacity duration-500 ease-out select-none",
              loaded ? "opacity-100" : "opacity-0",
            )}
          />
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className={cn(navButtonClass, "absolute top-1/2 left-6 hidden -translate-y-1/2 sm:inline-flex")}
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className={cn(navButtonClass, "absolute top-1/2 right-6 hidden -translate-y-1/2 sm:inline-flex")}
            >
              <ChevronRightIcon />
            </button>
          </>
        )}
      </div>

      <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-5 sm:justify-center sm:px-8 sm:text-center">
        <div key={item.id} className="animate-fade-in min-w-0">
          <p className="truncate font-serif text-2xl leading-tight">{item.title}</p>
          <p className="mt-1 text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-gold-light">
            {galleryCategoryLabel[item.category]}
          </p>
        </div>
        {count > 1 && (
          <div className="flex shrink-0 gap-2 sm:hidden">
            <button type="button" onClick={() => step(-1)} aria-label="Previous image" className={navButtonClass}>
              <ChevronLeftIcon />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next image" className={navButtonClass}>
              <ChevronRightIcon />
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
