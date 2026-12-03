import type { Metadata } from "next";
import Link from "next/link";
import AuroraBackground from "@/components/AuroraBackground";
import SiteNav from "@/components/SiteNav";
import SwapButton from "@/components/SwapButton";
import { CONTACT_HREF } from "@/lib/nav";
import header from "@/components/PageHeader.module.css";
import NotFoundField from "./not-found-field";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found — PackAhead",
  robots: { index: false },
};

/**
 * 404: one viewport, no footer. The dark header card fills the screen with
 * the navigation, the "missing link" illustration and a way back.
 */
export default function NotFound() {
  return (
    <main>
      <header id="top" className={`${header.outer} ${styles.outer}`}>
        <div className={`${header.frame} ${styles.frame}`}>
          <AuroraBackground />
          <div className={`frame-container ${header.inner} ${styles.inner}`}>
            <SiteNav />

            <div className={styles.stage}>
              <NotFoundField />
              <div className={styles.text}>
                <h1 className={styles.title}>
                  A missing link <br className={styles.br} />
                  in the chain.
                </h1>
                <p className={styles.intro}>
                  This page has moved or no longer exists. Head back to the homepage, or
                  pick another page from the menu.
                </p>
                <div className={styles.actions}>
                  <SwapButton href="/" label="BACK TO HOME" />
                  <Link href={CONTACT_HREF} className={styles.report}>
                    Report a broken link <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </main>
  );
}
