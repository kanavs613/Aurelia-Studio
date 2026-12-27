import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Container } from "@/components/ui/Layout";
import { hoursSummary, navLinks, site } from "@/data/site";
import { Link } from "@/lib/router";
import { defaultWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";
import { Logo } from "./Logo";

const headingClass = "text-xs font-medium uppercase tracking-[0.24em] text-gold-light font-sans";
const linkClass =
  "text-ivory/75 underline-offset-4 transition-colors duration-300 hover:text-ivory hover:underline";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-base text-ivory/75">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-3">
            <Link to="/" aria-label={`${site.name} — home`} className="inline-block">
              <Logo tone="light" className="items-start" />
            </Link>
            <p className="mt-6 font-serif text-2xl leading-snug font-light text-ivory italic">
              {site.tagline}
            </p>
            <p className="mt-4 max-w-xs">
              A premium beauty salon and hair studio with a more personal approach to style and
              self-care.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-5">
            <h2 className={headingClass}>Explore</h2>
            <ul className="mt-5 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/book" className={linkClass}>
                  Book Appointment
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className={headingClass}>Visit</h2>
            <address className="mt-5 not-italic">
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-2 text-sm text-ivory/55">Fictional address for demonstration.</p>
            <dl className="mt-6 space-y-2.5">
              {hoursSummary.map((row) => (
                <div key={row.label}>
                  <dt className="text-sm text-ivory/55">{row.label}</dt>
                  <dd className="whitespace-nowrap">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-3">
            <h2 className={headingClass}>Contact</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={site.phoneHref} className={`inline-flex items-center gap-3 ${linkClass}`}>
                  <PhoneIcon className="text-lg text-gold-light" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-3 ${linkClass}`}
                >
                  <WhatsAppIcon className="text-lg text-gold-light" />
                  WhatsApp enquiry
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className={`inline-flex items-center gap-3 break-all ${linkClass}`}
                >
                  <MailIcon className="shrink-0 text-lg text-gold-light" />
                  {site.email}
                </a>
              </li>
            </ul>
            <p className="mt-3 text-sm text-ivory/55">Placeholder contact details.</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-ivory/15 pt-8 text-sm text-ivory/60 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {year} {site.name}. A fictional brand created for demonstration purposes.
          </p>
          <p>
            Website concept, design and development by{" "}
            <span className="text-ivory">{site.agency}</span>. Photography via Pexels.
          </p>
        </div>
      </Container>
    </footer>
  );
}
