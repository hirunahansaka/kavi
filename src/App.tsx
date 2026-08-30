import { useCallback, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import HeartField from "./components/HeartField";
import Intro from "./scenes/Intro";
import Cake from "./scenes/Cake";
import Letter from "./scenes/Letter";
import Memories from "./scenes/Memories";
import Finale from "./scenes/Finale";
import { ensureAudio, pop } from "./lib/sound";
import { cn } from "./utils/cn";

const TOTAL_STAGES = 5;

type TapBurstType = {
  id: number;
  x: number;
  y: number;
  dx: number[];
  rot: number[];
  sizes: number[];
};

function TapBurst({ burst }: { burst: TapBurstType }) {
  return (
    <div className="pointer-events-none fixed z-50" style={{ left: burst.x, top: burst.y }}>
      {burst.dx.map((_, i) => (
        <motion.span
          key={i}
          className="absolute text-rose-400"
          initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
          animate={{
            x: burst.dx[i],
            y: -46 - i * 14,
            scale: 1,
            opacity: 0,
            rotate: burst.rot[i],
          }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Heart
            className="fill-rose-500/90"
            style={{ width: burst.sizes[i], height: burst.sizes[i], filter: "drop-shadow(0 0 6px rgba(255,107,157,0.7))" }}
          />
        </motion.span>
      ))}
    </div>
  );
}

export default function App() {
  const [stage, setStage] = useState(0);
  const [bursts, setBursts] = useState<TapBurstType[]>([]);
  const idRef = useRef(0);

  const next = useCallback(() => {
    pop();
    setStage((s) => Math.min(s + 1, TOTAL_STAGES - 1));
  }, []);

  const replay = useCallback(() => {
    pop();
    setStage(0);
  }, []);

  const handlePointer = (e: ReactPointerEvent<HTMLDivElement>) => {
    ensureAudio();
    const id = ++idRef.current;
    const burst: TapBurstType = {
      id,
      x: e.clientX,
      y: e.clientY,
      dx: [-(14 + Math.random() * 10), Math.random() * 8 - 4, 14 + Math.random() * 10],
      rot: [-25 + Math.random() * 20, Math.random() * 20 - 10, 10 + Math.random() * 20],
      sizes: [9, 12, 10].map((s) => s + Math.random() * 4),
    };
    setBursts((b) => (b.length > 18 ? [...b.slice(-18), burst] : [...b, burst]));
    window.setTimeout(() => setBursts((b) => b.filter((p) => p.id !== id)), 1000);
  };

  return (
    <div
      className="grain relative h-dvh w-full overflow-hidden"
      onPointerDown={handlePointer}
    >
      {/* ambient background */}
      <HeartField />
      {/* vignette */}
      <div className="pointer-events-none fixed inset-0 z-[5] bg-[radial-gradient(120%_100%_at_50%_50%,transparent_55%,rgba(10,3,8,0.55)_100%)]" />

      {/* tap heart bursts */}
      {bursts.map((b) => (
        <TapBurst key={b.id} burst={b} />
      ))}

      {/* progress hearts */}
      <div
        className="fixed left-1/2 z-40 flex -translate-x-1/2 items-center gap-3"
        style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 16px)" }}
      >
        {Array.from({ length: TOTAL_STAGES }, (_, i) => (
          <motion.span
            key={i}
            animate={{ scale: stage === i ? 1.35 : 1 }}
            transition={{ type: "spring", stiffness: 350, damping: 18 }}
          >
            <Heart
              className={cn(
                "h-3 w-3 transition-colors duration-500",
                stage > i
                  ? "fill-gold text-gold"
                  : stage === i
                    ? "fill-rose-500 text-rose-500 drop-shadow-[0_0_8px_rgba(255,107,157,0.9)]"
                    : "fill-transparent text-cream/25"
              )}
            />
          </motion.span>
        ))}
      </div>

      {/* scenes */}
      <AnimatePresence mode="wait">
        {stage === 0 && <Intro key="intro" onOpen={next} />}
        {stage === 1 && <Cake key="cake" onDone={next} />}
        {stage === 2 && <Letter key="letter" onDone={next} />}
        {stage === 3 && <Memories key="memories" onDone={next} />}
        {stage === 4 && <Finale key="finale" onReplay={replay} />}
      </AnimatePresence>
    </div>
  );
}
