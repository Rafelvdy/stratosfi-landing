"use client";

import { useEffect, useRef } from "react";
import { nav } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./Header.module.css";

const MAX_KM = 50;

/** Fixed header with the altimeter. It takes the colour mode of the section beneath it. */
export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const kmRef = useRef<HTMLSpanElement>(null);
  const layerRef = useRef<HTMLSpanElement>(null);
  const scaleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main [data-layer]"));
    const links = Array.from(header.querySelectorAll<HTMLAnchorElement>("nav a[data-nav]"));
    if (!sections.length) return;

    const sectionAt = (y: number) =>
      sections.find((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= y && r.bottom > y;
      }) ?? sections[sections.length - 1];

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (kmRef.current) kmRef.current.textContent = (progress * MAX_KM).toFixed(1);
      scaleRef.current?.style.setProperty("--p", String(progress));

      const middle = sectionAt(window.innerHeight * 0.5);
      if (layerRef.current) layerRef.current.textContent = middle.dataset.layer ?? "";
      links.forEach((a) => {
        if (a.hash === `#${middle.id}`) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });

      const under = sectionAt(40);
      header.dataset.mode = under.dataset.mode ?? "sky";
      const scrolled = window.scrollY > 40;
      header.dataset.solid = String(scrolled);
      const ground = getComputedStyle(under).backgroundColor;
      const transparent = ground === "rgba(0, 0, 0, 0)" || ground === "transparent";
      header.style.backgroundColor = scrolled ? (transparent ? getComputedStyle(document.body).backgroundColor : ground) : "";
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("stratosfi:ground", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("stratosfi:ground", schedule);
    };
  }, []);

  return (
    <header ref={headerRef} className={styles.header} data-mode="sky" data-solid="false">
      <div className={`wrap ${styles.bar}`} data-header-bar>
        <Logo />
        <div className={styles.altimeter} aria-hidden="true">
          <span className={styles.value}>
            <span ref={kmRef}>0.0</span> km
          </span>
          <span ref={scaleRef} className={styles.scale} />
          <span ref={layerRef} className={`readout ${styles.layer}`}>
            Ground level
          </span>
        </div>
        <nav className={styles.nav} aria-label="Main">
          {nav.map((item) => (
            <a key={item.href} href={item.href} data-nav className={styles.navLink}>
              {item.label}
            </a>
          ))}
          <ButtonLink href="#contact" size="sm" className={styles.cta}>
            Start a project
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
