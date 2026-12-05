"use client";

import { useEffect, useRef, useState } from "react";

import { ExaltLogo } from "@/foundation/components/exalt-logo";
import { useScrollSpy, useSectionLink } from "@/foundation/hooks/use-scroll-spy";
import { cn } from "@/foundation/lib/utils";

import s from "./rail.module.css";

export type NavItem = { readonly id: string; readonly label: string };

/** The contract every sidebar variant implements. */
export type SidebarProps = {
  items: readonly NavItem[];
  bookingUrl: string;
};

const ROW = 36; // px. Every nav row is the same height, so the marker can glide by index.

export function Sidebar({
  items,
  bookingUrl,
}: SidebarProps) {
  const ids = items.map((i) => i.id);
  const active = useScrollSpy(ids);
  const go = useSectionLink();
  const [open, setOpen] = useState(false);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  const index = Math.max(0, ids.indexOf(active));
  const current = items[index]?.label ?? "";

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* ───────── Desktop rail ───────── */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[232px] flex-col border-r border-[var(--line)] bg-[var(--bg)] lg:flex">
        <a
          href="#overview"
          onClick={(e) => go(e, "overview")}
          aria-label="Exalt, back to top"
          className="block px-8 pt-9 pb-14 text-[var(--fg)]"
        >
          <ExaltLogo className="h-[18px] w-auto" />
        </a>

        <nav aria-label="Sections" className="px-8">
          <ul className="relative">
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute top-0 left-0 h-px w-3 bg-[var(--fg)]",
                s.marker,
              )}
              style={{ transform: `translateY(${index * ROW + ROW / 2}px)` }}
            />
            {items.map((item) => {
              const isActive = item.id === active;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => go(e, item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "flex h-9 items-center pl-6 text-[14px] transition-colors duration-200",
                      isActive
                        ? "text-[var(--fg)]"
                        : "text-[var(--fg-3)] hover:text-[var(--fg-2)]",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto border-t border-[var(--line)] px-8 py-8">
          <p className="text-[14px] text-[var(--fg)]">
            $999 <span className="text-[var(--fg-3)]">· one-time</span>
          </p>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-[14px] text-[var(--fg-2)] underline decoration-[var(--line-2)] underline-offset-[5px] transition-colors hover:text-[var(--fg)] hover:decoration-[var(--fg-3)]"
          >
            Book a call
          </a>
        </div>
      </aside>

      {/* ───────── Mobile top bar ───────── */}
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)] lg:hidden">
        <div className="flex h-14 items-center justify-between gap-4 px-5">
          <a
            href="#overview"
            onClick={(e) => {
              go(e, "overview");
              setOpen(false);
            }}
            aria-label="Exalt, back to top"
            className="shrink-0 text-[var(--fg)]"
          >
            <ExaltLogo className="h-4 w-auto" />
          </a>
          <div className="flex min-w-0 items-center gap-4">
            <span className="flex min-w-0 items-center gap-2 text-[13px] text-[var(--fg-2)]">
              <span aria-hidden className="h-px w-3 shrink-0 bg-[var(--fg)]" />
              <span className="truncate">{current}</span>
            </span>
            <button
              ref={menuButton}
              type="button"
              aria-expanded={open}
              aria-controls="s01-menu"
              onClick={() => setOpen((v) => !v)}
              className="shrink-0 border-l border-[var(--line)] pl-4 text-[13px] text-[var(--fg)]"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {open ? (
          <nav
            id="s01-menu"
            aria-label="Sections"
            className="fixed inset-x-0 top-14 bottom-0 overflow-y-auto border-t border-[var(--line)] bg-[var(--bg)] px-5 pt-4 pb-10"
          >
            <ul>
              {items.map((item, i) => {
                const isActive = item.id === active;
                return (
                  <li key={item.id} className="border-b border-[var(--line)]">
                    <a
                      ref={i === 0 ? firstLink : undefined}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        go(e, item.id);
                        setOpen(false);
                      }}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex h-14 items-center gap-3 text-[18px]",
                        isActive ? "text-[var(--fg)]" : "text-[var(--fg-3)]",
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "h-px w-3 bg-[var(--fg)]",
                          isActive ? "opacity-100" : "opacity-0",
                        )}
                      />
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-8 text-[14px] text-[var(--fg)]">
              $999 <span className="text-[var(--fg-3)]">· one-time</span>
            </p>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-[14px] text-[var(--fg-2)] underline decoration-[var(--line-2)] underline-offset-[5px]"
            >
              Book a call
            </a>
          </nav>
        ) : null}
      </header>
    </>
  );
}
