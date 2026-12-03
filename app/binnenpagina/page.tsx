import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SiteFooter from "@/components/SiteFooter";
import About from "@/components/About";
import Statement from "@/components/Statement";
import Pillars from "@/components/Pillars";
import Numbers from "@/components/Numbers";
import Deliverables from "@/components/Deliverables";
import Partners from "@/components/Partners";
import Initiatives from "@/components/Initiatives";
import MediaCorner from "@/components/MediaCorner";
import { ToConfirm } from "@/components/LegalPage";
import legal from "@/components/LegalPage.module.css";
import ui from "@/components/ui.module.css";
import {
  AboutInvestigates,
  AboutAiBand,
  AboutGoals,
  AboutWhy,
  AboutConsortium,
  AboutFramework,
  AboutTimeline,
} from "@/app/about/sections";
import { InitiativesNetwork, InitiativesSister, InitiativesCta } from "@/app/connected-initiatives/sections";
import { PartnersCoordinator, PartnersGrid, PartnersWhere, PartnersCta } from "@/app/partners/sections";
import { MediaLibrary, MediaCta } from "@/app/media-corner/sections";
import { ContactSection } from "@/app/contact/sections";
import styles from "./binnenpagina.module.css";

/*
 * Overview page for the team and the developer: every section used on the
 * site, one after the other, rendered from the same components as the real
 * pages (nothing is copied). Not in the navigation or the sitemap.
 */
export const metadata: Metadata = {
  title: "Binnenpagina, alle secties — PackAhead",
  description: "Every section used on the PackAhead website, on one page.",
  robots: { index: false, follow: false },
};

function Marker({
  name,
  file,
  usedOn,
  note,
}: {
  name: string;
  file: string;
  usedOn: string;
  note?: string;
}) {
  return (
    <div className={`container ${styles.marker}`} aria-hidden="true">
      <div className={styles.markerInner}>
        <span className={styles.markerNumber} />
        <span className={styles.markerName}>{name}</span>
        <span>{file}</span>
        <span>Gebruikt op {usedOn}</span>
        {note && <span className={styles.markerNote}>{note}</span>}
      </div>
    </div>
  );
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className={`container ${styles.part}`}>
      <h2 className={styles.partTitle}>{title}</h2>
      <p className={styles.partText}>{children}</p>
    </div>
  );
}

const FACTS = [
  { value: "28 secties", label: "Op deze pagina" },
  { value: "Zelfde code", label: "Als de echte pagina's" },
  { value: "Tokens + states", label: "Zie /componenten" },
  { value: "Niet geïndexeerd", label: "Interne pagina" },
];

