import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { SpinnerIcon } from "@/components/ui/Icons";
import { site } from "@/data/site";
import { useForm } from "@/hooks/useForm";
import { submitEnquiry, type EnquiryResult } from "@/lib/enquiries";
import {
  MESSAGE_MAX_LENGTH,
  contactTopics,
  emptyContact,
  validateContact,
  type ContactValues,
} from "@/lib/validation";
import { FormAlert, InputField, SelectField, SuccessPanel, TextAreaField } from "./fields";

function clean(values: ContactValues): ContactValues {
  return {
    ...values,
    fullName: values.fullName.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
  };
}

/** General contact enquiry form. */
export function ContactForm() {
  const form = useForm<ContactValues, EnquiryResult>({
    initial: emptyContact,
    validate: validateContact,
    submit: (values) => submitEnquiry("contact", clean(values)),
  });
  const { errors, status, result, values } = form;
  const successRef = useRef<HTMLDivElement>(null);
  const submitting = status === "submitting";

  useEffect(() => {
    if (status === "success") {
      successRef.current?.focus({ preventScroll: true });
      successRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [status]);

  if (status === "success" && result) {
    const firstName = values.fullName.trim().split(/\s+/)[0];
    return (
      <SuccessPanel panelRef={successRef} eyebrow="Message submitted" title={`Thank you, ${firstName}.`}>
        <p className="mt-5 max-w-xl text-lg leading-relaxed">
          We have your message and will reply by phone or email as soon as we can. Your reference is{" "}
          <span className="whitespace-nowrap text-ink">{result.reference}</span>.
        </p>
        {result.mode === "demo" && (
          <FormAlert tone="info" className="mt-6" title="Demonstration website">
            {site.name} is a fictional salon, so this message was not delivered to anyone. On a live
            site it would be sent to the salon's team.
          </FormAlert>
        )}
        <div className="mt-8">
          <Button variant="outline" onClick={() => form.reset()}>
            Send another message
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
      aria-label="Contact enquiry"
      aria-busy={submitting}
    >
      <fieldset disabled={submitting} className="grid min-w-0 gap-x-6 gap-y-7 sm:grid-cols-2">
        <legend className="sr-only">Your message</legend>

        <InputField
          label="Full name"
          type="text"
          autoComplete="name"
          error={errors.fullName}
          {...form.register("fullName")}
        />

        <InputField
          label="Phone number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="98765 43210"
          error={errors.phone}
          {...form.register("phone")}
        />

        <InputField
          label="Email address"
          type="email"
          inputMode="email"
          autoComplete="email"
          optional
          error={errors.email}
          {...form.register("email")}
        />

        <SelectField label="Topic" error={errors.topic} {...form.register("topic")}>
          <option value="" disabled>
            Choose a topic
          </option>
          {contactTopics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </SelectField>

        <TextAreaField
          label="Your message"
          limit={MESSAGE_MAX_LENGTH}
          rows={5}
          placeholder="How can we help?"
          error={errors.message}
          wrapperClassName="sm:col-span-2"
          {...form.register("message")}
        />
      </fieldset>

      {form.invalidCount > 0 && (
        <FormAlert tone="error" className="mt-6">
          {form.invalidCount === 1
            ? "Please check the highlighted field above."
            : `Please check the ${form.invalidCount} highlighted fields above.`}
        </FormAlert>
      )}

      {status === "error" && form.submitError && (
        <FormAlert tone="error" className="mt-6" title="Your message wasn't sent">
          {form.submitError}
        </FormAlert>
      )}

      <div className="mt-8">
        <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto sm:min-w-56">
          {submitting ? (
            <>
              <SpinnerIcon className="text-lg" />
              Sending…
            </>
          ) : status === "error" ? (
            "Try again"
          ) : (
            "Send Message"
          )}
        </Button>
      </div>

      <p className="sr-only" aria-live="polite">
        {submitting ? "Sending your message." : ""}
      </p>
    </form>
  );
}
