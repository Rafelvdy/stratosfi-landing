import { site } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { ContactForm } from "./ContactForm";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <Section id="contact" mode="glow" layer="50 km up" labelledBy="contact-title">
      <div className={`wrap ${styles.split}`}>
        <div>
          <h2 id="contact-title" className={`h2 ${styles.title}`} data-rise>
            Let&apos;s get you off the ground.
          </h2>
          <p className={`lede ${styles.lede}`} data-rise>
            Tell me about your business and what you need. I reply within {site.replyTime} with questions or a fixed
            quote.
          </p>
          <p className={`fine ${styles.email}`}>
            Or email <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
          </p>
        </div>
        <ContactForm email={site.email} replyTime={site.replyTime} />
      </div>
    </Section>
  );
}
