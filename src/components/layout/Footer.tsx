import { site } from "@/data/site";
import { LogoMark } from "@/components/ui/Logo";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer} data-mode="sky">
      <div className={`wrap ${styles.inner}`}>
        <p className={styles.brand}>
          <LogoMark className={styles.mark} />
          <span>
            © {site.copyrightYear} {site.name}
          </span>
        </p>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
    </footer>
  );
}
