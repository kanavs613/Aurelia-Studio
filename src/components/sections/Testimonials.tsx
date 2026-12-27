import { Container, SectionHeading } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="bg-cream py-20 sm:py-28 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Kind words"
            title={
              <>
                What our guests <em className="text-gold-deep">say.</em>
              </>
            }
          />
        </Reveal>

        <ul className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-ink/15">
          {testimonials.map((testimonial, index) => (
            <li key={testimonial.id} className="lg:px-10 lg:first:pl-0 lg:last:pr-0">
              <Reveal delay={index * 110}>
                <figure>
                  <span
                    className="block h-10 font-serif text-7xl leading-none text-gold"
                    aria-hidden="true"
                  >
                    “
                  </span>
                  <blockquote className="mt-4 font-serif text-2xl leading-snug text-ink italic sm:text-[1.625rem]">
                    {testimonial.quote}
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-4">
                    <span className="h-px w-8 bg-gold" aria-hidden="true" />
                    <span>
                      <span className="block text-sm font-medium uppercase tracking-[0.18em] text-ink">
                        {testimonial.name}
                      </span>
                      <span className="block text-sm text-muted">{testimonial.service}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-14 text-center text-sm text-muted lg:mt-20">
          Illustrative testimonials written for this demonstration website.
        </p>
      </Container>
    </section>
  );
}
