import type { ReactNode } from "react";
import styles from "./Section.module.css";

export type Mode = "sky" | "cloud" | "glow";

type SectionProps = {
  id?: string;
  mode: Mode;
  /** Sky sections climb from 0 (Stratos blue) to 4 (Stratopause). */
  altitude?: 0 | 1 | 2 | 3 | 4;
  /** Atmospheric layer this section sits in, shown by the header altimeter. */
  layer: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
};

export function Section({ id, mode, altitude, layer, className, labelledBy, children }: SectionProps) {
  return (
    <section
      id={id}
      data-mode={mode}
      data-alt={altitude}
      data-layer={layer}
      aria-labelledby={labelledBy}
      className={[styles.section, className].filter(Boolean).join(" ")}
    >
      {children}
    </section>
  );
}

type SectionHeadProps = {
  id: string;
  layer?: string;
  title: string;
  children?: ReactNode;
};

/** Layer label, display heading and a short lede, laid out on two columns. */
export function SectionHead({ id, layer, title, children }: SectionHeadProps) {
  return (
    <div className={styles.head}>
      <div>
        {layer ? <p className={styles.layer}>{layer}</p> : null}
        <h2 id={id} className="h2" data-rise>
          {title}
        </h2>
      </div>
      {children ? (
        <p className="lede" data-rise>
          {children}
        </p>
      ) : null}
    </div>
  );
}

export function LayerLabel({ children }: { children: ReactNode }) {
  return <p className={styles.layer}>{children}</p>;
}
