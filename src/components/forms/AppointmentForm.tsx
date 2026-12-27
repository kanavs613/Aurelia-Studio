import { useEffect, useRef, type ChangeEvent } from "react";
import { Button, ButtonAnchor } from "@/components/ui/Button";
import { SpinnerIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { categoryLabel, formatPrice, getService, serviceCategories, services } from "@/data/services";
import { site } from "@/data/site";
import { useForm } from "@/hooks/useForm";
import {
  BOOKING_WINDOW_DAYS,
  addDaysISO,
  formatLongDate,
  formatTime,
  isSlotPast,
  slotsForDate,
  todayISO,
} from "@/lib/dates";
import { submitEnquiry, type EnquiryResult } from "@/lib/enquiries";
import {
  MESSAGE_MAX_LENGTH,
  emptyAppointment,
  validateAppointment,
  type AppointmentValues,
} from "@/lib/validation";
import { appointmentWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";
import { FormAlert, InputField, SelectField, SuccessPanel, TextAreaField } from "./fields";

function clean(values: AppointmentValues): AppointmentValues {
  return {
    ...values,
    fullName: values.fullName.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
  };
}

interface AppointmentFormProps {
  /** Pre-selects a service, e.g. when arriving from a service card. */
  initialService?: string;
}

/**
 * Appointment ENQUIRY form.
 * Submitting sends a request only — the salon confirms availability afterwards.
 */
export function AppointmentForm({ initialService = "" }: AppointmentFormProps) {
  const preselected = getService(initialService)?.id ?? "";

  const form = useForm<AppointmentValues, EnquiryResult>({
    initial: { ...emptyAppointment, service: preselected },
    validate: (values) => validateAppointment(values),
    submit: (values) => submitEnquiry("appointment", clean(values)),
  });
  const { values, errors, status, result } = form;

  const successRef = useRef<HTMLDivElement>(null);
  const setValue = form.setValue;

  // Follow the URL if the visitor picks a different service while the form is open.
  useEffect(() => {
    if (preselected) setValue("service", preselected);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preselected]);

  useEffect(() => {
    if (status === "success") {
      successRef.current?.focus({ preventScroll: true });
      successRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [status]);

  const today = todayISO();
  const maxDate = addDaysISO(BOOKING_WINDOW_DAYS);
  const slots = slotsForDate(values.date);
  const availableSlots = slots.filter((slot) => !isSlotPast(values.date, slot));
  const noTimesLeftToday = values.date === today && availableSlots.length === 0;

  const dateProps = form.register("date");
  const handleDateChange = (event: ChangeEvent<HTMLInputElement>) => {
    dateProps.onChange(event);
    const next = event.target.value;
    // Drop a previously chosen time if it isn't offered on the new date.
    if (values.time && (!slotsForDate(next).includes(values.time) || isSlotPast(next, values.time))) {
      setValue("time", "");
    }
  };

  const whatsappHref = whatsappUrl(appointmentWhatsappMessage(values));
  const submitting = status === "submitting";

  if (status === "success" && result) {
    const service = getService(values.service);
    const firstName = values.fullName.trim().split(/\s+/)[0];

    return (
      <SuccessPanel panelRef={successRef} eyebrow="Enquiry submitted" title={`Thank you, ${firstName}.`}>
        <p className="mt-5 max-w-xl text-lg leading-relaxed">
          We have your appointment enquiry.{" "}
          <strong className="font-medium text-ink">This is not yet a confirmed booking.</strong> Our
          team will check availability and contact you on{" "}
          <span className="whitespace-nowrap text-ink">{values.phone.trim()}</span> to confirm, or to
          suggest the closest alternative time.
        </p>

        <dl className="mt-8 grid gap-x-8 gap-y-5 border-y border-ink/10 py-6 sm:grid-cols-2">
          {[
            { term: "Reference", detail: result.reference },
            { term: "Service", detail: service?.name ?? "—" },
            { term: "Requested date", detail: formatLongDate(values.date) },
            { term: "Requested time", detail: formatTime(values.time) },
          ].map((row) => (
            <div key={row.term}>
              <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-muted">
                {row.term}
              </dt>
              <dd className="mt-1 text-ink">{row.detail}</dd>
            </div>
          ))}
        </dl>

        {result.mode === "demo" && (
          <FormAlert tone="info" className="mt-6" title="Demonstration website">
            {site.name} is a fictional salon, so this enquiry was not delivered to anyone. On a live
            site it would be sent to the salon's team.
          </FormAlert>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonAnchor href={whatsappHref} variant="primary">
            <WhatsAppIcon className="text-lg" />
            Send details on WhatsApp
          </ButtonAnchor>
          <Button variant="outline" onClick={() => form.reset({ ...emptyAppointment })}>
            Make another enquiry
          </Button>
        </div>
      </SuccessPanel>
    );
  }

  return (
    <form
      ref={form.formRef}
      onSubmit={form.handleSubmit}
      noValidate
      aria-label="Appointment enquiry"
      aria-busy={submitting}
    >
      <p className="mb-8 text-sm text-muted">
        Fields marked <span className="text-gold-deep">*</span> are required.
      </p>

      <fieldset disabled={submitting} className="grid min-w-0 gap-x-6 gap-y-7 sm:grid-cols-2">
        <legend className="sr-only">Your details and preferred appointment</legend>

        <InputField
          label="Full name"
          type="text"
          autoComplete="name"
          placeholder="e.g. Ananya Rao"
          error={errors.fullName}
          {...form.register("fullName")}
        />

        <InputField
          label="Phone number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="98765 43210"
          hint="10-digit mobile number. +91 is optional."
          error={errors.phone}
          {...form.register("phone")}
        />

        <InputField
          label="Email address"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          optional
          error={errors.email}
          {...form.register("email")}
        />

        <SelectField label="Select service" error={errors.service} {...form.register("service")}>
          <option value="" disabled>
            Choose a service
          </option>
          {serviceCategories.map((category) => (
            <optgroup key={category.id} label={categoryLabel[category.id]}>
              {services
                .filter((service) => service.category === category.id)
                .map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name} — from ₹{formatPrice(service.priceFrom)}
                  </option>
                ))}
            </optgroup>
          ))}
        </SelectField>

        <InputField
          label="Preferred appointment date"
          type="date"
          min={today}
          max={maxDate}
          error={errors.date}
          hint={`Today or any date in the next ${BOOKING_WINDOW_DAYS} days.`}
          {...dateProps}
          onChange={handleDateChange}
        />

        <SelectField
          label="Preferred time"
          error={errors.time}
          hint={
            noTimesLeftToday
              ? "No appointment times remain today — please choose another date."
              : "Mon–Sat 10 AM – 8 PM · Sun 11 AM – 6 PM"
          }
          {...form.register("time")}
        >
          <option value="" disabled>
            Choose a time
          </option>
          {slots.map((slot) => {
            const past = isSlotPast(values.date, slot);
            return (
              <option key={slot} value={slot} disabled={past}>
                {formatTime(slot)}
                {past ? " (passed)" : ""}
              </option>
            );
          })}
        </SelectField>

        <TextAreaField
          label="Additional message"
          optional
          limit={MESSAGE_MAX_LENGTH}
          rows={4}
          placeholder="Anything we should know — hair length, a look you have in mind, allergies or sensitivities."
          error={errors.message}
          wrapperClassName="sm:col-span-2"
          {...form.register("message")}
        />
      </fieldset>

      <FormAlert tone="info" className="mt-8">
        <strong className="font-medium text-ink">This is an enquiry, not a confirmed booking.</strong>{" "}
        We'll contact you to confirm availability before your appointment is reserved.
      </FormAlert>

      {form.invalidCount > 0 && (
        <FormAlert tone="error" className="mt-4">
          {form.invalidCount === 1
            ? "Please check the highlighted field above."
            : `Please check the ${form.invalidCount} highlighted fields above.`}
        </FormAlert>
      )}

      {status === "error" && form.submitError && (
        <FormAlert tone="error" className="mt-4" title="Your enquiry wasn't sent">
          {form.submitError}
        </FormAlert>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={submitting} className="sm:min-w-56">
          {submitting ? (
            <>
              <SpinnerIcon className="text-lg" />
              Sending enquiry…
            </>
          ) : status === "error" ? (
            "Try again"
          ) : (
            "Send Enquiry"
          )}
        </Button>
        <ButtonAnchor href={whatsappHref} variant="outline" size="lg">
          <WhatsAppIcon className="text-lg" />
          Enquire on WhatsApp
        </ButtonAnchor>
      </div>
      <p className="mt-4 text-sm text-muted">
        The WhatsApp option opens a chat with your details pre-filled. Placeholder number:{" "}
        {site.whatsappDisplay}.
      </p>

      <p className="sr-only" aria-live="polite">
        {submitting ? "Sending your enquiry." : ""}
      </p>
    </form>
  );
}
