import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SiteFooter from "@/components/SiteFooter";
import SwapButton from "@/components/SwapButton";
import { ToConfirm } from "@/components/LegalPage";
import ui from "@/components/ui.module.css";
import form from "@/app/contact/contact.module.css";
import swap from "@/components/SwapButton.module.css";
import styles from "./componenten.module.css";

/*
 * Developer documentation: tokens, components, states and open points.
 * Internal page, not in the navigation or the sitemap.
 */
export const metadata: Metadata = {
  title: "Componenten, info voor de developer — PackAhead",
  description: "Design tokens, components, states and open points of the PackAhead website.",
  robots: { index: false, follow: false },
};

const FACTS = [
  { value: "Next.js 16.3", label: "App Router" },
  { value: "CSS modules", label: "Geen Tailwind" },
  { value: "1 bron", label: "Tokens in globals.css" },
  { value: "2 breekpunten", label: "1180px en 820px" },
];

const TOC = [
  ["start", "Start"],
  ["kleur", "Kleur"],
  ["typografie", "Typografie"],
  ["grid", "Grid en breekpunten"],
  ["vorm", "Ruimte, radius, schaduw"],
  ["knoppen", "Knoppen en links"],
  ["navigatie", "Navigatie"],
  ["kaarten", "Kaarten en blokken"],
  ["formulieren", "Formulieren"],
  ["interactief", "Filters en kaart"],
  ["layout", "Pagina-onderdelen"],
  ["beweging", "Beweging"],
  ["toegankelijkheid", "Toegankelijkheid"],
  ["seo", "Routes, SEO en assets"],
  ["open", "Open punten"],
] as const;

type Swatch = { token: string; value: string; use: string; contrast?: string; border?: boolean };

const COLOURS: Swatch[] = [
  { token: "--blue", value: "#0A62FF", use: "Knoppen, links, accenten, statement", contrast: "Wit erop 5.0:1 · als tekst op wit 5.0:1" },
  { token: "--blue-hover", value: "#0052DB", use: "Hover van blauwe knoppen en links", contrast: "Wit erop 6.5:1" },
  { token: "--mint", value: "#27DC9A", use: "Pijltegel van de knop, accent op donker", contrast: "--on-mint erop 9.6:1" },
  { token: "--mint-dark", value: "#0F8A5F", use: "Mint als tekst op licht", contrast: "Op wit 4.4:1 (enkel grote tekst)" },
  { token: "--on-mint", value: "#052018", use: "Tekst op mint" },
  { token: "--cyan", value: "#37E5FF", use: "Aurora en illustraties" },
  { token: "--tint-cyan", value: "#DEFAFE", use: "Lichte cyaan vlakken", border: true },
  { token: "--dark-base", value: "#170769", use: "Donkere kaders (header, dark band, footer)", contrast: "Wit erop 16.5:1" },
  { token: "--ink", value: "#0B1220", use: "Titels en hoofdtekst", contrast: "Op wit 18.7:1" },
  { token: "--ink-soft", value: "#46536B", use: "Lopende tekst, intro's", contrast: "Op wit 7.8:1" },
  { token: "--muted", value: "#6B7280", use: "Secundaire tekst", contrast: "Op wit 4.8:1 · op surface-page 4.3:1" },
  { token: "--error", value: "#B42318", use: "Foutmeldingen op licht", contrast: "Op wit 6.6:1" },
  { token: "--error-on-dark", value: "#FFB4AB", use: "Foutmeldingen op donker (nieuwsbrief)", contrast: "Op dark-base 9.7:1" },
  { token: "--highlight", value: "#FFF4C2", use: "ToConfirm-markering (juridische pagina's)", border: true },
  { token: "--surface", value: "#FFFFFF", use: "Paginaachtergrond", border: true },
  { token: "--surface-alt", value: "#F1F3F7", use: "Grijze band", border: true },
  { token: "--surface-page", value: "#EDF1F7", use: "Tabelkoppen, zachte vlakken", border: true },
  { token: "--tint-blue", value: "#EBF2FF", use: "Tint cards, CTA-band, coordinator", border: true },
  { token: "--line", value: "#E4E9F1", use: "Randen van kaarten en inputs", border: true },
  { token: "--line-soft", value: "#DDE3EC", use: "Lijnen tussen rijen", border: true },
  { token: "--line-strong", value: "#C9D3E1", use: "Sterkere scheiding", border: true },
  { token: "--text-faded", value: "#DCDCDC", use: "Startkleur van het statement", border: true },
];

const ON_DARK = [
  ["--on-dark", "rgba(255,255,255,.85)", "Tekst op donker"],
  ["--on-dark-muted", "rgba(255,255,255,.7)", "Secundaire tekst op donker"],
  ["--on-dark-line", "rgba(255,255,255,.2)", "Lijnen op donker"],
  ["--on-dark-fill", "rgba(255,255,255,.14)", "Glasvlakken op donker"],
];

