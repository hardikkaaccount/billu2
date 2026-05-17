import { useState } from "react";
import { Lock, KeyRound, Sparkles } from "lucide-react";
import { Particles } from "./Particles";

export function PasswordGate({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState("");
  const [shake, setShake] = useState(false);
  const [error, setError] = useState("");
  const [leaving, setLeaving] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim().toLowerCase() === "billu") {
      setError("");
      setLeaving(true);
      setTimeout(onUnlock, 550);
    } else {
      setShake(true);
      setError("Hmm, that's not it 💭 try again, cutie");
      setTimeout(() => setShake(false), 600);
    }
  };

  return (
    <div className={`relative min-h-dvh w-full overflow-hidden animated-gradient flex items-center justify-center px-5 ${leaving ? "animate-fade-zoom-out" : "animate-fade-zoom-in"}`}>
      <Particles count={22} />

      <div className="absolute -top-24 -left-20 w-72 h-72 rounded-full blur-3xl opacity-60" style={{ background: "oklch(0.85 0.12 340)" }} />
      <div className="absolute -bottom-24 -right-16 w-80 h-80 rounded-full blur-3xl opacity-60" style={{ background: "oklch(0.88 0.08 310)" }} />

      <form onSubmit={submit} className={`relative z-10 w-full max-w-sm glass-strong rounded-[2rem] p-8 ${shake ? "animate-shake" : ""}`}>
        <div className="flex justify-center -mt-16 mb-2">
          <div className="relative w-20 h-20 rounded-full glass-strong flex items-center justify-center" style={{ boxShadow: "var(--shadow-glow)" }}>
            <Lock className="w-8 h-8 text-primary" strokeWidth={1.6} />
            <Sparkles className="absolute -top-2 -right-2 w-5 h-5 text-rose animate-float" style={{ color: "var(--rose)" }} />
          </div>
        </div>

        <h1 className="font-serif text-3xl text-center text-foreground mt-2 tracking-tight">A little something</h1>
        <p className="text-center text-sm text-muted-foreground mt-1.5 font-script text-lg">just for you ♡</p>

        <div className="mt-7">
          <label className="block text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2 text-center">Whisper the word</label>
          <div className="relative">
            <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="password"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="• • • • •"
              autoFocus
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/60 border border-white/70 text-center tracking-[0.3em] text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/60 transition"
            />
          </div>
          {error && (
            <p className="mt-3 text-center text-sm text-destructive animate-fade-zoom-in">{error}</p>
          )}
        </div>

        <button
          type="submit"
          className="mt-5 w-full py-3.5 rounded-2xl font-medium text-primary-foreground transition active:scale-[0.98]"
          style={{
            background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))",
            boxShadow: "0 10px 30px -8px oklch(0.7 0.18 350 / 0.5)",
          }}
        >
          Unlock ✨
        </button>

        <p className="mt-4 text-center text-[11px] text-muted-foreground/80">made with care, only for you</p>
      </form>
    </div>
  );
}
