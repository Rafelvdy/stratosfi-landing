import { hostingPlans, hostingTerms } from "@/data/hosting";
import { Section, SectionHead } from "@/components/ui/Section";
import styles from "./Hosting.module.css";

export function Hosting() {
  return (
    <Section id="hosting" mode="sky" altitude={2} layer="Stratosphere" labelledBy="hosting-title">
      <div className="wrap">
        <SectionHead id="hosting-title" layer="Stratosphere" title="Hosting, above the weather">
          Airliners cruise in the stratosphere because the air up there is calm. Your site gets the same: a private
          server on a secure network, not crowded shared hosting.
        </SectionHead>
        <div className={styles.plans}>
          {hostingPlans.map((plan) => (
            <article
              key={plan.name}
              className={styles.plan}
              data-mode={plan.featured ? "cloud" : undefined}
              aria-labelledby={`plan-${plan.name}`}
              data-rise
            >
              <div className={styles.top}>
                <h3 id={`plan-${plan.name}`} className="h3">
                  {plan.name}
                </h3>
                <p className={styles.price}>
                  £{plan.price}
                  <small>/ month</small>
                </p>
              </div>
              <ul>
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className={styles.terms} data-rise>
          {hostingTerms.map((t) => (
            <p key={t} className="fine">
              {t}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
