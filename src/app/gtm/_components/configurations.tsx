"use client";

import { useState } from "react";

const DIMENSIONS = ["Ideal customer", "Market & competitors", "Buying signals", "Qualification rules", "Existing stack", "Sales process", "What the team receives"] as const;

/** Three illustrative businesses — each with a different system. */
const SYSTEMS = [
  {
    name: "B2B SaaS",
    sells: "Selling to revenue teams",
    values: [
      "Series A–C software companies, 50–500 staff, UK & US",
      "Engagement with three named competitors’ content",
      "SDR hiring · new sales leadership · posts on pipeline",
      "Outbound team of three or more · not an existing customer",
      "HubSpot · Clay · Instantly",
      "SDR-led outbound with AE handover",
      "Qualified accounts in HubSpot daily, with drafts for review",
    ],
  },
  {
    name: "Industrial technology",
    sells: "Selling to operations leaders",
    values: [
      "Multi-site manufacturers, £20m+ revenue",
      "Trade-press coverage of competitor wins",
      "Site expansion · operations leadership hires",
      "Three or more sites · excluded regions removed",
      "HubSpot · lemlist",
      "Field sales, long cycles, territory-based",
      "A weekly account brief for each territory owner",
    ],
  },
  {
    name: "Professional services",
    sells: "Selling to the C-suite",
    values: [
      "PE-backed mid-market firms in target sectors",
      "Partner-level engagement on LinkedIn",
      "New CFO or COO · acquisition activity",
      "Deal-size threshold · existing relationship check",
      "HubSpot · HeyReach · Expandi",
      "Partner-led, relationship-first selling",
      "Warm-introduction lists and LinkedIn drafts per partner",
    ],
  },
] as const;

const mono = "font-[family-name:var(--d01-mono)] text-[11px] tracking-[0.08em] uppercase";

export function Configurations() {
  const [i, setI] = useState(0);
  const sys = SYSTEMS[i];
  return (
    <div>
      <div role="tablist" aria-label="Example implementations" className="flex flex-wrap gap-x-8 gap-y-3 border-b border-white/10">
        {SYSTEMS.map((s, k) => (
          <button
            key={s.name}
            role="tab"
            aria-selected={k === i}
            aria-controls="d01-config"
            onClick={() => setI(k)}
            className={`-mb-px border-b pb-4 text-left transition-colors ${k === i ? "border-white text-white" : "border-transparent text-white/40 hover:text-white/70"}`}
          >
            <span className="block text-[17px]">{s.name}</span>
            <span className={`${mono} mt-1 block text-white/35`}>{s.sells}</span>
          </button>
        ))}
      </div>
      <dl id="d01-config" role="tabpanel" key={sys.name} className="animate-fade-in">
        {DIMENSIONS.map((d, k) => (
          <div key={d} className="grid gap-1 border-b border-white/[0.07] py-4 md:grid-cols-[14rem_1fr] md:gap-8">
            <dt className={`${mono} pt-1 text-white/40`}>{d}</dt>
            <dd className="text-[16px] leading-[1.5] text-white/85">{sys.values[k]}</dd>
          </div>
        ))}
      </dl>
      <p className={`${mono} mt-4 text-white/30`}>Illustrative configurations</p>
    </div>
  );
}
