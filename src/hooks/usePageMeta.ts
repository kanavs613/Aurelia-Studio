import { useEffect } from "react";
import { site } from "@/data/site";

function setMeta(selector: string, content: string) {
  const element = document.head.querySelector<HTMLMetaElement>(selector);
  if (element) element.content = content;
}

/** Keeps the document title and description in step with the current page. */
export function usePageMeta(title: string | null, description: string) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${site.name}`
      : `${site.name} — ${site.descriptor}`;
    document.title = fullTitle;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', description);
  }, [title, description]);
}
