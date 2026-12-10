"use client";

import { useEffect, useRef, useState } from "react";
import { HexColorInput, HexColorPicker } from "react-colorful";

/**
 * Custom colour editor, shared by all four palettes. It overrides the page's
 * CSS variables live and remembers the choice in this browser. Canvases
 * re-read their colours on "nano-theme".
 */
const ROLES = [
  { key: "--violet", label: "Primary", hint: "Accent, charged bots, links" },
  { key: "--violet-deep", label: "Primary hover", hint: "Hover / pressed accent" },
  { key: "--ink", label: "Text", hint: "Headings, buttons, bots" },
  { key: "--ink-soft", label: "Secondary text", hint: "Body copy, labels" },
  { key: "--logo", label: "Logo", hint: "Logo mark (default: text colour)" },
  { key: "--ground", label: "Background", hint: "Page ground" },
  { key: "--ground-deep", label: "Surface", hint: "Secondary surface" },
] as const;

type Key = (typeof ROLES)[number]["key"];
type Palette = Record<Key, string>;

const DEFAULTS: Palette = {
  "--violet": "#6a3df5",
  "--violet-deep": "#5326e0",
  "--ink": "#0e0f11",
  "--ink-soft": "#4a4d52",
  // Empty = follow the Text colour until a logo colour is picked.
  "--logo": "",
  "--ground": "#e6e7e4",
  "--ground-deep": "#dadcd8",
};

/** Suggested palettes: three light, three dark. */
const PRESETS: { name: string; palette: Palette }[] = [
  { name: "Lab", palette: DEFAULTS },
  {
    // Aman wellness branding (Behance 204338099): muted sage, warm cream,
    // blush and deep olive-grey.
    name: "Sage",
    palette: {
      "--violet": "#7b836f",
      "--violet-deep": "#b8917a",
      "--ink": "#34362f",
      "--ink-soft": "#6f7267",
      "--logo": "#868d7d",
      "--ground": "#ebe7df",
      "--ground-deep": "#ddd6c8",
    },
  },
  {
    // Anthropic / Claude: ivory ground, near-black ink, clay-coral accent.
    name: "Clay",
    palette: {
      "--violet": "#d97757",
      "--violet-deep": "#c6613f",
      "--ink": "#141413",
      "--ink-soft": "#5e5d59",
      "--logo": "",
      "--ground": "#faf9f5",
      "--ground-deep": "#f0eee6",
    },
  },
  {
    name: "Midnight",
    palette: {
      "--violet": "#8b7bff",
      "--violet-deep": "#aea3ff",
      "--ink": "#e8e9ee",
      "--ink-soft": "#8d92a0",
      "--logo": "",
      "--ground": "#0d0f14",
      "--ground-deep": "#171a22",
    },
  },
  {
    name: "Terminal",
    palette: {
      "--violet": "#8ebf52",
      "--violet-deep": "#a9d873",
      "--ink": "#d6e4d0",
      "--ink-soft": "#7f8f7a",
      "--logo": "",
      "--ground": "#0b0d0b",
      "--ground-deep": "#151915",
    },
  },
  {
    name: "Ocean",
    palette: {
      "--violet": "#4fb3c8",
      "--violet-deep": "#7fd0e0",
      "--ink": "#dbe7f0",
      "--ink-soft": "#7f97a8",
      "--logo": "",
      "--ground": "#0b1622",
      "--ground-deep": "#12222f",
    },
  },
];

/** The colour combinations offered under every palette (Palette3's themes). */
export const COMBOS: { slug: "graphite" | "violet" | "signal" | "navy"; name: string; palette: Palette }[] = [
  {
    slug: "graphite",
    name: "Graphite",
    palette: { "--violet": "#a47fe3", "--violet-deep": "#946fd8", "--ink": "#eceef0", "--ink-soft": "#b9bec8", "--logo": "", "--ground": "#1c1e22", "--ground-deep": "#26282e" },
  },
  {
    slug: "violet",
    name: "Brand violet",
    palette: { "--violet": "#51349a", "--violet-deep": "#302578", "--ink": "#1b1b27", "--ink-soft": "#5f6472", "--logo": "", "--ground": "#f8f9fb", "--ground-deep": "#eee9f7" },
  },
  {
    slug: "signal",
    name: "Signal blue",
    palette: { "--violet": "#1f5fd6", "--violet-deep": "#174cb0", "--ink": "#090b0f", "--ink-soft": "#687280", "--logo": "", "--ground": "#f8f8f6", "--ground-deep": "#eef2f8" },
  },
  {
    slug: "navy",
    name: "Deep navy",
    palette: { "--violet": "#2563a8", "--violet-deep": "#1b4f89", "--ink": "#0d3259", "--ink-soft": "#526d82", "--logo": "", "--ground": "#f5f8fa", "--ground-deep": "#e8f2f8" },
  },
];

