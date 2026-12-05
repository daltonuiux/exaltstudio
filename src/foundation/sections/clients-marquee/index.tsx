import Image from "next/image";
import type { CSSProperties } from "react";

import { clientLogos, investorLogos, type Logo } from "@/foundation/lib/logos";
import { r2Credibility } from "@/foundation/lib/r2";
import { cn } from "@/foundation/lib/utils";
import { grid, Section } from "@/foundation/ui";

import m from "./marquee.module.css";
import { Observe } from "./observe";

/** How many times the investor set repeats inside one half of the loop, so it is wider than the viewport. */
const INVESTOR_REPEATS = 3;

function LogoItem({ logo, hidden, className }: { logo: Logo; hidden?: boolean; className?: string }) {
  return (
    <li className={className} aria-hidden={hidden || undefined}>
      <Image
        src={logo.src}
        alt={hidden ? "" : logo.name}
        width={logo.width}
        height={logo.height}
        className={m.logo}
        style={{ width: `calc(${logo.width}px * var(--k))`, height: "auto" }}
      />
    </li>
  );
}

/** One drifting row: the set rendered twice, translated by -50% for a seamless loop. */
function Row({
  logos,
  label,
  repeats = 1,
  duration,
  reverse,
  className,
}: {
  logos: readonly Logo[];
  label: string;
  repeats?: number;
  duration: string;
  reverse?: boolean;
  className?: string;
}) {
  const items = Array.from({ length: repeats }, (_, r) => r).flatMap((r) =>
    logos.map((logo) => ({ logo, r })),
  );
  return (
    <div className={cn(m.viewport, className)}>
      <div
        className={cn(m.track, reverse && m.reverse)}
        style={{ "--dur": duration } as CSSProperties}
      >
        <ul className={m.set} aria-label={label}>
          {items.map(({ logo, r }) => (
            <LogoItem
              key={`${logo.name}-${r}`}
              logo={logo}
              hidden={r > 0}
              className={r > 0 ? m.repeat : undefined}
            />
          ))}
        </ul>
        <ul className={cn(m.set, m.copy)} aria-hidden>
          {items.map(({ logo, r }) => (
            <LogoItem key={`${logo.name}-${r}`} logo={logo} hidden />
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Proof · Marquee: client and investor rows drifting slowly in opposite directions. */
export default function ProofMarquee() {
  return (
    <Section id="clients" className="py-20 sm:py-24">
      <h2 id="clients-title" className="sr-only">
        Clients and investors
      </h2>

      <Observe className={m.root}>
        <div className="border-y border-[var(--line)]">
          <div className={cn(grid, "items-center gap-y-5 py-8 sm:py-10")}>
            <p className="col-span-12 text-[14px] text-[var(--fg-3)] xl:col-span-3">
              Designed for
            </p>
            <div className="col-span-12 xl:col-span-9">
              <Row logos={clientLogos} label="Clients" duration="90s" className={m.clients} />
            </div>
          </div>
          <div
            className={cn(
              grid,
              "items-center gap-y-5 border-t border-[var(--line)] py-8 sm:py-10",
            )}
          >
            <p className="col-span-12 text-[14px] text-balance text-[var(--fg-3)] xl:col-span-3 xl:pr-6">
              {r2Credibility.investorsLine}
            </p>
            <div className="col-span-12 xl:col-span-9">
              <Row
                logos={investorLogos}
                label={r2Credibility.investorsLine}
                repeats={INVESTOR_REPEATS}
                duration="75s"
                reverse
                className={m.investors}
              />
            </div>
          </div>
        </div>
      </Observe>
    </Section>
  );
}
