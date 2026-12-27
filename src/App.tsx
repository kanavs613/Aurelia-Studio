import { useEffect, useRef, type ComponentType, type MouseEvent } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { useRoute } from "@/lib/router";
import { AboutPage } from "@/pages/AboutPage";
import { BookPage } from "@/pages/BookPage";
import { ContactPage } from "@/pages/ContactPage";
import { GalleryPage } from "@/pages/GalleryPage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ServicesPage } from "@/pages/ServicesPage";

const pages: Record<string, ComponentType> = {
  "/": HomePage,
  "/about": AboutPage,
  "/gallery": GalleryPage,
  "/contact": ContactPage,
};

export default function App() {
  const { path, query } = useRoute();
  const mainRef = useRef<HTMLElement>(null);
  const previousPath = useRef(path);

  // On navigation: start at the top and move focus to the new page content
  // so keyboard and screen-reader users aren't left in the old position.
  useEffect(() => {
    if (previousPath.current === path) return;
    previousPath.current = path;
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [path]);

  const skipToContent = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    mainRef.current?.focus();
    mainRef.current?.scrollIntoView();
  };

  const Page = pages[path] ?? NotFoundPage;

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-ivory"
      >
        Skip to main content
      </a>

      <Header path={path} />

      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        <div key={path} className="animate-fade-in">
          {path === "/book" ? (
            <BookPage serviceId={query.get("service")} />
          ) : path === "/services" ? (
            <ServicesPage category={query.get("category")} />
          ) : (
            <Page />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