export type Design = 1 | 2 | 3 | 4;

/** Where a palette's colours are remembered. Palette1 and 3 keep one per theme page. */
function storageKeyFor(design: Design, themeKey = "graphite") {
  if (design === 1) return `company-theme-${themeKey}`;
  if (design === 3) return `orbit-theme-${themeKey}`;
  return design === 2 ? "nano-theme" : "nano-theme-4";
}

const OPEN_EVENT = "open-colour-editor";
const SELECT_EVENT = "select-colour-preset";
const OPEN_FLAG = "open-colour-editor";

type Selection = { key: string; palette: Palette | null };

/** Open the colour editor now, or as soon as the target page's editor mounts. */
export function openColourEditor(onThisPage: boolean) {
  if (onThisPage) window.dispatchEvent(new Event(OPEN_EVENT));
  else sessionStorage.setItem(OPEN_FLAG, "1");
}

/** Give a palette new colours (null = its own), whether or not it is showing. */
export function selectColours(design: Design, themeKey: string, palette: Palette | null) {
  const key = storageKeyFor(design, themeKey);
  try {
    if (palette) localStorage.setItem(key, JSON.stringify(palette));
    else localStorage.removeItem(key);
  } catch {
    /* storage unavailable: still applies if the page is showing */
  }
  window.dispatchEvent(new CustomEvent<Selection>(SELECT_EVENT, { detail: { key, palette } }));
}

/** The remembered colours as stored text, or null when the palette uses its own. */
export function savedColours(design: Design, themeKey = "graphite") {
  try {
    return localStorage.getItem(storageKeyFor(design, themeKey));
  } catch {
    return null;
  }
}

function apply(palette: Palette) {
  const world = document.querySelector<HTMLElement>(".nano-world");
  if (!world) return;
  for (const [key, value] of Object.entries(palette)) {
    if (value) world.style.setProperty(key, value);
    else world.style.removeProperty(key);
  }
  document.documentElement.style.background = palette["--ground"];
  window.dispatchEvent(new Event("nano-theme"));
}

/** Drop any override so the page shows its stylesheet colours again. */
function clear() {
  const world = document.querySelector<HTMLElement>(".nano-world");
  for (const { key } of ROLES) world?.style.removeProperty(key);
  document.documentElement.style.background = "";
  window.dispatchEvent(new Event("nano-theme"));
}

/** Effective colour of a role (the logo follows Text until set). */
const shown = (palette: Palette, key: Key) => palette[key] || (key === "--logo" ? palette["--ink"] : "");

