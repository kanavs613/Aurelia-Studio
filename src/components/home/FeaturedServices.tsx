import { FeaturedServiceCard } from "@/components/services/ServiceCards";
import { ArrowLink } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";

export function FeaturedServices() {
  const featured = services.filter((service) => service.featured);

  return (
    <section className="bg-cream py-20 sm:py-28 lg:py-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Featured services"
              title={
                <>
                  Signature services, <em className="text-gold-deep">tailored to you.</em>
                </>
              }
              description="A selection of our most requested services. Every price is a starting point — your stylist confirms a quote after your consultation."
            />
          </Reveal>
          <Reveal delay={100} className="shrink-0">
            <ArrowLink to="/services">View all services</ArrowLink>
          </Reveal>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:mt-16 lg:grid-cols-4 lg:gap-x-8">
          {featured.map((service, index) => (
            <li key={service.id}>
              <Reveal delay={index * 90} className="h-full">
                <FeaturedServiceCard service={service} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
