import type { Logo } from "@/lib/logos";

/**
 * Single source for both the case-study cards on the home page (WorkSection)
 * and the full case-study pages at /case-studies/<slug>.
 *
 * Every `page` here is final copy. Set `page.draft` to true on a new case study
 * while any [bracketed] placeholder remains, to show a small "draft" note.
 */

/** A 16:10 screenshot, committed at 2880x1800. Structurally a CycleImage. */
export type CaseStudyImage = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
};

export type CaseStudyWork = {
  readonly heading: string;
  readonly body: string;
};

export type CaseStudyPage = {
  /**
   * True while any [bracketed] placeholder copy remains; shows a small
   * "draft" note on the page. Flip to false once the copy is final.
   */
  readonly draft: boolean;
  /** The page's h1 (the home-page card keeps its own, separate headline). */
  readonly headline: string;
  /** One sentence under the headline. */
  readonly summary: string;
  readonly meta: {
    readonly client: string;
    readonly industry: string;
    readonly services: string;
    /** One optional extra row after Services, when a project needs it — e.g. the length of the engagement. */
    readonly extra?: { readonly label: string; readonly value: string };
  };
  readonly brief: string;
  /** Short sections, each a heading and a sentence or two. */
  readonly work: readonly CaseStudyWork[];
  readonly result: string;
};

/** A headline figure on the home-page card: a short value and what it measures. */
export type CaseStudyStat = {
  readonly value: string;
  readonly label: string;
};

export type CaseStudy = {
  readonly slug: string;
  readonly client: string;
  /** Card headline, and the page's h1. */
  readonly headline: string;
  readonly tags: readonly string[];
  /** Two proof points shown on the home-page card, drawn from the result copy. */
  readonly stats: readonly [CaseStudyStat, CaseStudyStat];
  /**
   * Client wordmark — the `-dark` SVGs, not the white-fill ones SocialProof's
   * marquee uses (those are exported for the dark hero and would disappear
   * against a light card). Heights sit in a 24-32px band, widths follow each
   * logo's own tightly-cropped viewBox aspect ratio.
   */
  readonly logo: Logo;
  /** Five screenshots, 2880x1800 (16:10), resized down from the 4800x3000 originals and converted to WebP. */
  readonly images: readonly CaseStudyImage[];
  readonly page: CaseStudyPage;
};

const screenshots = (folder: string): readonly CaseStudyImage[] =>
  ["01", "02", "03", "04", "05"].map((n) => ({
    src: `/images/work/${folder}/${n}.webp`,
    width: 2880,
    height: 1800,
  }));


/**
 * Order per Luke: Voren, Meshed, Onefin, Perlon AI, LegalOS, Scout, Openlane. Also the order of the index and of Related projects.
 *
 * Client milestones in tags and results were researched in Dec 2026 from
 * public sources (SEC filings, Companies House, press, the clients' own sites).
 * Every figure is in US dollars, converted at the rate on the date of the round:
 * Meshed's £950k pre-seed (Aug 2025, ~1.35) is $1.3m; Onefin's SEK 21M round
 * (May 2025, ~9.6) is $2.2m.
 */
