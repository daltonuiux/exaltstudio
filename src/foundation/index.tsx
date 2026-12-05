import Image from "next/image";
import type { ComponentType, CSSProperties } from "react";

import { ExaltLogo } from "@/foundation/components/exalt-logo";
import { brand } from "@/foundation/lib/foundation";
import { r2Credibility, r2Faqs, r2Positioning, r2Pricing } from "@/foundation/lib/r2";
import { testimonials } from "@/foundation/lib/testimonials";
import { cn } from "@/foundation/lib/utils";

import { mono, sans } from "./fonts";
import s from "./rail.module.css";
import BaseClients from "./sections/clients-marquee";
import BaseOffer from "./sections/offer-grid";
import BasePricing from "./sections/pricing-editorial";
import BaseWork from "./sections/work-pinned";
import { Sidebar as RailSidebar, type NavItem, type SidebarProps } from "./sidebar";
import { book, grid, h2, lede, Price, primaryBtn, quietLink, Section } from "./ui";

const nav: readonly NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "clients", label: "Clients" },
  { id: "work", label: "Work" },
  { id: "offer", label: "Offer" },
  { id: "pricing", label: "Pricing" },
  { id: "testimonials", label: "Testimonials" },
  { id: "founder", label: "Founder" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

const lead = testimonials.find((t) => t.name === "Kelsey Waters")!;
const supporting = ["Bryan Chappell", "Brent Rohner"].map((n) =>
  testimonials.find((t) => t.name === n)!,
);

/* ───────── Page ───────── */

/**
 * The creative layer: art direction on top of the same page. Every part is
 * optional; with none set the page renders exactly as /site.
 */
export type Creative = {
  /** Added to #site-root. Override the CSS variables and style descendants from a concept's own CSS module. */
  rootClassName?: string;
  /** Rendered first inside #site-root, under everything. Usually a `fixed inset-0` layer. */
  Backdrop?: ComponentType;
  /** Rendered inside the Overview <section>, before its content. Position it absolutely. */
  HeroArt?: ComponentType;
  /** Rendered between every pair of sections, with the ids either side. */
  Transition?: ComponentType<{ from: string; to: string }>;
};

/**
 * The working page. The sidebar is swappable so variants can be compared on
 * identical content: pass a sidebar component and the desktop width it
 * reserves. A sidebar that changes width at runtime (e.g. collapsible) can
 * update `--sb-w` on `#site-root` from an event handler.
 */
export function SitePage({
  Sidebar = RailSidebar,
  sidebarWidth = "232px",
  Clients = BaseClients,
  Work = BaseWork,
  Offer = BaseOffer,
  Pricing = BasePricing,
  creative = {},
  Finale,
}: {
  Sidebar?: ComponentType<SidebarProps>;
  sidebarWidth?: string;
  /** Section variants: each renders its own <Section id="clients|work|offer">. */
  Clients?: ComponentType;
  Work?: ComponentType;
  Offer?: ComponentType;
  Pricing?: ComponentType;
  /** Art direction for the creative concepts at /site/creative. */
  creative?: Creative;
  /**
   * Replaces the closing Contact section and the footer together (footer
   * concepts at /site/footers). Must render an element with id="contact"
   * labelled by #contact-title.
   */
  Finale?: ComponentType;
}) {
  const { rootClassName, Backdrop, HeroArt, Transition } = creative;
  const t = (from: string, to: string) => (Transition ? <Transition from={from} to={to} /> : null);
  return (
    <div
      id="site-root"
      className={cn(
        "relative isolate min-h-screen overflow-x-clip",
        s.root,
        rootClassName,
        sans.variable,
        mono.variable,
      )}
      style={{ "--sb-w": sidebarWidth } as CSSProperties}
    >
      {Backdrop ? <Backdrop /> : null}

      <Sidebar items={nav} bookingUrl={brand.bookingUrl} />

      <div className="relative z-[1] transition-[padding] duration-200 lg:pl-[var(--sb-w)]">
        <main>
          {/* ───────── Overview ───────── */}
          <Section
            id="overview"
            className="pt-16 sm:pt-28 lg:pt-36"
            art={HeroArt ? <HeroArt /> : null}
          >
            <h1
              id="overview-title"
              className={cn(
                "max-w-[13ch] text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] font-medium tracking-[-0.055em]",
                s.rise,
              )}
            >
              Build with AI.{" "}
              <span className="text-[var(--fg-3)]">Stand out with taste.</span>
            </h1>

            <div
              className={cn(
                grid,
                "mt-14 gap-y-12 border-t border-[var(--line)] pt-10 sm:mt-20",
                s.rise2,
              )}
            >
              <div className="col-span-12 lg:col-span-7">
                <p className="max-w-[46ch] text-[18px] leading-[1.55] text-[var(--fg)] sm:text-[20px]">
                  {r2Positioning.problem}
                </p>
                <p className={cn(lede, "mt-6 max-w-[52ch]")}>
                  {r2Positioning.solution}
                </p>
              </div>
              <div className="col-span-12 lg:col-span-4 lg:col-start-9">
                <p className="text-[clamp(2.5rem,4vw,3.25rem)] leading-none font-medium tracking-[-0.045em] tabular-nums">
                  $999
                </p>
                <p className="mt-3 text-[15px] text-[var(--fg-2)]">
                  {r2Pricing.terms}. {r2Pricing.launch}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a {...book} className={primaryBtn}>
                    {r2Pricing.cta}
                  </a>
                  <a href="#offer" className={quietLink}>
                    What’s included
                  </a>
                </div>
              </div>
            </div>
          </Section>

          {t("overview", "clients")}
          <Clients />
          {t("clients", "work")}
          <Work />
          {t("work", "offer")}
          <Offer />
          {t("offer", "pricing")}
          <Pricing />
          {t("pricing", "testimonials")}

          {/* ───────── Testimonials ───────── */}
          <Section id="testimonials">
            <h2 id="testimonials-title" className="sr-only">
              Testimonials
            </h2>
            <figure>
              <blockquote className="max-w-[24ch] text-[clamp(1.85rem,4.2vw,3.5rem)] leading-[1.1] font-medium tracking-[-0.035em] text-balance">
                <p>“{lead.quote}”</p>
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                {lead.avatarSrc ? (
                  <Image
                    src={lead.avatarSrc}
                    alt=""
                    width={44}
                    height={44}
                    quality={90}
                    className="size-11 grayscale"
                  />
                ) : null}
                <span className="text-[15px] leading-tight">
                  <span className="block">{lead.name}</span>
                  <span className="block text-[var(--fg-3)]">{lead.role}</span>
                </span>
              </figcaption>
            </figure>

            <div className={cn(grid, "mt-20 gap-y-12 sm:mt-28")}>
              {supporting.map((t) => (
                <figure
                  key={t.name}
                  className="col-span-12 border-t border-[var(--line)] pt-8 md:col-span-6"
                >
                  <blockquote className="max-w-[46ch] text-[16px] leading-[1.6] text-[var(--fg-2)]">
                    <p>“{t.quote}”</p>
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    {t.avatarSrc ? (
                      <Image
                        src={t.avatarSrc}
                        alt=""
                        width={32}
                        height={32}
                        quality={90}
                        className="size-8 grayscale"
                      />
                    ) : null}
                    <span className="text-[14px] leading-tight">
                      <span className="block">{t.name}</span>
                      <span className="block text-[var(--fg-3)]">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Section>

          {t("testimonials", "founder")}
          {/* ───────── Founder ───────── */}
          <Section id="founder">
            <div className={cn(grid, "gap-y-10")}>
              <h2
                id="founder-title"
                className={cn(h2, "col-span-12 lg:col-span-5")}
              >
                Designed by Luke Dalton.
              </h2>
              <div className="col-span-12 lg:col-span-7">
                <p className="text-[clamp(1.15rem,1.6vw,1.35rem)] leading-[1.55]">
                  {brand.founder.bio}
                </p>
                <p className={cn(lede, "mt-6")}>
                  Every Foundation is led by Luke, supported by a senior product
                  designer: the same team behind the work above.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6 border-t border-[var(--line)] pt-8">
                  <p className="text-[14px] text-[var(--fg-2)]">
                    {r2Credibility.background}
                  </p>
                  <span className="flex items-center gap-3">
                    <Image
                      src="/foundation/images/logos/award-dribbble-select.svg"
                      alt=""
                      width={55}
                      height={55}
                      className="size-8"
                    />
                    <span className="text-[14px] text-[var(--fg-2)]">
                      {r2Credibility.awards[0]}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </Section>

          {t("founder", "faq")}
          {/* ───────── FAQ ───────── */}
          <Section id="faq">
            <div className={cn(grid, "gap-y-10")}>
              <h2
                id="faq-title"
                className={cn(h2, "col-span-12 lg:col-span-4")}
              >
                Questions.
              </h2>
              <div className="col-span-12 border-b border-[var(--line)] lg:col-span-8">
                {r2Faqs.map((f) => (
                  <details
                    key={f.q}
                    className={cn("group border-t border-[var(--line)]", s.faq)}
                  >
                    <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-[17px] tracking-[-0.01em] transition-colors hover:text-[var(--fg)]">
                      {f.q}
                      <span aria-hidden className={s.plus} />
                    </summary>
                    <p className="max-w-[60ch] pb-7 text-[15px] leading-[1.65] text-[var(--fg-2)]">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </Section>

          {t("faq", "contact")}
          {Finale ? null : (
            <>
              {/* ───────── Contact ───────── */}
              <Section id="contact" className="py-24 sm:py-36">
                <h2
                  id="contact-title"
                  className="max-w-[14ch] text-[clamp(2.6rem,7vw,6.25rem)] leading-[0.95] font-medium tracking-[-0.05em]"
                >
                  One package. One payment.{" "}
                  <span className="text-[var(--fg-3)]">Yours to keep.</span>
                </h2>
                <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <a {...book} className={primaryBtn}>
                    {r2Pricing.cta}
                  </a>
                  <Price className="text-[15px]" />
                </div>
                <p className="mt-6 text-[14px] text-[var(--fg-3)]">
                  {r2Pricing.launch} {r2Pricing.after}
                </p>
              </Section>
            </>
          )}
        </main>

        {Finale ? (
          <Finale />
        ) : (
          <footer className="border-t border-[var(--line)]">
            <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 pt-10 pb-28 text-[13px] text-[var(--fg-3)] sm:flex-row sm:items-center sm:gap-10 sm:px-10 lg:px-14">
              <ExaltLogo className="h-4 w-auto text-[var(--fg-2)]" />
              <p>© {brand.legalName}</p>
              <a {...book} className="transition-colors hover:text-[var(--fg)]">
                Book a call
              </a>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}

export default function Site() {
  return <SitePage />;
}
