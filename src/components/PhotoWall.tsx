import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// Import memory images
import memory1 from "../assets/memory/IMG_20250608_161050_820.jpg";
import memory2 from "../assets/memory/IMG_20250608_161239_935.jpg";
import memory3 from "../assets/memory/IMG_20250911_230508.jpg";
import memory4 from "../assets/memory/IMG_20251114_180339_855.jpg";
import memory5 from "../assets/memory/IMG_20260413_134208_608.jpg";
import memory6 from "../assets/memory/Picsart_24-07-31_17-43-41-241.jpg";
import memory7 from "../assets/memory/Snapchat-1139834120.jpg";
import memory8 from "../assets/memory/Snapchat-1826922966.jpg";

const PHOTOS = [
  { src: memory1, caption: "that one evening ✨" },
  { src: memory2, caption: "your smile 🌸" },
  { src: memory3, caption: "special moment 💭" },
  { src: memory4, caption: "golden hour" },
  { src: memory5, caption: "us, always" },
  { src: memory6, caption: "lil moments 💫" },
  { src: memory7, caption: "memories forever" },
  { src: memory8, caption: "stars n you" },
];

const ROTS = [-3, 2, -2, 3, -3, 2, -2, 3];

export function PhotoWall({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="relative min-h-dvh w-full px-5 pt-6 pb-28">
      <button onClick={onBack} className="absolute top-5 left-5 z-20 glass-strong rounded-full w-11 h-11 flex items-center justify-center active:scale-95 transition" aria-label="Back">
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="text-center mt-2 mb-5 animate-fade-zoom-in">
        <p className="font-script text-3xl text-foreground">our little gallery</p>
        <p className="text-sm text-muted-foreground mt-1">tap any polaroid to peek 💫</p>
      </div>

      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
        {PHOTOS.map((p, i) => (
          <button
            key={i}
            onClick={() => setOpen(i)}
            className="glass-strong rounded-xl p-2 pb-6 active:scale-95 transition animate-fade-zoom-in"
            style={{ transform: `rotate(${ROTS[i]}deg)`, animationDelay: `${i * 60}ms` }}
          >
            <div className="aspect-square overflow-hidden rounded-lg bg-white">
              <img src={p.src} alt={p.caption} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <p className="mt-2 font-script text-base text-foreground/80 text-center truncate">{p.caption}</p>
          </button>
        ))}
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

      {open !== null && (
        <div
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md animate-fade-zoom-in"
        >
          <button
            onClick={() => setOpen(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full glass-strong flex items-center justify-center"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="glass-strong rounded-2xl p-3 pb-5 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
            <img src={PHOTOS[open].src} alt={PHOTOS[open].caption} className="w-full rounded-xl" />
            <p className="font-script text-2xl text-center mt-3 text-foreground">{PHOTOS[open].caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
