import { r2Pricing } from "@/foundation/lib/r2";
import { cn } from "@/foundation/lib/utils";
import { book, grid, primaryBtn, Section } from "@/foundation/ui";

/** A calm editorial spread: one sentence set like a pull quote, then three small facts. */
const facts = [
  { k: "Paid once", v: "One-time payment. No retainer, no monthly invoice." },
  { k: "Launch pricing", v: `For our first 10 customers. ${r2Pricing.after}` },
  { k: "Led by Luke Dalton", v: "Exalt’s founder, with a senior product designer." },
] as const;

export default function PricingEditorial() {
  return (
    <Section id="pricing">
      <p className="text-[15px] text-[var(--fg-3)]">Pricing</p>

      <h2
        id="pricing-title"
        className="mt-8 max-w-[24ch] text-[clamp(1.875rem,4.2vw,3.75rem)] leading-[1.12] font-normal tracking-[-0.035em] text-balance text-[var(--fg-2)]"
      >
        One package. One payment of{" "}
        <span className="font-medium text-[var(--fg)] tabular-nums">$999</span>.
        Everything your product needs to look the part, and{" "}
        <span className="text-[var(--fg)]">yours to keep.</span>
      </h2>

      <dl className={cn(grid, "mt-16 gap-y-8 border-t border-[var(--line)] pt-8 sm:mt-20")}>
        {facts.map((f) => (
          <div key={f.k} className="col-span-12 md:col-span-4">
            <dt className="text-[15px] font-medium tracking-[-0.01em]">{f.k}</dt>
            <dd className="mt-2 max-w-[30ch] text-[15px] leading-[1.6] text-[var(--fg-2)]">{f.v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 sm:mt-14">
        <a {...book} className={primaryBtn}>
          {r2Pricing.cta}
        </a>
        <span className="text-[14px] text-[var(--fg-3)] tabular-nums">$999 · one-time</span>
      </div>
    </Section>
  );
}
