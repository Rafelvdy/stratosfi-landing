import { builds, buildTerms } from "./pricing";
import { hostingPlans } from "./hosting";
import { site } from "./site";

const [onePage, multiPage, custom] = builds;
const [basic, advanced] = hostingPlans;

/** Plain answers to the questions clients ask. Also published as FAQPage JSON-LD and in llms.txt. */
export const faqs = [
  {
    question: "How much does a website cost?",
    answer: `A one page website is ${onePage.priceLabel}, a multi page website is ${multiPage.priceLabel}, and a custom build with a backend (a shop, logins or bookings) starts at £${custom.price} and is quoted after a short call. You get a fixed written quote before any work starts, and pay ${buildTerms.deposit.toLowerCase()}`,
  },
  {
    question: "What is included in hosting?",
    answer: `${basic.name} hosting is £${basic.price} a month: a private server on a secure network, HTTPS, a firewall, Cloudflare protection, daily backups kept for 14 days and checks every 5 minutes. ${advanced.name} is £${advanced.price} a month and adds an upgraded server for more traffic, increased security monitoring, backups kept for 30 days and 1 hour of website updates each month.`,
  },
  {
    question: "Do I own my website?",
    answer:
      "Yes. Your domain stays in your name, and if you ever leave you keep your code and files. I help you move to wherever you want to host it.",
  },
  {
    question: "Can you build online shops, bookings or customer logins?",
    answer: `Yes. Anything that needs a backend is a custom build, from £${custom.price}. Hosting for it is quoted on its complexity and usage, including any cloud infrastructure it needs.`,
  },
  {
    question: "How many changes can I ask for?",
    answer: `${buildTerms.revisions} rounds of changes are included while your site is being built. After that, extra work is £${buildTerms.hourlyRate} an hour, and the ${advanced.name} hosting plan includes 1 hour of updates every month.`,
  },
  {
    question: "Do you use templates or page builders?",
    answer:
      "No. Every site is designed for your business and built in code from scratch, so it loads fast on phones and can grow with you.",
  },
  {
    question: "Who will I be working with?",
    answer: `${site.founder.givenName}, directly, from the first call to launch and after. ${site.founder.givenName} is a senior full-stack developer with four years of experience and a competition win at ETH Oxford.`,
  },
] as const;
