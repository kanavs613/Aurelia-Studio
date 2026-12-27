import { getService } from "@/data/services";
import { site } from "@/data/site";
import { formatLongDate, formatTime } from "./dates";
import type { AppointmentValues } from "./validation";

/** Builds a wa.me deep link to the salon's (placeholder) WhatsApp number. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultWhatsappMessage = `Hello ${site.name}, I'd like to enquire about an appointment.`;

/**
 * Pre-fills a WhatsApp message from whatever the visitor has entered so far.
 * Empty fields are simply left out.
 */
export function appointmentWhatsappMessage(values: Partial<AppointmentValues>): string {
  const lines: string[] = [];
  const service = getService(values.service);

  if (values.fullName?.trim()) lines.push(`Name: ${values.fullName.trim()}`);
  if (service) lines.push(`Service: ${service.name}`);
  if (values.date) lines.push(`Preferred date: ${formatLongDate(values.date)}`);
  if (values.time) lines.push(`Preferred time: ${formatTime(values.time)}`);
  if (values.message?.trim()) lines.push(`Notes: ${values.message.trim()}`);

  if (lines.length === 0) return defaultWhatsappMessage;

  return [
    defaultWhatsappMessage,
    "",
    ...lines,
    "",
    "Please let me know if this is available. Thank you.",
  ].join("\n");
}
