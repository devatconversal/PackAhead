"use client";

import { useState } from "react";
import { PRIVACY_HREF } from "@/lib/nav";
import { useFormValidation, type FieldMessages } from "@/lib/useFormValidation";
import SwapButton from "./SwapButton";
import styles from "./NewsletterForm.module.css";

const SECTORS = [
  "Food and beverage production",
  "Packaging production and converting",
  "Retail and distribution",
  "Recycling and waste management",
  "Pulp, paper and bio-based materials",
  "AI and digitalisation",
  "Research and education",
  "Government and policy",
  "Other",
];

const MESSAGES: FieldMessages = {
  name: { missing: "Please enter your name." },
  email: {
    missing: "Please enter your email address.",
    invalid: "Please enter a valid email address, for example name@company.com.",
  },
  consent: { missing: "Please agree to the privacy policy to subscribe." },
};

/**
 * Newsletter sign-up in the footer. Required fields carry a *, errors appear
 * under the field in our own wording. There is no mailing provider wired up
 * yet: a valid form shows the confirmation. Connect the submit to the
 * provider (or a route handler) when it is chosen.
 */
export default function NewsletterForm() {
  const [sent, setSent] = useState(false);
  const { errors, validate, recheck, fieldProps } = useFormValidation(MESSAGES);

  if (sent) {
    return (
      <p className={styles.thanks} role="status">
        Thank you. You will receive a confirmation email shortly.
      </p>
    );
  }

  return (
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
      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="nl-name" className={styles.label}>
            NAME<Star />
          </label>
          <input id="nl-name" name="name" type="text" className={styles.input} autoComplete="name" required {...fieldProps("name", "nl-name-error")} />
          <FieldError id="nl-name-error" message={errors.name} />
        </div>
        <div className={styles.field}>
          <label htmlFor="nl-company" className={styles.label}>COMPANY</label>
          <input id="nl-company" name="company" type="text" className={styles.input} autoComplete="organization" />
        </div>
        <div className={styles.field}>
          <label htmlFor="nl-email" className={styles.label}>
            EMAIL<Star />
          </label>
          <input id="nl-email" name="email" type="email" className={styles.input} autoComplete="email" required {...fieldProps("email", "nl-email-error")} />
          <FieldError id="nl-email-error" message={errors.email} />
        </div>
        <div className={styles.field}>
          <label htmlFor="nl-sector" className={styles.label}>SECTOR</label>
          <select id="nl-sector" name="sector" className={styles.input} defaultValue="">
            <option value="">Choose your sector</option>
            {SECTORS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
      <div className={styles.consentWrap}>
        <div className={styles.consent}>
          <input id="nl-ok" name="consent" type="checkbox" className={styles.check} required {...fieldProps("consent", "nl-ok-error")} />
          <label htmlFor="nl-ok">
            I agree that PackAhead stores these details to send me the newsletter, as
            described in the <a href={PRIVACY_HREF}>privacy policy</a>.<Star />
          </label>
        </div>
        <FieldError id="nl-ok-error" message={errors.consent} />
      </div>
      <div>
        <SwapButton type="submit" label="SUBSCRIBE TO THE NEWSLETTER" />
      </div>
    </form>
  );
}

function Star() {
  return (
    <span className={styles.required} aria-hidden="true">
      {" "}*
    </span>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className={styles.error}>
      {message}
    </p>
  );
}
