import type { Logo } from "@/lib/logos";
import { cn } from "@/lib/utils";

/**
 * A client/investor wordmark. The SVGs carry a literal #161218 fill, so on
 * dark grounds we flip them with a filter rather than editing the files.
 * `scale` resizes from the logo's own optical size.
 */
export function ClientLogo({
  logo,
  tone = "dark",
  scale = 1,
  className,
}: {
  logo: Logo;
  tone?: "dark" | "light" | "native";
  scale?: number;
  className?: string;
}) {
  const w = logo.width * scale;
  const h = logo.height * scale;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logo.src}
      alt={logo.name}
      width={Math.round(w)}
      height={Math.round(h)}
      style={{ width: w, height: h }}
      decoding="async"
      loading="lazy"
      draggable={false}
      className={cn(
        "max-w-none shrink-0 select-none",
        tone === "light" && "brightness-0 invert",
        tone === "dark" && "brightness-0",
        className,
      )}
    />
  );
}
