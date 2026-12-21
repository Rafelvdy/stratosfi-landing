export type CaseStudy = {
  name: string;
  url: string;
  domain: string;
  summary: string;
  /** Real captures of the live site: desktop at 1440x900 and phone at 390x844, both at 2x. */
  screens: {
    desktop: { src: string; alt: string };
    mobile: { src: string; alt: string };
  };
  facts: { label: string; value: string }[];
};

export const work: CaseStudy[] = [
  {
    name: "Dunstan Detailing",
    url: "https://dunstandetailing.com",
    domain: "dunstandetailing.com",
    summary:
      "A car detailing studio in Maidstone, Kent. A dark, photo-led single page with a looping video hero, a 20-photo gallery, reviews and the full service price list.",
    screens: {
      desktop: {
        src: "/images/work/dunstan-desktop.webp",
        alt: "Dunstan Detailing home page on a laptop: the headline Every car, expertly detailed over a video still of a car, framed by orange corner marks",
      },
      mobile: {
        src: "/images/work/dunstan-mobile.webp",
        alt: "Dunstan Detailing home page on a phone: the same headline and an orange Contact button over a full-height photo of a car",
      },
    },
    facts: [
      { label: "Status", value: "Live" },
      { label: "Visitors, last 30 days", value: "1.67k" },
      { label: "Built with", value: "Next.js, GSAP" },
    ],
  },
  {
    name: "Onsett",
    url: "https://getonsett.com",
    domain: "getonsett.com",
    summary:
      "The launch site for Onsett, a production tool that builds each day's call sheet from the script and schedule. Pinned scroll scenes walk through the product, from script to sent sheet, ending in an early access sign-up.",
    screens: {
      desktop: {
        src: "/images/work/onsett-desktop.webp",
        alt: "Onsett home page on a laptop: the headline Call sheets out sooner, for the whole production, beside a line drawing of a desk in an arched window at night",
      },
      mobile: {
        src: "/images/work/onsett-mobile.webp",
        alt: "Onsett home page on a phone: the same headline, two buttons and the arched window drawing, with a 19:30 Without Onsett toggle below",
      },
    },
    facts: [
      { label: "Status", value: "Live" },
      { label: "Visitors, last 30 days", value: "2.46k" },
      { label: "Built with", value: "Next.js" },
      { label: "The Onsett app", value: "Rust API, Next.js" },
    ],
  },
];
