"use client";

import { useState } from "react";
import SwapButton from "@/components/SwapButton";
import { PRIVACY_HREF } from "@/lib/nav";
import { useFormValidation, type FieldMessages } from "@/lib/useFormValidation";
import ui from "@/components/ui.module.css";
import styles from "./contact.module.css";

const MESSAGES: FieldMessages = {
  firstName: { missing: "Please enter your first name." },
  lastName: { missing: "Please enter your last name." },
  email: {
    missing: "Please enter your email address.",
    invalid: "Please enter a valid email address, for example name@company.com.",
  },
  subject: { missing: "Please enter a subject." },
  message: { missing: "Please write your message." },
  consent: { missing: "Please agree to the privacy policy, so we can answer you." },
};

/**
 * Contact form. Required fields carry a *, errors appear under the field in
 * our own wording. No mail backend is connected yet: a valid form shows the
 * confirmation. Wire the submit to a route handler or form service once it
 * is decided who receives the messages.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const { errors, validate, recheck, fieldProps } = useFormValidation(MESSAGES);

  return (
    <div className={styles.formCard}>
      <h2 className={ui.h2Sm}>Send us a message</h2>

      {sent ? (
        <p className={`${ui.body} ${styles.thanks}`} role="status">
          Thank you for your message. The right partner will get back to you soon.
        </p>
      ) : (
        <form
          className={styles.form}
          noValidate
          onChange={recheck}
          onSubmit={(e) => {
            e.preventDefault();
            if (validate(e.currentTarget)) setSent(true);
          }}
        >
          <p className={styles.requiredNote}>
            Fields marked <span aria-hidden="true">*</span>
            <span className="sr-only">with an asterisk</span> are required.
          </p>
          <div className={styles.fieldGrid}>
            <Field name="firstName" label="FIRST NAME" autoComplete="given-name" required error={errors.firstName} fieldProps={fieldProps} />
            <Field name="lastName" label="LAST NAME" autoComplete="family-name" required error={errors.lastName} fieldProps={fieldProps} />
            <Field name="email" label="EMAIL" type="email" autoComplete="email" required error={errors.email} fieldProps={fieldProps} />
            <Field name="organisation" label="ORGANISATION" autoComplete="organization" fieldProps={fieldProps} />
          </div>
          <Field name="subject" label="SUBJECT" required error={errors.subject} fieldProps={fieldProps} />
          <Field name="message" label="MESSAGE" multiline required error={errors.message} fieldProps={fieldProps} />
          <div className={styles.consentWrap}>
            <div className={styles.consent}>
              <input
                id="c-consent"
                name="consent"
                type="checkbox"
                className={styles.check}
                required
                {...fieldProps("consent", "c-consent-error")}
              />
              <label htmlFor="c-consent">
                I agree that PackAhead uses my details to answer this message, as described in
                the <a href={PRIVACY_HREF}>privacy policy</a>.{" "}
                <span className={styles.required} aria-hidden="true">*</span>
              </label>
            </div>
            {errors.consent && (
              <p id="c-consent-error" className={styles.error}>
                {errors.consent}
              </p>
            )}
          </div>
          <div>
            <SwapButton type="submit" label="SEND MESSAGE" variant="light" />
          </div>
        </form>
      )}
    </div>
  );
}

function Field({
  name,
  label,
  type = "text",
  autoComplete,
  required,
  multiline,
  error,
  fieldProps,
}: {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  multiline?: boolean;
  error?: string;
  fieldProps: ReturnType<typeof useFormValidation>["fieldProps"];
}) {
  const id = `c-${name}`;
  const errorId = `${id}-error`;
  const common = {
    id,
    name,
    required,
    autoComplete,
    ...fieldProps(name, errorId),
  };
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && (
          <span className={styles.required} aria-hidden="true">
            {" "}*
          </span>
        )}
      </label>
      {multiline ? (
        <textarea {...common} rows={6} className={`${styles.input} ${styles.textarea}`} />
      ) : (
        <input {...common} type={type} className={styles.input} />
      )}
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
