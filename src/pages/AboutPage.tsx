import { PageHeader } from "@/components/layout/PageHeader";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { CheckIcon } from "@/components/ui/Icons";
import { Container, Eyebrow, SectionHeading } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { photos } from "@/data/photos";
import { site } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";

const approach = [
  {
    title: "Listen",
    text: "Every visit opens with a consultation. We talk about your hair or skin history, your daily routine and the look you have in mind.",
  },
  {
    title: "Design",
    text: "Your stylist recommends a cut, colour or treatment suited to your features and texture, and explains the options and starting prices before any work begins.",
  },
  {
    title: "Refine",
    text: "We finish with simple guidance for home care and styling so the result lasts, and note your preferences ready for next time.",
  },
];

const experience = [
  {
    title: "A calm welcome",
    text: "Appointments are spaced to keep the studio unhurried, with time set aside just for you.",
  },
  {
    title: "Clear communication",
    text: "You'll know what we're doing, why we recommend it and what it will cost before we start.",
  },
  {
    title: "Comfort throughout",
    text: "From the backwash to the finishing touches, your comfort guides how we work.",
  },
  {
    title: "Care after you leave",
    text: "Honest advice on upkeep, with no pressure to buy products or book more than you need.",
  },
];

const standards = [
  {
    title: "Hygiene first",
    text: "Tools are cleaned and sanitised between guests, with fresh towels and capes for every appointment.",
  },
  {
    title: "Consultation before every service",
    text: "No service begins until you're comfortable with the plan and the price.",
  },
  {
    title: "Patch tests offered",
    text: "Patch and strand tests are available ahead of colour and chemical services.",
  },
  {
    title: "Considered products",
    text: "We choose professional products suited to your hair and skin type, and tell you what we're using.",
  },
  {
    title: "Transparent pricing",
    text: "Starting prices are published, and a clear quote is shared before any work begins.",
  },
  {
    title: "Continued learning",
    text: "Our team sets aside regular time to practise technique and stay current.",
  },
];

export function AboutPage() {
  usePageMeta(
    "About Us",
    "Learn about AURELIA STUDIO's philosophy, our approach to personal styling, our commitment to customer experience and our professional service standards.",
  );

  return (
    <>
      <PageHeader
        crumb="About"
        title={
          <>
            Style that begins with <em className="text-gold-deep">listening.</em>
          </>
        }
        intro="AURELIA STUDIO was imagined as a quieter kind of salon — one where the conversation matters as much as the craft."
      />

      {/* Philosophy */}
      <section className="py-20 sm:py-28 lg:py-32" aria-labelledby="philosophy-heading">
        <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <Photo
              photo={photos.stylistFocus}
              ratio={4 / 5}
              sizes="(min-width: 1024px) 40vw, 100vw"
              widths={[480, 720, 960, 1280]}
            />
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
            <Eyebrow>Our philosophy</Eyebrow>
            <h2
              id="philosophy-heading"
              className="mt-5 text-[2.5rem] leading-[1.08] font-light sm:text-5xl lg:text-[3.5rem]"
            >
              Beauty is personal, <em className="text-gold-deep">never prescribed.</em>
            </h2>
            <p className="mt-7 text-lg leading-relaxed">
              We don't believe in one look for everyone. Your features, your routine and the way you
              like to feel are the starting point for everything we do.
            </p>
            <p className="mt-5 leading-relaxed">
              That's why we ask before we advise, explain before we begin and work at a pace that
              never feels rushed. The result should look like you on your very best day — and still
              look right when you style it yourself at home.
            </p>
            <blockquote className="mt-10 border-l border-gold pl-6 font-serif text-[1.75rem] leading-snug text-ink italic">
              “{site.tagline}” isn't a slogan to us. It's the brief for every appointment.
            </blockquote>
          </Reveal>
        </Container>
      </section>

      {/* Approach to personal styling */}
      <section className="bg-cream py-20 sm:py-28 lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Personal styling"
              title={
                <>
                  Our approach, in <em className="text-gold-deep">three steps.</em>
                </>
              }
              description="Personal styling isn't a premium add-on here. It's simply how every service is delivered."
            />
          </Reveal>

          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-20 lg:gap-12">
            {approach.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 110} className="border-t border-ink/15 pt-7">
                  <span className="font-serif text-5xl font-light text-gold lining-nums" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 text-[2rem] leading-tight">{step.title}</h3>
                  <p className="mt-3 leading-relaxed">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Customer experience */}
      <section className="py-20 sm:py-28 lg:py-32">
        <Container>
          <Reveal>
            <Photo
              photo={photos.interiorWide}
              ratio={21 / 9}
              sizes="(min-width: 1320px) 1224px, 100vw"
              widths={[640, 960, 1280, 1920]}
              className="hidden sm:block"
            />
            <Photo
              photo={photos.interiorWide}
              ratio={4 / 3}
              sizes="100vw"
              widths={[480, 720, 960]}
              className="sm:hidden"
            />
          </Reveal>

          <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Customer experience"
                title={
                  <>
                    An appointment that feels like <em className="text-gold-deep">time for yourself.</em>
                  </>
                }
                description="We measure a good visit by how you feel walking out — and how easy your look is to live with afterwards."
              />
            </Reveal>

            <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {experience.map((entry, index) => (
                <li key={entry.title}>
                  <Reveal delay={(index % 2) * 100} className="border-t border-ink/15 pt-6 pb-9">
                    <h3 className="text-[1.625rem] leading-tight">{entry.title}</h3>
                    <p className="mt-2.5 leading-relaxed">{entry.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Service standards */}
      <section className="border-t border-ink/10 bg-cream py-20 sm:py-28 lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Professional standards"
              title={
                <>
                  The standards behind <em className="text-gold-deep">every service.</em>
                </>
              }
            />
          </Reveal>

          <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-14">
            {standards.map((standard, index) => (
              <li key={standard.title}>
                <Reveal delay={(index % 3) * 90} className="flex gap-5">
                  <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold text-lg text-gold-deep">
                    <CheckIcon />
                  </span>
                  <div>
                    <h3 className="text-2xl leading-tight">{standard.title}</h3>
                    <p className="mt-2 leading-relaxed">{standard.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <p className="mx-auto mt-16 max-w-2xl text-center text-sm text-muted">
            {site.name} is a fictional brand. The descriptions on this page illustrate how a salon
            might present itself and do not refer to a real business.
          </p>
        </Container>
      </section>

      <BookingCTA />
    </>
  );
}
