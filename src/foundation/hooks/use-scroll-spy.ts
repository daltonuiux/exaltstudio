"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Round three — shared sidebar behaviour (visual treatment stays per concept).
 *
 * `useScrollSpy(ids)` returns the id of the section currently being read: the
 * last section whose top has passed `line` (fraction of the viewport height).
 * At the very bottom of the page the last section is always active.
 *
 * `scrollToSection(id)` smooth-scrolls (instant under reduced motion), updates
 * the URL hash without a jump, and moves focus to the section for keyboard and
 * screen-reader users. Sections should have `tabIndex={-1}` and a
 * `scroll-margin-top` if a sticky mobile bar sits above them.
 */
export function useScrollSpy(ids: readonly string[], line = 0.35) {
  const [active, setActive] = useState<string>(ids[0] ?? "");
  const key = ids.join("|");

  useEffect(() => {
    const list = key.split("|").filter(Boolean);
    let frame = 0;

    const compute = () => {
      frame = 0;
      const y = window.innerHeight * line;
      let current = list[0] ?? "";
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= y) current = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom && list.length) current = list[list.length - 1];
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };

    frame = requestAnimationFrame(compute);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [key, line]);

  return active;
}

export function scrollToSection(id: string) {
  history.replaceState(null, "", `#${id}`);
  // Wait two frames so a mobile menu closed by the same click has left the
  // layout before the target is measured — otherwise we land past it.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      el.focus({ preventScroll: true });
    }),
  );
}

/** Click handler for `<a href="#id">` nav links: keeps the href for no-JS and middle-click. */
export function useSectionLink() {
  return useCallback((e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    scrollToSection(id);
  }, []);
}
