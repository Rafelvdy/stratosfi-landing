/** The contact form's options and the address enquiries are sent from. */
export const needs = [
  "One page website",
  "Multi page website",
  "Shop, logins or bookings",
  "Hosting for an existing site",
  "Not sure yet",
] as const;

export type Need = (typeof needs)[number];

/**
 * Sender for enquiry emails. It must be on an Email Service sending domain, and must match
 * `allowed_sender_addresses` on the EMAIL binding in wrangler.jsonc.
 */
export const enquirySender = { email: "enquiries@stratosfi.xyz", name: "Stratosfi website" };
