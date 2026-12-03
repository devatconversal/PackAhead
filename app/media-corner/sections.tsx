import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import ui from "@/components/ui.module.css";
import DocumentLibrary from "./DocumentLibrary";

export function MediaHeader() {
  return (
    <PageHeader
      title={
        <>
          Media corner.
        </>
      }
      intro="All public documents from the PackAhead project in one place, from deliverables and scientific publications to press releases. Free to read and download."
    />
  );
}

export function MediaLibrary() {
  return (
    <section className={ui.section}>
      <div className="container">
        <DocumentLibrary />
      </div>
    </section>
  );
}

export function MediaCta() {
  return (
    <CtaBand
      flushTop
      title="Can't find what you need?"
      text="For press requests, interviews or a document that is not listed yet, get in touch with the project team."
      href="/contact"
      label="CONTACT US"
    />
  );
}
