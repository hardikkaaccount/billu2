import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";

const REASONS = [
  "You are attractive and beautiful, inside and out",
  "You are caring, strong, and positive even under pressure",
  "You are very extroverted and full of energy",
  "You understood me when I asked you to call me Hardik",
  "You never showed your gussa to me, even with your short temper",
  "You became a major part of my life without me even realizing it",
  "You talked with me for hours every single day",
  "You are someone I deeply admire",
  "You are genuinely special",
  "You understood me when I was struggling",
  "You tried to comfort me during hard times",
  "You came back into my life when I thought it was over",
  "You gave me hope and positivity",
  "You gave me a reason to smile",
  "You made May 10, 2026 one of the best days of my life",
  "You became one of my closest friends",
  "You are someone truly special to me",
  "You are Billo Raani, Meenki, Gunnu, Priyal, Bandri - all of them",
  "You make me feel appreciated every single day",
  "The way you exist, exactly as you are",
  "You are an amazing friend, and I'm grateful for you",
];

export function Reasons({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const listRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("opacity-100", "translate-y-0");
            e.target.classList.remove("opacity-0", "translate-y-4");
          }
        });
      },
      { threshold: 0.2 },
    );
    listRef.current?.querySelectorAll("[data-reason]").forEach((el) => io.observe(el));
    setVisibleCount(REASONS.length);
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative min-h-dvh w-full px-5 pt-6 pb-32">
      <button onClick={onBack} className="absolute top-5 left-5 z-20 glass-strong rounded-full w-11 h-11 flex items-center justify-center active:scale-95 transition" aria-label="Back">
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="text-center mt-2 mb-6 animate-fade-zoom-in">
        <p className="font-script text-3xl text-foreground">{REASONS.length} reasons</p>
        <h2 className="font-serif text-2xl mt-1"
          style={{ background: "linear-gradient(135deg, oklch(0.6 0.2 10), oklch(0.55 0.18 330))", WebkitBackgroundClip: "text", color: "transparent" }}>
          why you're special
        </h2>
        <p className="text-xs text-muted-foreground mt-2">scroll slowly, take it in 💗</p>
      </div>

      <div ref={listRef} className="max-w-sm mx-auto space-y-3">
        {REASONS.map((r, i) => (
          <div
            key={i}
            data-reason
            className="opacity-0 translate-y-4 transition-all duration-700 ease-out glass-strong rounded-2xl px-5 py-4 flex items-start gap-3"
            style={{ transform: `rotate(${i % 2 === 0 ? -0.6 : 0.6}deg)`, transitionDelay: `${(i % 6) * 60}ms` }}
          >
            <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium text-primary-foreground"
              style={{ background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))" }}>
              {i + 1}
            </div>
            <p className="font-serif text-[15px] leading-relaxed text-foreground/90 flex-1">{r}</p>
            <Heart className="w-4 h-4 mt-1 shrink-0" fill="oklch(0.78 0.16 10 / 0.7)" stroke="none" />
          </div>
        ))}

        <p className="font-script text-xl text-center pt-4 text-foreground/70">…and a million more, gunnu ♡</p>
      </div>

      <div className="fixed left-0 right-0 bottom-5 z-20 px-5">
        <button
          onClick={onNext}
          className="mx-auto max-w-sm w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-primary-foreground active:scale-[0.98] transition"
          style={{ background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))", boxShadow: "0 14px 40px -10px oklch(0.6 0.2 350 / 0.5)" }}
        >
          Continue <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
