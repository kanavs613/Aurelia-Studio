import { cn } from "@/utils/cn";

export interface FilterOption<T extends string> {
  id: T;
  label: string;
  count?: number;
}

interface FilterTabsProps<T extends string> {
  /** Accessible name for the group, e.g. "Filter services by category" */
  label: string;
  options: FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/** Text-style category filter shared by the Services and Gallery pages. */
export function FilterTabs<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: FilterTabsProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex flex-wrap gap-x-6 sm:gap-x-8", className)}
    >
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={cn(
              "relative shrink-0 py-3 text-[0.8125rem] font-medium uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-300",
              "after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300",
              active
                ? "text-ink after:scale-x-100"
                : "text-muted after:scale-x-0 hover:text-ink hover:after:scale-x-100",
            )}
          >
            {option.label}
            {typeof option.count === "number" && (
              <span className="ml-1.5 align-top text-[0.625rem] tracking-normal text-gold-deep">
                {option.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
