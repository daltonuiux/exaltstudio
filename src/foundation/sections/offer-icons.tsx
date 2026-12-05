import type { ReactNode, SVGProps } from "react";

/**
 * One "noir" icon family for the offer variants.
 *
 * 24px grid, 1.5px stroke, round caps and joins, monochrome `currentColor`.
 * Shapes sit inside a 3 to 21 live area; circles are drawn slightly larger
 * than squares so they read at the same optical weight. The stroke does not
 * scale with size (`vector-effect`), so a 40px pillar icon keeps the same
 * hairline as an 18px list icon.
 */

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  size?: number;
};

function Glyph({ size = 24, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

const ns = { vectorEffect: "non-scaling-stroke" } as const;

/** Direction: a compass with its needle. */
export function IconDirection(p: IconProps) {
  return (
    <Glyph {...p}>
      <circle cx="12" cy="12" r="9.25" {...ns} />
      <path d="M15.25 8.75 13.4 13.4 8.75 15.25 10.6 10.6Z" {...ns} />
    </Glyph>
  );
}

/** Screens: three frames, the middle one leading. */
export function IconScreens(p: IconProps) {
  return (
    <Glyph {...p}>
      <rect x="8.5" y="3.75" width="7" height="16.5" {...ns} />
      <path d="M5.5 7.25H4.25A1.25 1.25 0 0 0 3 8.5v7a1.25 1.25 0 0 0 1.25 1.25H5.5" {...ns} />
      <path d="M18.5 7.25h1.25A1.25 1.25 0 0 1 21 8.5v7a1.25 1.25 0 0 1-1.25 1.25H18.5" {...ns} />
    </Glyph>
  );
}

/** Library: a grid of components, one of them round. */
export function IconLibrary(p: IconProps) {
  return (
    <Glyph {...p}>
      <rect x="3.75" y="3.75" width="7" height="7" {...ns} />
      <rect x="13.25" y="3.75" width="7" height="7" {...ns} />
      <rect x="3.75" y="13.25" width="7" height="7" {...ns} />
      <circle cx="16.75" cy="16.75" r="3.75" {...ns} />
    </Glyph>
  );
}

/** Code: brackets and a slash. */
export function IconCode(p: IconProps) {
  return (
    <Glyph {...p}>
      <path d="M7.75 7 3 12l4.75 5" {...ns} />
      <path d="M16.25 7 21 12l-4.75 5" {...ns} />
      <path d="M13.5 4.75 10.5 19.25" {...ns} />
    </Glyph>
  );
}

/** Portal: a window with a sidebar. */
export function IconPortal(p: IconProps) {
  return (
    <Glyph {...p}>
      <rect x="3" y="4.25" width="18" height="15.5" {...ns} />
      <path d="M9 4.25v15.5" {...ns} />
      <path d="M5.25 8h1.5M5.25 11h1.5" {...ns} />
    </Glyph>
  );
}

/** Consistency: construction guides around an inscribed circle. */
export function IconConsistency(p: IconProps) {
  return (
    <Glyph {...p}>
      <path d="M3 7h18M3 17h18M7 3v18M17 3v18" {...ns} />
      <circle cx="12" cy="12" r="5" {...ns} />
    </Glyph>
  );
}

/** Utility: a pen nib, the tool that draws. */
export function IconUtility(p: IconProps) {
  return (
    <Glyph {...p}>
      <path d="M12 3 18.25 10.25 15.5 17.25h-7L5.75 10.25Z" {...ns} />
      <path d="M12 3v6.5" {...ns} />
      <circle cx="12" cy="11.25" r="1.75" {...ns} />
      <path d="M8.5 20.75h7" {...ns} />
    </Glyph>
  );
}

/** Ownership: a key. */
export function IconOwnership(p: IconProps) {
  return (
    <Glyph {...p}>
      <circle cx="8" cy="16" r="4.5" {...ns} />
      <path d="M11.2 12.8 20.5 3.5M18.5 5.5l2.25 2.25M16 8l1.75 1.75" {...ns} />
    </Glyph>
  );
}

/* Pillar marks, drawn on the same grid for the larger pillar headers. */

/** Look: an eye. */
export function IconLook(p: IconProps) {
  return (
    <Glyph {...p}>
      <path d="M2.75 12C5 7.75 8.25 5.75 12 5.75s7 2 9.25 6.25c-2.25 4.25-5.5 6.25-9.25 6.25S5 16.25 2.75 12Z" {...ns} />
      <circle cx="12" cy="12" r="3" {...ns} />
    </Glyph>
  );
}

/** System: three stacked layers. */
export function IconSystem(p: IconProps) {
  return (
    <Glyph {...p}>
      <path d="M12 3.75 20.75 8.5 12 13.25 3.25 8.5Z" {...ns} />
      <path d="M3.25 12.25 12 17l8.75-4.75" {...ns} />
      <path d="M3.25 15.75 12 20.5l8.75-4.75" {...ns} />
    </Glyph>
  );
}

/** Own: a closed box, yours to keep. */
export function IconOwn(p: IconProps) {
  return (
    <Glyph {...p}>
      <path d="M12 2.75 20.25 7.25v9.5L12 21.25 3.75 16.75v-9.5Z" {...ns} />
      <path d="M3.75 7.25 12 11.75l8.25-4.5M12 11.75v9.5" {...ns} />
    </Glyph>
  );
}

export const offerIcons = {
  direction: IconDirection,
  screens: IconScreens,
  library: IconLibrary,
  code: IconCode,
  portal: IconPortal,
  consistency: IconConsistency,
  utility: IconUtility,
  ownership: IconOwnership,
} as const;

export type OfferId = keyof typeof offerIcons;

/**
 * Short copy for the simplified offer, one entry per `r2Included` item, in
 * the same order. Titles are 2 to 4 words; `note` is 3 to 6 words. Every line
 * restates `r2Included`, nothing new.
 */
export const offerShort: readonly {
  id: OfferId;
  title: string;
  note: string;
}[] = [
  { id: "direction", title: "Visual direction", note: "Unmistakably yours, not a template." },
  { id: "screens", title: "Three key screens", note: "The flows that sell your product." },
  { id: "library", title: "Component library", note: "Every pattern you need, in Figma." },
  { id: "code", title: "Built in code", note: "React and Tailwind, ready to ship." },
  { id: "portal", title: "Design system portal", note: "Find, preview and copy." },
  { id: "consistency", title: "Consistency guidance", note: "Rules for your team and AI." },
  { id: "utility", title: "A bespoke design tool", note: "Avatars, icons, charts or assets." },
  { id: "ownership", title: "Full ownership", note: "No licence, no lock-in." },
];

export const shortById = Object.fromEntries(offerShort.map((x) => [x.id, x])) as Record<
  OfferId,
  (typeof offerShort)[number]
>;

/** The four steps of `r2Process`, as short labels. */
export const stepsShort = ["Intro call", "Direction", "Design and build", "Handover"] as const;
