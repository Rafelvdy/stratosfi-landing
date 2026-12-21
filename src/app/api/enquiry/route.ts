import { getCloudflareContext } from "@opennextjs/cloudflare";
import { site } from "@/data/site";
import { enquirySender } from "@/data/enquiry";
import { HONEYPOT_FIELD, MIN_FILL_MS, hasErrors, validateEnquiry } from "@/lib/enquiry";

/**
 * Sends a contact form enquiry to Rafe through Cloudflare Email Service.
 * Spam protection: same-origin check, a honeypot field, a minimum fill time and a per-IP rate limit.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return json({ error: "Forbidden." }, 403);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "The form data could not be read." }, 400);
  }

  // Bots fill hidden fields and submit instantly. Answer as if sent, so they learn nothing.
  const startedAt = Number(body.startedAt);
  if (body[HONEYPOT_FIELD] || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return json({ ok: true });
  }

  const { enquiry, errors } = validateEnquiry(body);
  if (hasErrors(errors)) return json({ errors }, 422);

  const { env } = getCloudflareContext();
  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  const { success } = await env.ENQUIRY_LIMIT.limit({ key: ip });
  if (!success) return json({ error: "Too many messages at once. Try again in a minute." }, 429);

  try {
    await env.EMAIL.send({
      from: enquirySender,
      to: site.email,
      replyTo: { email: enquiry.email, name: enquiry.name },
      subject: `Website enquiry: ${enquiry.need} (${enquiry.name})`,
      text: [
        `Name: ${enquiry.name}`,
        `Email: ${enquiry.email}`,
        `Need: ${enquiry.need}`,
        "",
        enquiry.message || "(No message)",
        "",
        `Sent from the contact form on ${site.url.replace("https://", "")}. Reply to answer ${enquiry.name} directly.`,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Enquiry email failed", error);
    return json({ error: "The message could not be sent." }, 502);
  }

  return json({ ok: true });
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = new URL(origin).host;
  return host === new URL(request.url).host || host === new URL(site.url).host || host === `www.${new URL(site.url).host}`;
}

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "cache-control": "no-store" } });
}
