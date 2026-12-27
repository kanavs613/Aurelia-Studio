import { cn } from "@/utils/cn";

/** AURELIA STUDIO wordmark lock-up. */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={cn("inline-flex flex-col items-center leading-none", className)}>
      <span
        className={cn(
          "pl-[0.32em] font-serif text-[1.375rem] font-medium tracking-[0.32em] lg:text-2xl",
          tone === "dark" ? "text-ink" : "text-ivory",
        )}
      >
        AURELIA
      </span>
      <span
        className={cn(
          "mt-1.5 pl-[0.62em] text-[0.5625rem] font-medium uppercase tracking-[0.62em]",
          tone === "dark" ? "text-gold-deep" : "text-gold-light",
        )}
      >
        Studio
      </span>
    </span>
  );
}
