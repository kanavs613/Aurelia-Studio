import { Container, SectionHeading } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";

const reasons = [
  {
    title: "Consultation comes first",
    text: "Every appointment begins with a conversation about your hair, skin and lifestyle — never a one-size-fits-all menu.",
  },
  {
    title: "Skilled, attentive hands",
    text: "Our stylists and therapists focus on one guest at a time, taking care over the details others might rush.",
  },
  {
    title: "Hygiene you can see",
    text: "Sanitised tools, fresh linen and a spotless station are prepared for every guest, every time.",
  },
  {
    title: "Honest, clear pricing",
    text: "Published starting prices and a clear quote before we begin, so there are no surprises at the desk.",
  },
];

export function WhyChoose() {
  return (
    <section className="py-20 sm:py-28 lg:py-36">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="The Aurelia difference"
              title={
                <>
                  Why Choose <em className="text-gold-deep">AURELIA</em>
                </>
              }
              description="Good service is a series of small things done well. These are the standards we hold ourselves to at every visit."
            />
          </div>
        </Reveal>

        <ol className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {reasons.map((reason, index) => (
            <li key={reason.title}>
              <Reveal delay={(index % 2) * 100} className="border-t border-ink/15 pt-6 pb-10 lg:pb-14">
                <span className="font-serif text-xl text-gold-deep italic" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-[1.75rem] leading-tight">{reason.title}</h3>
                <p className="mt-3 leading-relaxed">{reason.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