export function ThemePicker({ design, themeKey = "graphite" }: { design: Design; themeKey?: string }) {
  const [open, setOpen] = useState(false);
  const [palette, setPalette] = useState<Palette>(DEFAULTS);
  const [active, setActive] = useState<Key>("--violet");
  const ref = useRef<HTMLDivElement>(null);
  const defaults = useRef<Palette>(DEFAULTS);
  const [custom, setCustom] = useState(false);
  // Palette1 and 3 are recoloured with a style rule; 2 and 4 on .nano-world.
  const scoped = design === 1 || design === 3;
  const storageKey = storageKeyFor(design, themeKey);

  // Restore a saved palette once on mount.
  useEffect(() => {
    let saved: Palette | null = null;
    if (scoped) {
      const world = document.querySelector<HTMLElement>("main")?.parentElement;
      if (world) {
        const style = getComputedStyle(world);
        defaults.current = {
          "--violet": style.getPropertyValue("--lavender").trim(),
          "--violet-deep": style.getPropertyValue("--lavender-hover").trim(),
          "--ink": style.getPropertyValue("--mist").trim(),
          "--ink-soft": style.getPropertyValue("--muted").trim(),
          "--logo": "",
          "--ground": style.getPropertyValue("--graphite").trim(),
          "--ground-deep": style.getPropertyValue("--panel").trim(),
        };
      }
    }
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        const valid = Object.fromEntries(Object.entries(parsed).filter(([key, value]) =>
          ROLES.some((role) => role.key === key) && typeof value === "string" && (/^#[\da-f]{6}$/i.test(value) || (key === "--logo" && value === ""))));
        saved = { ...defaults.current, ...valid };
      }
    } catch {
      saved = null;
    }
    setPalette(saved ?? defaults.current);
    setCustom(Boolean(saved));
    if (!scoped && saved) apply(saved);
    // Palette2 and 4 share an element, so don't leave colours behind.
    return () => {
      if (!scoped) clear();
    };
  }, [scoped, storageKey]);

  useEffect(() => {
    if (!scoped) return;
    const frame = requestAnimationFrame(() => window.dispatchEvent(new Event("nano-theme")));
    return () => cancelAnimationFrame(frame);
  }, [scoped, palette, custom]);

  // The header's Palettes menu opens this editor and picks colour combinations.
  useEffect(() => {
    const show = () => {
      sessionStorage.removeItem(OPEN_FLAG);
      setOpen(true);
    };
    const select = (event: Event) => {
      const { key, palette: next } = (event as CustomEvent<Selection>).detail;
      if (key !== storageKey) return;
      setPalette(next ?? defaults.current);
      setCustom(Boolean(next));
      if (scoped) return;
      if (next) apply(next);
      else clear();
    };
    const frame = requestAnimationFrame(() => {
      if (sessionStorage.getItem(OPEN_FLAG)) show();
    });
    window.addEventListener(OPEN_EVENT, show);
    window.addEventListener(SELECT_EVENT, select);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(OPEN_EVENT, show);
      window.removeEventListener(SELECT_EVENT, select);
    };
  }, [scoped, storageKey]);

  // Close when clicking outside or pressing Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const update = (next: Palette) => {
    setPalette(next);
    setCustom(true);
    if (!scoped) apply(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* session-only colours */
    }
  };

  const setColor = (value: string) => update({ ...palette, [active]: value });

  const reset = () => selectColours(design, themeKey, null);

  const world = design === 1 ? ".nano-company.nano-company" : ".orbit-world.orbit-world";

  return (
    <div className="nano-theme" ref={ref}>
      {scoped && custom && <style>{`${world} {
        --lavender: ${palette["--violet"]}; --lavender-hover: ${palette["--violet-deep"]};
        --gold: ${palette["--violet"]}; --mist: ${palette["--ink"]}; --muted: ${palette["--ink-soft"]};
        --graphite: ${palette["--ground"]}; --panel: ${palette["--ground-deep"]}; --elevated: ${palette["--ground-deep"]};
        --company-logo: ${shown(palette, "--logo")};
        --line: color-mix(in srgb, ${palette["--ink"]} 20%, ${palette["--ground"]});
        --background: var(--graphite); --foreground: var(--mist);
        --primary: var(--lavender); --primary-foreground: var(--graphite);
        --secondary: var(--panel); --secondary-foreground: var(--mist); --muted-foreground: var(--muted);
        --accent: var(--elevated); --accent-foreground: var(--mist);
        --popover: var(--panel); --popover-foreground: var(--mist);
        --border: var(--line); --input: var(--line); --ring: var(--lavender);
      }
      ${design === 3 ? `${world} .site-logo-mark { display: none; }
      ${world} .company-logo-mark { display: block; width: 34px; height: 24px; flex-shrink: 0;
        background: var(--company-logo); mask: url('/logo.png') center / contain no-repeat; }` : ""}`}</style>}
      {open && (
        <div className="nano-theme-panel" role="dialog" aria-label="Theme colours">
          <button type="button" className="company-colors-close" onClick={() => setOpen(false)}>Close colors ×</button>
          <ul className="nano-theme-roles">
            {ROLES.map((role) => (
              <li key={role.key}>
                <button
                  type="button"
                  className="nano-theme-role"
                  aria-pressed={active === role.key}
                  onClick={() => setActive(role.key)}
                >
                  <span className="nano-theme-swatch" style={{ background: shown(palette, role.key) }} aria-hidden="true" />
                  <span>
                    <strong>{role.label}</strong>
                    <small>{role.hint}</small>
                  </span>
                  <code>{shown(palette, role.key)}</code>
                </button>
              </li>
            ))}
          </ul>

          <div className="nano-theme-editor">
            <HexColorPicker color={shown(palette, active)} onChange={setColor} />
            <label className="nano-theme-hex">
              <span>Hex</span>
              <HexColorInput color={shown(palette, active)} onChange={setColor} prefixed />
            </label>
            <button type="button" className="nano-theme-reset" onClick={reset}>
              Reset to default
            </button>

            <p className="nano-theme-heading">Suggested</p>
            <div className="nano-theme-presets">
              {PRESETS.map(({ name, palette: p }) => (
                <button
                  key={name}
                  type="button"
                  className="nano-theme-preset"
                  style={{ background: p["--ground"], color: p["--ink"] }}
                  onClick={() => update(p)}
                >
                  <span className="nano-theme-preset-dots" aria-hidden="true">
                    <span style={{ background: p["--violet"] }} />
                    <span style={{ background: p["--ink"] }} />
                    <span style={{ background: p["--ground-deep"] }} />
                  </span>
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
