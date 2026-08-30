import { useEffect, useRef } from "react";

type Heart = {
  x: number;
  y: number;
  size: number;
  speed: number;
  sway: number;
  swaySpeed: number;
  phase: number;
  alpha: number;
  gold: boolean;
};

type Star = {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
};

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.15);
  ctx.bezierCurveTo(x - s, y - s * 0.85, x - s * 1.25, y + s * 0.55, x, y + s);
  ctx.bezierCurveTo(x + s * 1.25, y + s * 0.55, x + s, y - s * 0.85, x, y + s * 0.15);
  ctx.closePath();
}

/**
 * Full-viewport ambient canvas: softly rising hearts + twinkling stars.
 */
export default function HeartField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const spawn = (initial = false): Heart => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 30,
      size: 4 + Math.random() * 9,
      speed: 0.16 + Math.random() * 0.4,
      sway: 14 + Math.random() * 26,
      swaySpeed: 0.4 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.1 + Math.random() * 0.32,
      gold: Math.random() < 0.22,
    });

    const hearts: Heart[] = Array.from({ length: 16 }, () => spawn(true));
    const stars: Star[] = Array.from({ length: 80 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.3 + Math.random() * 1.3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 1.6,
    }));

    let raf = 0;
    let t = 0;

    const loop = () => {
      t += 1 / 60;
      ctx.clearRect(0, 0, w, h);

      // stars
      for (const s of stars) {
        const tw = 0.5 + 0.5 * Math.sin(t * s.speed + s.phase);
        ctx.globalAlpha = 0.12 + 0.5 * tw;
        ctx.fillStyle = "#fff4e3";
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // hearts
      for (let i = 0; i < hearts.length; i++) {
        const hr = hearts[i];
        hr.y -= hr.speed;
        const sx = hr.x + Math.sin(t * hr.swaySpeed + hr.phase) * hr.sway;
        if (hr.y < -40) hearts[i] = spawn();

        const fadeTop = Math.min(1, Math.max(0, (hr.y + 20) / 120));
        ctx.globalAlpha = hr.alpha * fadeTop;
        ctx.fillStyle = hr.gold ? "#f7d794" : "#ff6b9d";
        ctx.shadowColor = hr.gold ? "rgba(247,215,148,0.6)" : "rgba(255,107,157,0.6)";
        ctx.shadowBlur = 12;
        drawHeart(ctx, sx, hr.y, hr.size);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
