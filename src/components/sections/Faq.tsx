import { faqs } from "@/data/faq";
import { Section, SectionHead } from "@/components/ui/Section";
import styles from "./Faq.module.css";

export function Faq() {
  return (
    <Section id="faq" mode="sky" altitude={3} layer="Upper stratosphere" labelledBy="faq-title">
      <div className="wrap">
        <SectionHead id="faq-title" layer="Upper stratosphere" title="Questions">
          Straight answers to what clients usually ask before we start.
        </SectionHead>
        <div className={styles.list}>
          {faqs.map((item) => (
            <details key={item.question} className={styles.item}>
              <summary>
                <h3>{item.question}</h3>
                <span className={styles.icon} aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
