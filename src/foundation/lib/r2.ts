/**
 * Round two — founder-facing content for the 10 refinements of Concept 11.
 *
 * Audience: startup founders, early-stage teams, product-led companies and
 * operators. NOT developers. Engineering language (codebase, agents, tokens,
 * manifests) is used lightly, as a supporting benefit — never the pitch.
 *
 * Every proof point below is Exalt's own and is sourced from the production
 * site (`../exaltstudio`) or the case-study copy in `case-studies.ts`.
 */

export const r2Positioning = {
  problem:
    "Anyone can build software now. AI made it fast, and made most products look the same. Working isn’t the bar any more. Looking exceptional is.",
  solution:
    "Exalt Foundation gives your product a distinct visual identity, its key screens, and a design system your team keeps building on. Designed by the studio behind products for YC-backed startups.",
  shift: "From vague retainers to one clear package, at one clear price.",
  promise: ["No retainer.", "No open-ended scope.", "No hidden costs."],
  closer: "One package. One payment. Yours to keep.",
} as const;

/** Headline territories. The first seven come from the brief; the rest are new. */
export const r2Headlines = [
  "Build with AI. Stand out with taste.",
  "Most startups can build now. Few still look great.",
  "Your product needs more than prompts.",
  "Better design. Clearer systems. Faster momentum.",
  "A sharper foundation for modern software.",
  "Premium product design, without the vague agency model.",
  "One package to make your product look exceptional.",
  // New
  "Everyone can ship. Taste is the edge.",
  "Look like the company you’re becoming.",
  "Design that makes AI-built products look intentional.",
  "Fast is solved. Distinctive isn’t.",
  "The difference between working and wanted.",
  "Make the first impression your product deserves.",
  "Senior product design. One fixed price.",
] as const;

/** Why now — the market shift, in founder terms. Use 2–3, not all. */
export const r2WhyNow = [
  { title: "Building got cheap", body: "AI lets a small team ship in weeks what used to take a year. So does everyone else." },
  { title: "Sameness got expensive", body: "When every product uses the same defaults, the one that looks considered wins the demo, the raise and the hire." },
  { title: "Retainers don’t fit", body: "Early teams need a strong foundation, fast. Not a monthly invoice and an open-ended scope." },
] as const;

/**
 * What’s included, written for founders. `plain` is the founder benefit; `detail`
 * is the supporting specifics. Use the plain lines as the primary copy.
 */
export const r2Included = [
  { id: "direction", title: "A distinct visual direction", plain: "A look that’s unmistakably yours, not a template with your logo on it." },
  { id: "screens", title: "Your three most important screens", plain: "The flows that sell your product, designed to launch quality." },
  { id: "library", title: "A complete component library", plain: "Every button, form and pattern your product needs, in Figma." },
  { id: "code", title: "Built in code, ready to use", plain: "The same system in React and Tailwind, so your team ships it as designed." },
  { id: "portal", title: "A home for your design system", plain: "An interactive portal where anyone on the team can find, preview and copy." },
  { id: "consistency", title: "Guidance that keeps it consistent", plain: "Clear rules for your team, and the AI tools they use, so new screens stay on-brand." },
  { id: "utility", title: "One bespoke design tool", plain: "A custom utility for your product: avatars, icons, charts or brand assets." },
  { id: "ownership", title: "Full ownership", plain: "Every file and every line. No licence, no lock-in." },
] as const;

/** Simple, non-technical process. */
export const r2Process = [
  { title: "Intro call", body: "We learn your product, audience and ambitions." },
  { title: "Direction", body: "We define how your product should look and feel." },
  { title: "Design & build", body: "Key screens, the system in Figma, then in code." },
  { title: "Handover", body: "You own everything and keep building with it." },
] as const;

export const r2Pricing = {
  display: "$999",
  terms: "One-time payment",
  launch: "Launch pricing for our first 10 customers.",
  after: "After launch, the price goes to $4,999.",
  why: "We’re productising years of client work, and early customers help shape it.",
  cta: "Book an intro call",
  ctaAlt: "Claim a launch place",
} as const;

/**
 * REAL credibility — the only proof round two may use.
 * Do NOT use: "75+ YC companies", "1,000+ organisations", "1.1M views",
 * "~70 corporate groups", "306K", "3x meeting rate" — these are our clients’
 * metrics, not ours.
 */
export const r2Credibility = {
  /** Studio-level facts (production site + founder bio). */
  studio: [
    { value: "30+", label: "Startups and scale-ups designed for" },
    { value: "$15m+", label: "Raised by our clients" },
  ],
  /** Investors behind our clients — wording must stay "our clients have raised from". */
  investorsLine: "Our clients have raised $15m+ from",
  /** Founder background. */
  background: "Consulted on design for HSBC, Cantor Fitzgerald and the FIA.",
  /** Recognition (asset: /images/logos/award-dribbble-select.svg). */
  awards: ["Dribbble Select: Top Product Company"],
  /** Outcomes of our own work, per client. Safe to headline. */
  outcomes: [
    { client: "Voren", slug: "voren", value: "8 weeks", label: "Full product redesign, ahead of public launch" },
    { client: "LegalOS", slug: "legalos", value: "4 weeks", label: "New identity and product experience for a YC W26 team" },
    { client: "Meshed", slug: "meshed", value: "$1.3m", label: "Oversubscribed pre-seed, with the product we designed" },
    { client: "Scout", slug: "scout", value: "2+ years", label: "Embedded alongside Scout’s team, now backed by Drive Capital" },
    { client: "Openlane", slug: "openlane", value: "6+ months", label: "Embedded design partner through its SOC 2 Type II" },
    { client: "Onefin", slug: "onefin", value: "$2.2m", label: "Raised by Onefin, whose product system we designed" },
    { client: "Perlon AI", slug: "perlon-ai", value: "$1m", label: "Raised by Perlon AI, backed by Haatch" },
  ],
} as const;

export const r2Faqs = [
  { q: "What do I actually get?", a: "A visual direction, your three most important screens, a full component library in Figma and in code, an interactive design system portal, guidance that keeps new work consistent, and one bespoke design tool. You own all of it." },
  { q: "Who is it for?", a: "Founders and early teams with a product that works but doesn’t yet look the part, often built fast with AI, who want senior design without a retainer." },
  { q: "Why $999?", a: "It’s launch pricing for our first 10 customers. We’re productising years of client work and early customers help shape it. After launch, it goes to $4,999." },
  { q: "Do I need a designer or engineer to use it?", a: "No. The Figma files and the portal are built for anyone on the team. If you have engineers, the code is ready for them to use." },
  { q: "Who will I work with?", a: "Luke Dalton, Exalt’s founder, supported by a senior product designer: the same team behind our client work." },
] as const;
