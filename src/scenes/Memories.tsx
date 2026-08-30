import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Heart, PartyPopper, Sparkles } from "lucide-react";
import { CONFIG } from "../config";
import { pop, sparkle, chime, vibrate } from "../lib/sound";
import { burstOfHearts } from "../lib/hearts-confetti";

const ease = [0.22, 1, 0.36, 1] as const;
const TILTS = [-2.4, 2.2, -1.6, 2.8, -2.2, 1.8];

export default function Memories({ onDone }: { onDone: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const reachedEnd = useRef(false);

  const cardEnter = (i: number) => {
    vibrate(8);
    if (i === CONFIG.memories.length - 1 && !reachedEnd.current) {
      reachedEnd.current = true;
      sparkle();
    } else if (i !== CONFIG.memories.length - 1) {
      pop();
    }
  };

  const finish = () => {
    chime();
    vibrate([25, 50, 35]);
    burstOfHearts();
    setTimeout(onDone, 450);
  };

  return (
    <motion.div
      className="relative z-10 flex h-dvh w-full flex-col overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
      transition={{ duration: 0.6, ease }}
    >
      {/* soft scroll-feathering at top & bottom */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-ink via-ink/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-ink via-ink/70 to-transparent" />

      <div
        className="memory-scroll flex-1 snap-y snap-mandatory overflow-y-auto px-8 pb-44 pt-10"
        style={{ scrollbarWidth: "none" }}
        onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 60)}
      >
        {/* ---------- header ---------- */}
        <header className="flex snap-start flex-col items-center pb-16 pt-8 text-center">
          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 12 }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gold/10"
          >
            <Sparkles className="h-5 w-5 text-gold" />
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8, ease }}
            className="mt-5 font-script script-glow text-6xl text-blush"
          >
            our little universe
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: 0.65, duration: 0.8 }}
            className="mt-4 max-w-[18rem] font-serif text-lg italic leading-snug text-cream/90"
          >
            every picture is a heartbeat I replay when you're not watching
          </motion.p>

          <motion.div
            animate={{ opacity: scrolled ? 0 : 1, y: scrolled ? 8 : 0 }}
            transition={{ duration: 0.4 }}
            className="mt-7 flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-blush/70"
          >
            scroll slowly — this story deserves time
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </motion.div>
        </header>

        {/* ---------- photo stack ---------- */}
        {CONFIG.memories.map((m, i) => {
          const tilt = TILTS[i % TILTS.length];
          return (
            <motion.figure
              key={i}
              className="relative mx-auto mb-20 w-full max-w-[19rem] snap-center"
              initial={{ opacity: 0, y: 80, scale: 0.86, rotate: tilt * 3.2 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotate: tilt }}
              viewport={{ amount: 0.45 }}
              transition={{ type: "spring", stiffness: 110, damping: 16, mass: 0.9 }}
              onViewportEnter={() => cardEnter(i)}
            >
              <motion.div className="polaroid" whileTap={{ scale: 1.03, rotate: 0 }}>
                <span className="tape" />
                <img
                  src={m.src}
                  alt={m.caption}
                  loading="lazy"
                  draggable={false}
                  className="aspect-[4/5] w-full rounded-lg object-cover"
                />
                <figcaption className="pt-3.5 text-center">
                  <p className="font-script text-[1.65rem] leading-tight text-[#5b2b3f]">
                    {m.caption}
                  </p>
                  <p className="mt-1.5 flex items-center justify-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.26em] text-[#5b2b3f]/45">
                    <Heart className="h-2.5 w-2.5 fill-[#e75480]/60 text-[#e75480]/60" />
                    {m.label}
                  </p>
                </figcaption>
              </motion.div>

              {/* film-strip index */}
              <span className="absolute -right-2 -top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-rose-600 font-serif text-sm italic text-cream shadow-lg shadow-rose-500/40">
                {i + 1}
              </span>
            </motion.figure>
          );
        })}

        {/* ---------- footer ---------- */}
        <footer className="flex snap-start flex-col items-center pb-6 pt-2 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.6 }}
            transition={{ duration: 0.7, ease }}
            className="flex flex-col items-center"
          >
            <p className="font-script script-glow text-5xl text-gold">to be continued…</p>
            <p className="mt-3 max-w-[16rem] font-serif text-base italic text-cream/80">
              and this is only the first chapter of us
            </p>

            <motion.button
              className="btn-love mt-8"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.8 }}
              transition={{ delay: 0.35, type: "spring", stiffness: 200, damping: 16 }}
              whileTap={{ scale: 0.93 }}
              onClick={finish}
            >
              <PartyPopper className="h-4 w-4" />
              back to today's celebration
            </motion.button>
          </motion.div>
        </footer>
      </div>
    </motion.div>
  );
}
