import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { AlertIcon, CheckIcon } from "@/components/ui/Icons";
import { cn } from "@/utils/cn";

interface FieldBaseProps {
  label: string;
  error?: string;
  hint?: ReactNode;
  optional?: boolean;
  /** Class for the field wrapper (useful for grid spans) */
  wrapperClassName?: string;
}

const controlClass =
  "block w-full border bg-white/70 px-4 text-base text-ink placeholder:text-muted/80 transition-colors duration-200 focus:border-ink focus:ring-1 focus:ring-ink focus:outline-none disabled:cursor-not-allowed disabled:opacity-60";

function borderClass(error?: string) {
  return error ? "border-error" : "border-ink/20 hover:border-ink/40";
}

interface ShellProps extends FieldBaseProps {
  id: string;
  children: ReactNode;
  aside?: ReactNode;
}

function FieldShell({ id, label, error, hint, optional, wrapperClassName, children, aside }: ShellProps) {
  return (
    <div className={wrapperClassName}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium tracking-wide text-ink">
          {label}
          {!optional && (
            <span className="text-gold-deep" aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </label>
        {(optional || aside) && (
          <span className="flex shrink-0 items-baseline gap-3">
            {optional && (
              <span className="text-[0.6875rem] uppercase tracking-[0.18em] text-muted">Optional</span>
            )}
            {aside}
          </span>
        )}
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm leading-snug text-error">
          <AlertIcon className="mt-0.5 shrink-0 text-base" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-sm leading-snug text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: ReactNode) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

/* --------------------------------- Input --------------------------------- */

type InputFieldProps = FieldBaseProps & Omit<InputHTMLAttributes<HTMLInputElement>, "id">;

export function InputField({
  label,
  error,
  hint,
  optional,
  wrapperClassName,
  className,
  ...props
}: InputFieldProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} optional={optional} wrapperClassName={wrapperClassName}>
      <input
        id={id}
        required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(controlClass, "h-12", borderClass(error), className)}
        {...props}
      />
    </FieldShell>
  );
}

/* --------------------------------- Select -------------------------------- */

type SelectFieldProps = FieldBaseProps & Omit<SelectHTMLAttributes<HTMLSelectElement>, "id">;

export function SelectField({
  label,
  error,
  hint,
  optional,
  wrapperClassName,
  className,
  children,
  ...props
}: SelectFieldProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} optional={optional} wrapperClassName={wrapperClassName}>
      <div className="relative">
        <select
          id={id}
          required={!optional}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error, hint)}
          className={cn(
            controlClass,
            "h-12 appearance-none pr-11",
            props.value === "" && "text-muted",
            borderClass(error),
            className,
          )}
          {...props}
        >
          {children}
        </select>
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-ink-soft"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="m5 9 7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </FieldShell>
  );
}

/* -------------------------------- Textarea ------------------------------- */

type TextAreaFieldProps = FieldBaseProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> & { value: string; limit?: number };

export function TextAreaField({
  label,
  error,
  hint,
  optional,
  wrapperClassName,
  className,
  limit,
  ...props
}: TextAreaFieldProps) {
  const id = useId();
  const length = props.value.length;
  return (
    <FieldShell
      id={id}
      label={label}
      error={error}
      hint={hint}
      optional={optional}
      wrapperClassName={wrapperClassName}
      aside={
        limit ? (
          <span
            className={cn(
              "text-xs tabular-nums",
              length > limit ? "text-error" : "text-muted",
            )}
            aria-hidden="true"
          >
            {length}/{limit}
          </span>
        ) : undefined
      }
    >
      <textarea
        id={id}
        required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(controlClass, "min-h-32 resize-y py-3 leading-relaxed", borderClass(error), className)}
        {...props}
      />
    </FieldShell>
  );
}

/* ------------------------------ Form feedback ----------------------------- */

export function FormAlert({
  tone,
  title,
  children,
  className,
}: {
  tone: "error" | "info";
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      role={tone === "error" ? "alert" : undefined}
      className={cn(
        "flex gap-3 border-l-2 px-4 py-3.5 text-[0.9375rem] leading-relaxed",
        tone === "error" ? "border-error bg-error/[0.06] text-error" : "border-gold bg-cream text-ink-soft",
        className,
      )}
    >
      {tone === "error" && <AlertIcon className="mt-1 shrink-0 text-lg" />}
      <div>
        {title && <p className="font-medium text-ink">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}

/** Shared frame for the "enquiry submitted" state. */
export function SuccessPanel({
  eyebrow,
  title,
  children,
  panelRef,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  panelRef: Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="status"
      className="animate-fade-up border border-ink/10 bg-white/60 p-7 outline-none sm:p-10"
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-success/40 text-2xl text-success">
        <CheckIcon />
      </span>
      <p className="mt-6 text-xs font-medium uppercase tracking-[0.24em] text-success">{eyebrow}</p>
      <h2 className="mt-3 text-4xl leading-tight font-light sm:text-5xl">{title}</h2>
      {children}
    </div>
  );
}
