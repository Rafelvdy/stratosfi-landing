export type BuildPlan = {
  name: string;
  audience: string;
  description: string;
  price: number;
  priceLabel: string;
  note?: string;
};

export const builds: BuildPlan[] = [
  {
    name: "One page",
    audience: "Trades, studios, new businesses",
    description:
      "A single, fully custom page designed around your brand, with your photos, services, contact details and map. Works on every phone.",
    price: 300,
    priceLabel: "£300",
  },
  {
    name: "Multi page",
    audience: "Businesses with more to say",
    description:
      "A fully custom site across several pages: services, gallery, about, contact and whatever else your customers need to find.",
    price: 500,
    priceLabel: "£500",
  },
  {
    name: "Custom build",
    audience: "Shops, logins, bookings",
    description:
      "Anything that needs a backend: an online shop, customer accounts and logins, bookings or your own tools. Priced on complexity after a short call.",
    price: 600,
    priceLabel: "£600+",
    note: "quoted",
  },
];

export const buildTerms = {
  deposit: "50% to start and 50% at launch.",
  revisions: 3,
  hourlyRate: 40,
} as const;
