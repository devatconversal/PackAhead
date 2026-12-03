import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { ToConfirm } from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Privacy policy — PackAhead",
  description: "How the PackAhead website handles the personal data you share through the contact and newsletter forms.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title={
        <>
          Privacy <br />
          policy.
        </>
      }
      intro="What personal data this website collects, why, and what you can do about it."
    >
      <p>
        PackAhead is a European project funded under Horizon Europe (Grant Agreement No.
        101287475). This website shares news and results from the project. You can visit
        it without giving us any personal data. We only receive personal data when you
        choose to send a message or subscribe to the newsletter.
      </p>

      <h2>Who is responsible</h2>
      <p>
        The controller of your personal data is{" "}
        <ToConfirm>legal name, address and company number of the organisation that runs this website on behalf of the consortium</ToConfirm>
        . For any question about your data, write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>What we collect</h2>
      <h3>Contact form</h3>
      <p>
        Your first and last name, email address, organisation (optional), the subject and
        your message.
      </p>
      <h3>Newsletter</h3>
      <p>Your name, email address, and optionally your company and sector.</p>
      <p>
        We do not use this data for anything else, we do not sell it, and we do not use it
        for automated decisions or profiling.
      </p>

      <h2>Why, and on what basis</h2>
      <ul>
        <li>
          <strong>To answer your message.</strong> We use your details only to reply to
          you. The legal basis is your consent, which you give with the checkbox on the
          form.
        </li>
        <li>
          <strong>To send you the newsletter.</strong> We use your details to send project
          news and, with your sector, to understand who follows the project. The legal
          basis is your consent. Every newsletter has a link to unsubscribe.
        </li>
      </ul>

      <h2>Who receives your data</h2>
      <p>
        Messages from the contact form go to{" "}
        <ToConfirm>who receives the messages (organisation or team)</ToConfirm>. When your
        question is about the work of a specific partner, we may forward it to that
        partner in the PackAhead consortium.
      </p>
      <p>
        The newsletter is sent with <ToConfirm>name of the newsletter tool</ToConfirm>,
        which stores the subscriber list on our behalf. The website is hosted by Vercel.
        These providers only process data on our instructions.
      </p>

      <h2>How long we keep it</h2>
      <ul>
        <li>
          Contact messages: <ToConfirm>retention period, for example 2 years after the last contact</ToConfirm>.
        </li>
        <li>Newsletter details: until you unsubscribe.</li>
      </ul>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete your data, to limit or object to how we use
        it, and to receive it in a portable format. You can withdraw your consent at any
        time; this does not affect what we did before. Send your request to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      <p>
        If you believe we handle your data incorrectly, you can file a complaint with the
        data protection authority in your country.
      </p>

      <h2>Cookies</h2>
      <p>
        How this website uses cookies is explained in the{" "}
        <Link href="/cookie-policy">cookie policy</Link>.
      </p>

      <h2>Changes</h2>
      <p>
        We may update this policy when the website or the law changes. The date at the top
        shows the latest version.
      </p>
    </LegalPage>
  );
}
