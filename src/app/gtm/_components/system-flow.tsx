"use client";

import { useEffect, useRef, useState } from "react";

import { example as ex } from "./example";

const STEPS = [
  { key: "discover", label: "Discover", line: "Find companies and decision-makers that fit your market." },
  { key: "monitor", label: "Monitor", line: "Watch LinkedIn engagement and other commercial signals." },
  { key: "qualify", label: "Qualify", line: "Score every prospect against your own ICP and rules." },
  { key: "enrich", label: "Enrich", line: "Add verified contact, company and context data." },
  { key: "activate", label: "Activate", line: "Deliver it to your CRM with outreach prepared for review." },
] as const;

const mono = "font-[family-name:var(--d01-mono)] text-[11px] tracking-[0.08em] uppercase";

function Row({ children, dim = false }: { children: React.ReactNode; dim?: boolean }) {
  return <div className={`flex items-center justify-between gap-4 border-t border-white/[0.07] py-3 text-[14px] ${dim ? "text-white/40" : ""}`}>{children}</div>;
}

function Panel({ step }: { step: number }) {
  switch (STEPS[step].key) {
    case "discover":
      return (
        <div>
          <div className="flex items-center justify-between pb-4">
            <span className={`${mono} text-white/45`}>Loop · UK logistics buyers · Daily</span>
            <span className={`${mono} text-white/45`}>Run complete</span>
          </div>
          {[
            [ex.company, "Logistics · 420"],
            ["Calder Haulage", "Logistics · 260"],
            ["Westmere Cold Chain", "Logistics · 780"],
            ["Ridgeway Parcel", "Logistics · 310"],
          ].map(([c, m], i) => (
            <Row key={c} dim={i > 0}>
              <span>{c}</span>
              <span className={`${mono} text-white/40`}>{m}</span>
            </Row>
          ))}
        </div>
      );
    case "monitor":
      return (
        <div>
          <div className="flex items-center justify-between pb-4">
            <span className={`${mono} text-white/45`}>Signals · {ex.company}</span>
            <span className={`${mono} flex items-center gap-2 text-white/45`}>
              <span className="size-1.5 rounded-full bg-white" style={{ animation: "xl-pulse 2.4s ease-in-out infinite" }} /> Monitoring
            </span>
          </div>
          {ex.signals.map((s) => (
            <Row key={s.text}>
              <span className="flex items-baseline gap-4">
                <span className={`${mono} w-20 shrink-0 text-white/40`}>{s.kind}</span>
                <span>{s.text}</span>
              </span>
              <span className={`${mono} text-white/35`}>{s.t}</span>
            </Row>
          ))}
        </div>
      );
    case "qualify":
      return (
        <div>
          <div className="flex items-end justify-between pb-4">
            <span className={`${mono} text-white/45`}>ICP match · {ex.company}</span>
            <span className="text-[40px] leading-none font-light tracking-[-0.04em] tabular-nums">{ex.match}</span>
          </div>
          <div className="mb-2 h-px bg-white/10">
            <div className="h-px bg-white" style={{ width: `${ex.match}%` }} />
          </div>
          {ex.criteria.map((c) => (
            <Row key={c.k}>
              <span className="text-white/60">{c.k}</span>
              <span className="flex items-center gap-3">
                {c.v}
                <span aria-label="meets rule" className="text-white/70">✓</span>
              </span>
            </Row>
          ))}
        </div>
      );
    case "enrich":
      return (
        <div>
          <div className="flex items-center justify-between pb-4">
            <span className={`${mono} text-white/45`}>Enriched record</span>
            <span className={`${mono} text-white/45`}>Contact verified</span>
          </div>
          <Row><span className="text-white/60">Contact</span><span>{ex.role}</span></Row>
          <Row><span className="text-white/60">Email</span><span className="tabular-nums">j••••@{ex.domain}</span></Row>
          <Row><span className="text-white/60">Company</span><span>{ex.company} · {ex.headcount} staff</span></Row>
          <Row><span className="text-white/60">Region</span><span>{ex.region}</span></Row>
          <Row><span className="text-white/60">Why now</span><span className="text-right">Hiring SDRs · new VP Sales</span></Row>
        </div>
      );
    default:
      return (
        <div>
          <div className="flex items-center justify-between pb-4">
            <span className={`${mono} text-white/45`}>Delivered · HubSpot</span>
            <span className={`${mono} text-white/45`}>Awaiting review</span>
          </div>
          <Row><span className="text-white/60">Deal stage</span><span>New — signal-sourced</span></Row>
          <Row><span className="text-white/60">Owner</span><span>Assigned by territory</span></Row>
          <div className="mt-2 border-t border-white/[0.07] pt-4">
            <p className={`${mono} text-white/40`}>Prepared opening</p>
            <p className="mt-3 text-[15px] leading-[1.6] text-white/80">
              “Saw you’re building out the SDR team in Manchester — when outbound scales that quickly, the hard part is
              usually knowing which accounts deserve the effort…”
            </p>
          </div>
        </div>
      );
  }
}

/**
 * Discover → Monitor → Qualify → Enrich → Activate, following one example
 * prospect. Advances on its own until the visitor interacts; never with
 * reduced motion.
 */
export function SystemFlow() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 });
    if (root.current) io.observe(root.current);
    const id = window.setInterval(() => visible && setStep((s) => (s + 1) % STEPS.length), 4200);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [auto]);

  const choose = (i: number) => {
    setAuto(false);
    setStep(i);
  };

  return (
    <div ref={root} className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <ol className="lg:col-span-5" aria-label="Stages">
        {STEPS.map((s, i) => {
          const on = i === step;
          return (
            <li key={s.key}>
              <button
                type="button"
                onClick={() => choose(i)}
                aria-current={on ? "step" : undefined}
                className="group grid w-full grid-cols-[2.5rem_1fr] items-baseline border-t border-white/10 py-5 text-left"
              >
                <span className={`${mono} transition-colors ${on ? "text-white" : "text-white/30"}`}>0{i + 1}</span>
                <span>
                  <span className={`block text-[22px] tracking-[-0.02em] transition-colors ${on ? "text-white" : "text-white/40 group-hover:text-white/70"}`}>{s.label}</span>
                  <span className={`grid transition-[grid-template-rows,opacity] duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <span className="overflow-hidden">
                      <span className="block pt-2 text-[15px] leading-[1.55] text-white/55">{s.line}</span>
                    </span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="lg:col-span-7">
        <div className="relative border border-white/10 bg-[#0e0e0e]">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <span className={`${mono} text-white/45`}>{STEPS[step].label}</span>
            <span className="flex gap-1.5" aria-hidden>
              {STEPS.map((s, i) => (
                <span key={s.key} className={`h-px w-6 transition-colors duration-500 ${i <= step ? "bg-white" : "bg-white/15"}`} />
              ))}
            </span>
          </div>
          <div key={step} className="min-h-[340px] animate-fade-in p-5 md:p-7" aria-live="polite">
            <Panel step={step} />
          </div>
        </div>
        <p className={`${mono} mt-3 text-white/30`}>Illustrative example · fictional company</p>
      </div>
    </div>
  );
}
