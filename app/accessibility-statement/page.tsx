import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Accessibility statement — PackAhead",
  description: "How accessible the PackAhead website is, what is not yet in order, and how to report a problem.",
};

export default function AccessibilityStatementPage() {
  return (
    <LegalPage
      title={
        <>
          Accessibility <br />
          statement.
        </>
      }
      intro="We want everyone to be able to use this website, whatever device or assistive technology they use."
    >
      <h2>Our aim</h2>
      <p>
        The PackAhead website aims to meet the Web Content Accessibility Guidelines (WCAG)
        2.1 at level AA, the standard the European accessibility norm EN 301 549 refers
        to.
      </p>

      <h2>What we did</h2>
      <ul>
        <li>Every page has one main heading and a logical heading structure.</li>
        <li>Every form field has a visible label, and required fields are marked.</li>
        <li>The website works with a keyboard and adapts to every screen size.</li>
        <li>Animations stop when you ask your device to reduce motion.</li>
        <li>Images that carry information have a text alternative.</li>
      </ul>

      <h2>Compliance status</h2>
      <p>
        This website is <strong>partially compliant</strong> with WCAG 2.1 level AA. We
        know of the following issues and are working on them:
      </p>
      <ul>
        <li>
          Small blue links on a light-blue panel (such as &ldquo;Visit website&rdquo; on the
          coordinator block) have a contrast of 4.4:1, just under the 4.5:1 the guidelines
          ask for small text.
        </li>
        <li>
          Some documents in the media corner are PDF files that may not be fully accessible
          with a screen reader.
        </li>
      </ul>

      <h2>Report a problem</h2>
      <p>
        Do you run into a barrier on this website, or do you need information in another
        format? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We aim to
        answer within ten working days.
      </p>

      <h2>About this statement</h2>
      <p>
        This statement was prepared on 3 December 2026, based on a review of the website by
        the team that built it.
      </p>
    </LegalPage>
  );
}
