import styles from "./Logo.module.css";

type LogoProps = {
  href?: string;
  className?: string;
};

/** Wordmark plus the arc-and-airglow mark: the earth's limb with one point of light above it. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path className={styles.arc} d="M2 25 Q16 11 30 25" fill="none" strokeWidth="2.6" strokeLinecap="round" />
      <circle className={styles.sun} cx="16" cy="8" r="3.4" />
    </svg>
  );
}

export function Logo({ href = "#top", className }: LogoProps) {
  return (
    <a className={[styles.logo, className].filter(Boolean).join(" ")} href={href} aria-label="Stratosfi, back to top">
      <LogoMark className={styles.mark} />
      <span className={styles.word}>stratosfi</span>
    </a>
  );
}
