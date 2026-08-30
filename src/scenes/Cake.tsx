import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, ScrollText, Sparkles } from "lucide-react";
import { chime, puff, vibrate } from "../lib/sound";
import { burstOfHearts, fountainOfHearts } from "../lib/hearts-confetti";

const ease = [0.22, 1, 0.36, 1] as const;

const SPRINKLE_COLORS = ["#fff4e3", "#f7d794", "#ffb3cd", "#ffffff", "#ffd166"];

type Sprinkle = { left: string; top: string; rot: number; color: string };

function makeSprinkles(seed: number, n: number): Sprinkle[] {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: n }, () => ({
    left: `${8 + rand() * 84}%`,
    top: `${34 + rand() * 54}%`,
    rot: rand() * 360,
    color: SPRINKLE_COLORS[Math.floor(rand() * SPRINKLE_COLORS.length)],
  }));
}

const DRIPS = [
  { left: "14%", h: 12 },
  { left: "33%", h: 18 },
  { left: "55%", h: 10 },
  { left: "74%", h: 16 },
  { left: "90%", h: 11 },
];

function Tier({ width, height, seed, sprinkles }: { width: number; height: number; seed: number; sprinkles: number }) {
  const spr = useMemo(() => makeSprinkles(seed, sprinkles), [seed, sprinkles]);
  return (
    <div className="relative" style={{ width }}>
      <div className="frosting" style={{ height: 18, margin: "0 -6px" }}>
        {DRIPS.map((d, i) => (
          <span key={i} className="drip" style={{ left: d.left, width: 12, height: d.h }} />
        ))}
      </div>
      <div className="tier relative" style={{ height, margin: "0 -2px" }}>
        {spr.map((s2, i) => (
          <span
            key={i}
            className="sprinkle"
            style={{ left: s2.left, top: s2.top, transform: `rotate(${s2.rot}deg)`, background: s2.color }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Cake({ onDone }: { onDone: () => void }) {
  const [blown, setBlown] = useState([false, false, false]);
  const [smoke, setSmoke] = useState<Record<number, boolean>>({});
  const [allOut, setAllOut] = useState(false);
  const blownCount = blown.filter(Boolean).length;

  const candles = [
    { left: "16%", h: 40 },
    { left: "calc(50% - 5px)", h: 52 },
    { left: "calc(84% - 10px)", h: 40 },
  ];

  const blowOut = (i: number) => {
    if (blown[i]) return;
    puff();
    vibrate(18);
    const next = [...blown];
    next[i] = true;
    setBlown(next);
    setSmoke((s) => ({ ...s, [i]: true }));
    setTimeout(() => setSmoke((s) => ({ ...s, [i]: false })), 1300);
    if (next.every(Boolean)) {
      setTimeout(() => {
        setAllOut(true);
        chime();
        vibrate([30, 60, 40]);
        fountainOfHearts();
        setTimeout(burstOfHearts, 350);
      }, 450);
    }
  };

  return (
    <motion.div
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-6 text-center"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
      transition={{ duration: 0.6, ease }}
    >
      {/* dim the "room" when candles go out */}
      <motion.div
        className="pointer-events-none fixed inset-0 bg-black"
        initial={false}
        animate={{ opacity: allOut ? 0.32 : 0 }}
        transition={{ duration: 1.4 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.8, ease }}
        className="font-script script-glow text-6xl text-gold"
      >
        make a wish
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mt-4 max-w-[18rem] font-serif text-lg italic leading-snug text-cream/90"
      >
        close your eyes, think of the thing you want most…
      </motion.p>

      <AnimatePresence mode="wait">
        {allOut ? (
          <motion.p
            key="sealed"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-3 flex items-center gap-2 font-serif text-lg italic text-rose-400"
          >
            <Sparkles className="h-4 w-4" />
            done — I felt it. straight into my heart.
            <Sparkles className="h-4 w-4" />
          </motion.p>
        ) : (
          <motion.p
            key="hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ delay: 1, duration: 0.7 }}
            className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-blush"
          >
            now blow out the candles — tap the flames
          </motion.p>
        )}
      </AnimatePresence>

      {/* ---------- the cake ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.5, duration: 1, ease }}
        className="relative mt-7 flex flex-col items-center"
      >
        {/* candles */}
        <div className="relative z-20 mb-[-14px] flex w-40 justify-between">
          {candles.map((c, i) => (
            <button
              key={i}
              aria-label={blown[i] ? "candle out" : "blow out candle"}
              onClick={() => blowOut(i)}
              className="relative flex flex-col items-center outline-none"
              style={{ height: c.h + 30 }}
            >
              <div className="relative flex h-9 w-5 items-end justify-center">
                <AnimatePresence mode="wait">
                  {!blown[i] ? (
                    <motion.div
                      key="flame"
                      className="relative"
                      initial={{ opacity: 0, scale: 0.4 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.25, y: 4, transition: { duration: 0.18 } }}
                      transition={{ delay: 1.4 + i * 0.25, type: "spring", stiffness: 260, damping: 16 }}
                    >
                      <span className="votive-glow -left-[47px] -top-[47px]" />
                      <div className="flame">
                        <span className="flame-core" />
                      </div>
                    </motion.div>
                  ) : smoke[i] ? (
                    <motion.div
                      key="smoke"
                      initial={{ opacity: 0.55, scale: 0.35, y: 6, x: 0 }}
                      animate={{ opacity: 0, scale: 1.5, y: -30, x: 8 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.15, ease: "easeOut" }}
                      className="h-4 w-4 rounded-full bg-blush/50"
                      style={{ filter: "blur(4px)" }}
                    />
                  ) : null}
                </AnimatePresence>
              </div>
              <span className="candle-wick" />
              <span className="candle-stick" style={{ height: c.h }} />
            </button>
          ))}
        </div>

        {/* tiers */}
        <Tier width={158} height={46} seed={11} sprinkles={9} />
        <div className="-mt-1.5">
          <Tier width={206} height={52} seed={23} sprinkles={13} />
        </div>
        <div className="-mt-1.5">
          <Tier width={260} height={58} seed={37} sprinkles={17} />
        </div>

        {/* cherries */}
        <div className="cherry relative z-10 -mt-2.5 h-4 w-4 rounded-full" style={{ left: -56, top: -4 }} />
        <div className="cherry relative z-10 -mt-4 h-4 w-4 rounded-full" style={{ left: 60, top: -5 }} />

        {/* plate */}
        <div className="cake-plate -mt-1 h-5 w-72 rounded-full" />
        <div className="mt-1 h-3 w-44 rounded-full bg-black/50 blur-md" />
      </motion.div>

      {/* ---------- counter / next ---------- */}
      <div className="relative z-10 mt-6 flex h-20 flex-col items-center justify-start">
        <AnimatePresence mode="wait">
          {allOut ? (
            <motion.button
              key="next"
              className="btn-love"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.9, type: "spring", stiffness: 220, damping: 18 }}
              whileTap={{ scale: 0.93 }}
              onClick={onDone}
            >
              <ScrollText className="h-4 w-4" />
              open your letter
            </motion.button>
          ) : (
            <motion.div
              key={`count-${blownCount}`}
              initial={{ opacity: 0, y: 14, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease }}
              className="flex items-center gap-2 rounded-full border border-blush/25 bg-blush/5 px-5 py-2.5 backdrop-blur"
            >
              <Flame className={`h-4 w-4 ${blownCount < 3 ? "text-gold" : "text-blush/40"}`} />
              <span className="font-serif text-base italic text-blush">
                {3 - blownCount} {blownCount === 2 ? "candle" : "candles"} to go
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
