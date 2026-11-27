/** Names and notes for the eight hero studies, in drawer order (see hero-art.tsx). */
export const HERO_VARIANTS = [
  { name: "Signal grid", note: "Cells light up like incoming signals; the cursor warms the grid." },
  { name: "Dither cloud", note: "An ordered-dither field drifting slowly; the cursor pulls the light." },
  { name: "Scanline", note: "A sweep passes over columns, leaving lit cells behind." },
  { name: "Qualification", note: "Scattered prospects drift in; only some converge into the pipeline." },
  { name: "Halftone", note: "Square halftone waves radiate from the cursor or a drifting point." },
  { name: "Trace", note: "An outlined grid that fills where the cursor (or an idle path) travels." },
  { name: "Signal bars", note: "Quantised columns rise and fall; the cursor lifts nearby bars." },
  { name: "Pulse", note: "Square shock-waves move through a dot grid; hover sends new pulses." },
] as const;
