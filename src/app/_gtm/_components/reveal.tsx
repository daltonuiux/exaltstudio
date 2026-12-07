"use client";

import { useLayoutEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

/**
 * One-shot entrance used across concepts. Content is visible without JS;
 * the hidden state is applied only once we know motion is allowed.
 * `variant` picks the entrance; each concept passes its own easing feel.
 */
export function Rise({
  children,
  className,
  delay = 0,
  variant = "up",
  as: Tag = "div",
  style,
}: {
  children?: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "fade" | "clip" | "left";
  as?: "div" | "li" | "section" | "span" | "p" | "figure" | "article";
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.rise = variant;
    el.dataset.state = "hidden";
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.state = "shown";
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [variant]);

  const Comp = Tag as ElementType;
  return (
    <Comp
      ref={ref}
      className={className}
      style={{ ...style, ["--rise-delay" as string]: `${delay}ms` }}
    >
      {children}
    </Comp>
  );
}
