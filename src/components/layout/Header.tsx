import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Container } from "@/components/ui/Layout";
import { hoursSummary, navLinks, site } from "@/data/site";
import { useFocusTrap, useScrollLock } from "@/hooks/useOverlay";
import { Link } from "@/lib/router";
import { defaultWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/utils/cn";
import { Logo } from "./Logo";

export function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useFocusTrap(wrapperRef, open);
  useScrollLock(open);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    // If the viewport grows to desktop width, the mobile menu no longer applies.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="sticky top-0 z-40">
      <header
        className={cn(
          "border-b bg-ivory transition-colors duration-300",
          scrolled || open ? "border-ink/10" : "border-transparent",
        )}
      >
        <Container className="grid h-16 grid-cols-[1fr_auto] items-center gap-4 lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
          <Link
            to="/"
            aria-label={`${site.name} — home`}
            className="justify-self-start py-2"
            onClick={() => setOpen(false)}
          >
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9 xl:gap-11">
              {navLinks.map((link) => {
                const active = path === link.to;
                return (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative py-2 text-[0.8125rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300",
                        "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300",
                        active
                          ? "text-ink after:scale-x-100"
                          : "text-ink-soft after:scale-x-0 hover:text-ink hover:after:scale-x-100",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1 justify-self-end sm:gap-3">
            <ButtonLink
              to="/book"
              size="sm"
              aria-label="Book Appointment"
              className="px-4 sm:px-5"
              onClick={() => setOpen(false)}
            >
              <span className="sm:hidden" aria-hidden="true">
                Book
              </span>
              <span className="hidden sm:inline" aria-hidden="true">
                Book Appointment
              </span>
            </ButtonLink>

            <button
              ref={toggleRef}
              type="button"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-2xl text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </Container>
      </header>

      {open && (
        <div
          id="mobile-menu"
          className="animate-fade-in fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-ivory lg:hidden"
        >
          <Container className="flex min-h-full flex-col pt-6 pb-10">
            <nav aria-label="Mobile">
              <ul>
                {navLinks.map((link, index) => {
                  const active = path === link.to;
                  return (
                    <li
                      key={link.to}
                      className="animate-fade-up border-b border-ink/10"
                      style={{ animationDelay: `${60 + index * 45}ms` }}
                    >
                      <Link
                        to={link.to}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className="flex items-baseline justify-between py-4"
                      >
                        <span
                          className={cn(
                            "font-serif text-4xl font-light",
                            active ? "text-gold-deep italic" : "text-ink",
                          )}
                        >
                          {link.label}
                        </span>
                        <span className="text-xs tracking-[0.2em] text-muted" aria-hidden="true">
                          0{index + 1}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3"
              style={{ animationDelay: "320ms" }}
            >
              <ButtonLink to="/book" size="lg" onClick={() => setOpen(false)}>
                Book Appointment
              </ButtonLink>
              <a
                href={whatsappUrl(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2.5 border border-ink/30 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ink"
              >
                <WhatsAppIcon className="text-lg" />
                WhatsApp Us
              </a>
            </div>

            <dl
              className="animate-fade-up mt-auto pt-10 text-sm text-ink-soft"
              style={{ animationDelay: "380ms" }}
            >
              {hoursSummary.map((row) => (
                <div key={row.label} className="flex justify-between gap-4 py-1">
                  <dt>{row.label}</dt>
                  <dd className="text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </div>
      )}
    </div>
  );
}