const TYPE = [
  ["Paginatitel (h1)", "PageHeader .title", "82px / 1.02 · 400", "40px"],
  ["Header-intro", "PageHeader .intro", "20px / 1.5", "18px"],
  ["Feiten in de header", "PageHeader .factValue (IBM Plex Sans)", "40px / 1.1", "28px"],
  ["Sectietitel (h2)", "ui.h2", "var(--h2-size) 54px / 1.05 · 400", "34px"],
  ["Kleine titel (h2)", "ui.h2Sm", "var(--h2-sm-size) 40px / 1.1 · 400", "30px"],
  ["Kaarttitel groot (h3)", "ui.cardTitleLg", "22px / 1.25 · 700", "22px"],
  ["Kaarttitel (h3)", "ui.cardTitle", "18px / 1.3 · 700", "18px"],
  ["Intro in een sectie", "ui.lead / ui.leadAside", "20px / 1.5", "20px"],
  ["Lopende tekst", "ui.body", "16px / 1.6", "16px"],
  ["Label", "ui.label", "12px · 500 · uppercase · 0.06em", "12px"],
];

export default function ComponentenPage() {
  return (
    <main>
      <PageHeader
        title={
          <>
            Componenten. <br />
            Info voor de developer.
          </>
        }
        intro="Alles wat je nodig hebt om de PackAhead-site te onderhouden of verder te bouwen: tokens, componenten met hun states, gedrag, toegankelijkheid en wat nog openstaat voor de livegang."
        facts={FACTS}
      />

      <div className="container">
        <div className={styles.layout}>
          <nav className={styles.toc} aria-label="Inhoud van deze pagina">
            <span className={`${ui.label} ${styles.tocTitle}`}>Inhoud</span>
            {TOC.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>

          <div className={styles.content}>
            {/* ------------------------------------------------------------ */}
            <section id="start" className={styles.block}>
              <h2 className={styles.blockTitle}>Start</h2>
              <ul className={styles.list}>
                <li>
                  <strong>Stack:</strong> Next.js 16.3 (App Router), React, TypeScript, CSS modules.
                  Geen Tailwind, geen UI-library. Lees <code>AGENTS.md</code>: de docs in{" "}
                  <code>node_modules/next/dist/docs/</code> gaan voor op wat je van oudere Next-versies kent.
                </li>
                <li>
                  <strong>Design-bron:</strong> Claude Design, project &ldquo;PackAhead.eu&rdquo;, pagina
                  &ldquo;2026/11/30 - final&rdquo; (borden <code>Final-*</code>, met{" "}
                  <code>Final-DesignSystem</code> en <code>Final-DesignSystem-2</code> als componentenbord).
                </li>
                <li>
                  <strong>Tokens:</strong> <code>app/globals.css</code>. Gebruik altijd een token, nooit een
                  losse hexwaarde.
                </li>
                <li>
                  <strong>Gedeelde blokken:</strong> <code>components/ui.module.css</code> (titels, tekst,
                  labels, kaarten, rijen, banden, links).
                </li>
                <li>
                  <strong>Secties per pagina:</strong> <code>app/&lt;pagina&gt;/sections.tsx</code>; de
                  <code>page.tsx</code> zet ze enkel onder elkaar. Homesecties staan in{" "}
                  <code>components/</code>. Alles samen zie je op{" "}
                  <Link href="/binnenpagina">/binnenpagina</Link>.
                </li>
                <li>
                  <strong>Data:</strong> navigatie en contact in <code>lib/nav.ts</code>, routes en
                  juridische pagina&apos;s in <code>lib/site.ts</code>, partners in{" "}
                  <code>app/partners/data.ts</code>, logo&apos;s in <code>lib/partner-logos.ts</code>,
                  documenten in <code>app/media-corner/documents.ts</code>.
                </li>
                <li>
                  <strong>Lokaal draaien:</strong> <code>npm install</code>, <code>npm run dev</code>.
                  Controle voor een push: <code>npx tsc --noEmit</code>, <code>npx eslint .</code>,{" "}
                  <code>npx next build</code>.
                </li>
                <li>
                  <strong>Online prototype:</strong> Vercel bouwt Production vanuit <code>main</code>;
                  andere branches geven een (afgeschermde) preview.
                </li>
              </ul>
            </section>

            {/* ------------------------------------------------------------ */}
            <section id="kleur" className={styles.block}>
              <h2 className={styles.blockTitle}>Kleur</h2>
              <p className={styles.text}>
                Het blauw is in Claude Design aangepast voor beter contrast: <code>#0A62FF</code>{" "}
                (hover <code>#0052DB</code>). Witte tekst op blauw en blauwe tekst op wit halen nu 5.0:1.
                Contrastwaarden hieronder zijn berekend volgens WCAG 2.1; 4.5:1 is de norm voor kleine
                tekst, 3:1 voor grote tekst (vanaf 24px, of 18.66px vet).
              </p>
              <div className={styles.swatches}>
                {COLOURS.map((c) => (
                  <div key={c.token} className={styles.swatch}>
                    <div className={styles.chip} style={{ background: `var(${c.token})` }} />
                    <div className={styles.swatchText}>
                      <span className={styles.swatchName}>{c.token}</span>
                      <span>{c.value}</span>
                      <span>{c.use}</span>
                      {c.contrast && <span>{c.contrast}</span>}
                    </div>
                  </div>
                ))}
              </div>
              <h3 className={styles.sub}>Wit op donker</h3>
              <div className={`${styles.demo} ${styles.demoDark} ${styles.demoGrid}`}>
                {ON_DARK.map(([token, value, use]) => (
                  <div key={token} className={styles.cell}>
                    <span className={styles.caption}>
                      {token} · {value}
                    </span>
                    <span style={{ color: token === "--on-dark-line" || token === "--on-dark-fill" ? "var(--white)" : `var(${token})` }}>
                      {use}
                    </span>
                    <span style={{ height: 32, borderRadius: 8, background: `var(${token})` }} />
                  </div>
                ))}
              </div>
            </section>

            {/* ------------------------------------------------------------ */}
            <section id="typografie" className={styles.block}>
              <h2 className={styles.blockTitle}>Typografie</h2>
              <p className={styles.text}>
                Twee lettertypes via <code>next/font</code> (<code>lib/fonts.ts</code>):{" "}
                <strong>Inter</strong> 400/500 als <code>--font-body</code> voor bijna alles, en{" "}
                <strong>IBM Plex Sans</strong> 400–700 als <code>--font-sans</code> voor cijfers en feiten
                (Numbers, de feitenrij in de header, het mobiele menu en de media-thumbnails). Elke titel
                heeft <code>letter-spacing: var(--tracking-title)</code> (-0.02em), elk label en elke knop{" "}
                <code>var(--tracking-label)</code> (0.06em).
              </p>
              <div className={`${styles.demo} ${styles.demoColumn}`}>
                <div>
                  <span className={styles.caption}>ui.h2 · 54px / 34px</span>
                  <p className={ui.h2}>Every link in the chain</p>
                </div>
                <div>
                  <span className={styles.caption}>ui.h2Sm · 40px / 30px</span>
                  <p className={ui.h2Sm}>Working on something related?</p>
                </div>
                <div>
                  <span className={styles.caption}>ui.cardTitleLg · 22px bold</span>
                  <p className={ui.cardTitleLg}>Spark innovation in companies</p>
                </div>
                <div>
                  <span className={styles.caption}>ui.cardTitle · 18px bold</span>
                  <p className={ui.cardTitle}>Enzymatic activation</p>
                </div>
                <div>
                  <span className={styles.caption}>ui.lead · 20px</span>
                  <p className={ui.lead}>Most flexible food packaging today is made from fossil-based plastic.</p>
                </div>
                <div>
                  <span className={styles.caption}>ui.body · 16px</span>
                  <p className={ui.body}>Tailor-made enzymes prepare the cellulose pulp for processing.</p>
                </div>
                <div>
                  <span className={styles.caption}>ui.label · 12px uppercase</span>
                  <p className={ui.label}>Coordinator</p>
                </div>
              </div>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Rol</th>
                      <th>Klasse</th>
                      <th>Desktop</th>
                      <th>&lt; 820px</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TYPE.map(([role, cls, desk, mob]) => (
                      <tr key={role}>
                        <td>{role}</td>
                        <td>
                          <code>{cls}</code>
                        </td>
                        <td>{desk}</td>
                        <td>{mob}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* ------------------------------------------------------------ */}
            <section id="grid" className={styles.block}>
              <h2 className={styles.blockTitle}>Grid en breekpunten</h2>
              <div className={styles.gridDemo} aria-hidden="true">
                {Array.from({ length: 12 }, (_, i) => (
                  <span key={i} />
                ))}
              </div>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <tbody>
                    <tr>
                      <td>Container</td>
                      <td>
                        <code>.container</code>: max 1440px (<code>--grid-max</code>), 12 kolommen (
                        <code>--grid-columns</code>)
                      </td>
                    </tr>
                    <tr>
                      <td>Zijmarge</td>
                      <td>
                        <code>--grid-margin: clamp(20px, 5.6vw, 80px)</code>: 80px op 1440px, ongeveer 22px op
                        een telefoon
                      </td>
                    </tr>
                    <tr>
                      <td>Gutter</td>
                      <td>
                        <code>--gutter: 16px</code> op elke breedte
                      </td>
                    </tr>
                    <tr>
                      <td>Donkere kaders</td>
                      <td>
                        <code>.frame-container</code>: header, dark band en footer staan 14px (8px op mobiel,{" "}
                        <code>--frame-inset</code>) van de rand; de inhoud blijft op de grid-lijn.
                      </td>
                    </tr>
                    <tr>
                      <td>1180px</td>
                      <td>Tablet liggend: navigatie wordt een menuknop, tabellen en kaartgrids worden smaller.</td>
                    </tr>
                    <tr>
                      <td>820px</td>
                      <td>
                        Tablet staand en telefoon: 12-koloms layouts stapelen, tokens voor ruimte en titels
                        schalen mee, knoppen worden volle breedte.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className={styles.text}>
                Gebruik geen andere breekpunten. Bouw een sectie op met{" "}
                <code>grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr))</code> en{" "}
                <code>column-gap: var(--gutter)</code>; voor twee kolommen bestaat <code>ui.two</code>.
              </p>
            </section>

            {/* ------------------------------------------------------------ */}
            <section id="vorm" className={styles.block}>
              <h2 className={styles.blockTitle}>Ruimte, radius, schaduw</h2>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Token</th>
                      <th>Desktop</th>
                      <th>&lt; 820px</th>
                      <th>Gebruik</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td><code>--space-section</code></td><td>120px</td><td>72px</td><td>Boven- en onderruimte van een sectie (<code>ui.section</code>; <code>flushTop</code> en <code>flushBottom</code> halen ze weg)</td></tr>
                    <tr><td><code>--space-title</code></td><td>40px</td><td>32px</td><td>Titel naar inhoud, compact (<code>ui.stackSm</code>)</td></tr>
                    <tr><td><code>--space-title-lg</code></td><td>64px</td><td>40px</td><td>Titel naar inhoud, ruim (<code>ui.stack</code>)</td></tr>
                    <tr><td><code>--radius-sm</code></td><td>10px</td><td>10px</td><td>Knoppen, inputs, chips</td></tr>
                    <tr><td><code>--radius-md</code></td><td>18px</td><td>18px</td><td>Kaarten</td></tr>
                    <tr><td><code>--radius-lg</code></td><td>22px</td><td>22px</td><td>Grote panelen en donkere kaders</td></tr>
                    <tr><td><code>--shadow-card</code></td><td colSpan={2}>0 24px 48px -24px</td><td>Opgetilde kaart bij hover</td></tr>
                    <tr><td><code>--shadow-popover</code></td><td colSpan={2}>0 8px 24px</td><td>Labels op de partnerkaart</td></tr>
                    <tr><td><code>--shadow-sheet</code></td><td colSpan={2}>0 -10px 28px</td><td>Gestapelde kaarten op telefoon</td></tr>
                    <tr><td><code>--focus-ring</code></td><td colSpan={2}>0 0 0 3px blauw 18%</td><td>Focus van inputs op licht</td></tr>
                    <tr><td><code>--focus-ring-dark</code></td><td colSpan={2}>0 0 0 3px mint 35%</td><td>Focus van inputs op donker</td></tr>
                  </tbody>
                </table>
              </div>
              <div className={styles.demo}>
                {["--radius-sm", "--radius-md", "--radius-lg"].map((r) => (
                  <div key={r} className={styles.cell}>
                    <span className={styles.caption}>{r}</span>
                    <div className={styles.shape} style={{ borderRadius: `var(${r})` }} />
                  </div>
                ))}
                {["--shadow-card", "--shadow-popover"].map((s) => (
                  <div key={s} className={styles.cell}>
                    <span className={styles.caption}>{s}</span>
                    <div className={styles.shape} style={{ borderRadius: "var(--radius-md)", background: "var(--white)", boxShadow: `var(${s})` }} />
                  </div>
                ))}
              </div>
            </section>

            {/* ------------------------------------------------------------ */}
            <section id="knoppen" className={styles.block}>
              <h2 className={styles.blockTitle}>Knoppen en links</h2>

              <h3 className={styles.sub}>SwapButton</h3>
              <p className={styles.text}>
                <code>components/SwapButton.tsx</code>. Blauw label plus mint pijltegel. Bij hover wisselen
                de twee kleuren en schuift de pijl in 0.45s naar rechts uit terwijl een nieuwe van links
                inschuift. Onder 820px vult de knop de kolom en mag het label afbreken. Props:{" "}
                <code>label</code>, <code>href</code> (link) of <code>type</code> (echte button),{" "}
                <code>current</code> (zet <code>aria-current=&quot;page&quot;</code>).{" "}
                <code>variant</code> bestaat nog voor oude aanroepen maar doet niets.
              </p>
              <div className={styles.demo}>
                <div className={styles.cell}>
                  <span className={styles.caption}>default</span>
                  <SwapButton href="/contact" label="GET IN TOUCH" />
                </div>
                <div className={styles.cell}>
                  <span className={styles.caption}>hover (statisch nagebouwd)</span>
                  <span className={`${swap.group} ${styles.fakeHoverButton}`} aria-hidden="true">
                    <span className={swap.main}>GET IN TOUCH</span>
                    <span className={swap.arrow}>
                      <span className={swap.track} style={{ transform: "translateX(0)" }}>
                        <span className={swap.arrowIcon}>→</span>
                        <span className={swap.arrowIcon}>→</span>
                      </span>
                    </span>
                  </span>
                </div>
                <div className={styles.cell}>
                  <span className={styles.caption}>type=&quot;button&quot;</span>
                  <SwapButton type="button" label="SEND MESSAGE" />
                </div>
              </div>

              <h3 className={styles.sub}>Visit-link</h3>
              <p className={styles.text}>
                <code>ui.visit</code> met een pijl in <code>ui.arr</code> (of <code>ui.arrDown</code> voor
                downloads). Hover: tekst wordt blauw, pijl schuift 3px op. Op donker:{" "}
                <code>ui.visitDark</code> (blijft wit). Externe links krijgen{" "}
                <code>target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot;</code>; staat de
                linktekst los van zijn context (&ldquo;Visit website&rdquo;), geef dan een{" "}
                <code>aria-label</code> met de naam.
              </p>
              <div className={styles.demoGrid}>
                <div className={styles.demo}>
                  <a href="#knoppen" className={ui.visit}>
                    Visit website <span className={ui.arr} aria-hidden="true">→</span>
                  </a>
                </div>
                <div className={`${styles.demo} ${styles.demoTint}`}>
                  <a href="#knoppen" className={ui.visit}>
                    Download <span className={`${ui.arr} ${ui.arrDown}`} aria-hidden="true">↓</span>
                  </a>
                </div>
                <div className={`${styles.demo} ${styles.demoDark}`}>
                  <a href="#knoppen" className={`${ui.visit} ${ui.visitDark}`}>
                    View on CORDIS <span className={ui.arr} aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </section>

            {/* ------------------------------------------------------------ */}
            <section id="navigatie" className={styles.block}>
              <h2 className={styles.blockTitle}>Navigatie</h2>
              <p className={styles.text}>
                <code>components/SiteNav.tsx</code>, links uit <code>lib/nav.ts</code>. Boven 1180px: logo
                plus een pil met de links en een blauwe Contact-knop. Onder 1180px: een menuknop die een
                schermvullend donker menu opent (portal naar <code>body</code>) met grote links, een
                Contact-knop, e-mail en LinkedIn. Terwijl het menu open is scrollt de pagina niet,{" "}
                <kbd>Esc</kbd> sluit het, en de knop heeft <code>aria-expanded</code>.
              </p>
              <div className={`${styles.demo} ${styles.demoDark}`}>
                <div className={styles.cell}>
                  <span className={styles.caption}>default · hover · actief (aria-current)</span>
                  <span className={styles.navDemo} aria-hidden="true">
                    <span className={styles.navItem}>ABOUT</span>
                    <span className={`${styles.navItem} ${styles.navHover}`}>PARTNERS</span>
                    <span className={`${styles.navItem} ${styles.navActive}`}>MEDIA CORNER</span>
                  </span>
                </div>
                <div className={styles.cell}>
                  <span className={styles.caption}>contact · contact actief</span>
                  <span className={styles.navDemo} aria-hidden="true">
                    <span className={`${styles.navItem} ${styles.navContact}`}>CONTACT</span>
                    <span className={`${styles.navItem} ${styles.navContactActive}`}>CONTACT</span>
                  </span>
                </div>
              </div>
              <ul className={styles.list}>
                <li>Hover op een link: wit 16% achtergrond; actieve pagina: wit 18%.</li>
                <li>Contact-knop: <code>--blue</code>, hover <code>--blue-hover</code>; op /contact een binnenrand van 2px.</li>
                <li>Mobiel menu: actieve link is gemarkeerd, de pijl schuift op bij hover.</li>
              </ul>
            </section>

            {/* ------------------------------------------------------------ */}
            <section id="kaarten" className={styles.block}>
              <h2 className={styles.blockTitle}>Kaarten en blokken</h2>
              <div className={styles.demoGrid}>
                <div className={styles.cell}>
                  <span className={styles.caption}>ui.tintCard</span>
                  <div className={ui.tintCard}>
                    <h3 className={ui.cardTitle}>Tint card</h3>
                    <p className={ui.body}>Lichtblauwe kaart zonder interactie (About: stappen, doelen).</p>
                  </div>
                </div>
                <div className={styles.cell}>
                  <span className={styles.caption}>ui.linkCard (hover: blauwe rand, 4px omhoog)</span>
                  <a href="#kaarten" className={ui.linkCard}>
                    <span className={ui.label}>University</span>
                    <h3 className={ui.cardTitle}>Link card</h3>
                    <p className={ui.body}>De hele kaart is de link (Partners).</p>
                    <span className={ui.visit}>
                      Visit website <span className={ui.arr} aria-hidden="true">→</span>
                    </span>
                  </a>
                </div>
                <div className={`${styles.cell} ${styles.demoDark}`} style={{ padding: 16, borderRadius: "var(--radius-md)" }}>
                  <span className={styles.caption}>ui.glassCard (in DarkBand)</span>
                  <div className={ui.glassCard}>
                    <span className={ui.glassNumber}>01</span>
                    <h3 className={ui.cardTitle}>Glass card</h3>
                    <p>Op donker, met nummer.</p>
                  </div>
                </div>
              </div>
              <div className={styles.cell}>
                <span className={styles.caption}>ui.rows · ui.row (label + waarde)</span>
                <div className={ui.rows}>
                  <div className={ui.row}>
                    <span className={ui.label}>Coordinator</span>
                    <span className={ui.body}>VTT Technical Research Centre of Finland</span>
                  </div>
                  <div className={ui.row}>
                    <span className={ui.label}>Partners</span>
                    <span className={ui.body}>13 research institutions and companies</span>
                  </div>
                </div>
              </div>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Blok</th>
                      <th>Bestand</th>
                      <th>Gebruik en props</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>DarkBand</td><td><code>components/DarkBand.tsx</code></td><td>Donker aurora-kader rond een sectie. Props: <code>id?</code>, <code>children</code>. Eén per pagina.</td></tr>
                    <tr><td>CtaBand</td><td><code>components/CtaBand.tsx</code></td><td>Lichtblauw afsluitend blok. Props: <code>title</code>, <code>text</code>, <code>href</code>, <code>label</code>, <code>flushTop?</code>.</td></tr>
                    <tr><td>Note</td><td><code>ui.note</code> + <code>ui.noteLabel</code></td><td>Opmerking onderaan een DarkBand (About: TRUSTWORTHY AI).</td></tr>
                    <tr><td>Grijze band</td><td><code>ui.greyBand</code> + <code>ui.why</code></td><td>Copy links (<code>whyCopy</code>), lijst rechts (<code>whyList</code>/<code>whyItem</code>).</td></tr>
                    <tr><td>Twee kolommen</td><td><code>ui.two</code></td><td>Titel links, intro (<code>leadAside</code>) rechts; stapelt onder 820px.</td></tr>
                    <tr><td>ToConfirm</td><td><code>components/LegalPage.tsx</code></td><td>Gele markering voor gegevens die het consortium nog moet bezorgen. Voorbeeld: <ToConfirm>adres</ToConfirm></td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* ------------------------------------------------------------ */}
            <section id="formulieren" className={styles.block}>
              <h2 className={styles.blockTitle}>Formulieren</h2>
              <p className={styles.text}>
                <code>app/contact/ContactForm.tsx</code> en <code>components/NewsletterForm.tsx</code> (op
                donker, in de footer). Validatie via <code>lib/useFormValidation.ts</code>: het formulier
                heeft <code>noValidate</code>, bij verzenden worden de velden gecontroleerd met de
                Constraint Validation API en krijgt elk fout veld <code>aria-invalid</code>, een eigen
                melding en <code>aria-describedby</code> naar die melding. Na een fout wordt elk veld
                opnieuw gecontroleerd zodra het verandert. Verplichte velden hebben een rood sterretje
                (verborgen voor schermlezers; boven het formulier staat de uitleg). Er is nog{" "}
                <strong>geen backend</strong>: verzenden toont enkel de bedankt-staat.
              </p>
              <div className={`${styles.demo} ${styles.demoGrey} ${styles.demoGrid}`}>
                <div className={form.field}>
                  <span className={styles.caption}>default</span>
                  <label className={form.label} htmlFor="demo-a">
                    FIRST NAME<span className={form.required} aria-hidden="true"> *</span>
                  </label>
                  <input id="demo-a" className={form.input} />
                </div>
                <div className={form.field}>
                  <span className={styles.caption}>focus (statisch)</span>
                  <label className={form.label} htmlFor="demo-b">EMAIL</label>
                  <input id="demo-b" className={`${form.input} ${styles.fakeFocus}`} defaultValue="name@company.eu" />
                </div>
                <div className={form.field}>
                  <span className={styles.caption}>fout (aria-invalid)</span>
                  <label className={form.label} htmlFor="demo-c">
                    EMAIL<span className={form.required} aria-hidden="true"> *</span>
                  </label>
                  <input id="demo-c" className={form.input} aria-invalid="true" aria-describedby="demo-c-error" defaultValue="name@" />
                  <p id="demo-c-error" className={form.error}>Enter a valid email address, like name@company.eu.</p>
                </div>
                <div className={form.field}>
                  <span className={styles.caption}>textarea</span>
                  <label className={form.label} htmlFor="demo-d">MESSAGE</label>
                  <textarea id="demo-d" rows={3} className={`${form.input} ${form.textarea}`} />
                </div>
                <div className={form.field}>
                  <span className={styles.caption}>checkbox (accent-color blauw)</span>
                  <div className={form.consent}>
                    <input id="demo-e" type="checkbox" className={form.check} defaultChecked />
                    <label htmlFor="demo-e">I agree with the privacy policy.</label>
                  </div>
                </div>
                <div className={form.field}>
                  <span className={styles.caption}>verzonden (role=&quot;status&quot;)</span>
                  <p className={`${ui.body} ${form.thanks}`}>
                    Thank you for your message. The right partner will get back to you soon.
                  </p>
                </div>
              </div>
              <ul className={styles.list}>
                <li>Input: 52px hoog, rand <code>--line</code>, radius 10px, tekst 16px (voorkomt zoom op iOS).</li>
                <li>Focus: rand <code>--blue</code> + <code>--focus-ring</code>; op donker <code>--focus-ring-dark</code>.</li>
                <li>Fout: rand en tekst <code>--error</code> (op donker <code>--error-on-dark</code>), focusring in de foutkleur.</li>
                <li>Nieuwsbrief: naam en e-mail verplicht, organisatie en sector (select) optioneel, toestemming verplicht.</li>
              </ul>
            </section>

            {/* ------------------------------------------------------------ */}
            <section id="interactief" className={styles.block}>
              <h2 className={styles.blockTitle}>Filters en kaart</h2>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Onderdeel</th>
                      <th>Gedrag en states</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>DocumentLibrary<br /><code>app/media-corner/</code></td>
                      <td>
                        Filterchips in een <code>role=&quot;group&quot;</code> met een teller per type. Chip:
                        hover blauwe rand; actief donker (<code>--ink</code>) met witte tekst en{" "}
                        <code>aria-pressed</code>. Documentkaart: hover tilt op, de downloadpijl schuift.
                        Lege staat: &ldquo;No documents of this type yet.&rdquo; Documenten komen uit{" "}
                        <code>documents.ts</code>.
                      </td>
                    </tr>
                    <tr>
                      <td>PartnerMap<br /><code>app/partners/PartnerMap.tsx</code></td>
                      <td>
                        Kaart van Europa met inzet voor Zuid-Korea, naast een partnerlijst per land. Een pin
                        aanklikken selecteert de locatie: het land licht op, de partners in de lijst worden
                        gemarkeerd en de pin toont een label (<code>--shadow-popover</code>) met de namen.
                        Opnieuw klikken verbergt het label. Een partner in de lijst aanklikken doet hetzelfde.
                        Bij laden staat de coördinator (Espoo) geselecteerd met open label.
                      </td>
                    </tr>
                    <tr>
                      <td>Statement<br /><code>components/Statement.tsx</code></td>
                      <td>
                        Woorden kleuren van <code>--text-faded</code> naar <code>--blue</code> tijdens het
                        scrollen (CSS <code>animation-timeline: view()</code>, elk woord een eigen bereik).
                        Zonder ondersteuning of met reduced motion: meteen blauw.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* ------------------------------------------------------------ */}
            <section id="layout" className={styles.block}>
              <h2 className={styles.blockTitle}>Pagina-onderdelen</h2>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Onderdeel</th>
                      <th>Bestand</th>
                      <th>Varianten en props</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Hero</td><td><code>components/HeroFrame.tsx</code>, <code>Hero.tsx</code></td><td>Enkel de homepage: schermvullend donker kader met aurora en parallax.</td></tr>
                    <tr><td>PageHeader</td><td><code>components/PageHeader.tsx</code></td><td><code>title</code>, <code>intro</code>, <code>facts?</code>, <code>wideLastFact?</code>. Met feiten (About, Partners, Connected initiatives), zonder (Media corner, Contact, juridisch).</td></tr>
                    <tr><td>AuroraBackground</td><td><code>components/AuroraBackground.tsx</code></td><td>Bewegende achtergrond in de donkere kaders.</td></tr>
                    <tr><td>SiteFooter</td><td><code>components/SiteFooter.tsx</code></td><td>Nieuwsbriefpaneel (<code>FramedPanel</code>, <code>id=&quot;newsletter&quot;</code>), kolommen, EU-financieringsrij met <code>EuEmblem</code>, basisrij met ©, juridische links en &ldquo;Website by Conversal&rdquo;.</td></tr>
                    <tr><td>LegalPage</td><td><code>components/LegalPage.tsx</code></td><td>PageHeader + tekst op kolommen 1–8 + footer. <code>showUpdated</code> toont de datum uit <code>lib/site.ts</code>.</td></tr>
                    <tr><td>404</td><td><code>app/not-found.tsx</code></td><td>Header-kader van één scherm hoog met puntenveld (breed en smal), geen footer, <code>noindex</code>.</td></tr>
                    <tr><td>Reveal</td><td><code>components/Reveal.tsx</code></td><td>Laat inhoud invliegen als ze in beeld komt. Props: <code>delay</code> (ms), <code>className</code>.</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* ------------------------------------------------------------ */}
            <section id="beweging" className={styles.block}>
              <h2 className={styles.blockTitle}>Beweging</h2>
              <ul className={styles.list}>
                <li><strong>Reveal:</strong> opacity en 18px omhoog in 0.8s, <code>cubic-bezier(0.4, 0, 0.2, 1)</code>, start bij 15% in beeld; vertraging per item 60–80ms.</li>
                <li><strong>SwapButton:</strong> kleurwissel 0.3s, pijl 0.45s.</li>
                <li><strong>Kaarten:</strong> rand en 4px omhoog in 0.25s; visit-pijl 3px in 0.2s; navigatie 0.18s.</li>
                <li><strong>Statement:</strong> scroll-gestuurd, geen tijdsduur.</li>
                <li><strong>404:</strong> de ontbrekende schakel pulseert (2.4s).</li>
                <li><strong>Reduced motion:</strong> met <code>prefers-reduced-motion: reduce</code> staat alles meteen op zijn plaats: geen reveal, geen pijlanimatie, geen puls, statement meteen blauw, geen smooth scroll.</li>
              </ul>
            </section>

            {/* ------------------------------------------------------------ */}
            <section id="toegankelijkheid" className={styles.block}>
              <h2 className={styles.blockTitle}>Toegankelijkheid</h2>
              <ul className={styles.list}>
                <li>Doel: WCAG 2.1 AA (EN 301 549). De verklaring staat op <Link href="/accessibility-statement">/accessibility-statement</Link>; pas ze aan als je iets hieronder oplost.</li>
                <li>Eén <code>h1</code> per pagina (in de header), daarna <code>h2</code> per sectie en <code>h3</code> per kaart.</li>
                <li>Klikdoelen minstens 44px hoog (navigatie 40px binnen de pil, knoppen 52px, chips 44px).</li>
                <li>Decoratieve pijlen en sterretjes hebben <code>aria-hidden</code>; verborgen hulptekst met de klasse <code>sr-only</code>.</li>
                <li><strong>Bekend, nog open:</strong> blauw op <code>--tint-blue</code> haalt 4.44:1 (net onder 4.5:1) voor kleine links, bv. &ldquo;Visit website&rdquo; op het coördinatorblok. Blauw op <code>--surface-alt</code> haalt 4.5:1.</li>
                <li><strong>Bekend, nog open:</strong> links en knoppen hebben geen eigen <code>:focus-visible</code>-stijl; ze vallen terug op de browserstandaard. Inputs hebben wel een focusring.</li>
                <li><code>--mint-dark</code> (4.4:1 op wit) enkel voor grote tekst gebruiken.</li>
              </ul>
            </section>

            {/* ------------------------------------------------------------ */}
            <section id="seo" className={styles.block}>
              <h2 className={styles.blockTitle}>Routes, SEO en assets</h2>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <tbody>
                    <tr><td>Pagina&apos;s</td><td><code>/</code>, <code>/about</code>, <code>/partners</code>, <code>/connected-initiatives</code>, <code>/media-corner</code>, <code>/contact</code></td></tr>
                    <tr><td>Juridisch</td><td><code>/privacy-policy</code>, <code>/cookie-policy</code>, <code>/terms-of-use</code>, <code>/accessibility-statement</code>, <code>/site-map</code></td></tr>
                    <tr><td>Intern (noindex)</td><td><code>/binnenpagina</code>, <code>/componenten</code>: niet in navigatie of sitemap</td></tr>
                    <tr><td>Sitemap en robots</td><td><code>app/sitemap.ts</code> en <code>app/robots.ts</code>, uit <code>lib/site.ts</code> (<code>SITE_URL</code> = https://packahead.eu)</td></tr>
                    <tr><td>Metadata</td><td><code>metadataBase</code>, Open Graph en Twitter in <code>app/layout.tsx</code>; per pagina <code>title</code> en <code>description</code></td></tr>
                    <tr><td>Iconen en deelbeeld</td><td><code>app/favicon.ico</code>, <code>app/icon.svg</code>, <code>app/apple-icon.png</code>, <code>app/opengraph-image.jpg</code> (+ <code>.alt.txt</code>)</td></tr>
                    <tr><td>Partnerlogo&apos;s</td><td><code>public/</code> via <code>lib/partner-logos.ts</code> (navy, wit), met vaste maten per logo</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* ------------------------------------------------------------ */}
            <section id="open" className={styles.block}>
              <h2 className={styles.blockTitle}>Open punten voor de livegang</h2>
              <ul className={styles.list}>
                <li><strong>Formulieren:</strong> backend voor het contactformulier (naar welk adres?) en koppeling van de nieuwsbrief met een mailtool.</li>
                <li><strong>Feedbackwidget:</strong> <code>FeedbackWidget</code> in <code>app/layout.tsx</code> weghalen; het cookiebeleid zegt dat er geen tracking is.</li>
                <li><strong>Juridische gegevens:</strong> elke <code>ToConfirm</code> invullen met de gegevens van het consortium.</li>
                <li><strong>Focusstijl</strong> voor links en knoppen (zie toegankelijkheid).</li>
                <li><strong>Interne pagina&apos;s:</strong> <code>/binnenpagina</code> en <code>/componenten</code> verwijderen of afschermen bij livegang.</li>
                <li><strong>Domein:</strong> packahead.eu koppelen; <code>SITE_URL</code> staat daar al op.</li>
              </ul>
            </section>
          </div>
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}
