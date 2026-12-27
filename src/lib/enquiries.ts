/**
 * Enquiry submission.
 *
 * This is an ENQUIRY system, not a booking engine: a submission is a request
 * that the salon follows up on. Nothing here confirms an appointment.
 *
 * Delivery:
 *  - If `VITE_ENQUIRY_ENDPOINT` is set at build time, the enquiry is sent to
 *    that URL as a JSON POST (your own API, Formspree, Basin, etc.).
 *  - Otherwise the site runs in demo mode: the request is validated and the
 *    full success / error flow is exercised, but nothing leaves the browser.
 *    The UI states this plainly so a visitor is never misled.
 */

export type EnquiryKind = "appointment" | "contact";

export interface EnquiryResult {
  reference: string;
  /** "live" when delivered to a configured endpoint, "demo" otherwise. */
  mode: "live" | "demo";
}

const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT?.trim() || "";

export const isDemoMode = ENDPOINT === "";

function makeReference(): string {
  const stamp = Date.now().toString(36).slice(-5).toUpperCase();
  const random = Math.random().toString(36).slice(2, 4).toUpperCase().padEnd(2, "X");
  return `AUR-${stamp}${random}`;
}

function wait(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
}

export async function submitEnquiry(
  kind: EnquiryKind,
  data: Record<string, string>,
): Promise<EnquiryResult> {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new Error(
      "You appear to be offline, so your enquiry could not be sent. Please check your connection and try again.",
    );
  }

  const reference = makeReference();

  if (isDemoMode) {
    // Simulated network latency so loading states behave as they would in production.
    await wait(900);
    return { reference, mode: "demo" };
  }

  let response: Response;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        kind,
        reference,
        submittedAt: new Date().toISOString(),
        ...data,
      }),
    });
  } catch {
    throw new Error(
      "We couldn't reach our enquiry service. Please try again in a moment, or message us on WhatsApp.",
    );
  }

  if (!response.ok) {
    throw new Error(
      "Your enquiry could not be sent just now. Please try again, or message us on WhatsApp.",
    );
  }

  return { reference, mode: "live" };
}
