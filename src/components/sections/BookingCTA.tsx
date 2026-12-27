import { ButtonAnchor, ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { Eyebrow } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { photos } from "@/data/photos";
import { defaultWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";

/** Closing call-to-action shared by most pages. */
export function BookingCTA() {
  return (
    <section className="bg-ink text-ivory" aria-labelledby="cta-heading">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[300px] sm:min-h-[400px] lg:min-h-[560px]">
          <Photo
            photo={photos.interiorLounge}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            widths={[640, 960, 1280]}
            className="absolute inset-0 bg-ink"
            imgClassName="object-[50%_40%]"
          />
        </div>

        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <Reveal>
            <Eyebrow tone="light">Appointments</Eyebrow>
            <h2
              id="cta-heading"
              className="mt-5 text-5xl leading-[1.05] font-light text-ivory sm:text-6xl"
            >
              Your chair is <em className="text-gold-light">waiting.</em>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/75">
              Tell us what you have in mind and when suits you. We'll check availability and get
              back to you personally to confirm.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink to="/book" variant="light" size="lg">
                Book an Appointment
              </ButtonLink>
              <ButtonAnchor
                href={whatsappUrl(defaultWhatsappMessage)}
                variant="outlineLight"
                size="lg"
              >
                <WhatsAppIcon className="text-lg" />
                WhatsApp Us
              </ButtonAnchor>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
