import { ButtonLink } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Layout";
import { usePageMeta } from "@/hooks/usePageMeta";

export function NotFoundPage() {
  usePageMeta("Page Not Found", "The page you were looking for could not be found.");

  return (
    <section className="py-24 sm:py-32 lg:py-40">
      <Container className="flex flex-col items-center text-center">
        <Eyebrow className="justify-center">Error 404</Eyebrow>
        <h1 className="mt-6 text-5xl leading-tight font-light sm:text-7xl">
          This page has <em className="text-gold-deep">moved on.</em>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed">
          The page you're looking for doesn't exist or may have been renamed. Let's get you back to
          somewhere familiar.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/" size="lg">
            Back to Home
          </ButtonLink>
          <ButtonLink to="/services" variant="outline" size="lg">
            Explore Services
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
