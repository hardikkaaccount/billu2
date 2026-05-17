import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PasswordGate } from "@/components/PasswordGate";
import { StoryCards } from "@/components/StoryCards";
import { PhotoWall } from "@/components/PhotoWall";
import { Reasons } from "@/components/Reasons";
import { LetterCard } from "@/components/LetterCard";
import { Gifts } from "@/components/Gifts";
import { Ending } from "@/components/Ending";
import { Particles } from "@/components/Particles";
import { MusicPlayer } from "@/components/MusicPlayer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "For Gunnu ♡ — A little birthday memory" },
      { name: "description", content: "A handcrafted birthday memory, just for you." },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
    ],
  }),
  component: Index,
});

type Stage = "gate" | "story" | "photos" | "reasons" | "letter" | "gifts" | "end";

function Index() {
  const [stage, setStage] = useState<Stage>("gate");

  if (stage === "gate") return <PasswordGate onUnlock={() => setStage("story")} />;

  return (
    <div className="relative min-h-dvh w-full">
      <Particles count={14} />
      <MusicPlayer />
      <div key={stage} className="animate-fade-zoom-in">
        {stage === "story" && <StoryCards onFinish={() => setStage("photos")} />}
        {stage === "photos" && (
          <PhotoWall onBack={() => setStage("story")} onNext={() => setStage("reasons")} />
        )}
        {stage === "reasons" && (
          <Reasons onBack={() => setStage("photos")} onNext={() => setStage("letter")} />
        )}
        {stage === "letter" && (
          <LetterCard onBack={() => setStage("reasons")} onNext={() => setStage("gifts")} />
        )}
        {stage === "gifts" && (
          <Gifts onBack={() => setStage("letter")} onFinish={() => setStage("end")} />
        )}
        {stage === "end" && <Ending onRestart={() => setStage("story")} />}
      </div>
    </div>
  );
}
