import Image from "next/image";
import { proof } from "@/data/site";
import { work, type CaseStudy } from "@/data/work";
import { Section, SectionHead } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import styles from "./Work.module.css";

export function Work() {
  return (
    <Section id="work" mode="sky" altitude={1} layer="Troposphere" labelledBy="work-title">
      <div className="wrap">
        <SectionHead id="work-title" layer="Troposphere" title="Recent work">
          Every site is designed around the business it is for, written in code from scratch, and hosted by me after
          launch.
        </SectionHead>

        {work.map((study, i) => (
          <Case key={study.name} study={study} flipped={i % 2 === 1} />
        ))}

        <dl className={styles.proof}>
          {proof.map((item) => (
            <div key={item.value} data-rise>
              <dt className="visually-hidden">{item.label}</dt>
              <dd>
                <b>{item.value}</b>
                <span>{item.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

function Case({ study, flipped }: { study: CaseStudy; flipped: boolean }) {
  return (
    <article className={[styles.case, flipped && styles.flipped].filter(Boolean).join(" ")}>
      <div className={styles.showcase}>
        <figure className={styles.browser} data-frame>
          <div className={styles.browserBar} aria-hidden="true">
            <span className={styles.dots}>
              <i />
              <i />
              <i />
            </span>
            <span className={`${styles.address} readout`}>{study.domain}</span>
          </div>
          <Image
            className={styles.screen}
            src={study.screens.desktop.src}
            alt={study.screens.desktop.alt}
            width={2880}
            height={1800}
            sizes="(max-width: 900px) 100vw, 66vw"
          />
        </figure>
        <figure className={styles.phone} data-float>
          <Image
            className={styles.screen}
            src={study.screens.mobile.src}
            alt={study.screens.mobile.alt}
            width={780}
            height={1688}
            sizes="(max-width: 900px) 34vw, 16vw"
          />
        </figure>
      </div>
      <div className={styles.info}>
        <h3 className="h3">{study.name}</h3>
        <p>{study.summary}</p>
        <dl className={styles.facts}>
          {study.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd className={fact.value === "Live" ? styles.live : undefined}>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <TextLink href={study.url} target="_blank" rel="noopener">
          Visit {study.domain}
          <span className="visually-hidden"> (opens in a new tab)</span>
        </TextLink>
      </div>
    </article>
  );
}
