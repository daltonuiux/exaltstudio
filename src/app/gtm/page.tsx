import type { Metadata } from "next";

import { Wordmark } from "./_components/brand";
import { Configurations } from "./_components/configurations";
import { clientLogos, contact, proof } from "./_components/content";
import { mono, pixel, sans } from "./_components/fonts";
import { ClientLogo } from "./_components/logo";
import { Rise } from "./_components/reveal";
import { SystemFlow } from "./_components/system-flow";
import { CTA, Display, Hero, Label, PrimaryButton, wrap } from "./_components/ui";

import "./gtm.css";

/**
 * Standalone landing page for Exalt's bespoke revenue intelligence offer.
 * Deliberately isolated: not linked from the main site, not in the sitemap,
 * and not indexed while it's under review.
 */
const TITLE = "Exalt Studio | Bespoke revenue intelligence systems";
const DESCRIPTION =
  "We design, build and implement a custom prospecting system around how your business sells, finding the right companies, spotting buying signals and delivering qualified opportunities into your CRM.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/gtm" },
  // Override the site-wide share tags, which describe the design studio.
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/gtm", type: "website", images: [{ url: "/exalt-social-card-v2.jpg", type: "image/jpeg" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/exalt-social-card-v2.jpg"] },
  robots: { index: false, follow: false },
};

/** Which hero background leads the page (0 = signal grid; see hero-art.tsx). */
const HERO_VARIANT = 0;

const HEADLINE = { lead: "A custom\nprospecting system,", dim: "built for your business." };

const process = [
  ["Audit & Blueprint", "We map your ICP, sales process and stack, and design the system."],
  ["Build & Implement", "We build it, connect your tools and deploy it into your workflow."],
  ["Support & Optimise", "We maintain it and sharpen qualification as you grow."],
] as const;

const integrations = ["HubSpot", "Clay", "Instantly", "Smartlead", "lemlist", "HeyReach", "Expandi"];

function Head({ n, label, id, children }: { n: string; label: string; id: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-12">
      <Label className="md:col-span-3 md:pt-3">{n} / {label}</Label>
      <Display id={id} className="text-[clamp(2rem,3.8vw,3.6rem)] md:col-span-9">{children}</Display>
    </div>
  );
}

export default function GtmPage() {
  return (
    <div className={`${sans.className} ${mono.variable} ${pixel.variable} relative min-h-screen bg-[#0a0a0a] text-[#ededeb] selection:bg-white selection:text-black`}>
      <style>{`body{background:#0a0a0a}`}</style>

      <header className="fixed inset-x-0 top-0 z-20 border-b border-white/[0.06] bg-[#0a0a0a]/80 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-6 md:pr-12 md:pl-[12%]">
          <a href="#main" aria-label="Exalt Studio home"><Wordmark className="h-[18px] w-auto" /></a>
          <a href="#contact" className="border-b border-white/40 pb-0.5 text-[13px] hover:border-white">
            <span className="hidden sm:inline">{CTA}</span>
            <span className="sm:hidden">Contact</span>
          </a>
        </div>
      </header>

      <main id="main">
        <Hero variant={HERO_VARIANT} headline={HEADLINE} />

        <section aria-label="Clients" className="border-y border-white/[0.07]">
          <div className={`${wrap} flex flex-wrap items-center gap-x-12 gap-y-8 py-10`}>
            <Label className="w-full lg:w-auto">From the team trusted by</Label>
            {clientLogos.slice(0, 6).map((l) => (
              <ClientLogo key={l.name} logo={l} tone="light" scale={0.8} className="opacity-35 transition-opacity duration-500 hover:opacity-85" />
            ))}
          </div>
        </section>

        <section aria-labelledby="d01-how" className="py-28 md:py-36">
          <div className={wrap}>
            <Head n="01" label="What we build" id="d01-how">
              From first signal to a <span className="text-white/40">qualified conversation.</span>
            </Head>
            <div className="mt-16">
              <SystemFlow />
            </div>
          </div>
        </section>

        <section aria-labelledby="d01-bespoke" className="border-t border-white/[0.07] py-28 md:py-36">
          <div className={wrap}>
            <Head n="02" label="Built around you" id="d01-bespoke">
              Not another tool. <span className="text-white/40">A system built the way you sell.</span>
            </Head>
            <div className="mt-16 md:ml-[25%]">
              <Configurations />
            </div>
          </div>
        </section>

        <section aria-labelledby="d01-process" className={`${wrap} border-t border-white/[0.07] py-28 md:py-36`}>
          <Head n="03" label="Process" id="d01-process">
            Three steps. <span className="text-white/40">One team.</span>
          </Head>
          <ol className="mt-16 grid gap-px border-t border-white/10 md:ml-[25%] md:grid-cols-3">
            {process.map(([t, b], i) => (
              <Rise as="li" key={t} delay={i * 120} className="pt-6 md:pr-10">
                <Label>0{i + 1}</Label>
                <h3 className="mt-3 text-[22px] tracking-[-0.02em]">{t}</h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-white/50">{b}</p>
              </Rise>
            ))}
          </ol>
          <div className="mt-16 flex flex-wrap items-baseline gap-x-8 gap-y-3 md:ml-[25%]">
            <Label>Connects to</Label>
            {integrations.map((t) => (
              <span key={t} className="text-[17px] text-white/70">{t}</span>
            ))}
          </div>
        </section>

        <section aria-label="Why Exalt" className={`${wrap} border-t border-white/[0.07] py-20`}>
          <dl className="grid gap-10 md:ml-[25%] md:grid-cols-3">
            {[
              ["Custom", "Designed and engineered for your business, never a template"],
              [proof.raised, "Raised by our clients, from Anthropic, Y Combinator and others"],
              [proof.teams, "B2B software companies we have designed and built for"],
            ].map(([v, l]) => (
              <div key={v} className="border-t border-white/10 pt-6">
                <dt className={`${pixel.className} text-[36px] leading-none`}>{v}</dt>
                <dd className="mt-3 max-w-[30ch] text-[14px] leading-[1.5] text-white/45">{l}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" aria-labelledby="d01-cta" className={`${wrap} flex min-h-[70svh] flex-col justify-center border-t border-white/[0.07] py-28`}>
          <Display id="d01-cta" className="max-w-[18ch] text-[clamp(2.4rem,5.4vw,5.5rem)] leading-[1]">
            Let’s build a smarter way to find <span className="text-white/40">your next customers.</span>
          </Display>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <PrimaryButton />
            <a href={`mailto:${contact.email}`} className="text-[14px] text-white/50 hover:text-white">{contact.email}</a>
          </div>
        </section>
      </main>

      <footer className={`${wrap} flex flex-col justify-between gap-4 border-t border-white/10 py-8 sm:flex-row sm:items-center`}>
        <Wordmark className="h-4 w-auto text-white/80" />
        <Label className="text-white/35">© {new Date().getFullYear()} Exalt Studio</Label>
      </footer>
    </div>
  );
}
