import { motion } from "framer-motion";
import { Heart, MailOpen, Sparkles } from "lucide-react";
import { CONFIG } from "../config";
import { chime, pop, vibrate } from "../lib/sound";
import { burstOfHearts } from "../lib/hearts-confetti";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Intro({ onOpen }: { onOpen: () => void }) {
  const handleOpen = () => {
    pop();
    chime();
    vibrate([20, 40, 30]);
    burstOfHearts();
    setTimeout(onOpen, 700);
  };

  return (
    <motion.div
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: "blur(8px)" }}
      transition={{ duration: 0.6, ease }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 0.2, duration: 0.9, ease }}
        className="relative mb-7"
      >
        <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-rose-400/20 blur-3xl" />
        <div className="relative overflow-hidden rounded-full border border-rose-200/50 bg-rose-100/10 p-2 shadow-[0_0_35px_rgba(255,107,157,0.25)] backdrop-blur-sm">
          <img
            src={CONFIG.coverImage}
            alt={CONFIG.coverImageAlt}
            className="h-40 w-40 rounded-full object-cover ring-2 ring-white/25"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.9, ease }}
        className="font-script script-glow text-5xl text-blush"
      >
        psst… hey, you
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.9, ease }}
        className="mt-6 max-w-xs font-serif text-[2rem] leading-tight text-cream"
      >
        I made something
        <br />
        <span className="shimmer-text font-semibold italic">just for you</span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.75 }}
        transition={{ delay: 1.25, duration: 0.8 }}
        className="mt-5 max-w-[16rem] text-[0.72rem] font-medium uppercase tracking-[0.28em] text-blush/80"
      >
        a tiny gift that lives in your phone
      </motion.p>

      {/* glowing heart trigger */}
      <motion.button
        onClick={handleOpen}
        aria-label="Open your gift"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.6, duration: 0.7, ease }}
        whileTap={{ scale: 0.9 }}
        className="relative mt-11 flex h-24 w-24 items-center justify-center"
      >
        {/* pulse rings */}
        <motion.span
          className="absolute inset-0 rounded-full border border-rose-400/60"
          animate={{ scale: [1, 1.7], opacity: [0.7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
        />
        <motion.span
          className="absolute inset-0 rounded-full border border-gold/50"
          animate={{ scale: [1, 1.7], opacity: [0.6, 0] }}
          transition={{ duration: 1.8, delay: 0.6, repeat: Infinity, ease: "easeOut" }}
        />
        <motion.span
          className="absolute inset-2 rounded-full bg-gradient-to-br from-rose-500 via-rose-400 to-gold"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ boxShadow: "0 0 40px rgba(255,107,157,0.6), 0 0 90px rgba(255,107,157,0.3)" }}
        />
        <Heart className="relative z-10 h-10 w-10 fill-white/95 text-white/95 drop-shadow-lg" strokeWidth={1.6} />
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ delay: 2.1, duration: 0.8 }}
        className="mt-7 flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-cream/70"
      >
        <MailOpen className="h-3.5 w-3.5" />
        tap the heart to begin
      </motion.div>

      <motion.div
        className="absolute top-[12%] left-[10%] text-gold/70"
        animate={{ y: [0, -12, 0], rotate: [0, 18, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles className="h-5 w-5" />
      </motion.div>
      <motion.div
        className="absolute bottom-[16%] right-[12%] text-rose-400/70"
        animate={{ y: [0, 10, 0], rotate: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Sparkles className="h-6 w-6" />
      </motion.div>
    </motion.div>
  );
}
