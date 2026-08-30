import confetti from "canvas-confetti";

const HEART_PATH =
  "M167 72c19,-38 37,-56 75,-56 42,0 76,33 76,75 0,76 -76,151 -151,227 -76,-76 -151,-151 -151,-227 0,-42 33,-75 75,-75 38,0 57,18 76,56z";

// shapeFromPath exists at runtime in canvas-confetti >= 1.6
const heartShape = (confetti as unknown as { shapeFromPath: (o: { path: string }) => confetti.Shape }).shapeFromPath({
  path: HEART_PATH,
});

const COLORS = ["#ff6b9d", "#ff8fb3", "#ffc2d4", "#f7d794", "#fff4e3"];

/** A celebratory burst of hearts from the center */
export function burstOfHearts() {
  confetti({
    particleCount: 90,
    spread: 110,
    startVelocity: 38,
    origin: { x: 0.5, y: 0.62 },
    colors: COLORS,
    shapes: [heartShape, "circle"],
    scalar: 1.15,
    ticks: 240,
    gravity: 0.85,
    decay: 0.92,
    zIndex: 60,
  });
}

/** Tall fountain from the bottom of the screen */
export function fountainOfHearts() {
  confetti({
    particleCount: 60,
    angle: 90,
    spread: 70,
    startVelocity: 52,
    origin: { x: 0.5, y: 1 },
    colors: COLORS,
    shapes: [heartShape],
    scalar: 1.3,
    ticks: 300,
    gravity: 0.7,
    zIndex: 60,
  });
}

/** Gentle, ongoing side cannons — returns a stop function */
export function heartRain(): () => void {
  const end = Date.now() + 60_000;
  let frame: number;

  const shoot = () => {
    if (Date.now() > end) return;
    confetti({
      particleCount: 2,
      angle: 60,
      spread: 60,
      startVelocity: 30,
      origin: { x: 0, y: 0.8 },
      colors: COLORS,
      shapes: [heartShape],
      scalar: 1,
      ticks: 260,
      gravity: 0.7,
      zIndex: 60,
    });
    confetti({
      particleCount: 2,
      angle: 120,
      spread: 60,
      startVelocity: 30,
      origin: { x: 1, y: 0.8 },
      colors: COLORS,
      shapes: [heartShape],
      scalar: 1,
      ticks: 260,
      gravity: 0.7,
      zIndex: 60,
    });
    frame = window.setTimeout(shoot, 240);
  };
  shoot();
  return () => window.clearTimeout(frame);
}
