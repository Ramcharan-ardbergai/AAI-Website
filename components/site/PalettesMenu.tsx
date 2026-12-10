"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, ChevronDownIcon, SlidersHorizontalIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { COMBOS, type Design, openColourEditor, savedColours, selectColours } from "@/components/nano/ThemePicker";
import { palette3 } from "@/lib/palettes";
import "./palettes-menu.css";

/**
 * One "Palettes" dropdown: Palette1–4, each expanding to the same colour
 * combinations and the custom colour editor.
 */
export function PalettesMenu() {
  const pathname = usePathname();
  const router = useRouter();
  const ref = useRef<HTMLDetailsElement>(null);
  const [hash, setHash] = useState("");
  const [expanded, setExpanded] = useState<Design | 0>(0);

  const isPalette1 = pathname === "/" || pathname.startsWith("/palette/");
  const activeDesign: Design = isPalette1 ? 1 : pathname === "/palette2" ? 2 : pathname === "/palette4" ? 4 : 3;
  const designs: Design[] = [1, 2, 3, 4];

  const close = () => ref.current?.removeAttribute("open");

  // Close when clicking outside or pressing Escape.
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  /** Each combination for one palette: where it goes and what it stores. */
  const options = (design: Design) =>
    COMBOS.map(({ slug, name, palette }) => {
      // Palette3 has a page per combination; the others recolour their one page.
      const orbit = palette3.find((theme) => theme.slug === slug)!;
      const href = design === 1 ? "/" : design === 3 ? orbit.href : `/palette${design}`;
      const themeKey = design === 3 ? slug : "graphite";
      const colours = design === 3 ? null : palette;
      return {
        name,
        // Only Palette3 changes font with the colour combination.
        font: design === 3 ? orbit.font : null,
        href,
        swatches: [palette["--violet"], palette["--ink"], palette["--ground"], palette["--ground-deep"]],
        current: () => pathname === href && savedColours(design, themeKey) === (colours && JSON.stringify(colours)),
        select: () => selectColours(design, themeKey, colours),
      };
    });

  const customise = (design: Design) => {
    // Stay on this page if it already belongs to the chosen palette.
    const href = design === activeDesign ? pathname : design === 1 ? "/" : `/palette${design}`;
    close();
    openColourEditor(href === pathname);
    if (href !== pathname) router.push(`${href}${hash}`);
  };

  return (
    <details
      ref={ref}
      name="site-nav"
      className="palettes-menu"
      onToggle={(event) => {
        if (event.target !== event.currentTarget || !event.currentTarget.open) return;
        setHash(window.location.hash);
        setExpanded(0);
      }}
    >
      <summary className="palettes-trigger">
        Palettes
        <ChevronDownIcon className="palettes-chevron" aria-hidden="true" />
      </summary>
      <div className="palettes-panel">
        {designs.map((design) => {
          const isOpen = expanded === design;
          return (
            <div key={design}>
              <button type="button" className="palettes-group" aria-expanded={isOpen} data-active={activeDesign === design} onClick={() => setExpanded(isOpen ? 0 : design)}>
                Palette{design}
                <ChevronDownIcon className="palettes-chevron" aria-hidden="true" />
              </button>
              {isOpen && (
                <div className="palettes-options">
                  {options(design).map((option) => {
                    const current = option.current();
                    return (
                      <Link
                        key={option.name}
                        href={`${option.href}${hash}`}
                        className="palettes-option"
                        aria-current={current ? "true" : undefined}
                        onClick={() => {
                          option.select();
                          close();
                        }}
                      >
                        <span className="palettes-dots" aria-hidden="true">
                          {option.swatches.map((hex, i) => <span key={i} style={{ background: hex }} />)}
                        </span>
                        <span>
                          {option.name}
                          {option.font && <span className="palettes-font">{option.font}</span>}
                        </span>
                        {current && <CheckIcon className="palettes-check" aria-hidden="true" />}
                      </Link>
                    );
                  })}
                  <button type="button" className="palettes-option palettes-custom" onClick={() => customise(design)}>
                    <SlidersHorizontalIcon className="palettes-check" aria-hidden="true" />
                    Custom colours…
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </details>
  );
}
