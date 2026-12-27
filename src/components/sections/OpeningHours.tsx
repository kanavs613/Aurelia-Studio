import { openingHours } from "@/data/site";
import { formatTime } from "@/lib/dates";
import { cn } from "@/utils/cn";

/** Weekly opening hours with today's row highlighted. */
export function OpeningHours({ className }: { className?: string }) {
  const today = new Date().getDay();

  return (
    <dl className={cn("divide-y divide-ink/10 border-y border-ink/10 text-base", className)}>
      {openingHours.map((entry) => {
        const isToday = entry.day === today;
        return (
          <div
            key={entry.day}
            className={cn("flex items-baseline justify-between gap-4 py-2.5", isToday && "text-ink")}
          >
            <dt className={cn(isToday && "font-medium")}>
              {entry.label}
              {isToday && (
                <span className="ml-2.5 text-[0.625rem] font-medium uppercase tracking-[0.2em] text-gold-deep">
                  Today
                </span>
              )}
            </dt>
            <dd className={cn("whitespace-nowrap tabular-nums", isToday && "font-medium")}>
              {formatTime(entry.open)} – {formatTime(entry.close)}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
