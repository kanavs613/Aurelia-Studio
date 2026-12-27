import { getService } from "@/data/services";
import {
  BOOKING_WINDOW_DAYS,
  addDaysISO,
  isSlotPast,
  parseISODate,
  slotsForDate,
  todayISO,
} from "./dates";

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export const MESSAGE_MAX_LENGTH = 500;

/* ------------------------------- primitives ------------------------------ */

export function normalisePhone(value: string): string {
  return value.replace(/[\s\-().]/g, "");
}

/**
 * Indian mobile numbers: 10 digits starting 6–9, with an optional
 * +91 / 91 / 0 prefix. Spaces, dashes, dots and brackets are ignored.
 */
export function isValidPhone(value: string): boolean {
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(normalisePhone(value));
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

function validateName(value: string): string | undefined {
  const name = value.trim();
  if (!name) return "Please enter your full name.";
  if (name.length < 2) return "Your name should be at least 2 characters.";
  if (!/\p{L}/u.test(name)) return "Please enter a valid name.";
  return undefined;
}

function validatePhone(value: string): string | undefined {
  if (!value.trim()) return "Please enter your phone number.";
  if (!isValidPhone(value)) return "Enter a valid 10-digit mobile number, e.g. 98765 43210.";
  return undefined;
}

function validateOptionalEmail(value: string): string | undefined {
  if (!value.trim()) return undefined;
  if (!isValidEmail(value)) return "Enter a valid email address, or leave this field blank.";
  return undefined;
}

/* ------------------------------ appointment ------------------------------ */

export type AppointmentValues = {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
};

export const emptyAppointment: AppointmentValues = {
  fullName: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

export function validateAppointment(
  values: AppointmentValues,
  now: Date = new Date(),
): FieldErrors<AppointmentValues> {
  const errors: FieldErrors<AppointmentValues> = {};

  const name = validateName(values.fullName);
  if (name) errors.fullName = name;

  const phone = validatePhone(values.phone);
  if (phone) errors.phone = phone;

  const email = validateOptionalEmail(values.email);
  if (email) errors.email = email;

  if (!values.service) {
    errors.service = "Please select a service.";
  } else if (!getService(values.service)) {
    errors.service = "Please select a service from the list.";
  }

  let dateIsUsable = false;
  if (!values.date) {
    errors.date = "Please choose your preferred date.";
  } else if (!parseISODate(values.date)) {
    errors.date = "Please enter a valid date.";
  } else if (values.date < todayISO(now)) {
    errors.date = "That date has passed. Please choose today or a later date.";
  } else if (values.date > addDaysISO(BOOKING_WINDOW_DAYS, now)) {
    errors.date = `Please choose a date within the next ${BOOKING_WINDOW_DAYS} days.`;
  } else {
    dateIsUsable = true;
  }

  if (!values.time) {
    errors.time = "Please choose your preferred time.";
  } else if (dateIsUsable) {
    if (!slotsForDate(values.date).includes(values.time)) {
      errors.time = "Please choose a time within our opening hours for that day.";
    } else if (isSlotPast(values.date, values.time, now)) {
      errors.time = "That time has already passed today. Please choose a later time.";
    }
  }

  if (values.message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Please keep your message under ${MESSAGE_MAX_LENGTH} characters.`;
  }

  return errors;
}

/* -------------------------------- contact -------------------------------- */

export type ContactValues = {
  fullName: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
};

export const emptyContact: ContactValues = {
  fullName: "",
  phone: "",
  email: "",
  topic: "",
  message: "",
};

export const contactTopics = [
  "General enquiry",
  "Services and pricing",
  "Bridal and events",
  "Feedback",
  "Something else",
];

export function validateContact(values: ContactValues): FieldErrors<ContactValues> {
  const errors: FieldErrors<ContactValues> = {};

  const name = validateName(values.fullName);
  if (name) errors.fullName = name;

  const phone = validatePhone(values.phone);
  if (phone) errors.phone = phone;

  const email = validateOptionalEmail(values.email);
  if (email) errors.email = email;

  if (!values.topic) errors.topic = "Please choose a topic.";

  const message = values.message.trim();
  if (!message) {
    errors.message = "Please write a short message.";
  } else if (message.length < 10) {
    errors.message = "Please add a little more detail (at least 10 characters).";
  } else if (values.message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Please keep your message under ${MESSAGE_MAX_LENGTH} characters.`;
  }

  return errors;
}
