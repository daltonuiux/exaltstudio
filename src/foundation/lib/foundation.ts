/**
 * Exalt Foundation — the single source of truth for the 2027 relaunch copy.
 *
 * Everything here is either taken from the brief or from the production site's
 * verified content. Items in `assumptions` are NOT confirmed — they exist so the
 * concepts can render a complete page, and each one needs Luke's sign-off.
 */

export const brand = {
  name: "Exalt",
  legalName: "Exalt Studio",
  product: "Exalt Foundation",
  founder: {
    name: "Luke Dalton",
    role: "Founder, Exalt",
    bio: "Luke has led product design for 30+ global clients, from YC-backed AI startups to enterprise fintech, and consulted on design work for HSBC, Cantor Fitzgerald and the FIA.",
  },
  bookingUrl: "https://cal.com/luke-dalton-wp2kwb/intro-exalt-studio?overlayCalendar=true",
} as const;

/** The positioning, straight from the brief. */
export const positioning = {
  problem:
    "Founders and engineering teams increasingly ship with AI coding agents, but agents can't invent good design foundations. The result is software that works and looks generic.",
  solution:
    "Exalt designs your product, implements its design system in code and gives you and your agents the infrastructure to keep building independently.",
  promise: ["No expensive retainers.", "No hidden pricing.", "No ambiguous scopes."],
  closer: "One package. One payment. Entirely yours.",
} as const;

/** Headline directions from the brief, plus originals. Concepts pick one. */
export const headlines = [
  "Build with AI. Look like you hired a design team.",
  "Good design. Built into your codebase.",
  "Your product, designed. Your system, built.",
  "Design infrastructure for AI-native startups.",
  "Great design shouldn't be a monthly subscription.",
  "From design to code. Ready for your agents.",
  "Everything your product needs to look exceptional.",
  // Originals
  "Give your agents taste.",
  "The design system your agents have been missing.",
  "Ship like a startup. Look like a category leader.",
  "Design once. Build forever.",
  "Your design team, compiled.",
  "Design, delivered as infrastructure.",
  "Taste, in version control.",
] as const;

export type Deliverable = {
  readonly id: string;
  readonly title: string;
  readonly detail: string;
  /** Where it lives once delivered. */
  readonly surface: "Figma" | "Code" | "Portal" | "Agents" | "Yours";
};

export const deliverables: readonly Deliverable[] = [
  { id: "direction", title: "Bespoke visual direction", detail: "A distinct look for your product, not a theme with your logo on it.", surface: "Figma" },
  { id: "screens", title: "Three core product screens", detail: "Your most important flows, designed in Figma to production fidelity.", surface: "Figma" },
  { id: "library", title: "Comprehensive component library", detail: "Every primitive and pattern your product needs, with states and variants.", surface: "Figma" },
  { id: "react", title: "React + Tailwind implementation", detail: "The library, built in code: typed, accessible and ready to import.", surface: "Code" },
  { id: "tokens", title: "Tokens, type and colour systems", detail: "Custom design tokens that keep Figma and code in lockstep.", surface: "Code" },
  { id: "portal", title: "Interactive design system portal", detail: "A bespoke, living home for your system: browse, preview, copy.", surface: "Portal" },
  { id: "source", title: "Copyable, accessible source", detail: "Every component one click from your clipboard, WCAG-minded by default.", surface: "Portal" },
  { id: "agents", title: "AI-agent documentation", detail: "Rules, guidelines and context files so Cursor, Claude Code and friends build on-system.", surface: "Agents" },
  { id: "utility", title: "One bespoke design utility", detail: "A custom tool built for your product: avatars, icons, charts, gradients.", surface: "Portal" },
  { id: "ownership", title: "Complete ownership", detail: "Every file, every line of code, every asset. No licence, no lock-in.", surface: "Yours" },
] as const;

/** Example bespoke utilities from the brief. */
export const utilities = [
  { id: "avatar", name: "Dithered avatar generator", detail: "Deterministic, on-brand avatars from any user ID." },
  { id: "workspace", name: "Workspace icon generator", detail: "Project and workspace marks that never look default." },
  { id: "icons", name: "SVG icon customiser", detail: "Stroke, size and corner controls across your icon set." },
  { id: "charts", name: "Chart styling playground", detail: "Tune your data-viz palette and export the config." },
  { id: "gradient", name: "Gradient generator", detail: "Brand-safe gradients in OKLCH, exported as tokens." },
  { id: "brand", name: "Brand asset generator", detail: "Social cards and launch assets from your tokens." },
  { id: "illustration", name: "Illustration tools", detail: "Parametric spot illustrations in your visual language." },
] as const;

/** The Figma → code → agents workflow, as three or four steps. */
export const workflow = [
  { step: "01", title: "Design", surface: "Figma", detail: "We define your visual direction, design three core screens and build the component library." },
  { step: "02", title: "Build", surface: "React + Tailwind", detail: "We implement the system in code: tokens, components, accessibility and docs." },
  { step: "03", title: "Document", surface: "Portal + agent files", detail: "We ship your portal and the rules files that teach agents your system." },
  { step: "04", title: "Hand over", surface: "Your repo", detail: "You own everything. Your team and your agents keep building on-system." },
] as const;

export const pricing = {
  price: 999,
  currency: "USD",
  display: "$999",
  terms: "One-time payment",
  launchNote: "Launch pricing for our first 10 customers.",
  afterNote: "The price will increase after the launch period.",
  cta: "Claim a launch place",
  secondaryCta: "Book an intro call",
} as const;

export const faqs = [
  {
    q: "What exactly do I get?",
    a: "A bespoke visual direction, three core screens in Figma, a full component library in Figma and React + Tailwind, custom tokens, an interactive design system portal, agent documentation and one bespoke design utility. You own all of it.",
  },
  {
    q: "Who is it for?",
    a: "Founders and small engineering teams who ship with AI coding agents and want their product to look considered, without hiring a design team or signing a retainer.",
  },
  {
    q: "How do AI agents use the system?",
    a: "We ship rules files and implementation guidelines (AGENTS.md, CLAUDE.md, Cursor rules) that point agents to your tokens and components, so new screens are built on-system instead of improvised.",
  },
  {
    q: "Why is it $999?",
    a: "It's launch pricing for our first 10 customers. We're productising years of client work and want early customers to help shape it. The price will increase after launch.",
  },
  {
    q: "What stack do you build in?",
    a: "React and Tailwind CSS, with TypeScript. The tokens are portable, so the system adapts to most modern React setups.",
  },
  {
    q: "Who will I work with?",
    a: "Luke Dalton, Exalt's founder, supported by a senior product designer: the same team behind our client work.",
  },
] as const;

/**
 * NOT CONFIRMED — placeholders so the concepts read as complete pages.
 * Replace or remove before anything goes live.
 */
export const assumptions = {
  deliveryTime: "4 weeks",
  revisionRounds: "2 rounds of revisions",
  videoLength: "2:14",
} as const;

/** Headline proof points drawn from verified case-study copy. */
export const proof = [
  { value: "30+", label: "Clients designed for" },
  { value: "$15m+", label: "Raised by our clients" },
  { value: "75+", label: "YC companies use LegalOS" },
  { value: "1,000+", label: "Organisations using Scout" },
] as const;