export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "voren",
    stats: [
      { value: "8 weeks", label: "Full redesign, ahead of launch" },
      { value: "306K", label: "Launch audience on YouTube" },
    ],
    client: "Voren",
    headline: "A complex trading product, redesigned in eight weeks",
    tags: ["UI Design", "Design System", "300K+ launch audience"],
    logo: { name: "Voren", src: "/images/logos/voren-dark.svg", width: 119, height: 28 },
    images: screenshots("voren"),
    page: {
      draft: false,
      headline: "A complex trading product, redesigned in eight weeks",
      summary:
        "Voren lets retail traders build, backtest and export automated strategies without code. Ahead of its public launch, we redesigned the full product experience on a tight deadline.",
      meta: {
        client: "Voren",
        industry: "Fintech",
        services: "UX strategy, product and interface design",
        extra: { label: "Timeline", value: "8 weeks" },
      },
      brief:
        "Voren’s node-based Strategy Builder gives traders considerable control, but its complexity needed a clearer interface. As a pre-revenue startup approaching launch, the team needed quality and speed within a defined budget.",
      work: [
        {
          heading: "Making complex logic easier to follow",
          body: "We refined the Strategy Builder so traders could work with nodes, rules and inputs directly on the canvas while understanding how their strategy fits together.",
        },
        {
          heading: "From building to backtesting",
          body: "We designed the wider journey through onboarding, backtesting and optimisation, giving users a clearer path from their first strategy to its results.",
        },
        {
          heading: "One cohesive product",
          body: "We brought the experience together with a consistent interface and design system across light and dark modes.",
        },
      ],
      result:
        "We delivered a cohesive product experience across the builder, testing tools and onboarding, supported by a design system for light and dark modes in **eight weeks**, ahead of Voren’s public launch. Voren is now live with paid plans and promoted to the **306,000** subscribers of founder Matt Donlevey’s Photon Trading YouTube channel.",
    },
  },
  {
    slug: "meshed",
    stats: [
      { value: "$1.3m", label: "Oversubscribed pre-seed" },
      { value: "Top 100", label: "Startups 100, 2026" },
    ],
    client: "Meshed",
    headline: "Turning an insurance proposition into an investor-ready product",
    tags: ["UI Design", "UX Strategy", "Raised $1.3mil"],
    logo: { name: "Meshed", src: "/images/logos/meshed-dark.svg", width: 166.75, height: 28 },
    images: screenshots("meshed"),
    page: {
      draft: false,
      headline: "Designing an insurance product from the ground up",
      summary:
        "We partnered with Meshed to design its InsurTech MVP, turning a product idea into a clear, usable experience.",
      meta: {
        client: "Meshed",
        industry: "InsurTech",
        services: "MVP product design, UX and UI design",
      },
      brief:
        "Insurance products ask users to understand unfamiliar information and make important decisions. Meshed needed an MVP that made those interactions feel straightforward from the start.",
      work: [
        {
          heading: "A clear path through the product",
          body: "We shaped the core experience around the steps users needed to take, giving the MVP a structure that was easy to follow.",
        },
        {
          heading: "A product ready to grow",
          body: "We designed a consistent interface across the key screens, giving Meshed a foundation to build on as the product developed.",
        },
      ],
      result:
        "A complete MVP design that helped Meshed bring its product to market. Meshed went on to raise an oversubscribed **$1.3m** pre-seed led by Haatch and backed by Aviva, and was named in the **Startups 100** and TechRound’s **Fintech 50** for 2026.",
    },
  },
  {
    slug: "onefin",
    stats: [
      { value: "~70", label: "Corporate groups as customers" },
      { value: "$2.2m", label: "Raised from People Ventures" },
    ],
    client: "Onefin",
    headline: "Creating a product system that makes enterprise finance easier to use and build",
    tags: ["UI Design", "Design System", "Raised $2.2mil"],
    logo: { name: "Onefin", src: "/images/logos/onefin-dark.svg", width: 126, height: 28 },
    images: screenshots("onefin"),
    page: {
      draft: false,
      headline: "Making complex financial workflows feel simple",
      summary:
        "We worked with Onefin, a treasury platform for real estate groups, to improve the product experience, making it easier for users to enter and manage business information, and built a design system their developers could use to ship new UI efficiently.",
      meta: {
        client: "Onefin",
        industry: "Fintech",
        services: "Product design, UX and UI design, design system",
      },
      brief:
        "Onefin’s product had built up design debt: a messy interface, tricky navigation and dense pages. Entering business information, already a demanding part of a financial workflow, needed a clearer way for users to provide the details the product required.",
      work: [
        {
          heading: "A better way to enter business data",
          body: "We redesigned the data entry experience to help users move through a complex task with greater clarity and less friction.",
        },
        {
          heading: "Clarity across the interface",
          body: "We refined the surrounding UI so information, actions and next steps were easier to understand.",
        },
        {
          heading: "A design system built for developers",
          body: "We built Onefin a design system compatible with shadcn, so their developers could build new UI efficiently and keep it consistent.",
        },
      ],
      result:
        "A more considered product experience that makes a complex part of Onefin’s workflow easier to complete, and a design system that lets their team keep building. Today Onefin serves around **70 corporate groups**, including Balder, Fabege and Pandox. It has raised **$2.2m** from People Ventures and acquired the Swedish debt-management platform Nordkap.",
    },
  },
  {
    slug: "perlon-ai",
    stats: [
      { value: "$1m", label: "Raised, backed by Haatch" },
      { value: "3x", label: "Kleene.ai’s meeting rate vs HubSpot" },
    ],
    client: "Perlon AI",
    headline: "Making an AI sales platform easier to understand, adopt and grow",
    tags: ["UI Design", "UX Strategy", "Raised $1mil"],
    logo: { name: "Perlon AI", src: "/images/logos/perlon-ai-dark.svg", width: 123.85, height: 28 },
    images: screenshots("perlon-ai"),
    page: {
      draft: false,
      headline: "A clearer experience for AI-powered sales",
      summary:
        "We redesigned Perlon’s product experience to make its capabilities easier to understand and its core workflows easier to use.",
      meta: {
        client: "Perlon AI",
        industry: "AI sales",
        services: "Product strategy, UX and UI design",
      },
      brief:
        "Perlon’s product was growing. The experience needed a clearer structure and a more considered interface to support the people using it every day.",
      work: [
        {
          heading: "Clarity across the product",
          body: "We simplified how information and actions are presented, helping users find their way through the platform.",
        },
        {
          heading: "Designed for everyday use",
          body: "We refined key workflows and established a more consistent visual language across the experience.",
        },
      ],
      result:
        "A more cohesive product experience, built to support Perlon’s next stage of growth. Backed by Haatch, Perlon has raised **$1m** and counts Revolut and Kleene.ai among its customers, with Kleene.ai seeing a **3x** higher meeting-booked rate than with HubSpot.",
    },
  },
  {
    slug: "legalos",
    stats: [
      { value: "75+", label: "YC companies as customers" },
      { value: "1.1M", label: "Views on its public launch" },
    ],
    client: "LegalOS",
    headline: "A new identity and product experience for AI-native immigration",
    tags: ["Brand Identity", "UI Design", "Backed by YC & Robinhood"],
    logo: { name: "LegalOS", src: "/images/logos/legalos-dark.svg", width: 153, height: 28 },
    images: screenshots("legalos"),
    page: {
      draft: false,
      headline: "A new identity and product experience for AI-native immigration",
      summary:
        "LegalOS brings AI and legal expertise together to help companies navigate work visas. In a four-week sprint, we designed a new brand and refreshed the product UI with a lightweight design system.",
      meta: {
        client: "LegalOS · Y Combinator W26",
        industry: "Legal technology",
        services: "Brand identity, product design, design system",
        extra: { label: "Timeline", value: "4 weeks" },
      },
      brief:
        "LegalOS needed its brand and product to feel like one experience. The work called for the trust expected of a legal service and the clarity needed to use a modern software product.",
      work: [
        {
          heading: "Establishing the identity",
          body: "We refreshed the logo and visual language, creating a clearer foundation for how LegalOS presents itself.",
        },
        {
          heading: "Bringing it into the product",
          body: "We updated the UI and built a lightweight design system to carry that identity across the interface and support future product work.",
        },
      ],
      result:
        "A cohesive brand and refreshed product experience, delivered in four weeks for a YC-backed team building a new kind of immigration service. LegalOS, now also backed by Robinhood Ventures, is trusted by more than **75 YC companies**, and its public launch drew over **1.1 million** views.",
    },
  },
  {
    slug: "scout",
    stats: [
      { value: "1,000+", label: "Organisations using Scout" },
      { value: "$10.6m", label: "Raised from Drive Capital" },
    ],
    client: "Scout",
    headline: "Helping an AI automation platform scale without overwhelming its users",
    tags: ["UI Design", "UX Strategy", "Raised $10.6mil"],
    logo: { name: "Scout", src: "/images/logos/scout-dark.svg", width: 133.45, height: 28 },
    images: screenshots("scout"),
    page: {
      draft: false,
      headline: "Two years embedded in an evolving AI product",
      summary:
        "We worked alongside Scout’s team for more than two years, partnering closely with its lead designer to refine the interface and design new features as the product developed.",
      meta: {
        client: "Scout",
        industry: "AI software",
        services: "Embedded product design, UX and UI design",
        extra: { label: "Engagement", value: "2+ years" },
      },
      brief:
        "Scout needed design support that could move with the product. That meant improving the experience already in place while helping the team shape what came next.",
      work: [
        {
          heading: "Refining the everyday experience",
          body: "We worked through the details of the interface, making existing features clearer, more consistent and easier to use.",
        },
        {
          heading: "Designing what came next",
          body: "Working with Scout’s lead designer, we helped turn new feature ideas into considered product experiences that fit the wider platform.",
        },
      ],
      result:
        "A long-term design partnership that helped Scout keep improving its product while building new capabilities. Backed by **$10.6m** from Drive Capital, Scout is now trusted by more than **1,000** organisations, including Dagster, Modal and Statsig (since acquired by OpenAI).",
    },
  },
  {
    slug: "openlane",
    stats: [
      { value: "SOC 2", label: "Type II audit completed" },
      { value: "6+ months", label: "Embedded design partnership" },
    ],
    client: "Openlane",
    headline: "A more refined product for complex compliance work",
    tags: ["UI Design", "Design System", "SOC 2 Type II"],
    // A PNG (1123x272, transparent), not an SVG: it's the only version we have.
    // It is deliberately NOT in logos.ts's clientLogos, so it stays out of the
    // hero logo carousel, which needs an SVG to render properly.
    logo: { name: "Openlane", src: "/images/logos/openlane.png", width: 116, height: 28 },
    images: screenshots("openlane"),
    page: {
      draft: false,
      headline: "A more refined product for complex compliance work",
      summary:
        "We partnered with Openlane for more than six months, beginning with a full UI refactor and continuing as part of the team as the product evolved.",
      meta: {
        client: "Openlane",
        industry: "Security & compliance",
        services: "Product design, UX, design system, website design",
        extra: { label: "Engagement", value: "6+ months" },
      },
      brief:
        "Openlane had a powerful compliance platform, but its interface needed a more considered look and feel. The challenge was to make a complex product feel clearer, more consistent and more premium in both light and dark mode.",
      work: [
        {
          heading: "A new visual foundation",
          body: "We refactored the product UI across light and dark modes, refining its hierarchy, colour, contrast and components to create a cohesive experience.",
        },
        {
          heading: "Embedded product design",
          body: "We then worked alongside the Openlane team to resolve UX issues and design new features as the platform grew.",
        },
        {
          heading: "A fresh marketing site",
          body: "We designed and shipped a new website that brought the product’s updated look and feel to its public-facing experience.",
        },
      ],
      result:
        "A transformed product interface and an ongoing design partnership that helped Openlane improve existing workflows, introduce new features and present the platform more clearly to prospective customers. Openlane has since completed its first **SOC 2 Type II** audit, joined Docker and Sourcegraph as an official OpenFGA adopter, and counts Collective[i] and NomuPay among its customers.",
    },
  },
];

/**
 * The case studies on the home page, in the order they appear there — its own
 * list because the home page has room for four and its order isn't the same as
 * the index's (which is `caseStudies` above). Every case study is on
 * /case-studies regardless.
 */
const homeSlugs = ["voren", "meshed", "perlon-ai", "legalos"] as const;

export const homeCaseStudies: readonly CaseStudy[] = homeSlugs.map((slug) => {
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) throw new Error(`homeSlugs names an unknown case study: ${slug}`);
  return study;
});

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

/**
 * Up to three other case studies, in order starting from the one after this
 * one — three because that's the width of the Related projects row.
 */
export function getRelatedCaseStudies(slug: string): readonly CaseStudy[] {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return [...caseStudies.slice(i + 1), ...caseStudies.slice(0, i)].slice(0, 3);
}
