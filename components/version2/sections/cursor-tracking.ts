/**
 * Shared cursor tracking utility for smooth pointer-responsive background effects.
 * Provides smoothly interpolated cursor position for creating immersive hover interactions.
 */

export interface CursorPosition {
  x: number;
  y: number;
  normalizedX: number; // -0.5 to 0.5 from center
  normalizedY: number; // -0.5 to 0.5 from center
  isActive: boolean;
}

export interface CursorTrackingOptions {
  /** Smoothing factor (0-1). Higher = smoother but more lag. Default: 0.15 */
  smoothing?: number;
  /** Whether to track cursor only within element bounds. Default: true */
  boundToElement?: boolean;
  /** Callback fired on each animation frame with updated position */
  onUpdate?: (position: CursorPosition) => void;
}

/**
 * Creates a cursor tracker that smoothly follows the pointer within an element.
 * Returns cleanup function.
 */
export function createCursorTracker(
  element: HTMLElement,
  options: CursorTrackingOptions = {}
): () => void {
  const {
    smoothing = 0.15,
    boundToElement = true,
    onUpdate
  } = options;

  let frame = 0;
  let currentX = -9999;
  let currentY = -9999;
  let targetX = -9999;
  let targetY = -9999;
  let isActive = false;
  let bounds: DOMRect | null = null;

  const updateBounds = () => {
    bounds = element.getBoundingClientRect();
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (!bounds) updateBounds();
    if (!bounds) return;

    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    if (boundToElement) {
      // Check if pointer is within element
      if (x >= 0 && x <= bounds.width && y >= 0 && y <= bounds.height) {
        targetX = x;
        targetY = y;
        isActive = true;
      } else {
        isActive = false;
      }
    } else {
      targetX = x;
      targetY = y;
      isActive = true;
    }
  };

  const handlePointerLeave = () => {
    if (boundToElement) {
      isActive = false;
    }
  };

  const animate = () => {
    if (!bounds || !onUpdate) return;

    // Smooth interpolation
    if (isActive && targetX > -999) {
      currentX += (targetX - currentX) * smoothing;
      currentY += (targetY - currentY) * smoothing;
    } else {
      // Return to center when inactive
      const centerX = bounds.width / 2;
      const centerY = bounds.height / 2;
      currentX += (centerX - currentX) * smoothing * 0.5;
      currentY += (centerY - currentY) * smoothing * 0.5;
    }

    // Calculate normalized positions (-0.5 to 0.5 from center)
    const normalizedX = (currentX / bounds.width) - 0.5;
    const normalizedY = (currentY / bounds.height) - 0.5;

    onUpdate({
      x: currentX,
      y: currentY,
      normalizedX,
      normalizedY,
      isActive
    });

    frame = requestAnimationFrame(animate);
  };

  // Setup
  const observer = new ResizeObserver(updateBounds);
  observer.observe(element);
  updateBounds();

  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  if (boundToElement) {
    element.addEventListener("pointerleave", handlePointerLeave);
  }

  frame = requestAnimationFrame(animate);

  // Cleanup function
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("pointermove", handlePointerMove);
    if (boundToElement) {
      element.removeEventListener("pointerleave", handlePointerLeave);
    }
  };
}

/**
 * React hook for cursor tracking within a component.
 */
export function useCursorTracking(
  ref: React.RefObject<HTMLElement | null>,
  options: CursorTrackingOptions = {},
  deps: React.DependencyList = []
) {
  const [position, setPosition] = React.useState<CursorPosition>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
    isActive: false
  });

  React.useEffect(() => {
    if (!ref.current) return;

    return createCursorTracker(ref.current, {
      ...options,
      onUpdate: (pos) => {
        setPosition(pos);
        options.onUpdate?.(pos);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return position;
}

// For convenience, re-export React
import * as React from "react";
