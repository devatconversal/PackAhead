"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CONTACT_EMAIL, CONTACT_HREF, LINKEDIN_HREF, NAV_LINKS } from "@/lib/nav";
import EuEmblem from "./EuEmblem";
import SwapButton from "./SwapButton";
import styles from "./SiteNav.module.css";

/**
 * Logo plus the primary navigation. On wide screens the links sit in a
 * translucent pill; below 1180px they collapse into a menu button that
 * opens a full-screen dark menu: large links, a Contact button, e-mail and
 * LinkedIn, and the EU emblem at the bottom. The menu is rendered into
 * <body> (portal) so it always sits above every page section.
 */
export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  // While the menu is open: no page scroll behind it, Escape closes it,
  // and focus starts on the close button.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const contactActive = isActive(CONTACT_HREF);
  const close = () => setOpen(false);

  return (
    <div className={styles.row}>
      <Link href="/" className={styles.logo} aria-label="PackAhead home">
        <Image src="/brand/logo-gradient.svg" alt="PackAhead" width={232} height={60} priority />
      </Link>

      <nav className={styles.pill} aria-label="Primary">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`${styles.link} ${isActive(link.href) ? styles.active : ""}`}
            aria-current={isActive(link.href) ? "page" : undefined}
          >
            {link.label}
          </Link>
        ))}
        <Link
          href={CONTACT_HREF}
          className={`${styles.contact} ${contactActive ? styles.contactActive : ""}`}
          aria-current={contactActive ? "page" : undefined}
        >
          CONTACT
        </Link>
      </nav>

      <button
        type="button"
        className={styles.menuButton}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
      >
        <span className={styles.burger} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>

      {open &&
        createPortal(
        <div id="mobile-menu" className={styles.mm} role="dialog" aria-modal="true" aria-label="Menu">
          <div className={styles.mmTop}>
            <Link href="/" className={styles.mmLogo} aria-label="PackAhead home" onClick={close}>
              <Image src="/brand/logo-gradient.svg" alt="PackAhead" width={192} height={50} />
            </Link>
            <button
              ref={closeRef}
              type="button"
              className={`${styles.menuButton} ${styles.menuButtonOpen}`}
              aria-label="Close menu"
              onClick={close}
            >
              <span className={styles.burger} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>

          <nav className={styles.mmNav} aria-label="Primary">
            {NAV_LINKS.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.mmLink} ${isActive(link.href) ? styles.mmLinkOn : ""}`}
                style={{ animationDelay: `${60 + i * 50}ms` }}
                aria-current={isActive(link.href) ? "page" : undefined}
                onClick={close}
              >
                <span>{link.name}</span>
                <span className={styles.mmArrow} aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </nav>

          <div className={styles.mmCta} style={{ animationDelay: "280ms" }} onClick={close}>
            <SwapButton href={CONTACT_HREF} label="CONTACT US" current={contactActive} />
            <div className={styles.mmSecondary}>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <a href={LINKEDIN_HREF} target="_blank" rel="noopener noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className={styles.mmEu} style={{ animationDelay: "340ms" }}>
            <EuEmblem />
          </div>
        </div>,
          document.body
        )}
    </div>
  );
}
