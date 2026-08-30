/**
 * Tiny synthesized sound effects via WebAudio — no audio files needed.
 * All calls are safe before initialization (they no-op).
 */

let ctx: AudioContext | null = null;

export function ensureAudio() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new AC();
    }
    if (ctx.state === "suspended") void ctx.resume();
  } catch {
    /* audio unsupported — stay silent */
  }
}

function tone(freq: number, at: number, dur: number, type: OscillatorType, peak: number) {
  if (!ctx) return;
  const t0 = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(peak, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/** soft pop when tapping things */
export function pop() {
  if (!ctx) return;
  tone(620, 0, 0.09, "sine", 0.12);
  tone(940, 0.02, 0.08, "sine", 0.07);
}

/** gentle celebratory chime arpeggio */
export function chime() {
  if (!ctx) return;
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notes.forEach((n, i) => {
    tone(n, i * 0.09, 0.9, "sine", 0.08);
    tone(n * 2, i * 0.09, 0.5, "triangle", 0.02);
  });
}

/** little puff when a candle is blown out */
export function puff() {
  if (!ctx) return;
  tone(300, 0, 0.14, "sine", 0.1);
  tone(190, 0.04, 0.18, "sine", 0.08);
  tone(110, 0.08, 0.22, "sine", 0.06);
}

/** ascending sparkle for the envelope opening */
export function sparkle() {
  if (!ctx) return;
  [880, 1174.66, 1567.98].forEach((n, i) => tone(n, i * 0.07, 0.5, "sine", 0.06));
}

/** tiny heartbeat thump */
export function thump() {
  if (!ctx) return;
  tone(90, 0, 0.18, "sine", 0.16);
  tone(75, 0.16, 0.22, "sine", 0.12);
}

export function vibrate(ms: number | number[]) {
  try {
    navigator.vibrate?.(ms);
  } catch {
    /* no-op */
  }
}
