import { useRef, useState, type ChangeEvent, type FormEvent } from "react";

export type FormStatus = "idle" | "submitting" | "success" | "error";

type Errors<T> = Partial<Record<keyof T, string>>;
type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

interface UseFormOptions<T, R> {
  initial: T;
  validate: (values: T) => Errors<T>;
  submit: (values: T) => Promise<R>;
}

/**
 * Small form controller shared by the appointment and contact forms.
 * - Validates on blur and on submit (errors appear once a field is touched).
 * - On an invalid submit, moves focus to the first field that needs attention.
 * - Tracks submitting / success / error states for clear user feedback.
 */
export function useForm<T extends Record<string, string>, R>({
  initial,
  validate,
  submit,
}: UseFormOptions<T, R>) {
  const [values, setValues] = useState<T>(initial);
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [result, setResult] = useState<R | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const allErrors = validate(values);
  const errors: Errors<T> = {};
  for (const key of Object.keys(allErrors) as Array<keyof T>) {
    if (attempted || touched[key]) errors[key] = allErrors[key];
  }
  const invalidCount = attempted ? Object.keys(allErrors).length : 0;

  const setValue = (name: keyof T, value: string) => {
    setValues((previous) => ({ ...previous, [name]: value }) as T);
  };

  const touch = (name: keyof T) => {
    setTouched((previous) => ({ ...previous, [name]: true }));
  };

  const register = (name: keyof T & string) => ({
    name,
    value: values[name],
    onChange: (event: ChangeEvent<FieldElement>) => setValue(name, event.target.value),
    onBlur: () => touch(name),
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    setAttempted(true);
    const current = validate(values);
    const firstInvalid = Object.keys(initial).find((key) => current[key as keyof T]);

    if (firstInvalid) {
      setStatus("idle");
      setSubmitError(null);
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setSubmitError(null);
    try {
      const outcome = await submit(values);
      setResult(outcome);
      setStatus("success");
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
      setStatus("error");
    }
  };

  const reset = (next: T = initial) => {
    setValues(next);
    setTouched({});
    setAttempted(false);
    setStatus("idle");
    setResult(null);
    setSubmitError(null);
  };

  return {
    values,
    errors,
    invalidCount,
    status,
    result,
    submitError,
    formRef,
    register,
    setValue,
    touch,
    handleSubmit,
    reset,
  };
}
