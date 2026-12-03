import styles from "./Statement.module.css";

const TEXT =
  "PackAhead brings artificial intelligence into a bio-based packaging value chain. The project designs high-performance enzyme variants, produces recyclable cellulose films from three feedstocks, and optimises every step from raw material to end-of-life sorting.";

const WORDS = TEXT.split(" ");

/**
 * Words colour from light grey to blue while the text scrolls into view, one
 * after the other, and are fully blue by the time the text reaches the middle
 * of the screen. Pure CSS (scroll-driven animation, see the module): browsers
 * without it and visitors who prefer reduced motion simply see blue text.
 */
export default function Statement() {
  return (
    <section className={styles.section}>
      <div className="container">
        <p className={styles.text}>
          {WORDS.map((word, i) => (
            <span
              key={i}
              className={styles.word}
              style={{ "--s": `${6 + i}%`, "--e": `${12 + i}%` } as React.CSSProperties}
            >
              {word}
              {i < WORDS.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
