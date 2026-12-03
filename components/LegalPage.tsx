import PageHeader from "./PageHeader";
import SiteFooter from "./SiteFooter";
import { LEGAL_UPDATED } from "@/lib/site";
import ui from "./ui.module.css";
import styles from "./LegalPage.module.css";

/**
 * Shared layout for the legal pages (privacy, cookies, terms, accessibility,
 * sitemap): the dark page header, then the text on columns 1–8.
 */
export default function LegalPage({
  title,
  intro,
  showUpdated = true,
  children,
}: {
  title: React.ReactNode;
  intro: string;
  showUpdated?: boolean;
  children: React.ReactNode;
}) {
  return (
    <main>
      <PageHeader title={title} intro={intro} />
      <section className={ui.section}>
        <div className={`container ${styles.grid}`}>
          <article className={styles.prose}>
            {showUpdated && <p className={ui.label}>Last updated: {LEGAL_UPDATED}</p>}
            {children}
          </article>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

/**
 * Marks information the PackAhead consortium still has to supply (for
 * example the legal name and address). Clearly visible on purpose, so it is
 * never mistaken for final text. Remove each one once the details are known.
 */
export function ToConfirm({ children }: { children: React.ReactNode }) {
  return (
    <mark className={styles.toConfirm}>
      <span className={styles.toConfirmLabel}>To be confirmed:</span> {children}
    </mark>
  );
}
