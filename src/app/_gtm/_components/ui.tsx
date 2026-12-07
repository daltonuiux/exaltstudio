import { contact } from "./content";
import { mono, pixel } from "./fonts";
import { HeroArt } from "./hero-art";

export const CTA = "Discuss your revenue engine";
/** One container for everything, header included: equal margins both sides. */
export const wrap = "mx-auto w-full max-w-[1280px] px-6 md:px-12";

/** Geist Mono, uppercase, 11px: every small label. */
export function Label({ children, className = "", as: Tag = "p" }: { children: React.ReactNode; className?: string; as?: "p" | "span" | "h2" | "dt" }) {
  return <Tag className={`${mono.className} text-[11px] tracking-[0.08em] text-white/45 uppercase ${className}`}>{children}</Tag>;
}

/** Geist Pixel display heading. */
export function Display({ children, id, as: Tag = "h2", className = "" }: { children: React.ReactNode; id?: string; as?: "h1" | "h2"; className?: string }) {
  return (
    <Tag id={id} className={`${pixel.className} leading-[1.02] font-normal tracking-[-0.02em] ${className}`}>
      {children}
    </Tag>
  );
}

export function PrimaryButton({ children = CTA }: { children?: React.ReactNode }) {
  return (
    <a href={contact.booking} className="group inline-flex items-center gap-3 bg-[#ededeb] px-6 py-3.5 text-[14px] font-medium text-[#0a0a0a] transition-colors hover:bg-white">
      {children}
      <span className="transition-transform group-hover:translate-x-0.5">→</span>
    </a>
  );
}

/** Headline parts: `lead` in white, `dim` in grey; "\n" forces a line break. */
/** The hero: copy on the left, one generative background behind it. */
export type Headline = { lead: string; dim: string };
export const DEFAULT_HEADLINE: Headline = { lead: "Your next customers are already", dim: "showing signals." };

export function Hero({
  variant,
  headline = DEFAULT_HEADLINE,
  label = "Bespoke revenue intelligence systems",
  id = "d01-hero",
  headingAs = "h1",
}: {
  variant: number;
  headline?: Headline;
  label?: string;
  id?: string;
  headingAs?: "h1" | "h2";
}) {
  return (
    <section aria-labelledby={id} className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden pt-28 pb-20">
      <HeroArt variant={variant} className="pointer-events-none absolute inset-0 h-full w-full max-md:opacity-30" />
      <div className={`${wrap} relative w-full`}>
        <div className="max-w-[60rem]">
          <Label className="xl-fade">{label}</Label>
          <Display as={headingAs} id={id} className="mt-8 text-[clamp(2.2rem,4vw,4.25rem)] leading-[1.02] [text-wrap:pretty]">
            {[...headline.lead.split("\n").map((t) => [t, false] as const), ...headline.dim.split("\n").map((t) => [t, true] as const)].map(([t, dim], i) => (
              <span key={i} className="xl-line">
                <span style={{ ["--i" as string]: i }} className={dim ? "text-white/40" : undefined}>{t}</span>
              </span>
            ))}
          </Display>
          <p className="xl-fade mt-10 max-w-[46ch] text-[17px] leading-[1.6] text-white/60" style={{ ["--d" as string]: "500ms" }}>
            We build a prospecting system around how your business sells, finding the right companies, spotting
            buying signals and delivering qualified opportunities into your CRM.
          </p>
          <div className="xl-fade mt-10" style={{ ["--d" as string]: "700ms" }}>
            <PrimaryButton />
          </div>
        </div>
      </div>
    </section>
  );
}
