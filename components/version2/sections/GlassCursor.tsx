"use client";

import { useEffect, useRef } from "react";
import "./GlassCursor.css";

interface GlassCursorProps {
  /** The headline box is the sole activation boundary and positioning origin. */
  containerRef: React.RefObject<HTMLElement | null>;
  /** Magnify the actual animated headline, rather than an invisible text copy. */
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  enabled?: boolean;
}

export function GlassCursor({ containerRef, canvasRef, enabled = true }: GlassCursorProps) {
  const lensRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const lens = lensRef.current;
    const zoom = zoomRef.current;
    const context = zoom?.getContext("2d");
    if (!enabled || !container || !lens || !zoom || !context) return;

    let frame = 0;
    let active = false;
    let pointer = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };
    const hide = () => {
      active = false;
      lens.dataset.visible = "false";
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const inside = () => {
      const rect = container.getBoundingClientRect();
      const hit = document.elementFromPoint(pointer.x, pointer.y);
      return pointer.x >= rect.left && pointer.x < rect.right && pointer.y >= rect.top && pointer.y < rect.bottom && !!hit && container.contains(hit);
    };
    const draw = () => {
      frame = 0;
      if (!active || !inside()) { hide(); return; }
      const bounds = container.getBoundingClientRect();
      const target = { x: pointer.x - bounds.left - container.clientLeft, y: pointer.y - bounds.top - container.clientTop };
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;
      lens.style.transform = `translate(${current.x}px, ${current.y}px)`;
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
          context.drawImage(source,
            (x - size / (2 * scale)) * source.width / sourceBounds.width,
            (y - size / (2 * scale)) * source.height / sourceBounds.height,
            size / scale * source.width / sourceBounds.width,
            size / scale * source.height / sourceBounds.height,
            0, 0, size, size);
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
  }, [enabled, containerRef, canvasRef]);

  if (!enabled) return null;
  return (
    <div ref={lensRef} className="glass-lens" data-visible="false" aria-hidden="true">
      <div className="glass-lens-frame"><canvas ref={zoomRef} className="glass-lens-zoom" /></div>
    </div>
  );
}
