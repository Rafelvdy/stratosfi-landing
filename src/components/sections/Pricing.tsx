import { builds, buildTerms } from "@/data/pricing";
import { Section, SectionHead } from "@/components/ui/Section";
import styles from "./Pricing.module.css";

const termsLine = `${buildTerms.deposit} ${buildTerms.revisions} rounds of changes are included, and extra work after that is £${buildTerms.hourlyRate} an hour.`;

export function Pricing() {
  return (
    <Section id="pricing" mode="cloud" layer="Cloud deck" labelledBy="pricing-title">
      <div className="wrap">
        <SectionHead id="pricing-title" layer="Cloud deck" title="Fixed prices">
          You get a written quote before any work starts. No templates and no page builders: every site is designed for
          you and built in code.
        </SectionHead>
        <ul className={styles.list}>
          {builds.map((plan) => (
            <li key={plan.name} className={styles.row} data-rise>
              <div>
                <h3 className="h3">{plan.name}</h3>
                <p className={`readout ${styles.meta}`}>{plan.audience}</p>
              </div>
              <p className={styles.description}>{plan.description}</p>
              <p className={styles.price}>
                {plan.priceLabel}
                {plan.note ? <small>{plan.note}</small> : null}
              </p>
            </li>
          ))}
        </ul>
        <p className={`fine ${styles.terms}`}>{termsLine}</p>
      </div>
    </Section>
  );
}
