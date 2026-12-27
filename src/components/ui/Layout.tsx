import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/** Page-width wrapper with consistent gutters. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

/** Small uppercase label that introduces a section. */
export function Eyebrow({
  children,
  className,
  tone = "dark",
}: {
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em]",
        tone === "dark" ? "text-gold-deep" : "text-gold-light",
        className,
      )}
    >
      <span className="h-px w-8 shrink-0 bg-gold" aria-hidden="true" />
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}

/** Eyebrow + serif heading + optional supporting copy. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "mx-auto max-w-2xl text-center", className)}>
      {eyebrow && (
        <Eyebrow tone={tone} className={cn(align === "center" && "justify-center")}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2
        className={cn(
          "mt-5 text-[2.5rem] leading-[1.08] font-light sm:text-5xl lg:text-[3.5rem]",
          tone === "light" && "text-ivory",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-6 max-w-xl text-lg leading-relaxed",
            align === "center" && "mx-auto",
            tone === "light" ? "text-ivory/75" : "text-ink-soft",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
