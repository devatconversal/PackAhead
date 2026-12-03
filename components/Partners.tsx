import Image from "next/image";
import SwapButton from "./SwapButton";
import Reveal from "./Reveal";
import { PARTNER_LOGOS, logoSrc } from "@/lib/partner-logos";
import styles from "./Partners.module.css";

export default function Partners() {
  return (
    <section id="partners" className={styles.section}>
      <div className="container">
        <Reveal>
          <div className={styles.top}>
            <h2 className={styles.heading}>
              Research institutions and companies, working on the same value chain
            </h2>
            <div className={styles.copy}>
              <p className={styles.text}>
                The consortium covers enzyme design &amp; engineering, film production, recycling,
                AI &amp; digitalisation and market implementation. PackAhead also works with the S3
                Partnership Food Packaging, a European network of cluster
                organisations.
              </p>
              <SwapButton href="/partners" label="SEE ALL PARTNERS" variant="light" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          {/* Logo wall: 7 columns; the coordinator (VTT, first) takes two. */}
          <ul className={styles.grid} aria-label="Partners">
            {PARTNER_LOGOS.map((logo, i) => {
              const { w, h } = logo.sizes.grey;
              return (
                <li key={logo.slug} className={`${styles.cell} ${i === 0 ? styles.cellLead : ""}`}>
                  <Image
                    className={styles.logo}
                    src={logoSrc(logo.slug, "grey")}
                    alt={logo.name}
                    width={w}
                    height={h}
                    style={{ "--w": `${w}px`, "--h": `${h}px` } as React.CSSProperties}
                  />
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
