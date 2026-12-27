import { ButtonLink } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { photos } from "@/data/photos";
import { site } from "@/data/site";

const facts = [
  { label: "Services", value: "Hair · Skin · Nails · Makeup" },
  { label: "Open daily", value: "Mon–Sat 10 AM – 8 PM · Sun 11 AM – 6 PM" },
  { label: "Appointments", value: "By enquiry · Walk-ins when available" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-heading">
      <div className="grid lg:grid-cols-2">
        {/* Copy — left edge aligns with the page container on wide screens */}
        <div className="flex flex-col justify-center px-6 pt-12 pb-14 sm:px-8 sm:pt-16 sm:pb-16 lg:py-16 lg:pr-16 lg:pl-[max(3rem,calc((100vw_-_1320px)_/_2_+_3rem))]">
          <Eyebrow className="animate-fade-up">{site.descriptor}</Eyebrow>

          <h1
            id="hero-heading"
            className="animate-fade-up mt-7 text-[clamp(3.25rem,11vw,5.5rem)] leading-[0.98] font-light lg:text-[clamp(3.75rem,6.2vw,6.25rem)]"
            style={{ animationDelay: "80ms" }}
          >
            Beauty Begins <span className="block text-gold-deep italic">With You.</span>
          </h1>

          <p
            className="animate-fade-up mt-7 max-w-md text-lg leading-relaxed sm:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            Discover a more personal approach to beauty, style and self-care.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ animationDelay: "240ms" }}
          >
            <ButtonLink to="/services" variant="outline" size="lg">
              Explore Services
            </ButtonLink>
            <ButtonLink to="/book" size="lg">
              Book an Appointment
            </ButtonLink>
          </div>

          <p
            className="animate-fade-up mt-12 hidden items-center gap-4 font-serif text-xl text-muted italic lg:flex"
            style={{ animationDelay: "320ms" }}
          >
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            {site.tagline}
          </p>
        </div>

        {/* Photograph — bleeds to the viewport edge */}
        <div className="relative h-[78vw] max-h-[600px] min-h-[340px] lg:h-[calc(100svh-5rem)] lg:max-h-[860px] lg:min-h-[640px]">
          <Photo
            photo={photos.interiorHero}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            widths={[640, 960, 1280, 1920]}
            className="absolute inset-0"
            imgClassName="object-[50%_62%]"
          />
          <div className="animate-fade-up absolute bottom-12 -left-10 hidden w-44 border-[6px] border-ivory bg-ivory lg:block xl:-left-14 xl:w-52" style={{ animationDelay: "400ms" }}>
            <Photo photo={photos.updo} ratio={4 / 5} priority sizes="208px" widths={[208, 416]} />
          </div>
        </div>
      </div>

      <div className="border-y border-ink/10">
        <Container>
          <dl className="grid divide-y divide-ink/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {facts.map((fact) => (
              <div key={fact.label} className="py-4 md:px-8 md:py-5 md:first:pl-0 md:last:pr-0">
                <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-gold-deep">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-[0.9375rem] text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
