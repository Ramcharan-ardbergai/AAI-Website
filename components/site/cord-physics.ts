export type CordMotion = {
  x: number; y: number; vx: number; vy: number;
  tx: number; ty: number; down: boolean;
};

/** A weighted bead on a tension-only elastic tether, in CSS pixels/seconds. */
export function stepCord(s: CordMotion, elapsed: number) {
  const steps = Math.max(1, Math.ceil(Math.min(elapsed, 0.05) * 120));
  const dt = Math.min(elapsed, 0.05) / steps;
  const gravity = 190;
  const stiffness = 65;
  const restLength = 27 - gravity / stiffness;
  for (let i = 0; i < steps; i++) {
    const dx = s.x;
    const dy = 27 + s.y;
    const length = Math.max(0.001, Math.hypot(dx, dy));
    const nx = dx / length, ny = dy / length;
    const radialVelocity = s.vx * nx + s.vy * ny;
    const tension = Math.max(0, (length - restLength) * stiffness + radialVelocity * 4);
    let ax = -nx * tension - s.vx * 2.2;
    let ay = gravity - ny * tension - s.vy * 2.2;
    if (s.down) {
      // The hand pulls the mass; it does not teleport it onto a vertical rail.
      ax += (s.tx - s.x) * 240 - s.vx * 15;
      ay += (s.ty - s.y) * 240 - s.vy * 15;
    }
    s.vx += ax * dt; s.vy += ay * dt;
    s.x += s.vx * dt; s.y += s.vy * dt;
    // Keep the bead below its ceiling fixture when a strong release recoils.
    if (s.y < -20) { s.y = -20; s.vy = Math.abs(s.vy) * 0.3; }
  }
}
