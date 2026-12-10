export const palette1 = [
  {
    slug: "graphite",
    name: "Lab",
    font: "Schibsted Grotesk + Geist Mono",
    description: "Company story with nanobots on a light ground",
    href: "/",
    swatches: [
      { name: "Ground", hex: "#E6E7E4" },
      { name: "Ink", hex: "#0E0F11" },
      { name: "Violet", hex: "#6A3DF5" },
      { name: "Surface", hex: "#DADCD8" },
    ],
  },
  {
    slug: "violet",
    name: "Brand violet",
    font: "Schibsted Grotesk + Geist Mono",
    description: "Company story with nanobots in brand violet",
    href: "/palette/violet",
    swatches: [
      { name: "Ground", hex: "#EEE9F7" },
      { name: "Ink", hex: "#17131E" },
      { name: "Violet", hex: "#51349A" },
      { name: "Surface", hex: "#E1D9EF" },
    ],
  },
  {
    slug: "signal",
    name: "Signal blue",
    font: "Schibsted Grotesk + Geist Mono",
    description: "Company story with nanobots in signal blue",
    href: "/palette/signal",
    swatches: [
      { name: "Ground", hex: "#F8F8F6" },
      { name: "Ink", hex: "#090B0F" },
      { name: "Signal Blue", hex: "#1F5FD6" },
      { name: "Surface", hex: "#E8ECF0" },
    ],
  },
  {
    slug: "navy",
    name: "Deep navy",
    font: "Schibsted Grotesk + Geist Mono",
    description: "Company story with nanobots on deep navy",
    href: "/palette/navy",
    swatches: [
      { name: "Ground", hex: "#0D3259" },
      { name: "Ink", hex: "#F5F8FA" },
      { name: "Sky", hex: "#7CC4E8" },
      { name: "Surface", hex: "#123F6B" },
    ],
  },
] as const;

export type Palette = (typeof palette1)[number];
export type PaletteSlug = Palette["slug"];

export function getPalette(slug: string) {
  return palette1.find((palette) => palette.slug === slug);
}

/** Palette 3 retains its original color themes and typography. */
const palette3Details = {
  graphite: {
    name: "Graphite",
    font: "Instrument Sans + Instrument Serif",
    description: "The original dark palette",
    swatches: [
      { name: "Graphite", hex: "#1C1E22" },
      { name: "Panel", hex: "#26282E" },
      { name: "Lavender", hex: "#A47FE3" },
      { name: "Gold", hex: "#D9AB3F" },
    ],
  },
  violet: {
    name: "Brand violet",
    font: "IBM Plex Sans",
    description: "Light, brand led, intelligent",
    swatches: [
      { name: "Primary Violet", hex: "#51349A" },
      { name: "Primary Hover", hex: "#302578" },
      { name: "Secondary Indigo", hex: "#545AB8" },
      { name: "Accent Light", hex: "#EEE9F7" },
    ],
  },
  signal: {
    name: "Signal blue",
    font: "DM Sans",
    description: "Light, minimal, high contrast",
    swatches: [
      { name: "Ink Black", hex: "#090B0F" },
      { name: "Signal Blue", hex: "#1F5FD6" },
      { name: "Steel Grey", hex: "#687280" },
      { name: "Soft White", hex: "#F8F8F6" },
    ],
  },
  navy: {
    name: "Deep navy",
    font: "Manrope",
    description: "Cool white with Ardberg blue",
    swatches: [
      { name: "Deep Navy", hex: "#0D3259" },
      { name: "Ardberg Blue", hex: "#2563A8" },
      { name: "Sky", hex: "#7CC4E8" },
      { name: "Cool White", hex: "#F5F8FA" },
    ],
  },
} as const;

export const palette3 = palette1.map(({ slug }) => ({
  slug,
  ...palette3Details[slug],
  href: slug === "graphite" ? "/palette3" : `/palette3/${slug}`,
}));
