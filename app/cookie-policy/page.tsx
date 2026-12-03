import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Cookie policy — PackAhead",
  description: "The PackAhead website does not use tracking, analytics or advertising cookies.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title={
        <>
          Cookie <br />
          policy.
        </>
      }
      intro="Short version: this website does not track you."
    >
      <h2>What cookies are</h2>
      <p>
        Cookies are small text files a website stores in your browser. Some are needed for
        a site to work; others are used to measure visits or to show advertising.
      </p>

      <h2>What this website uses</h2>
      <p>
        The PackAhead website does not use analytics, tracking or advertising cookies, and
        it does not load content from social networks or advertising services. That is
        why you do not see a cookie banner.
      </p>
      <p>
        The fonts and images are served from this website itself, so visiting a page does
        not share your data with third parties.
      </p>

      <h2>Links to other websites</h2>
      <p>
        This website links to partner websites, LinkedIn and CORDIS. Once you follow such a
        link, the cookie policy of that website applies.
      </p>

      <h2>If this changes</h2>
      <p>
        Should we add a tool that uses cookies, such as visitor statistics, we will update
        this page and ask for your consent first where the law requires it.
      </p>

      <h2>Questions</h2>
      <p>
        Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. How we handle the
        data you send through the forms is explained in the{" "}
        <Link href="/privacy-policy">privacy policy</Link>.
      </p>
    </LegalPage>
  );
}
