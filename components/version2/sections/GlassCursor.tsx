"use client";

import { useEffect, useRef } from "react";
import "./GlassCursor.css";

interface GlassCursorProps {
  /** The headline box is the sole activation boundary and positioning origin. */
  containerRef: React.RefObject<HTMLElement | null>;
  /** Magnify the actual animated headline, rather than an invisible text copy. */
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  enabled?: boolean;
  logoReveal?: boolean;
  liquid?: boolean;
}

export function GlassCursor({ containerRef, canvasRef, enabled = true, logoReveal = false, liquid = false }: GlassCursorProps) {
  const lensRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const lens = lensRef.current;
    const zoom = zoomRef.current;
    const context = zoom?.getContext("2d");
    if (!enabled || !container || !lens || !zoom || !context) return;

    const logo = new Image();
    if (logoReveal) logo.src = "/logo.png";
    const sample = document.createElement("canvas");
    sample.width = sample.height = 120;
    const sampleContext = sample.getContext("2d", { willReadFrequently: true });
    const tint = document.createElement("canvas");
    tint.width = 32; tint.height = 24;
    const tintContext = tint.getContext("2d");
    const velocity = { x: 0, y: 0 };
    let previous = 0;
    let frame = 0;
    let active = false;
    let pointer = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };
    const hide = () => {
      active = false;
      lens.dataset.visible = "false";
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0; velocity.x = 0; velocity.y = 0;
    };
    const inside = () => {
      const rect = container.getBoundingClientRect();
      const hit = document.elementFromPoint(pointer.x, pointer.y);
      return pointer.x >= rect.left && pointer.x < rect.right && pointer.y >= rect.top && pointer.y < rect.bottom && !!hit && container.contains(hit);
    };
    const draw = (stamp = performance.now()) => {
      frame = 0;
      if (!active || !inside()) { hide(); return; }
      const bounds = container.getBoundingClientRect();
      const target = { x: pointer.x - bounds.left - container.clientLeft, y: pointer.y - bounds.top - container.clientTop };
      const dt = Math.min(1 / 30, (stamp - (previous || stamp - 16)) / 1000);
      previous = stamp;
      velocity.x += ((target.x - current.x) * 180 - velocity.x * 22) * dt;
      velocity.y += ((target.y - current.y) * 180 - velocity.y * 22) * dt;
      current.x += liquid ? velocity.x * dt : (target.x - current.x) * 0.2;
      current.y += liquid ? velocity.y * dt : (target.y - current.y) * 0.2;
      const stretch = liquid ? Math.min(0.12, Math.hypot(velocity.x, velocity.y) / 5000) : 0;
      const angle = Math.atan2(velocity.y, velocity.x);
      lens.style.transform = `translate(${current.x}px, ${current.y}px)`;
      const rim = lens.firstElementChild as HTMLElement;
      rim.style.transform = `rotate(${angle}rad) scale(${1 + stretch}, ${1 - stretch}) rotate(${-angle}rad)`;
      const source = canvasRef.current;
      if (source && source.width && source.height) {
        const sourceBounds = source.getBoundingClientRect();
        if (sourceBounds.width && sourceBounds.height) {
          const size = 120;
          const scale = 1.8;
          const ratio = Math.min(window.devicePixelRatio || 1, 2);
          const pixels = Math.round(size * ratio);
          if (zoom.width !== pixels || zoom.height !== pixels) {
            zoom.width = pixels;
            zoom.height = pixels;
          }
          const x = bounds.left + container.clientLeft + current.x - sourceBounds.left;
          const y = bounds.top + container.clientTop + current.y - sourceBounds.top;
          context.setTransform(ratio, 0, 0, ratio, 0, 0);
          context.clearRect(0, 0, size, size);
          if (sampleContext) {
            sampleContext.clearRect(0, 0, size, size);
            sampleContext.drawImage(source,
              (x - size / (2 * scale)) * source.width / sourceBounds.width,
              (y - size / (2 * scale)) * source.height / sourceBounds.height,
              size / scale * source.width / sourceBounds.width,
              size / scale * source.height / sourceBounds.height,
              0, 0, size, size);
            // Gently refract horizontal slices around the curved lens centre.
            for (let row = 0; row < size; row += 2) {
              const curve = liquid ? Math.sin(row / size * Math.PI) * 2 : 0;
              context.drawImage(sample, 0, row, size, 2, -curve, row, size + curve * 2, 2);
            }
            if (logoReveal && logo.complete && logo.naturalWidth && tintContext) {
              const pixels = sampleContext.getImageData(0, 0, size, size).data;
              tintContext.clearRect(0, 0, 32, 24);
              tintContext.drawImage(logo, 0, 0, 32, 24);
              tintContext.globalCompositeOperation = "source-in";
              tintContext.fillStyle = getComputedStyle(container).getPropertyValue("--lavender").trim();
              tintContext.fillRect(0, 0, 32, 24);
              tintContext.globalCompositeOperation = "source-over";
              context.clearRect(0, 0, size, size);
              for (let cy = 3; cy < size - 2; cy += 5) for (let cx = 3; cx < size - 2; cx += 6) {
                let occupied = false;
                for (let dy = -1; dy <= 1 && !occupied; dy++) for (let dx = -1; dx <= 1; dx++) {
                  const at = ((cy + dy) * size + cx + dx) * 4 + 3;
                  if (pixels[at] > 185) { occupied = true; break; }
                }
                if (occupied) {
                  const curve = liquid ? Math.sin(cy / size * Math.PI) * 2 : 0;
                  const rx = -curve + cx * (size + 2 * curve) / size;
                  context.drawImage(tint, rx - 2.5, cy - 1.875, 5, 3.75);
                }
              }
            }
          }
        }
      }
      frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") { hide(); return; }
      pointer = { x: event.clientX, y: event.clientY };
      if (!inside()) { hide(); return; }
      if (!active) {
        const bounds = container.getBoundingClientRect();
        current = { x: pointer.x - bounds.left - container.clientLeft, y: pointer.y - bounds.top - container.clientTop };
        active = true;
        lens.style.transform = `translate(${current.x}px, ${current.y}px)`;
        lens.dataset.visible = "true";
      }
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const recheck = () => { if (active && !inside()) hide(); };
    container.addEventListener("pointerenter", move);
    container.addEventListener("pointermove", move, { passive: true });
    container.addEventListener("pointerleave", hide);
    container.addEventListener("pointercancel", hide);
    window.addEventListener("scroll", recheck, { passive: true, capture: true });
    window.addEventListener("resize", recheck);
    window.addEventListener("blur", hide);
    return () => {
      hide();
      container.removeEventListener("pointerenter", move);
      container.removeEventListener("pointermove", move);
      container.removeEventListener("pointerleave", hide);
      container.removeEventListener("pointercancel", hide);
      window.removeEventListener("scroll", recheck, true);
      window.removeEventListener("resize", recheck);
      window.removeEventListener("blur", hide);
    };
  }, [enabled, liquid, logoReveal, containerRef, canvasRef]);

  if (!enabled) return null;
  return (
    <div ref={lensRef} className="glass-lens" data-visible="false" aria-hidden="true">
      <div className="glass-lens-frame"><canvas ref={zoomRef} className="glass-lens-zoom" /></div>
    </div>
  );
}
