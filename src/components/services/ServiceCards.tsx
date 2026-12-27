import { ArrowLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { categoryLabel, formatPrice, type Service } from "@/data/services";
import { Link } from "@/lib/router";
import { cn } from "@/utils/cn";

/** "Starting from ₹599" price block. */
export function StartingPrice({ amount, className }: { amount: number; className?: string }) {
  return (
    <p className={cn("leading-none", className)}>
      <span className="block text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-muted">
        Starting from
      </span>
      <span className="mt-2 block font-serif text-[2rem] font-medium text-ink lining-nums">
        <span className="mr-0.5 font-sans text-xl font-normal">₹</span>
        {formatPrice(amount)}
      </span>
    </p>
  );
}

/** Detailed row used on the Services page. */
export function ServiceMenuItem({ service }: { service: Service }) {
  return (
    <article className="group flex h-full flex-col gap-6 border-t border-ink/15 pt-8 sm:flex-row sm:gap-8">
      <div className="shrink-0 sm:w-44 lg:w-48">
        <Photo
          photo={service.photo}
          ratio={3 / 2}
          sizes="100vw"
          widths={[480, 720, 960]}
          className="sm:hidden"
        />
        <Photo
          photo={service.photo}
          ratio={4 / 5}
          sizes="200px"
          widths={[200, 400, 600]}
          className="hidden sm:block"
          imgClassName="transition-[opacity,transform] duration-[900ms] group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <p className="text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-gold-deep">
          {categoryLabel[service.category]}
          <span className="mx-2 text-stone" aria-hidden="true">
            /
          </span>
          <span className="text-muted">{service.duration}</span>
        </p>
        <h3 className="mt-3 text-[1.875rem] leading-tight">{service.name}</h3>
        <p className="mt-3 text-base leading-relaxed">{service.description}</p>

        <ul className="mt-4 space-y-1.5 text-[0.9375rem] text-muted">
          {service.includes.map((entry) => (
            <li key={entry} className="flex items-baseline gap-3">
              <span className="h-px w-3 shrink-0 -translate-y-1 bg-gold" aria-hidden="true" />
              {entry}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <StartingPrice amount={service.priceFrom} />
          <ArrowLink to={`/book?service=${service.id}`}>
            Enquire<span className="sr-only"> about {service.name}</span>
          </ArrowLink>
        </div>
      </div>
    </article>
  );
}

/** Compact portrait card used for featured services on the homepage. */
export function FeaturedServiceCard({ service }: { service: Service }) {
  return (
    <Link to={`/services?category=${service.category}`} className="group block h-full">
      <Photo
        photo={service.photo}
        ratio={3 / 4}
        sizes="(min-width: 1024px) 25vw, 50vw"
        widths={[240, 360, 540, 720]}
        imgClassName="transition-[opacity,transform] duration-[900ms] group-hover:scale-[1.04]"
      />
      <p className="mt-4 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-gold-deep sm:mt-5">
        {categoryLabel[service.category]}
      </p>
      <h3 className="mt-2 text-[1.375rem] leading-tight transition-colors duration-300 group-hover:text-gold-deep sm:text-[1.75rem]">
        {service.name}
      </h3>
      <p className="mt-3 border-t border-ink/15 pt-3 text-[0.9375rem] text-ink-soft">
        <span className="block text-muted sm:inline">Starting from</span>{" "}
        <span className="font-medium whitespace-nowrap text-ink">₹{formatPrice(service.priceFrom)}</span>
      </p>
    </Link>
  );
}
