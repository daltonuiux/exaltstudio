"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { r2Credibility } from "@/foundation/lib/r2";
import { cn } from "@/foundation/lib/utils";
import { caseShots } from "@/foundation/shots";

import css from "./pinned.module.css";

/** One frame per client, plus a second Voren frame. */
const picks: [slug: string, n: number][] = [
  ["voren", 1],
  ["meshed", 1],
  ["onefin", 3],
  ["perlon-ai", 1],
  ["voren", 3],
  ["legalos", 1],
  ["scout", 1],
  ["openlane", 1],
];
const slides = picks.map(([slug, n]) => {
  const shot = caseShots.find((s) => s.slug === slug && s.src.endsWith(`0${n}.webp`))!;
  const o = r2Credibility.outcomes.find((x) => x.slug === slug)!;
  return { shot, client: o.client, value: o.value, label: o.label };
});

/** Pixels of page scroll per pixel the track travels. Higher is slower and longer. */
const SCROLL_PER_PX = 0.65;
const PIN = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

function useNear<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);
  return [ref, near] as const;
}

const alt = (client: string) => `${client} product screen, designed by Exalt`;

export function PinnedTrack() {
  const [rootRef, near] = useNear<HTMLDivElement>();
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!wrap || !stage || !track || !bar) return;
    const mq = window.matchMedia(PIN);

    let travel = 0;
    let centres: number[] = [];
    let first = 0;
    let span = 0;
    let cur = 0;
    let raf = 0;
    let last = -1;
    let on = false;

    const measure = () => {
      travel = Math.max(0, track.scrollWidth - stage.clientWidth);
      const kids = Array.from(track.children) as HTMLElement[];
      centres = kids.map((k) => k.offsetLeft + k.offsetWidth / 2);
      first = centres[0] ?? 0;
      // The reading point walks from the first shot's centre to the last's.
      span = stage.clientWidth - 2 * first;
      wrap.style.height = `${Math.round(travel * SCROLL_PER_PX + window.innerHeight)}px`;
    };

    const frame = () => {
      const r = wrap.getBoundingClientRect();
      const room = r.height - window.innerHeight;
      const p = room > 0 ? Math.min(1, Math.max(0, -r.top / room)) : 0;
      const target = p * travel;
      // A light ease so the track glides rather than ticks with the wheel.
      cur += (target - cur) * 0.16;
      if (Math.abs(target - cur) < 0.4) cur = target;
      track.style.transform = `translate3d(${-cur}px,0,0)`;
      const q = travel ? cur / travel : 0;
      bar.style.transform = `scaleX(${q})`;
      const read = first + q * span + cur;
      let i = 0;
      for (let k = 1; k < centres.length; k++) {
        if (Math.abs(centres[k] - read) < Math.abs(centres[i] - read)) i = k;
      }
      if (i !== last) {
        last = i;
        setActive(i);
      }
      raf = cur === target ? 0 : requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const ro = new ResizeObserver(() => {
      if (!on) return;
      measure();
      kick();
    });

    const setup = () => {
      on = mq.matches;
      if (on) {
        measure();
        const r = wrap.getBoundingClientRect();
        const room = r.height - window.innerHeight;
        cur = room > 0 ? Math.min(1, Math.max(0, -r.top / room)) * travel : 0;
        kick();
        window.addEventListener("scroll", kick, { passive: true });
        ro.observe(stage);
        ro.observe(track);
      } else {
        window.removeEventListener("scroll", kick);
        ro.disconnect();
        cancelAnimationFrame(raf);
        raf = 0;
        wrap.style.height = "";
        track.style.transform = "";
      }
    };

    setup();
    mq.addEventListener("change", setup);
    return () => {
      mq.removeEventListener("change", setup);
      window.removeEventListener("scroll", kick);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const a = slides[active];

  return (
    <div ref={rootRef} className="mt-12 sm:mt-16 lg:mt-20">
      {/* Mobile and reduced motion: a native, swipeable strip. */}
      <ul
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-5 pb-2 [scrollbar-width:none] sm:gap-6 sm:px-10 sm:scroll-px-10 motion-safe:lg:hidden lg:px-14 lg:scroll-px-14 scroll-px-5 [&::-webkit-scrollbar]:hidden"
        aria-label="Selected work"
      >
        {slides.map((s) => (
          <li key={s.shot.src} className="w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[min(720px,60vw)]">
            <figure className="m-0">
              <div className="aspect-[16/10] overflow-hidden border border-[var(--line)] bg-[#111]">
                <Image
                  src={s.shot.src}
                  alt={alt(s.client)}
                  width={s.shot.width}
                  height={s.shot.height}
                  sizes="(min-width: 1024px) 720px, (min-width: 640px) 62vw, 84vw"
                  quality={90}
                  loading={near ? "eager" : "lazy"}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-4 flex items-baseline gap-3 text-[15px]">
                <span className="font-medium">{s.client}</span>
                <span className="text-[var(--fg-3)] tabular-nums">{s.value}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {/* Desktop: a sticky stage inside a tall wrapper; scroll position drives the track. */}
      <div ref={wrapRef} className="relative hidden h-[400vh] motion-safe:lg:block">
        <div
          ref={stageRef}
          className="sticky top-0 flex h-[100svh] flex-col justify-center gap-10 overflow-hidden"
        >
          <div
            ref={trackRef}
            className="flex w-max gap-6 px-14 will-change-transform"
          >
            {slides.map((s, i) => (
              <figure
                key={s.shot.src}
                className={cn(
                  "m-0 aspect-[16/10] h-[min(52vh,540px)] shrink-0 overflow-hidden border border-[var(--line)] bg-[#111] transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  i === active ? "opacity-100" : "opacity-45",
                )}
              >
                <Image
                  src={s.shot.src}
                  alt={alt(s.client)}
                  width={s.shot.width}
                  height={s.shot.height}
                  sizes="(min-width: 1024px) 864px, 1px"
                  quality={90}
                  loading={near ? "eager" : "lazy"}
                  className="h-full w-full object-cover"
                />
              </figure>
            ))}
          </div>

          <div className="px-14">
            <div className="relative h-px bg-[var(--line)]">
              <div
                ref={barRef}
                className="absolute inset-0 origin-left scale-x-0 bg-[var(--fg-2)] will-change-transform"
              />
            </div>
            <p className="mt-6 flex min-h-[1.5em] items-baseline gap-4 text-[17px]">
              <span key={`c-${active}`} className={cn(css.in, "font-medium")}>
                {a.client}
              </span>
              <span key={`v-${active}`} className={cn(css.in, "text-[var(--fg-2)] tabular-nums")}>
                {a.value}
              </span>
              <span key={`l-${active}`} className={cn(css.in, css.late, "text-[15px] text-[var(--fg-3)]")}>
                {a.label}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
