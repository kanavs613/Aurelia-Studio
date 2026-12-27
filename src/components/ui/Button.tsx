import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "@/lib/router";
import { cn } from "@/utils/cn";
import { ArrowRightIcon } from "./Icons";

type Variant = "primary" | "outline" | "light" | "outlineLight";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-medium uppercase transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-ivory hover:bg-gold-deep",
  outline: "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-ivory",
  light: "bg-ivory text-ink hover:bg-gold-light",
  outlineLight: "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink",
};

const sizes: Record<Size, string> = {
  sm: "h-11 px-5 text-xs tracking-[0.16em]",
  md: "h-12 px-7 text-[0.8125rem] tracking-[0.18em]",
  lg: "h-14 px-9 text-[0.8125rem] tracking-[0.2em]",
};

interface StyleProps {
  variant?: Variant;
  size?: Size;
  className?: string;
}

export function buttonStyles({ variant = "primary", size = "md", className }: StyleProps = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

/** Native button */
export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />;
}

/** Internal route link styled as a button */
export function ButtonLink({
  to,
  variant,
  size,
  className,
  ...props
}: StyleProps & { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return <Link to={to} className={buttonStyles({ variant, size, className })} {...props} />;
}

/** External link styled as a button (opens in a new tab) */
export function ButtonAnchor({
  variant,
  size,
  className,
  children,
  ...props
}: StyleProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={buttonStyles({ variant, size, className })}
      {...props}
    >
      {children}
    </a>
  );
}

/** Understated text link with an arrow, used for secondary navigation */
export function ArrowLink({
  to,
  children,
  className,
  tone = "dark",
}: {
  to: string;
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <Link
      to={to}
      className={cn(
        "group inline-flex items-center gap-3 border-b pb-1.5 text-[0.8125rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300",
        tone === "dark"
          ? "border-gold text-ink hover:text-gold-deep"
          : "border-gold-light/60 text-ivory hover:text-gold-light",
        className,
      )}
    >
      {children}
      <ArrowRightIcon className="text-base transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}
