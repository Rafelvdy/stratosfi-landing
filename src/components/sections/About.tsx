import Image from "next/image";
import { site } from "@/data/site";
import { LayerLabel, Section } from "@/components/ui/Section";
import styles from "./About.module.css";

const statement =
  "I'm Rafe. I've spent four years building full-stack applications and won ETH Oxford at the University of Oxford. Stratosfi brings that engineering to the websites local businesses rely on.";

export function About() {
  return (
    <Section id="about" mode="sky" altitude={4} layer="Stratopause" labelledBy="about-title">
      <div className={`wrap ${styles.about}`}>
        <Image
          className={styles.portrait}
          src={site.founder.image}
          alt={`${site.founder.name}, founder of Stratosfi`}
          width={400}
          height={400}
          sizes="(max-width: 820px) 360px, 40vw"
        />
        <div>
          <LayerLabel>Stratopause</LayerLabel>
          <h2 id="about-title" className="visually-hidden">
            About Rafe
          </h2>
          {/* Words are split on the server so the scrubbed brighten needs no DOM rewriting. */}
          <p className={styles.statement} data-statement>
            {statement.split(" ").map((word, i) => (
              <span key={i} data-word>
                {word}{" "}
              </span>
            ))}
          </p>
          <p className={`lede ${styles.lede}`}>
            You deal with me directly: I design it, build it, host it and answer when you need a change.
          </p>
        </div>
      </div>
    </Section>
  );
}
