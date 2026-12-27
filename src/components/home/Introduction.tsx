import { ArrowLink } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { photos } from "@/data/photos";

export function Introduction() {
  return (
    <section className="py-20 sm:py-28 lg:py-36" aria-labelledby="intro-heading">
      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <Reveal className="relative pb-10 lg:col-span-6">
          <Photo
            photo={photos.interiorStation}
            ratio={4 / 5}
            sizes="(min-width: 1024px) 38vw, 78vw"
            className="w-[78%]"
          />
          <div className="absolute right-0 bottom-0 w-[44%] border-[6px] border-ivory bg-ivory">
            <Photo
              photo={photos.stylistCut}
              ratio={3 / 4}
              sizes="(min-width: 1024px) 22vw, 44vw"
              widths={[240, 400, 640]}
            />
          </div>
        </Reveal>

        <Reveal className="lg:col-span-5 lg:col-start-8" delay={120}>
          <Eyebrow>Welcome to Aurelia</Eyebrow>
          <h2
            id="intro-heading"
            className="mt-5 text-[2.5rem] leading-[1.08] font-light sm:text-5xl lg:text-[3.5rem]"
          >
            A studio where every detail is <em className="text-gold-deep">considered.</em>
          </h2>
          <p className="mt-7 text-lg leading-relaxed">
            AURELIA STUDIO is a calm, light-filled space for hair, skin, nails and makeup. We begin
            with a conversation rather than a price list — understanding how you live, what you like
            and how much time you want to spend on your routine.
          </p>
          <p className="mt-5 leading-relaxed">
            From there, our stylists and therapists shape a look that feels unmistakably yours:
            polished, wearable and easy to maintain between visits.
          </p>
          <ArrowLink to="/about" className="mt-9">
            Our philosophy
          </ArrowLink>
        </Reveal>
      </Container>
    </section>
  );
}
