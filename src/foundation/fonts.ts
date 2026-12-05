import { Geist, Geist_Mono } from "next/font/google";

export const sans = Geist({
  subsets: ["latin"],
  variable: "--font-s01-sans",
  display: "swap",
});
export const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-s01-mono",
  display: "swap",
});
