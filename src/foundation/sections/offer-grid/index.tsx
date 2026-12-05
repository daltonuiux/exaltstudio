import { cn } from "@/foundation/lib/utils";
import { grid, h2, lede, Section } from "@/foundation/ui";

import { offerIcons, offerShort } from "../offer-icons";

/** Eight items as icon and title only, in a hairline grid. */
export default function OfferIconGrid() {
  return (
    <Section id="offer">
      <div className={cn(grid, "gap-y-5")}>
        <h2 id="offer-title" className={cn(h2, "col-span-12 lg:col-span-7")}>
          Everything in one package.
        </h2>
        <p className={cn(lede, "col-span-12 lg:col-span-5 lg:self-end lg:text-right lg:whitespace-nowrap")}>
          One payment. Yours to keep.
        </p>
      </div>

      <ul className="mt-14 grid grid-cols-2 gap-px border border-[var(--line)] bg-[var(--line)] sm:mt-20 lg:grid-cols-4">
        {offerShort.map((item) => {
          const Icon = offerIcons[item.id];
          return (
            <li
              key={item.id}
              className="flex min-h-[148px] flex-col justify-between bg-[var(--bg)] p-5 sm:min-h-[196px] sm:p-7"
            >
              <Icon size={24} className="text-[var(--fg-2)]" />
              <p className="max-w-[14ch] text-[15px] lg:max-w-none leading-[1.3] font-medium tracking-[-0.01em] sm:text-[17px]">
                {item.title}
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
