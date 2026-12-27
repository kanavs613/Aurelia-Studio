import type { ReactNode } from "react";
import { Container } from "@/components/ui/Layout";
import { Link } from "@/lib/router";

interface PageHeaderProps {
  /** Breadcrumb label for the current page */
  crumb: string;
  title: ReactNode;
  intro: ReactNode;
}

/** Title band used at the top of every inner page. */
export function PageHeader({ crumb, title, intro }: PageHeaderProps) {
  return (
    <section className="border-b border-ink/10 bg-cream">
      <Container className="py-14 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-muted">
            <li>
              <Link to="/" className="transition-colors hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="h-px w-6 bg-gold" />
            <li aria-current="page" className="text-gold-deep">
              {crumb}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 className="animate-fade-up text-[2.75rem] leading-[1.04] font-light sm:text-6xl lg:col-span-7 lg:text-7xl">
            {title}
          </h1>
          <p
            className="animate-fade-up max-w-xl text-lg leading-relaxed lg:col-span-4 lg:col-start-9 lg:pb-2"
            style={{ animationDelay: "120ms" }}
          >
            {intro}
          </p>
        </div>
      </Container>
    </section>
  );
}
