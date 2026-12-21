import { site, proof } from "@/data/site";
import { builds, buildTerms } from "@/data/pricing";
import { hostingPlans, hostingTerms } from "@/data/hosting";
import { work } from "@/data/work";
import { faqs } from "@/data/faq";

export const dynamic = "force-static";

/** llms.txt: a plain-text summary for AI assistants (https://llmstxt.org), generated from the page's data. */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is run by ${site.founder.name}, a ${site.founder.jobTitle.toLowerCase()} based in the ${site.areaServed}. ${proof.map((p) => `${p.value}: ${p.label}.`).join(" ")}`,
    "",
    "## Website builds (fixed prices)",
    ...builds.map((b) => `- ${b.name}: ${b.priceLabel}${b.note ? ` (${b.note})` : ""}. ${b.description}`),
    `- Terms: ${buildTerms.deposit} ${buildTerms.revisions} rounds of changes included, then £${buildTerms.hourlyRate} an hour.`,
    "",
    "## Hosting",
    ...hostingPlans.map((p) => `- ${p.name}: £${p.price} a month. ${p.features.join("; ")}.`),
    ...hostingTerms.map((t) => `- ${t}`),
    "",
    "## Recent work",
    ...work.map((w) => `- [${w.name}](${w.url}): ${w.summary}`),
    "",
    "## Questions",
    ...faqs.flatMap((f) => [`### ${f.question}`, f.answer, ""]),
    "## Contact",
    `- Email: ${site.email} (reply within ${site.replyTime})`,
    `- Website: ${site.url}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
