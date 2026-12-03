import Image from "next/image";
import SiteNav from "./SiteNav";
import SwapButton from "./SwapButton";
import { PARTNER_LOGOS, logoSrc } from "@/lib/partner-logos";
import styles from "./Hero.module.css";

/** One run of the white partner logos; the band shows it twice for a seamless loop. */
function LogoGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className={styles.marqueeGroup} aria-hidden={hidden || undefined}>
      {PARTNER_LOGOS.map((logo) => {
        const { w, h } = logo.sizes.white;
        return (
          <Image
            key={logo.slug}
            className={styles.logo}
            src={logoSrc(logo.slug, "white")}
            alt={hidden ? "" : logo.name}
            width={w}
            height={h}
            style={{ "--w": `${w}px`, "--h": `${h}px` } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}

export default function Hero() {
  return (
    <div className={`frame-container ${styles.inner}`}>
      <SiteNav />

      <div>
        <h1 className={styles.heading}>Advancing circular cellulose film packaging.</h1>
        <div className={styles.subRow}>
          <p className={styles.sub}>
            AI-driven enzyme design and cellulose films for recyclable food packaging,
            developed by 13 partners.
          </p>
          <SwapButton href="/about" label="DISCOVER THE PROJECT" variant="dark" />
        </div>

        <div className={styles.marqueeMask}>
          <div className={styles.marqueeTrack}>
            <LogoGroup />
            <LogoGroup hidden />
          </div>
        </div>
      </div>
    </div>
  );
}
