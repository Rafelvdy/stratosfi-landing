import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "outline";
type Size = "md" | "sm";

const cls = (variant: Variant, size: Size, className?: string) =>
  [styles.btn, styles[variant], size === "sm" && styles.sm, className].filter(Boolean).join(" ");

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; size?: Size };

export function ButtonLink({ variant = "primary", size = "md", className, ...props }: ButtonLinkProps) {
  return <a className={cls(variant, size, className)} {...props} />;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size; busy?: boolean };

export function Button({ variant = "primary", size = "md", busy, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} aria-busy={busy || undefined} className={cls(variant, size, className)} {...props} />;
}
