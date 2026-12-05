"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Marks its wrapper `data-offscreen` while it is out of view so the CSS can
 * pause the drifting tracks. No React state: the attribute is set directly.
 */
export function Observe({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.offscreen = entry.isIntersecting ? "false" : "true";
      },
      { rootMargin: "80px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-offscreen="true">
      {children}
    </div>
  );
}
