import { cn } from "@/foundation/lib/utils";
import { container, h2, lede, Section } from "@/foundation/ui";

import { PinnedTrack } from "./pinned-track";

/**
 * Work as a pinned track: on desktop the stage holds still while scrolling
 * moves a long row of large shots across it, then the page carries on.
 */
export default function WorkPinned() {
  return (
    <Section id="work" bleed className="pb-20 sm:pb-28 lg:pb-0 motion-reduce:lg:pb-28">
      <div className={cn(container, "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10")}>
        <h2 id="work-title" className={cn(h2, "max-w-[16ch]")}>
          Products we’ve designed, and what happened next.
        </h2>
        <p className={cn(lede, "max-w-[34ch] lg:text-right")}>
          Startups and scale-ups, from YC teams to embedded partnerships.
        </p>
      </div>
      <PinnedTrack />
    </Section>
  );
}
