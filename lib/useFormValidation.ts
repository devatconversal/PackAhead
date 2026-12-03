"use client";

import { useCallback, useState } from "react";

/** Messages per field name: shown when the field is empty or invalid. */
export type FieldMessages = Record<string, { missing: string; invalid?: string }>;

type FormField = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

function isField(el: Element): el is FormField {
  return el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement;
}

/**
 * Own error messages instead of the browser's: the form uses `noValidate`,
 * the native constraints (required, type="email") decide what is wrong, and
 * this hook turns that into our wording, shown under each field.
 *
 * - On submit: every field is checked and focus moves to the first error.
 * - After a field shows an error, it is re-checked as you type, so the
 *   message disappears as soon as the value is correct.
 */
export function useFormValidation(messages: FieldMessages) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const messageFor = useCallback(
    (field: FormField): string | undefined => {
      const m = messages[field.name];
      if (!m || field.validity.valid) return undefined;
      if (field.validity.valueMissing) return m.missing;
      return m.invalid ?? m.missing;
    },
    [messages]
  );

  /** Validates the whole form; returns true when everything is valid. */
  const validate = useCallback(
    (form: HTMLFormElement) => {
      const next: Record<string, string> = {};
      let first: FormField | undefined;
      for (const el of Array.from(form.elements)) {
        if (!isField(el)) continue;
        const msg = messageFor(el);
        if (msg) {
          next[el.name] = msg;
          first ??= el;
        }
      }
      setErrors(next);
      first?.focus();
      return !first;
    },
    [messageFor]
  );

  /** Re-checks one field while it shows an error (use as onChange/onInput). */
  const recheck = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      const el = e.target as Element;
      if (!isField(el) || !(el.name in errors)) return;
      const msg = messageFor(el);
      setErrors((prev) => {
        const next = { ...prev };
        if (msg) next[el.name] = msg;
        else delete next[el.name];
        return next;
      });
    },
    [errors, messageFor]
  );

  /** Props for a field: marks it invalid and links it to its message. */
  const fieldProps = (name: string, errorId: string) => ({
    "aria-invalid": name in errors ? (true as const) : undefined,
    "aria-describedby": name in errors ? errorId : undefined,
  });

  return { errors, validate, recheck, fieldProps };
}
