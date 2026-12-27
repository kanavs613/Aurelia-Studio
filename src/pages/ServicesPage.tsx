import { useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { ServiceMenuItem } from "@/components/services/ServiceCards";
import { FilterTabs, type FilterOption } from "@/components/ui/FilterTabs";
import { Container } from "@/components/ui/Layout";
import { categoryLabel, serviceCategories, services, type ServiceCategory } from "@/data/services";
import { usePageMeta } from "@/hooks/usePageMeta";

type Filter = "all" | ServiceCategory;

const filterOptions: FilterOption<Filter>[] = [
  { id: "all", label: "All", count: services.length },
  ...serviceCategories.map((category) => ({
    id: category.id as Filter,
    label: category.label,
    count: services.filter((service) => service.category === category.id).length,
  })),
];

const pricingNotes = [
  {
    title: "“Starting from” prices",
    text: "Listed prices are sample starting points. The final price depends on hair length, density, the products used and the time your service needs.",
  },
  {
    title: "Consultation first",
    text: "Your stylist or therapist will talk through options and share a clear quote before any work begins.",
  },
  {
    title: "Enquiries, not instant bookings",
    text: "Send an enquiry with your preferred time and we'll confirm availability with you personally.",
  },
];

function toFilter(value: string | null | undefined): Filter {
  return serviceCategories.some((category) => category.id === value) ? (value as Filter) : "all";
}

interface ServicesPageProps {
  /** Optional category to pre-select, from `#/services?category=hair` */
  category?: string | null;
}

export function ServicesPage({ category }: ServicesPageProps) {
  usePageMeta(
    "Services & Pricing",
    "Explore hair, skin, nail and makeup services at AURELIA STUDIO, with sample starting prices in INR. Haircuts from ₹599, facials from ₹899, bridal makeup from ₹4,999.",
  );

  const [filter, setFilter] = useState<Filter>(() => toFilter(category));

  // Keep the filter in step with the URL when it changes while the page is open.
  useEffect(() => {
    setFilter(toFilter(category));
  }, [category]);

  const visible = useMemo(
    () => (filter === "all" ? services : services.filter((service) => service.category === filter)),
    [filter],
  );

  return (
    <>
      <PageHeader
        crumb="Services"
        title={
          <>
            Services &amp; <em className="text-gold-deep">pricing.</em>
          </>
        }
        intro="Hair, skin, nail and makeup services, each beginning with a personal consultation. Prices shown are sample starting prices in Indian rupees."
      />

      <section className="py-14 sm:py-20 lg:py-24" aria-label="Service menu">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <FilterTabs
              label="Filter services by category"
              options={filterOptions}
              value={filter}
              onChange={setFilter}
            />
            <p className="text-sm text-muted" aria-live="polite">
              Showing {visible.length} {visible.length === 1 ? "service" : "services"}
              {filter !== "all" && ` in ${categoryLabel[filter]}`}
            </p>
          </div>

          <ul key={filter} className="mt-10 grid gap-x-20 gap-y-12 lg:mt-12 xl:grid-cols-2">
            {visible.map((service, index) => (
              <li
                key={service.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <ServiceMenuItem service={service} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-ink/10 bg-cream py-16 sm:py-20" aria-labelledby="pricing-notes">
        <Container>
          <h2 id="pricing-notes" className="text-4xl font-light sm:text-5xl">
            Good to <em className="text-gold-deep">know.</em>
          </h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {pricingNotes.map((note) => (
              <li key={note.title} className="border-t border-ink/15 pt-6">
                <h3 className="text-2xl">{note.title}</h3>
                <p className="mt-3 leading-relaxed">{note.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <BookingCTA />
    </>
  );
}
