/** Frame-rate-independent visual catch-up, without replacing native scrolling. */
export function dampScroll(current: number, target: number, elapsed: number) {
  if (Math.abs(target - current) < 0.0001) return target;
  return current + (target - current) * (1 - Math.exp(-Math.min(elapsed, 0.05) * 18));
}
