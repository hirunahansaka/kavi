import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Images, MailOpen } from "lucide-react";
import { CONFIG } from "../config";
import { chime, sparkle, vibrate } from "../lib/sound";
import { burstOfHearts } from "../lib/hearts-confetti";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Letter({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"sealed" | "reading">("sealed");

  const open = () => {
    if (phase !== "sealed") return;
    sparkle();
    vibrate(20);
    // let the flap pop, then swap to the reading card
    setTimeout(() => {
      setPhase("reading");
      chime();
      setTimeout(burstOfHearts, 200);
    }, 850);
  };

  return (
    <motion.div
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 text-center"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
      transition={{ duration: 0.6, ease }}
    >
      <AnimatePresence mode="wait">
        {phase === "sealed" ? (
          <motion.div
            key="envelope"
            className="flex flex-col items-center"
            exit={{ opacity: 0, y: 80, scale: 0.85, rotate: 4, transition: { duration: 0.55, ease } }}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease }}
              className="font-script script-glow text-5xl text-blush"
            >
              a letter for you
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ delay: 0.55, duration: 0.8 }}
              className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-cream/70"
            >
              sealed with a kiss — tap to open
            </motion.p>

            <motion.button
              onClick={open}
              aria-label="Open the letter"
              className="relative mt-12 outline-none"
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ delay: 0.7, duration: 0.8, ease }}
              style={{ perspective: 900 }}
            >
              {/* floating idle */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-[210px] w-[300px]"
              >
                {/* envelope body */}
                <div className="envelope-back absolute inset-0 overflow-hidden rounded-xl">
                  {/* letter peeking inside */}
                  <motion.div
                    className="absolute left-1/2 top-3 h-40 w-[260px] -translate-x-1/2 rounded-lg bg-cream"
                    initial={{ y: 26 }}
                    whileTap={{ y: -30 }}
                  />
                </div>
                <div className="envelope-front rounded-xl" />
                {/* flap */}
                <motion.div
                  className="envelope-flap rounded-t-xl"
                  initial={{ rotateX: 0 }}
                  whileTap={{ rotateX: -160 }}
                  transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
                  style={{ transformPerspective: 900 }}
                />
                {/* wax seal */}
                <motion.div
                  className="wax-seal absolute left-1/2 top-[46%] z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                >
                  <Heart className="h-6 w-6 fill-[#5b0f2e] text-[#5b0f2e]" />
                </motion.div>
              </motion.div>
            </motion.button>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 1.2 }}
              className="mt-10 flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-blush/80"
            >
              <MailOpen className="h-3.5 w-3.5" />
              it's real — written just for you
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="paper"
            className="flex w-full max-w-sm flex-col items-center"
            initial={{ opacity: 0, y: 70, scale: 0.85, rotate: -3 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: -1 }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="paper w-full rounded-2xl px-7 py-8 text-left">
              <div className="mb-1 flex items-center justify-between">
                <span className="font-script text-3xl text-[#e75480]">For you, {CONFIG.her}</span>
                <Heart className="h-4 w-4 fill-[#e75480]/70 text-[#e75480]/70" />
              </div>
              <div className="mb-5 h-px w-full bg-gradient-to-r from-[#e75480]/50 via-[#f7d794]/60 to-transparent" />

              <div className="max-h-[46vh] space-y-4 overflow-y-auto pr-1" style={{ scrollbarWidth: "none" }}>
                {CONFIG.letter.map((line, i) => (
                  <motion.p
                    key={i}
                    className="paper-line text-[1.05rem] leading-relaxed"
                    initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ delay: 0.5 + i * 0.55, duration: 0.7, ease }}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + CONFIG.letter.length * 0.55 + 0.3 }}
                className="mt-6 text-right"
              >
                <p className="font-script text-3xl text-[#e75480]">{CONFIG.signature}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#5b2b3f]/70">
                  — {CONFIG.from}
                </p>
              </motion.div>
            </div>

            <motion.button
              className="btn-love mt-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + CONFIG.letter.length * 0.55 + 0.7, ease }}
              whileTap={{ scale: 0.93 }}
              onClick={onDone}
            >
              <Images className="h-4 w-4" />
              walk down memory lane
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
