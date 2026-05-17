import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles, Star } from "lucide-react";

// Import card images
import card1 from "../assets/card/1.jpg";
import card2 from "../assets/card/2.jpeg";
import card3 from "../assets/card/3.jpg";
import card4 from "../assets/card/4.jpg";
import card5 from "../assets/card/5.jpg";
import card6 from "../assets/card/6.jpg";
import card7 from "../assets/card/7.jpg";
import card8 from "../assets/card/8.jpg";
import card9 from "../assets/card/9.jpg";
import card10 from "../assets/card/10.jpg";
import card11 from "../assets/card/11.jpg";

const CARDS = [
  "Hey! Miss Gungun",
  "Apka Panda this side",
  "Thoooooooooo",
  "Meri pyaari gunnu",
  "Meri badmash gunnu",
  "Meri Gusse walli gunnu",
  "Meri cutie gunnu",
  "Meri billi jaise chashme wali gunnu",
  "Sabse pyaaari merii gunnu!",
  "Rani saiba ko meri taraf se bahuuut saara",
  "Happy Birthday",
];

// Local card images
const IMAGES = [
  card1,
  card2,
  card3,
  card4,
  card5,
  card6,
  card7,
  card8,
  card9,
  card10,
  card11,
];

const ROTS = [-3, 2, -2, 3, -4, 2, -3, 4, -2, 3, 0];

export function StoryCards({ onFinish }: { onFinish: () => void }) {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState<"r" | "l">("r");
  const total = CARDS.length;
  const touchStart = useRef<number | null>(null);

  const go = (next: number) => {
    if (next < 0) return;
    if (next >= total) { onFinish(); return; }
    setDir(next > idx ? "r" : "l");
    setIdx(next);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(idx + 1);
      if (e.key === "ArrowLeft") go(idx - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onTouchStart = (e: React.TouchEvent) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? idx + 1 : idx - 1);
    touchStart.current = null;
  };

  const text = CARDS[idx];
  const isFinal = idx === total - 1;

  return (
    <div className="relative min-h-dvh w-full px-5 pt-6 pb-28 flex flex-col" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {/* progress */}
      <div className="relative z-10 flex items-center gap-3">
        <div className="flex-1 h-1.5 rounded-full bg-white/50 overflow-hidden">
          <div className="h-full rounded-full transition-all duration-500"
            style={{ width: `${((idx + 1) / total) * 100}%`, background: "linear-gradient(90deg, oklch(0.78 0.14 10), oklch(0.75 0.12 320))" }} />
        </div>
        <span className="text-xs font-medium text-muted-foreground tabular-nums">{idx + 1}/{total}</span>
      </div>

      {/* card */}
      <div className="relative flex-1 flex items-center justify-center mt-6">
        <div key={idx} className={`relative w-full max-w-sm ${dir === "r" ? "animate-slide-r" : "animate-slide-l"}`}>
          {/* sparkles around */}
          <Sparkles className="absolute -top-4 -left-2 w-5 h-5 text-rose/70 animate-float" style={{ color: "var(--rose)", ["--rot" as any]: "-10deg" }} />
          <Star className="absolute top-6 -right-3 w-4 h-4 animate-float" style={{ color: "oklch(0.85 0.12 60)", ["--rot" as any]: "15deg", animationDelay: "1s" }} />
          <Sparkles className="absolute bottom-20 -left-4 w-4 h-4 animate-float" style={{ color: "var(--lavender)", ["--rot" as any]: "8deg", animationDelay: "2s" }} />

          {/* polaroid */}
          <div
            className="relative glass-strong rounded-[2rem] p-5 pt-6"
            style={{ transform: `rotate(${ROTS[idx]}deg)`, transition: "transform 0.5s" }}
          >
            {/* tape */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 rounded-sm rotate-[-2deg]"
              style={{ background: "oklch(0.95 0.04 50 / 0.7)", boxShadow: "0 2px 6px oklch(0.7 0.05 30 / 0.15)" }} />

            {/* image overhanging */}
            <div className="relative -mt-10 -mx-2 mb-4">
              <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-white p-2 shadow-xl mx-auto max-w-[88%]"
                style={{ transform: `rotate(${-ROTS[idx] * 0.6}deg)` }}>
                <img
                  src={IMAGES[idx]}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover rounded-[1.1rem]"
                />
                {/* soft pink overlay */}
                <div className="absolute inset-2 rounded-[1.1rem] pointer-events-none"
                  style={{ background: "linear-gradient(180deg, transparent 60%, oklch(0.9 0.08 340 / 0.25))" }} />
              </div>
              {/* floating sticker */}
              <div className="absolute -bottom-3 -right-1 w-12 h-12 rounded-full glass flex items-center justify-center text-lg animate-float"
                style={{ ["--rot" as any]: "10deg" }}>
                {["👋","✨","💭","🌸","😼","🔥","🧸","🐱","💝","👑","🎂"][idx]}
              </div>
            </div>

            {/* text */}
            <div className="text-center pb-2 px-2">
              {isFinal ? (
                <h2 className="font-serif text-4xl leading-tight text-balance"
                  style={{ background: "linear-gradient(135deg, oklch(0.6 0.2 10), oklch(0.55 0.18 330))", WebkitBackgroundClip: "text", color: "transparent" }}>
                  {text}
                </h2>
              ) : (
                <p className="font-serif text-2xl leading-snug text-foreground text-balance">{text}</p>
              )}
              <div className="mt-2 h-px w-12 mx-auto" style={{ background: "linear-gradient(90deg, transparent, oklch(0.75 0.12 340), transparent)" }} />
              <p className="mt-2 font-script text-base text-muted-foreground">{idx + 1} of {total}</p>
            </div>
          </div>
        </div>
      </div>

      {/* nav */}
      <div className="fixed left-0 right-0 bottom-5 z-20 px-5">
        <div className="mx-auto max-w-sm flex items-center justify-between gap-3 glass-strong rounded-full p-2">
          <button
            onClick={() => go(idx - 1)}
            disabled={idx === 0}
            className="w-12 h-12 rounded-full flex items-center justify-center disabled:opacity-30 active:scale-95 transition"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-xs text-muted-foreground">swipe ←  →</span>
          <button
            onClick={() => go(idx + 1)}
            className="w-12 h-12 rounded-full flex items-center justify-center text-primary-foreground active:scale-95 transition"
            style={{ background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))" }}
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
