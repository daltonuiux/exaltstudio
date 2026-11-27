/**
 * One illustrative prospect, followed through every stage of the system so
 * the hero and "How it works" tell the same story. Fictional company, clearly
 * labelled as an example on the page — not client data, not a result.
 */
export const example = {
  company: "Arden Freight",
  domain: "ardenfreight.example",
  sector: "Logistics software buyer",
  headcount: "420",
  region: "United Kingdom",
  role: "Head of Revenue Operations",
  match: 82,
  signals: [
    { t: "2h", kind: "LinkedIn", text: "Head of RevOps engaged with a post on outbound tooling" },
    { t: "3d", kind: "Hiring", text: "Advertising three SDR roles in Manchester" },
    { t: "2w", kind: "Leadership", text: "New VP Sales appointed" },
  ],
  criteria: [
    { k: "Industry", v: "Logistics & freight", ok: true },
    { k: "Headcount", v: "200–1,000", ok: true },
    { k: "Region", v: "UK & Ireland", ok: true },
    { k: "Recent buying signal", v: "Within 7 days", ok: true },
    { k: "Existing customer", v: "Excluded", ok: true },
  ],
} as const;
