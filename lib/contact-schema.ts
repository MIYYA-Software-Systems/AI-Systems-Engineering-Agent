export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  subject: 150,
  message: 5000,
  bodyBytes: 32 * 1024,
} as const;

const EMAIL =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

export type ContactFields = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string;
};

export type FieldErrors = Partial<
  Record<"name" | "email" | "subject" | "message", string>
>;

function hasDisallowedControl(value: string, allowNewlines: boolean) {
  for (const char of value) {
    const code = char.charCodeAt(0);
    if (allowNewlines && code === 10) continue;
    if (code < 32 || code === 127) return true;
  }
  return false;
}

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function readContactFields(input: unknown): ContactFields {
  const record =
    input && typeof input === "object"
      ? (input as Record<string, unknown>)
      : {};
  return {
    name: clean(record.name),
    email: clean(record.email),
    subject: clean(record.subject),
    message: clean(record.message),
    company: clean(record.company),
  };
}

export function validateContact(fields: ContactFields): FieldErrors {
  const errors: FieldErrors = {};

  if (!fields.name || fields.name.length > CONTACT_LIMITS.name) {
    errors.name = "Enter your name.";
  } else if (hasDisallowedControl(fields.name, false)) {
    errors.name = "Use letters, numbers, and ordinary punctuation.";
  }

  if (
    fields.email.length < 3 ||
    fields.email.length > CONTACT_LIMITS.email ||
    !EMAIL.test(fields.email)
  ) {
    errors.email = "Enter a valid email address.";
  } else if (hasDisallowedControl(fields.email, false)) {
    errors.email = "Enter a valid email address.";
  }

  if (!fields.subject || fields.subject.length > CONTACT_LIMITS.subject) {
    errors.subject = "Enter a subject.";
  } else if (hasDisallowedControl(fields.subject, false)) {
    errors.subject = "Use letters, numbers, and ordinary punctuation.";
  }

  if (!fields.message || fields.message.length > CONTACT_LIMITS.message) {
    errors.message = "Enter a message.";
  } else if (hasDisallowedControl(fields.message, true)) {
    errors.message = "Remove unusual control characters from the message.";
  }

  return errors;
}
