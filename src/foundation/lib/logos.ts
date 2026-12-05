/**
 * Social-proof logos, exported from Figma as single SVGs.
 *
 * Dimensions are the display sizes from the design — each logo is optically
 * sized rather than normalised to a common height, so keep them as-is.
 * The SVGs are WHITE (fill="white"): dim them on dark grounds; on light grounds use `filter: brightness(0)`.
 */
export type Logo = {
  readonly name: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
};

/** "We've helped build brands and products for global B2B companies" */
export const clientLogos: readonly Logo[] = [
  { name: "Meshed", src: "/foundation/images/logos/meshed.svg", width: 105.34, height: 17.69 },
  { name: "Optimal Intellect", src: "/foundation/images/logos/optimal-intellect.svg", width: 176.16, height: 24.3 },
  { name: "AeroTrack", src: "/foundation/images/logos/aerotrack.svg", width: 126, height: 16 },
  { name: "Power My Analytics", src: "/foundation/images/logos/power-my-analytics.svg", width: 170.7, height: 24.78 },
  { name: "Perlon AI", src: "/foundation/images/logos/perlon-ai.svg", width: 114.05, height: 25.06 },
  { name: "Scout", src: "/foundation/images/logos/scout.svg", width: 98.4, height: 20.65 },
  { name: "LegalOS", src: "/foundation/images/logos/legalos.svg", width: 120, height: 22 },
  { name: "Acodei", src: "/foundation/images/logos/acodei.svg", width: 94.99, height: 20.65 },
  { name: "FactorySense", src: "/foundation/images/logos/factorysense.svg", width: 173.84, height: 20.65 },
  { name: "Onefin", src: "/foundation/images/logos/onefin.svg", width: 108, height: 24 },
  { name: "Voren", src: "/foundation/images/logos/voren.svg", width: 102, height: 24 },
] as const;

/** "Our clients have raised $15m+ from" */
export const investorLogos: readonly Logo[] = [
  { name: "Anthropic", src: "/foundation/images/logos/anthropic.svg", width: 134.07, height: 15.05 },
  { name: "Y Combinator", src: "/foundation/images/logos/y-combinator.svg", width: 106.63, height: 21.55 },
  { name: "Aviva", src: "/foundation/images/logos/aviva.svg", width: 105.09, height: 26.34 },
  { name: "Menlo Ventures", src: "/foundation/images/logos/menlo-ventures.svg", width: 63.98, height: 25.09 },
  { name: "Haatch", src: "/foundation/images/logos/haatch.svg", width: 23.21, height: 23.93 },
] as const;
