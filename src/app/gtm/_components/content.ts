/** The only proof and contact details the /gtm page uses: all from the live site's own data. */
import { clientLogos } from "@/lib/logos";
import { siteConfig } from "@/lib/site";

export { clientLogos };

export const contact = { email: siteConfig.email, booking: siteConfig.bookingUrl };

export const proof = {
  raised: "$15m+",
  /** Client wordmarks on the live site. */
  teams: `${clientLogos.length}+`,
} as const;
