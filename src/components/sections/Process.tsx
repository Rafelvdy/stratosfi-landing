import { steps } from "@/data/process";
import { Section, SectionHead } from "@/components/ui/Section";
import styles from "./Process.module.css";

export function Process() {
  return (
    <Section id="process" mode="sky" altitude={3} layer="Ozone layer" labelledBy="process-title">
      <div className="wrap">
        <SectionHead id="process-title" layer="Ozone layer" title="How it works">
          One person from the first call to launch, and after.
        </SectionHead>
        <div className={styles.track} aria-hidden="true">
          <i data-track />
        </div>
        <ol className={styles.steps}>
          {steps.map((step, i) => (
            <li key={step.title} data-rise>
              <span className={`readout ${styles.num}`}>Step {i + 1}</span>
              <h3 className="h3">{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
