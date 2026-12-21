export type CaseStudy = {
  name: string;
  url: string;
  domain: string;
  summary: string;
  image: { src: string; alt: string };
  facts: { label: string; value: string }[];
};

export const work: CaseStudy[] = [
  {
    name: "Dunstan Detailing",
    url: "https://dunstandetailing.com",
    domain: "dunstandetailing.com",
    summary:
      "A car detailing studio in Maidstone, Kent. A dark, photo-led single page with a looping video hero, a 20-photo gallery, reviews and the full service price list.",
    image: {
      src: "/images/dunstan.webp",
      alt: "Dunstan Detailing home page: the headline Every car, expertly detailed over a video of a car being cleaned",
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
      "A research site for a film production tool. Role-based question sets turn into pre-filled emails, so crews can explain how a script really becomes a call sheet.",
    image: {
      src: "/images/onsett.webp",
      alt: "Onsett home page: the headline Call sheets shouldn't cost an AD their evening, beside an illustration of a desk at night",
    },
    facts: [
      { label: "Status", value: "Live" },
      { label: "Visitors, last 30 days", value: "2.46k" },
      { label: "Built with", value: "Next.js" },
      { label: "The Onsett app", value: "Rust API, Next.js" },
    ],
  },
];
