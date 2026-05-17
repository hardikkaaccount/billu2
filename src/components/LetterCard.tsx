import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function LetterCard({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative min-h-dvh w-full px-5 pt-6 pb-28 flex flex-col items-center justify-center">
      <button onClick={onBack} className="absolute top-5 left-5 z-20 glass-strong rounded-full w-11 h-11 flex items-center justify-center active:scale-95 transition" aria-label="Back">
        <ChevronLeft className="w-5 h-5" />
      </button>

      {!open ? (
        <div className="relative animate-fade-zoom-in flex flex-col items-center">
          <p className="font-script text-3xl text-center mb-6 text-foreground">Ek chitti hai apke liye 💌</p>

          <button
            onClick={() => setOpen(true)}
            className="relative w-72 h-48 active:scale-95 transition animate-float"
            style={{ ["--rot" as any]: "-2deg" }}
          >
            {/* envelope body */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden"
              style={{
                background: "linear-gradient(135deg, oklch(0.92 0.05 340), oklch(0.88 0.07 350))",
                boxShadow: "0 20px 50px -15px oklch(0.6 0.15 350 / 0.4), inset 0 1px 0 oklch(1 0 0 / 0.6)",
              }}>
              {/* flap */}
              <div className="absolute inset-x-0 top-0 h-1/2"
                style={{
                  background: "linear-gradient(180deg, oklch(0.95 0.04 340), oklch(0.9 0.06 350))",
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                }} />
              {/* bottom triangles */}
              <div className="absolute inset-0" style={{ background: "linear-gradient(45deg, transparent 49%, oklch(0.86 0.07 340 / 0.5) 50%, transparent 51%)" }} />
            </div>
            {/* wax seal */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full flex items-center justify-center font-serif text-lg text-white"
              style={{
                background: "radial-gradient(circle at 30% 30%, oklch(0.75 0.22 15), oklch(0.5 0.2 15))",
                animation: "seal-pulse 2.5s ease-in-out infinite",
              }}>
              G
            </div>
          </button>

          <p className="mt-8 text-sm text-muted-foreground">tap to open ✨</p>
        </div>
      ) : (
        <div className="w-full max-w-lg animate-fade-zoom-in max-h-[80vh] overflow-y-auto">
          <div className="glass-strong rounded-[2rem] p-7"
            style={{ background: "linear-gradient(180deg, oklch(0.99 0.01 50 / 0.95), oklch(0.97 0.03 340 / 0.9))" }}>
            <p className="font-script text-2xl text-center text-foreground mb-4">Dear Gungun,</p>
            <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-foreground/85 font-serif">
              <p>I first met you during dance practice for the Sangeet. I was there just accompanying bhaiya, while you were there with your behne. That was our first real interaction.</p>
              
              <p>You were very extroverted, full of energy, and you called me "baisa." I wasn't used to that, and honestly, I felt a little confused at first. The very first thing I told you after greeting you was not to call me that and instead call me by my name, Hardik. You understood, and from that day onward, you never called me that again.</p>
              
              <p>After the wedding, we stayed in touch through Instagram, WhatsApp, Snapchat, calls, and video calls. We talked for hours every single day. Those conversations became one of my favorite parts of the day. Whether it was random topics, silly jokes, or just sharing what happened during the day, talking to you always felt easy and natural.</p>
              
              <p>You are caring, strong, and positive even under pressure. You are someone I genuinely admire. You have a short temper sometimes, but somehow you never showed your gussa to me. You always made me feel comfortable being myself.</p>
              
              <p>Over time, our friendship grew stronger. We became really close friends who could talk about anything and everything. You became someone I could count on, and I hope I've been the same for you.</p>
              
              <p>I really appreciate how understanding you are. Even during tough times, you've been supportive and kind. That means a lot to me.</p>
              
              <p>Now I don't even know what to call you — Billo Raani, Meenki, Gunnu, Priyal, Bandri… maybe all of them!</p>
              
              <p>Thank you for being such an amazing friend and for all the great conversations we've had. Here's to many more!</p>
              
              <p>P.S. I am waiting for a return gift... hope at least I will get the photo I asked for today 📸</p>
              
              <p className="font-script text-xl text-center pt-4">Happy Birthday, Gungun ❤️</p>
              <p className="font-script text-xl text-center">Happiest Happiest Birthday.</p>
            </div>
          </div>

          <div className="flex gap-3 mt-5">
            <button onClick={() => setOpen(false)} className="flex-1 py-3 rounded-2xl glass-strong active:scale-[0.98] transition">Close letter</button>
            <button onClick={onNext} className="flex-1 py-3 rounded-2xl text-primary-foreground active:scale-[0.98] transition flex items-center justify-center gap-1"
              style={{ background: "linear-gradient(135deg, oklch(0.78 0.14 10), oklch(0.72 0.14 340))" }}>
              Continue <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
