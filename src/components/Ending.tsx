import { useMemo } from "react";
import { Heart } from "lucide-react";

export function Ending({ onRestart }: { onRestart: () => void }) {
  const hearts = useMemo(
    () => Array.from({ length: 14 }, (_, i) => ({
      id: i, left: Math.random() * 100, size: 12 + Math.random() * 16,
      delay: Math.random() * 8, duration: 10 + Math.random() * 8,
    })), [],
  );

  return (
    <div className="relative min-h-dvh w-full overflow-hidden animated-gradient flex flex-col items-center justify-center px-6 text-center">
      {/* glow orbs */}
      <div className="absolute top-10 -left-20 w-72 h-72 rounded-full blur-3xl opacity-60" style={{ background: "oklch(0.85 0.12 340)" }} />
      <div className="absolute bottom-10 -right-16 w-80 h-80 rounded-full blur-3xl opacity-60" style={{ background: "oklch(0.88 0.08 310)" }} />

      {/* floating hearts */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {hearts.map((h) => (
          <Heart key={h.id}
            className="absolute"
            fill="oklch(0.78 0.16 10 / 0.5)"
            stroke="none"
            style={{
              left: `${h.left}%`,
              bottom: -20,
              width: h.size, height: h.size,
              animation: `heart-float ${h.duration}s ease-in ${h.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-sm animate-fade-zoom-in">
        <p className="font-script text-2xl text-foreground/80">Hope apko yeh sab pasand ayya ho</p>

        <h1 className="mt-6 font-serif text-3xl leading-tight text-balance"
          style={{ background: "linear-gradient(135deg, oklch(0.55 0.22 10), oklch(0.5 0.18 330))", WebkitBackgroundClip: "text", color: "transparent" }}>
          Meri pyaari billo raani
        </h1>

        <p className="mt-5 text-[15px] leading-relaxed text-foreground/85 font-serif text-balance">
          Happiest birthday to you again. Hope apke life mai kabhi koi problems na ayye, stay happy always.
          Wishing you all the happiness in the world ♡
        </p>

        <button
          onClick={onRestart}
          className="mt-10 px-7 py-3.5 rounded-full text-primary-foreground active:scale-95 transition"
          style={{
            background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))",
            boxShadow: "0 14px 40px -10px oklch(0.6 0.2 350 / 0.5)",
          }}
        >
          Read Again 💖
        </button>
      </div>
    </div>
  );
}
