import { useEffect, useRef, useState } from "react";
import { Music, Pause, Play } from "lucide-react";

// Import the song
import tumsehe from "../assets/tumsehe.mp3";

const TRACK_SRC = tumsehe;

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = 0.35;
  }, []);

  const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;
    try {
      if (playing) { a.pause(); setPlaying(false); }
      else { await a.play(); setPlaying(true); }
    } catch { /* autoplay blocked */ }
  };

  return (
    <div className="fixed top-4 right-4 z-40">
      <audio ref={audioRef} src={TRACK_SRC} loop preload="none" />
      <div
        className="glass-strong rounded-full flex items-center gap-2 pl-1 pr-3 py-1 active:scale-95 transition"
        onClick={() => setExpanded((v) => !v)}
      >
        <button
          onClick={(e) => { e.stopPropagation(); toggle(); }}
          className="w-9 h-9 rounded-full flex items-center justify-center text-primary-foreground"
          style={{ background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))" }}
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause className="w-4 h-4" fill="currentColor" /> : <Play className="w-4 h-4" fill="currentColor" />}
        </button>

        {/* visualizer bars */}
        <div className="flex items-end gap-[3px] h-6 px-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="w-[3px] rounded-full"
              style={{
                background: "linear-gradient(180deg, oklch(0.78 0.16 10), oklch(0.72 0.14 340))",
                height: playing ? "100%" : "20%",
                animation: playing ? `viz ${0.6 + i * 0.15}s ease-in-out ${i * 0.08}s infinite alternate` : "none",
              }}
            />
          ))}
        </div>

        {expanded && (
          <div className="flex items-center gap-1.5 pr-1 animate-fade-zoom-in">
            <Music className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-[11px] font-script text-foreground/80 max-w-[100px] truncate">our little song</span>
          </div>
        )}
      </div>

      <style>{`@keyframes viz { from { height: 20%; } to { height: 100%; } }`}</style>
    </div>
  );
}
