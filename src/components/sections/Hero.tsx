import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import styles from "./Hero.module.css";

const lines = ["Custom websites,", "built properly", "and kept online."];

export function Hero() {
  return (
    <Section id="top" mode="sky" altitude={0} layer="Ground level" className={styles.hero} labelledBy="hero-title">
      <div className={`wrap ${styles.inner}`} data-hero-copy>
        <h1 id="hero-title" className="h1">
          {lines.map((line) => (
            <span key={line} className={styles.mask}>
              <span data-hero-line>{line}</span>
            </span>
          ))}
        </h1>
        <p className={`lede ${styles.lede}`} data-hero-reveal>
          Stratosfi is Rafe, a senior full-stack developer. I design and build custom websites for local businesses,
          then host them on my own private servers so they stay fast, secure and online.
        </p>
        <div className={styles.actions} data-hero-reveal>
          <ButtonLink href="#contact">Get a quote</ButtonLink>
          <ButtonLink href="#work" variant="outline">
            See the work
          </ButtonLink>
        </div>
      </div>
      <Horizon />
    </Section>
  );
}

/** The curve of the earth seen from altitude. Drawn on load, falls away on scroll. */
function Horizon() {
  return (
    <div className={styles.horizon} aria-hidden="true" data-horizon>
      <svg viewBox="0 0 2000 600" focusable="false">
        <ellipse className={styles.haze} cx="1000" cy="640" rx="1050" ry="375" />
        <ellipse className={styles.planet} cx="1000" cy="640" rx="1000" ry="360" />
        <path className={styles.limb} d="M0 640 A1000 360 0 0 1 2000 640" data-limb />
        <path className={styles.airglow} d="M50 640 A950 335 0 0 1 1950 640" data-limb />
      </svg>
    </div>
  );
}
