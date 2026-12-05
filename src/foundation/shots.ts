/**
 * Every usable design shot for the working version's Work gallery variants.
 * All are real Exalt product work.
 *
 * `client` is set only where we KNOW the client (case-study folders). The
 * loose files in /images/work/ are real Exalt shots but unattributed, so
 * never caption them with a client name.
 *
 * `tone` helps pick frames that read well on black: dark UIs sit quietly,
 * light UIs pop. Mix them deliberately.
 *
 * Left out on purpose: legalos/02 (purple brand slab), legalos/03 (cropped),
 * scout/03 (sticky note), scout/04 (empty state), onefin/05 (greyed modal).
 */
export type Shot = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly client?: string;
  readonly slug?: string;
  readonly tone: "dark" | "light";
};

const cs = (slug: string, client: string, n: number, tone: Shot["tone"]): Shot => ({
  src: `/foundation/images/work/${slug}/0${n}.webp`,
  width: 2880,
  height: 1800,
  client,
  slug,
  tone,
});
const loose = (file: string, tone: Shot["tone"], height = 875): Shot => ({
  src: `/foundation/images/work/${file}.webp`,
  width: 1400,
  height,
  tone,
});

/** Case-study frames, attributed. */
export const caseShots: readonly Shot[] = [
  cs("voren", "Voren", 1, "dark"),
  cs("voren", "Voren", 3, "dark"),
  cs("voren", "Voren", 5, "dark"),
  cs("legalos", "LegalOS", 1, "light"),
  cs("legalos", "LegalOS", 4, "light"),
  cs("meshed", "Meshed", 1, "light"),
  cs("meshed", "Meshed", 2, "light"),
  cs("meshed", "Meshed", 4, "light"),
  cs("onefin", "Onefin", 1, "light"),
  cs("onefin", "Onefin", 3, "dark"),
  cs("onefin", "Onefin", 4, "light"),
  cs("openlane", "Openlane", 1, "dark"),
  cs("openlane", "Openlane", 2, "dark"),
  cs("openlane", "Openlane", 3, "dark"),
  cs("perlon-ai", "Perlon AI", 1, "light"),
  cs("perlon-ai", "Perlon AI", 3, "light"),
  cs("scout", "Scout", 1, "light"),
  cs("scout", "Scout", 2, "light"),
  cs("scout", "Scout", 5, "light"),
];

/** Real Exalt shots without a confirmed client: never caption with a name. */
export const looseShots: readonly Shot[] = [
  loose("canvas", "dark"),
  loose("comparables", "light"),
  loose("dark-mode", "dark", 872),
  loose("dashboard-first-state", "light"),
  loose("dashboard-view", "light"),
  loose("dashboard", "light"),
  loose("default", "light"),
  loose("formulas-screen", "light"),
  loose("link-icon", "light"),
  loose("manage-pools", "dark"),
  loose("records-table", "light"),
  loose("reporting", "light"),
  loose("tools-nose", "light"),
  loose("view", "light"),
];

/** A pleasing interleave of both sets, dark and light alternating where possible. */
export const allShots: readonly Shot[] = (() => {
  const a = [...caseShots];
  const b = [...looseShots];
  const out: Shot[] = [];
  while (a.length || b.length) {
    if (a.length) out.push(a.shift()!);
    if (a.length) out.push(a.shift()!);
    if (b.length) out.push(b.shift()!);
  }
  return out;
})();
