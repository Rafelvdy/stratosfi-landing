"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * All page motion lives here and is wired by data attributes, so sections stay server components.
 *
 * data-hero-line / data-hero-reveal / data-limb / data-horizon  lift-off intro and the earth falling away
 * data-rise       heading or block lifts in once
 * data-frame      browser frame unmasks
 * data-float      phone preview floats upward on scroll
 * data-track      process line draws with scroll
 * data-statement  [data-word] spans brighten word by word
 * main [data-mode="sky"][data-alt]  body ground tweens to each layer's colour as you climb
 *
 * Everything is skipped under prefers-reduced-motion, leaving the finished, static page.
 */
export function Motion() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -76 } });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      // The sky darkens as you climb.
      root.classList.add("js-sky");
      const ground = () => window.dispatchEvent(new Event("stratosfi:ground"));
      gsap.utils.toArray<HTMLElement>('main [data-mode="sky"][data-alt]').forEach((section) => {
        const colour = getComputedStyle(section).getPropertyValue("--background").trim();
        ScrollTrigger.create({
          trigger: section,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => {
            if (self.isActive) {
              gsap.to(document.body, { backgroundColor: colour, duration: 1, ease: "power2.out", overwrite: "auto", onUpdate: ground });
            }
          },
        });
      });

      // Lift-off: lines rise, the limb draws, the header settles.
      const limbs = gsap.utils.toArray<SVGPathElement>("[data-limb]");
      limbs.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });
      gsap
        .timeline({ defaults: { ease: "expo.out", duration: 1.4 } })
        .from("[data-hero-line]", { yPercent: 110, stagger: 0.12 })
        .to(limbs, { strokeDashoffset: 0, duration: 2.2, ease: "power3.inOut", stagger: 0.15 }, 0)
        .from("[data-horizon]", { yPercent: 25, duration: 2 }, 0)
        .from("[data-hero-reveal]", { y: 24, autoAlpha: 0, stagger: 0.1 }, 0.5)
        .from("[data-header-bar]", { y: -20, autoAlpha: 0, duration: 1 }, 0.7);

      // The earth falls away.
      const hero = { trigger: "#top", start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-horizon]", { yPercent: 70, scale: 0.8, ease: "none", scrollTrigger: hero });
      gsap.to("[data-hero-copy]", { yPercent: -16, autoAlpha: 0.15, ease: "none", scrollTrigger: { ...hero } });

      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        gsap.from(el, { y: 48, autoAlpha: 0, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });

      gsap.utils.toArray<HTMLElement>("[data-frame]").forEach((frame) => {
        gsap.from(frame, {
          clipPath: "inset(16% 10% 16% 10% round 8px)",
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: frame, start: "top 82%" },
        });
      });

      // Phone previews float up past their browser frames.
      gsap.utils.toArray<HTMLElement>("[data-float]").forEach((phone) => {
        gsap.fromTo(
          phone,
          { y: 56 },
          { y: -40, ease: "none", scrollTrigger: { trigger: phone, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });

      gsap.from("[data-track]", {
        scaleX: 0,
        ease: "none",
        scrollTrigger: { trigger: "[data-track]", start: "top 80%", end: "+=420", scrub: true },
      });

      gsap.fromTo(
        "[data-statement] [data-word]",
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: { trigger: "[data-statement]", start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);

      return () => {
        window.removeEventListener("load", refresh);
        gsap.ticker.remove(raf);
        lenis.destroy();
        root.classList.remove("js-sky");
        gsap.set(document.body, { clearProps: "backgroundColor" });
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
