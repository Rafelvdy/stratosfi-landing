/** Business facts. Single source for the page, metadata, JSON-LD and llms.txt. */
export const site = {
  name: "Stratosfi",
  url: "https://stratosfi.xyz",
  domain: "stratosfi.xyz",
  email: "rafe@stratosfi.xyz",
  founder: {
    name: "Rafe Loveday",
    givenName: "Rafe",
    jobTitle: "Senior full-stack developer",
    image: "/images/rafe.webp",
  },
  title: "Stratosfi | Custom websites for local businesses, built and hosted",
  shortTitle: "Custom websites, built properly and kept online",
  description:
    "Stratosfi is Rafe, a senior full-stack developer who designs, builds and hosts custom websites for local businesses. Fixed prices from £300, private-server hosting from £30 a month.",
  replyTime: "one working day",
  areaServed: "United Kingdom",
  locale: "en_GB",
  copyrightYear: 2026,
  updated: "2026-12-21",
} as const;

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#hosting", label: "Hosting" },
  { href: "#about", label: "About" },
] as const;

export const proof = [
  { value: "4 years", label: "building full-stack applications, front end to servers" },
  { value: "ETH Oxford", label: "competition winner at the University of Oxford" },
  { value: "99.9%", label: "uptime across hosted sites, monitored every 5 minutes" },
] as const;
