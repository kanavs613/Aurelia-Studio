import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { OpeningHours } from "@/components/sections/OpeningHours";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Container, Eyebrow } from "@/components/ui/Layout";
import { site } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";
import { defaultWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";

const steps = [
  {
    title: "Send your enquiry",
    text: "Choose a service and tell us the date and time you'd prefer.",
  },
  {
    title: "We check availability",
    text: "Our team reviews the diary and contacts you by phone or WhatsApp.",
  },
  {
    title: "We confirm with you",
    text: "Your appointment is reserved only once our team has confirmed it with you directly.",
  },
];

const contactLinkClass =
  "inline-flex items-center gap-3 text-ink underline decoration-gold decoration-1 underline-offset-4 transition-colors hover:text-gold-deep";

export function BookPage({ serviceId }: { serviceId?: string | null }) {
  usePageMeta(
    "Book an Appointment",
    "Send an appointment enquiry to AURELIA STUDIO. Choose a service, preferred date and time, and we'll contact you to confirm availability.",
  );

  return (
    <>
      <PageHeader
        crumb="Book Appointment"
        title={
          <>
            Request an <em className="text-gold-deep">appointment.</em>
          </>
        }
        intro="Tell us what you'd like and when suits you. We'll check availability and confirm with you personally."
      />

      <section className="py-14 sm:py-20 lg:py-24">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Eyebrow>Appointment enquiry</Eyebrow>
            <h2 className="mt-5 text-4xl leading-tight font-light sm:text-5xl">Your details</h2>
            <div className="mt-8">
              <AppointmentForm initialService={serviceId ?? ""} />
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Booking information">
            <div className="space-y-12 lg:sticky lg:top-28">
              <div>
                <h2 className="text-3xl font-light">How it works</h2>
                <ol className="mt-6">
                  {steps.map((step, index) => (
                    <li key={step.title} className="flex gap-5 border-t border-ink/10 py-5">
                      <span className="font-serif text-2xl text-gold-deep italic lining-nums" aria-hidden="true">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="font-sans text-base font-medium text-ink">{step.title}</h3>
                        <p className="mt-1 text-base leading-relaxed">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h2 className="text-3xl font-light">Opening hours</h2>
                <OpeningHours className="mt-5" />
              </div>

              <div>
                <h2 className="text-3xl font-light">Prefer to talk?</h2>
                <ul className="mt-5 space-y-3 text-base">
                  <li>
                    <a
                      href={whatsappUrl(defaultWhatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={contactLinkClass}
                    >
                      <WhatsAppIcon className="text-xl text-gold-deep" />
                      WhatsApp {site.whatsappDisplay}
                    </a>
                  </li>
                  <li>
                    <a href={site.phoneHref} className={contactLinkClass}>
                      <PhoneIcon className="text-xl text-gold-deep" />
                      Call {site.phoneDisplay}
                    </a>
                  </li>
                </ul>
                <p className="mt-3 text-sm text-muted">Placeholder numbers for demonstration.</p>
              </div>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
