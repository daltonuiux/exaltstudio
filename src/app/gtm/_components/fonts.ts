import { Geist, Geist_Mono, Geist_Pixel } from "next/font/google";

/** Obsidian's type mix: Geist Pixel display, Geist body, Geist Mono labels. */
export const sans = Geist({ subsets: ["latin"], weight: ["300", "400", "500"] });
export const mono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--d01-mono" });
export const pixel = Geist_Pixel({ subsets: ["latin"], weight: "400", variable: "--d01-pixel" });