export default function BinnenpaginaPage() {
  return (
    <main className={styles.page}>
      <Marker
        name="PageHeader (with facts)"
        file="components/PageHeader.tsx"
        usedOn="elke binnenpagina"
        note="Varianten: met feiten (About, Partners, Connected initiatives), met wideLastFact (Partners), zonder feiten (Media corner, Contact, juridische pagina's). De 404 hergebruikt het kader."
      />
      <PageHeader
        title={
          <>
            Binnenpagina. <br />
            Alle secties.
          </>
        }
        intro="Alle secties van de PackAhead-website onder elkaar, uit dezelfde componenten als de echte pagina's. Het grijze label boven elke sectie noemt de component en het bestand."
        facts={FACTS}
      />

      <Part title="About">
        Secties van <Link href="/about">/about</Link>, uit app/about/sections.tsx.
      </Part>
      <Marker name="AboutInvestigates" file="app/about/sections.tsx" usedOn="/about" note="Vijf genummerde tint cards op een rij; de laatste heeft geen pijl." />
      <AboutInvestigates />
      <Marker name="AboutAiBand" file="app/about/sections.tsx" usedOn="/about" note="DarkBand met intro in twee kolommen, acht glass cards en een Note (TRUSTWORTHY AI)." />
      <AboutAiBand />
      <Marker name="AboutGoals" file="app/about/sections.tsx" usedOn="/about" note="Drie tint cards." />
      <AboutGoals />
      <Marker name="AboutWhy" file="app/about/sections.tsx" usedOn="/about" note="Grijze band: tekst links, lijst rechts (ui.why)." />
      <AboutWhy />
      <Marker name="AboutConsortium" file="app/about/sections.tsx" usedOn="/about" note="Twee kolommen: tekst met SwapButton, rijen met label + waarde." />
      <AboutConsortium />
      <Marker name="AboutFramework" file="app/about/sections.tsx" usedOn="/about (#framework)" note="Grijze band zoals AboutWhy, met een externe visit-link." />
      <AboutFramework />
      <Marker name="AboutTimeline" file="app/about/sections.tsx" usedOn="/about" note="Mijlpalen; de laatste (toekomst) heeft een gestippelde markering." />
      <AboutTimeline />

      <Part title="Partners">
        Secties van <Link href="/partners">/partners</Link>, uit app/partners/sections.tsx.
      </Part>
      <Marker name="PartnersCoordinator" file="app/partners/sections.tsx" usedOn="/partners" note="Logovlak + tekst; de link “Visit website” staat op een lichtblauw vlak (4.44:1)." />
      <PartnersCoordinator />
      <Marker name="PartnersGrid" file="app/partners/sections.tsx" usedOn="/partners (#partners)" note="Link cards (ui.linkCard) met logo, soort, naam, rol en visit-link. De hele kaart is de link." />
      <PartnersGrid />
      <Marker name="PartnersWhere" file="app/partners/sections.tsx + PartnerMap.tsx" usedOn="/partners" note="Interactieve kaart: pins, partnerlijst per land en een label met de namen. Klik een pin of een partner." />
      <PartnersWhere />
      <Marker name="CtaBand" file="components/CtaBand.tsx" usedOn="/partners, /connected-initiatives, /media-corner" note="Lichtblauw afsluitend blok met SwapButton. Prop flushTop haalt de bovenruimte weg." />
      <PartnersCta />

      <Part title="Connected initiatives">
        Secties van <Link href="/connected-initiatives">/connected-initiatives</Link>, uit
        app/connected-initiatives/sections.tsx.
      </Part>
      <Marker name="InitiativesNetwork" file="app/connected-initiatives/sections.tsx" usedOn="/connected-initiatives (#network)" note="Intro in twee kolommen, daarna een paneel met de vijf R's, twee visit-links en feitenrijen." />
      <InitiativesNetwork />
      <Marker name="InitiativesSister" file="app/connected-initiatives/sections.tsx" usedOn="/connected-initiatives (#projects)" note="DarkBand: tekst met feitenlijst en visit-link (visitDark), use cases rechts." />
      <InitiativesSister />
      <Marker name="CtaBand" file="components/CtaBand.tsx" usedOn="/connected-initiatives" />
      <InitiativesCta />

      <Part title="Media corner">
        Secties van <Link href="/media-corner">/media-corner</Link>, uit
        app/media-corner/sections.tsx.
      </Part>
      <Marker name="MediaLibrary (DocumentLibrary)" file="app/media-corner/DocumentLibrary.tsx" usedOn="/media-corner" note="Filterchips met teller, documentkaarten, en een lege staat als een filter geen documenten heeft." />
      <MediaLibrary />
      <Marker name="CtaBand (flushTop)" file="components/CtaBand.tsx" usedOn="/media-corner" />
      <MediaCta />

      <Part title="Contact">
        Secties van <Link href="/contact">/contact</Link>, uit app/contact/sections.tsx.
      </Part>
      <Marker name="ContactSection (ContactForm + aside)" file="app/contact/sections.tsx + ContactForm.tsx" usedOn="/contact" note="Formulier met verplichte velden, eigen foutmeldingen en een bedankt-staat. Verstuur leeg om de fouten te zien." />
      <ContactSection />

      <Part title="Juridische pagina's">
        Tekstopmaak van de juridische pagina&apos;s, uit components/LegalPage.tsx (bijvoorbeeld{" "}
        <Link href="/privacy-policy">/privacy-policy</Link>).
      </Part>
      <Marker name="LegalPage prose + ToConfirm" file="components/LegalPage.tsx" usedOn="/privacy-policy, /cookie-policy, /terms-of-use, /accessibility-statement, /site-map" note="Tekst op kolommen 1–8. ToConfirm markeert gegevens die het consortium nog moet bezorgen." />
      <section className={ui.section}>
        <div className={`container ${legal.grid}`}>
          <article className={legal.prose}>
            <p className={ui.label}>Last updated: 3 December 2026</p>
            <h2>Heading level two</h2>
            <p>
              Body text in the legal pages, with a <a href="#top">link in the text</a> and{" "}
              <strong>bold words</strong>. Details still to be supplied look like this:{" "}
              <ToConfirm>legal name and address of the coordinator</ToConfirm>.
            </p>
            <h3>Heading level three</h3>
            <ul>
              <li>A bullet in a list.</li>
              <li>Another bullet, a little longer, to show how the text wraps on a small screen.</li>
            </ul>
          </article>
        </div>
      </section>

      <Part title="Homepage">
        Secties die enkel op de <Link href="/">homepage</Link> staan, uit components/. De hero
        staat hier niet bij: die vult het eerste scherm van de homepage.
      </Part>
      <Marker name="About" file="components/About.tsx" usedOn="/" />
      <About />
      <Marker name="Statement" file="components/Statement.tsx" usedOn="/" note="Woorden kleuren van grijs naar blauw tijdens het scrollen; meteen blauw met reduced motion." />
      <Statement />
      <Marker name="Pillars" file="components/Pillars.tsx" usedOn="/" />
      <Pillars />
      <Marker name="Numbers" file="components/Numbers.tsx" usedOn="/" />
      <Numbers />
      <Marker name="Deliverables" file="components/Deliverables.tsx" usedOn="/" />
      <Deliverables />
      <Marker name="Partners" file="components/Partners.tsx" usedOn="/" />
      <Partners />
      <Marker name="Initiatives" file="components/Initiatives.tsx" usedOn="/" />
      <Initiatives />
      <Marker name="MediaCorner" file="components/MediaCorner.tsx" usedOn="/" />
      <MediaCorner />

      <Marker name="SiteFooter" file="components/SiteFooter.tsx" usedOn="elke pagina behalve de 404" note="Nieuwsbriefpaneel (NewsletterForm), kolommen, EU-financieringsrij en basisrij met juridische links en “Website by Conversal”." />
      <SiteFooter />
    </main>
  );
}
