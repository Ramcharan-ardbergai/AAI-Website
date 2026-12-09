/**
 * Smooth section transition utilities inspired by Burax's seamless section-to-section flow.
 * Provides scroll-linked progressive transitions that work in both forward and reverse directions.
 */

export interface TransitionProgress {
  /** Raw scroll progress 0-1 */
  raw: number;
  /** Eased progress 0-1 for smooth animations */
  eased: number;
  /** Whether section is entering (true) or exiting (false) */
  entering: boolean;
  /** Current scroll direction: 1 (down) or -1 (up) */
  direction: number;
}

export interface SectionTransitionOptions {
  /** Callback fired on each scroll update with transition progress */
  onProgress?: (progress: TransitionProgress) => void;
  /** Start transition when section is this far from viewport top (0-1). Default: 0.5 */
  triggerPoint?: number;
  /** Transition duration as fraction of viewport height. Default: 1 */
  duration?: number;
  /** Easing function. Default: easeInOutCubic */
  easing?: (t: number) => number;
}

// Smooth easing functions
export const easings = {
  linear: (t: number) => t,
  easeInOutCubic: (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  easeOutCubic: (t: number) => 1 - Math.pow(1 - t, 3),
  easeInCubic: (t: number) => t * t * t,
  easeInOutQuad: (t: number) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
};

/**
 * Creates a scroll-linked section transition tracker.
 * Returns cleanup function.
 */
export function createSectionTransition(
  element: HTMLElement,
  options: SectionTransitionOptions = {}
): () => void {
  const {
    onProgress,
    triggerPoint = 0.5,
    duration = 1,
    easing = easings.easeInOutCubic
  } = options;

  let frame = 0;
  let lastScrollY = window.scrollY;
  let direction = 1;

  const update = () => {
    frame = 0;
    if (!onProgress) return;

    const rect = element.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const triggerY = viewportHeight * triggerPoint;
    const durationPx = viewportHeight * duration;

    // Calculate how far through the transition we are
    // Transition starts when element top reaches trigger point
    // and ends after traveling 'duration' viewport heights
    const distanceFromTrigger = triggerY - rect.top;
    const raw = Math.max(0, Math.min(1, distanceFromTrigger / durationPx));
    const eased = easing(raw);

    // Determine scroll direction
    const currentScrollY = window.scrollY;
    if (currentScrollY !== lastScrollY) {
      direction = currentScrollY > lastScrollY ? 1 : -1;
      lastScrollY = currentScrollY;
    }

    // Entering when in first half, exiting in second half
    const entering = raw < 0.5;

    onProgress({ raw, eased, entering, direction });
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  
  // Initial update
  schedule();

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}

/**
 * React hook for section transitions.
 */
export function useSectionTransition(
  ref: React.RefObject<HTMLElement | null>,
  options: SectionTransitionOptions = {},
  deps: React.DependencyList = []
) {
  const [progress, setProgress] = React.useState<TransitionProgress>({
    raw: 0,
    eased: 0,
    entering: true,
    direction: 1
  });

  React.useEffect(() => {
    if (!ref.current) return;

    return createSectionTransition(ref.current, {
      ...options,
      onProgress: (prog) => {
        setProgress(prog);
        options.onProgress?.(prog);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return progress;
}

/**
 * Utility to calculate overlap between two sections for seamless transitions.
 * Returns a value 0-1 representing how much the sections should blend.
 */
export function calculateSectionOverlap(
  exitingSection: HTMLElement,
  enteringSection: HTMLElement,
  overlapDistance = 0.3 // as fraction of viewport height
): number {
  const viewportHeight = window.innerHeight;
  const exitRect = exitingSection.getBoundingClientRect();
  const enterRect = enteringSection.getBoundingClientRect();
  
  // Calculate if sections are overlapping in viewport
  const overlapStart = viewportHeight * (1 - overlapDistance);
  
  // When exiting section's bottom is in overlap zone and entering section is visible
  if (exitRect.bottom > 0 && exitRect.bottom < viewportHeight && enterRect.top < viewportHeight) {
    const distanceIntoOverlap = overlapStart - exitRect.bottom;
    const overlapPx = viewportHeight * overlapDistance;
    return Math.max(0, Math.min(1, distanceIntoOverlap / overlapPx));
  }
  
  return 0;
}

/**
 * Creates a layered transition where the next section slides over the previous one.
 * Similar to Burax's hero-to-next transition.
 */
export interface LayeredTransitionOptions {
  /** Element that should slide over */
  topElement: HTMLElement;
  /** Element that should be covered */
  bottomElement: HTMLElement;
  /** Callback with transition progress (0 = not started, 1 = fully transitioned) */
  onProgress?: (progress: number) => void;
  /** Start sliding when bottom element reaches this point (0-1). Default: 0.8 */
  startPoint?: number;
  /** Complete slide when at this point (0-1). Default: 0.2 */
  endPoint?: number;
}

export function createLayeredTransition(
  options: LayeredTransitionOptions
): () => void {
  const {
    bottomElement,
    onProgress,
    startPoint = 0.8,
    endPoint = 0.2
  } = options;

  let frame = 0;

  const update = () => {
    frame = 0;
    
    const bottomRect = bottomElement.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    
    // Calculate progress based on bottom element's position
    const bottomProgress = 1 - (bottomRect.bottom / viewportHeight);
    
    // Map to our transition range
    const transitionProgress = Math.max(0, Math.min(1, 
      (bottomProgress - (1 - startPoint)) / (startPoint - endPoint)
    ));
    
    onProgress?.(transitionProgress);
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  schedule();

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}

// For convenience, re-export React
import * as React from "react";
