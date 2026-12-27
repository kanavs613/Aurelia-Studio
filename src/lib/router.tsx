import { useMemo, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";

/**
 * Minimal hash router.
 *
 * The site ships as a single static HTML file, so hash-based URLs
 * (`#/services`) guarantee that every page can be deep-linked and refreshed
 * on any host without server rewrites — and without a routing dependency.
 */

export interface Route {
  /** Normalised path, e.g. "/", "/services" */
  path: string;
  /** Query string parameters after the path, e.g. `#/book?service=hair-spa` */
  query: URLSearchParams;
}

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getSnapshot() {
  return window.location.hash;
}

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, "");
  if (!raw.startsWith("/")) {
    return { path: "/", query: new URLSearchParams() };
  }
  const [pathPart, queryPart = ""] = raw.split("?");
  const trimmed = pathPart.replace(/\/+$/, "");
  return { path: trimmed === "" ? "/" : trimmed, query: new URLSearchParams(queryPart) };
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, getSnapshot, () => "");
  return useMemo(() => parseHash(hash), [hash]);
}

export function toHref(to: string) {
  return `#${to}`;
}

export function navigate(to: string) {
  window.location.hash = to;
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  to: string;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    // Clicking a link to the page you're already on should still feel responsive.
    if (window.location.hash === toHref(to) || (to === "/" && window.location.hash === "")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <a href={toHref(to)} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
