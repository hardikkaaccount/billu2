import { useEffect, useRef, useState } from "react";
import { ChevronRight, Gift, Lock } from "lucide-react";

// Import gift images
import amazonGift from "../assets/amazon.jpeg";
import memory1 from "../assets/memory/IMG_20250608_161050_820.jpg";
import memory2 from "../assets/memory/IMG_20250608_161239_935.jpg";
import memory3 from "../assets/memory/IMG_20250911_230508.jpg";
import memory4 from "../assets/memory/IMG_20251114_180339_855.jpg";
import memory5 from "../assets/memory/IMG_20260413_134208_608.jpg";

const GIFTS = [
  // { title: "May 10, 2026 - The day we reconnected. I promise I will celebrate this day every year 💝", img: memory1, ribbon: "oklch(0.75 0.18 10)" },
  { title: "A Wish - I give you one wish you can use whenever you want. I promise I will fulfill your wish at any cost 🌟", img: memory2, ribbon: "oklch(0.7 0.16 320)" },
  { title: "I promise to stay by your side no matter how big the problem is 🤝", img: memory3, ribbon: "oklch(0.78 0.14 50)" },
  { title: "Meri gunnu ke liye cute se dress book hogayi hai 👗✨", img: amazonGift, ribbon: "oklch(0.7 0.15 340)" },
  { title: "A tiny secret... You're amazing 💕", img: memory4, ribbon: "oklch(0.72 0.16 280)" },
  { title: "I am forever grateful for our friendship and love 💕", img: memory5, ribbon: "oklch(0.68 0.2 10)" },
];

function Scratch({ revealed, onReveal, img, ribbon, title, locked }: { revealed: boolean; onReveal: () => void; img: string; ribbon: string; title: string; locked: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (revealed || locked) return;
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    const rect = c.getBoundingClientRect();
    c.width = rect.width * devicePixelRatio;
    c.height = rect.height * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);
    const g = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    g.addColorStop(0, "#f8c5d3");
    g.addColorStop(0.5, ribbon);
    g.addColorStop(1, "#e8a8c4");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, rect.width, rect.height);
    // gift box wrap pattern
    ctx.strokeStyle = "rgba(255,255,255,0.6)";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(rect.width / 2, 0); ctx.lineTo(rect.width / 2, rect.height);
    ctx.moveTo(0, rect.height / 2); ctx.lineTo(rect.width, rect.height / 2);
    ctx.stroke();
    // bow
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath();
    ctx.arc(rect.width / 2, rect.height / 2, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
  }, [revealed, locked, ribbon]);

  const at = (e: any) => {
    const c = canvasRef.current!; const r = c.getBoundingClientRect();
    const t = e.touches?.[0] ?? e;
    return { x: t.clientX - r.left, y: t.clientY - r.top };
  };
  const scratch = (e: any) => {
    if (!drawing.current || locked || revealed) return;
    const ctx = canvasRef.current!.getContext("2d")!;
    const { x, y } = at(e);
    ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2); ctx.fill();
  };
  const end = () => {
    drawing.current = false;
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext("2d")!;
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let cleared = 0;
    for (let i = 3; i < data.length; i += 32) if (data[i] === 0) cleared++;
    const p = cleared / (data.length / 32);
    setProgress(p);
    if (p > 0.45) onReveal();
  };

  return (
    <div className="relative aspect-square rounded-[1.5rem] overflow-hidden glass-strong">
      {/* prize underneath */}
      <img src={img} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent" />
      <div className="absolute inset-x-1.5 bottom-1.5 top-auto text-white flex items-end">
        <p className="font-serif text-[11px] leading-[1.3]">{title}</p>
      </div>

      {!revealed && (
        <>
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full touch-none"
            style={{ cursor: locked ? "not-allowed" : "grab" }}
            onMouseDown={(e) => { if (!locked) { drawing.current = true; scratch(e); } }}
            onMouseMove={scratch}
            onMouseUp={end}
            onMouseLeave={end}
            onTouchStart={(e) => { if (!locked) { drawing.current = true; scratch(e); } }}
            onTouchMove={scratch}
            onTouchEnd={end}
          />
          {locked && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white/95 bg-black/30 backdrop-blur-sm">
              <Lock className="w-6 h-6 mb-1" />
              <p className="text-xs">unlock the one before</p>
            </div>
          )}
          {!locked && progress < 0.05 && (
            <div className="absolute inset-x-0 bottom-2 text-center text-white/90 text-xs pointer-events-none animate-float" style={{ ["--rot" as any]: "0deg" }}>
              scratch to open ✨
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function Gifts({ onFinish, onBack }: { onFinish: () => void; onBack: () => void }) {
  const [revealed, setRevealed] = useState<boolean[]>(Array(6).fill(false));
  const reveal = (i: number) => setRevealed((r) => r.map((v, k) => (k === i ? true : v)));
  const allDone = revealed.every(Boolean);

  return (
    <div className="relative min-h-dvh w-full px-5 pt-6 pb-28">
      <div className="flex items-center gap-2 mb-6">
        <Gift className="w-5 h-5 text-primary" />
        <h2 className="font-serif text-2xl leading-tight text-balance">Meri taraf se aapke liye kuch gifts 🎁</h2>
      </div>
      <p className="text-sm text-muted-foreground mb-5">scratch each one — they unlock in order</p>

      <div className="grid grid-cols-2 gap-4">
        {GIFTS.map((g, i) => (
          <Scratch
            key={i}
            img={g.img}
            ribbon={g.ribbon}
            title={g.title}
            revealed={revealed[i]}
            locked={i > 0 && !revealed[i - 1]}
            onReveal={() => reveal(i)}
          />
        ))}
      </div>

      <div className="fixed left-0 right-0 bottom-5 px-5">
        <div className="mx-auto max-w-sm flex gap-3">
          <button onClick={onBack} className="flex-1 py-3 rounded-full glass-strong active:scale-[0.98] transition">Back</button>
          <button
            onClick={onFinish}
            disabled={!allDone}
            className="flex-1 py-3 rounded-full text-primary-foreground disabled:opacity-50 active:scale-[0.98] transition flex items-center justify-center gap-1"
            style={{ background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))" }}
          >
            {allDone ? "Continue" : `${revealed.filter(Boolean).length}/6 opened`} <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
