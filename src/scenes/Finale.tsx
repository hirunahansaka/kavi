import { useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Infinity as InfinityIcon, RotateCcw, Sparkles } from "lucide-react";
import { CONFIG } from "../config";
import { fountainOfHearts, heartRain } from "../lib/hearts-confetti";

const ease = [0.22, 1, 0.36, 1] as const;

const chips = [
  { icon: Heart, label: "in every lifetime, I'd find you" },
  { icon: Sparkles, label: "my wish already came true" },
  { icon: InfinityIcon, label: "you & me — no end" },
];

export default function Finale({ onReplay }: { onReplay: () => void }) {
  useEffect(() => {
    const stop = heartRain();
    fountainOfHearts();
    const iv = window.setInterval(fountainOfHearts, 9000);
    return () => {
      stop();
      window.clearInterval(iv);
    };
  }, []);

  return (
    <motion.div
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center px-6 text-center"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
      transition={{ duration: 0.8, ease }}
    >
      {/* central aura */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(255,107,157,0.22) 0%, rgba(231,84,128,0.08) 45%, transparent 70%)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ delay: 0.3, duration: 1, ease }}
        className="font-script script-glow text-[4.2rem] leading-[0.95] text-gold sm:text-[4.8rem]"
      >
        Happy
        <br />
        Birthday
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.9, ease }}
        className="mt-5 font-serif text-4xl font-semibold italic"
      >
        <span className="shimmer-text">{CONFIG.her}</span>
      </motion.div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.2, duration: 0.8, ease }}
        className="mt-5 h-px w-40 bg-gradient-to-r from-transparent via-rose-400/70 to-transparent"
      />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ delay: 1.4, duration: 0.9 }}
        className="mt-5 max-w-[17rem] font-serif text-lg italic leading-relaxed text-cream/90"
      >
        another 365 days of you — and somehow you keep getting lovelier.
      </motion.p>

      <div className="mt-8 flex flex-col items-center gap-2.5">
        {chips.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 ? 24 : -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.7 + i * 0.22, duration: 0.6, ease }}
            className="flex items-center gap-2.5 rounded-full border border-blush/20 bg-plum-800/40 px-4 py-2 backdrop-blur"
          >
            <c.icon className="h-3.5 w-3.5 text-rose-400" />
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-blush/90">
              {c.label}
            </span>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 0.8 }}
        className="mt-10 flex flex-col items-center gap-4"
      >
        <motion.div
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
        >
          <Heart className="h-8 w-8 fill-rose-500 text-rose-500 drop-shadow-[0_0_16px_rgba(255,107,157,0.8)]" />
        </motion.div>

        <button className="btn-ghost" onClick={onReplay}>
          <RotateCcw className="h-3.5 w-3.5" />
          relive it all
        </button>

        <p className="text-[0.6rem] font-medium uppercase tracking-[0.3em] text-cream/40">
          made with an unreasonable amount of love
        </p>
      </motion.div>
    </motion.div>
  );
}
