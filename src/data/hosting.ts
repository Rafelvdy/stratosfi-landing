export type HostingPlan = {
  name: string;
  price: number;
  featured?: boolean;
  features: string[];
};

export const hostingPlans: HostingPlan[] = [
  {
    name: "Basic",
    price: 30,
    features: [
      "Hosted on a private server on a secure network",
      "HTTPS, firewall and Cloudflare protection",
      "Daily backups, kept for 14 days",
      "Checked every 5 minutes, with a response within 4 working hours if anything goes down",
    ],
  },
  {
    name: "Advanced",
    price: 50,
    featured: true,
    features: [
      "Everything in Basic",
      "Upgraded server for more traffic",
      "Increased security monitoring",
      "Daily backups, kept for 30 days",
      "1 hour a month of website updates included",
    ],
  },
];

export const hostingTerms = [
  "Rolling monthly with 30 days' notice, billed from launch. Pay yearly and get 2 months free.",
  "Your domain stays in your name (about £10 to £15 a year). Email accounts are not included.",
  "If you leave, you keep your code and files and I help you move.",
  "Running a shop, logins or your own app? Backend hosting is quoted on its complexity and usage, including any cloud infrastructure it needs.",
] as const;
