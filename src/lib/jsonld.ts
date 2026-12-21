import { site } from "@/data/site";
import { builds } from "@/data/pricing";
import { hostingPlans } from "@/data/hosting";
import { faqs } from "@/data/faq";
import { work } from "@/data/work";

const id = (fragment: string) => `${site.url}/#${fragment}`;

/** Structured data for search engines and AI answer engines, built from the same data as the page. */
export function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": id("website"),
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en-GB",
        publisher: { "@id": id("business") },
      },
      {
        "@type": "ProfessionalService",
        "@id": id("business"),
        name: site.name,
        url: site.url,
        email: site.email,
        logo: `${site.url}/icon.svg`,
        image: `${site.url}/opengraph-image.png`,
        description: site.description,
        slogan: site.shortTitle,
        areaServed: { "@type": "Country", name: site.areaServed },
        founder: { "@id": id("founder") },
        knowsAbout: ["Web design", "Web development", "Next.js", "Website hosting", "Full-stack development"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Websites and hosting",
          itemListElement: [
            ...builds.map((plan) => ({
              "@type": "Offer",
              name: `${plan.name} website`,
              description: plan.description,
              priceSpecification: {
                "@type": "PriceSpecification",
                price: plan.price,
                priceCurrency: "GBP",
                ...(plan.note ? { minPrice: plan.price } : {}),
              },
            })),
            ...hostingPlans.map((plan) => ({
              "@type": "Offer",
              name: `${plan.name} hosting`,
              description: plan.features.join(". "),
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: plan.price,
                priceCurrency: "GBP",
                unitText: "MONTH",
              },
            })),
          ],
        },
        subjectOf: work.map((s) => ({ "@type": "WebSite", name: s.name, url: s.url })),
      },
      {
        "@type": "Person",
        "@id": id("founder"),
        name: site.founder.name,
        givenName: site.founder.givenName,
        jobTitle: site.founder.jobTitle,
        image: `${site.url}${site.founder.image}`,
        worksFor: { "@id": id("business") },
        award: "Winner, ETH Oxford",
        email: site.email,
      },
      {
        "@type": "FAQPage",
        "@id": id("faq"),
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

/** Escapes `<` so the JSON cannot close its own script tag. */
export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
