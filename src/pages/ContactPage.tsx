import type { ReactNode } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { OpeningHours } from "@/components/sections/OpeningHours";
import { ButtonAnchor } from "@/components/ui/Button";
import { ArrowRightIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Container, Eyebrow } from "@/components/ui/Layout";
import { site } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";
import { defaultWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";

function DemoTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block border border-gold/70 px-2 py-0.5 text-[0.625rem] leading-relaxed font-medium uppercase tracking-[0.18em] text-gold-deep">
      {children}
    </span>
  );
}

function DetailRow({
  icon,
  label,
  tag,
  children,
}: {
  icon: ReactNode;
  label: string;
  tag: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-5 border-t border-ink/10 py-6">
      <span className="mt-1 text-2xl text-gold-deep">{icon}</span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <h3 className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-muted">
            {label}
          </h3>
          <DemoTag>{tag}</DemoTag>
        </div>
        <div className="mt-2 text-lg text-ink">{children}</div>
      </div>
    </div>
  );
}

const linkClass =
  "underline decoration-gold decoration-1 underline-offset-4 transition-colors hover:text-gold-deep";

export function ContactPage() {
  usePageMeta(
    "Contact",
    "Contact AURELIA STUDIO: address, phone, email, WhatsApp, opening hours and an enquiry form. Demonstration website with placeholder contact details.",
  );

  return (
    <>
      <PageHeader
        crumb="Contact"
        title={
          <>
            We'd love to <em className="text-gold-deep">hear from you.</em>
          </>
        }
        intro="Questions about a service, pricing or planning for an occasion? Send a message, call, or reach us on WhatsApp."
      />

      <section className="py-16 sm:py-20 lg:py-28">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          {/* Details */}
          <div className="lg:col-span-5">
            <Eyebrow>Visit the studio</Eyebrow>
            <h2 className="mt-5 text-4xl leading-tight font-light sm:text-5xl">Find us</h2>

            <div className="mt-8">
              <DetailRow icon={<MapPinIcon />} label="Address" tag="Fictional demo address">
                <address className="leading-relaxed not-italic">
                  {site.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </DetailRow>

              <DetailRow icon={<PhoneIcon />} label="Phone" tag="Placeholder">
                <a href={site.phoneHref} className={linkClass}>
                  {site.phoneDisplay}
                </a>
              </DetailRow>

              <DetailRow icon={<MailIcon />} label="Email" tag="Placeholder">
                <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>
                  {site.email}
                </a>
              </DetailRow>

              <DetailRow icon={<WhatsAppIcon />} label="WhatsApp" tag="Placeholder number">
                <p className="text-base text-ink-soft">
                  The quickest way to ask a question or request a time.
                </p>
                <ButtonAnchor
                  href={whatsappUrl(defaultWhatsappMessage)}
                  variant="primary"
                  className="mt-4"
                >
                  <WhatsAppIcon className="text-lg" />
                  Chat on WhatsApp
                </ButtonAnchor>
                <p className="mt-3 text-sm text-muted">{site.whatsappDisplay}</p>
              </DetailRow>
            </div>

            <h3 className="mt-10 text-3xl font-light">Opening hours</h3>
            <OpeningHours className="mt-5" />
          </div>

          {/* Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow>Send a message</Eyebrow>
            <h2 className="mt-5 text-4xl leading-tight font-light sm:text-5xl">Contact enquiry</h2>
            <p className="mt-5 max-w-lg leading-relaxed">
              Tell us a little about what you need and we'll get back to you. To request a specific
              appointment time, please use the{" "}
              <a href="#/book" className={`${linkClass} text-ink`}>
                appointment enquiry form
              </a>
              .
            </p>
            <div className="mt-10">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>

      {/* Map placeholder */}
      <section aria-labelledby="map-heading" className="border-t border-ink/10">
        <div className="relative isolate flex min-h-[420px] items-center justify-center overflow-hidden bg-sand px-6 py-16">
          <svg
            className="absolute inset-0 -z-10 h-full w-full text-ivory"
            viewBox="0 0 1200 420"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <g strokeWidth="14" opacity="0.9">
              <path d="M-20 120 420 90l360 60 440-50" />
              <path d="M-20 320 300 300l420 40 500-60" />
              <path d="M260-20 300 300l-30 140" />
              <path d="M780-20 760 150l-40 190 30 100" />
            </g>
            <g strokeWidth="6" opacity="0.7">
              <path d="M-20 210 280 215l460 20 480-30" />
              <path d="M120-20 150 440M520-20 500 440M980-20l20 460" />
              <path d="M300 300 520 180l240-30" />
              <path d="M760 150l260 120 200 20" />
            </g>
          </svg>

          <div className="w-full max-w-md border border-ink/10 bg-ivory p-8 text-center sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold text-2xl text-gold-deep">
              <MapPinIcon />
            </span>
            <p className="mt-5 text-xs font-medium uppercase tracking-[0.24em] text-gold-deep">
              Map placeholder
            </p>
            <h2 id="map-heading" className="mt-3 text-3xl font-light">
              {site.name}
            </h2>
            <p className="mt-3 text-base leading-relaxed">
              {site.addressLines.join(", ")}
            </p>
            <p className="mt-2 text-sm text-muted">
              This address is fictional. A live site would embed the salon's map here.
            </p>
            <a
              href={site.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-3 border-b border-gold pb-1.5 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:text-gold-deep"
            >
              Open Google Maps
              <ArrowRightIcon className="text-base transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
