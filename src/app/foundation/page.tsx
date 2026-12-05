import type { Metadata } from "next";

import Site from "@/foundation";
import { r2Positioning } from "@/foundation/lib/r2";

/**
 * Exalt Foundation, the productised offer, as its own dark page. The code
 * lives in src/foundation and was built in the exalt-2027 concepts repo.
 * Hidden from search until it is linked from the main site.
 */
export const metadata: Metadata = {
  title: { absolute: "Exalt Foundation · Exalt Studio" },
  description: r2Positioning.solution,
  robots: { index: false, follow: false },
  alternates: { canonical: "/foundation" },
};

/*
 * Site-wide base styles this page should not inherit: the light colour
 * scheme (light scrollbars), the 64px scroll padding for the main header
 * (this page has a sidebar instead), rounded focus rings and balanced
 * headings. Kept in the base layer so the page's own utilities still win.
 */
const overrides = `@layer base {
  :root { color-scheme: dark; scroll-padding-top: 0; }
  html, body { background-color: #0a0a0a; }
  #site-root :focus-visible { border-radius: 0; }
  #site-root :is(h1, h2, h3, h4) { text-wrap: wrap; }
}`;

export default function FoundationPage() {
  return (
    <>
      <style>{overrides}</style>
      <Site />
    </>
  );
}
