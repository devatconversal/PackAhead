import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { ToConfirm } from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Terms of use — PackAhead",
  description: "The terms that apply when you use the PackAhead website and its documents.",
};

export default function TermsOfUsePage() {
  return (
    <LegalPage
      title={
        <>
          Terms <br />
          of use.
        </>
      }
      intro="The terms that apply when you visit this website or use its documents."
    >
      <h2>About this website</h2>
      <p>
        This website presents PackAhead, a project funded by the European Union under
        Horizon Europe (Grant Agreement No. 101287475). It is run by{" "}
        <ToConfirm>legal name and address of the organisation that runs the website</ToConfirm>{" "}
        on behalf of the PackAhead consortium. By using the website you accept these
        terms.
      </p>

      <h2>Information on this website</h2>
      <p>
        We take care to keep the information accurate and up to date. It is provided for
        general information only. Research results can change as the project progresses,
        so the website gives no guarantee that the information is complete or correct at
        all times.
      </p>
      <p>
        Views and opinions expressed are those of the author(s) only and do not necessarily
        reflect those of the European Union or the European Research Executive Agency.
        Neither the European Union nor the granting authority can be held responsible for
        them.
      </p>

      <h2>Documents and intellectual property</h2>
      <p>
        Texts, images and the design of this website belong to the PackAhead consortium,
        unless stated otherwise. Partner names and logos belong to the partners.
      </p>
      <p>
        Documents in the <Link href="/media-corner">media corner</Link> may be read and
        shared for non-commercial purposes, with a reference to PackAhead. Documents marked
        &ldquo;open access&rdquo; follow the licence stated in the document itself.
      </p>

      <h2>Links to other websites</h2>
      <p>
        We link to partner websites and other sources. We are not responsible for the
        content or the privacy practices of those websites.
      </p>

      <h2>Liability</h2>
      <p>
        We are not liable for damage resulting from the use of this website or its
        information, or from the website being temporarily unavailable, except where the
        law does not allow such a limitation.
      </p>

      <h2>Applicable law</h2>
      <p>
        These terms are governed by <ToConfirm>applicable law, for example Belgian law</ToConfirm>.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
