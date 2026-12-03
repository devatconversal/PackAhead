import Reveal from "./Reveal";
import styles from "./Numbers.module.css";

const STATS = [
  { value: "13", label: "partners" },
  { value: "4", label: "years, starting September 2026" },
  {
    value: "TRL 7",
    label: (
      <>
        demonstration of the cellulose films <br />
        by the end of the project
      </>
    ),
  },
  { value: "2032", label: "commercialisation at scale" },
];

export default function Numbers() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.panel}>
          <Reveal>
            <h2 className={styles.heading}>An innovation action, built on collaboration</h2>
          </Reveal>
          <div className={styles.grid}>
            {STATS.map((stat, i) => (
              <Reveal key={stat.value} delay={i * 80}>
                <div className={styles.stat}>
                  <span className={styles.value}>{stat.value}</span>
                  <span className={styles.label}>{stat.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
