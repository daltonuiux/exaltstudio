import type { ReactNode } from "react";

import { brand } from "@/foundation/lib/foundation";
import { cn } from "@/foundation/lib/utils";

/** Shared pieces of the working version, used by the page and by section variants. */

export const book = {
  href: brand.bookingUrl,
  target: "_blank",
  rel: "noreferrer",
} as const;


export const grid = "grid grid-cols-12 gap-x-6 lg:gap-x-10";
export const h2 =
  "text-[clamp(2rem,4vw,3.5rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance";
export const lede = "text-[17px] leading-[1.6] text-[var(--fg-2)]";
export const primaryBtn =
  "inline-flex h-12 items-center bg-[var(--fg)] px-6 text-[15px] font-medium text-[var(--bg)] transition-opacity duration-200 hover:opacity-85";
export const quietLink =
  "text-[15px] text-[var(--fg)] underline decoration-[var(--line-2)] underline-offset-[6px] transition-colors duration-200 hover:decoration-[var(--fg)]";

/** The content column every section uses. Use it inside a `bleed` section for the parts that stay in the column. */
export const container = "mx-auto max-w-[1200px] px-5 sm:px-10 lg:px-14";

/**
 * A page section. `id` must be one of the nav ids; the section is labelled by
 * the element with id `${id}-title` (a visually hidden h2 is fine).
 * `bleed` drops the content column so a gallery can run edge to edge of the
 * content area; put `container` on anything that should stay in the column.
 */
export function Section({
  id,
  children,
  className,
  bleed = false,
  art,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  bleed?: boolean;
  /** Decorative layer behind the section's content (absolutely positioned by the caller). */
  art?: ReactNode;
}) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className="relative scroll-mt-14 border-t border-[var(--line)] outline-none first:border-t-0 lg:scroll-mt-0"
    >
      {art}
      <div className={cn("relative", bleed ? "py-20 sm:py-28" : cn(container, "py-20 sm:py-28"), className)}>
        {children}
      </div>
    </section>
  );
}

export function Price({ className }: { className?: string }) {
  return (
    <span className={className}>
      $999 <span className="text-[var(--fg-3)]">· one-time</span>
    </span>
  );
}

