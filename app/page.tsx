"use client";

import { useState } from "react";
import { AnswerDisplay } from "@/components/AnswerDisplay";
import { Orb } from "@/components/Orb";
import { VoiceControls } from "@/components/VoiceControls";
import { useVoiceAssistant } from "@/hooks/useVoiceAssistant";

const palettes = [
  { id: 1, name: "Cyberpunk" },
  { id: 2, name: "Sunset" },
  { id: 3, name: "Mystic" },
  { id: 4, name: "Dreamy" },
  { id: 5, name: "Forest" },
  { id: 6, name: "Autumn" },
];

export default function Home() {
  const {
    question,
    answer,
    error,
    isListening,
    isSupported,
    startListening,
    stopListening,
  } = useVoiceAssistant();

  const [palette, setPalette] = useState(1);

  return (
    <main className={`main-container palette-${palette} text-white min-h-screen relative flex flex-col items-center justify-center px-6 py-10`}>
      {/* Dynamic Palette Switcher Control Panel */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20 max-md:bottom-6 max-md:left-1/2 max-md:top-auto max-md:translate-y-0 max-md:-translate-x-1/2 max-md:flex-row max-md:h-auto bg-black/30 backdrop-blur-md p-3 rounded-2xl border border-white/10 shadow-2xl">
        {palettes.map((p) => (
          <button
            key={p.id}
            onClick={() => setPalette(p.id)}
            className={`palette-${p.id} relative h-10 w-10 cursor-pointer rounded-xl border transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center group ${
              palette === p.id
                ? "border-white shadow-[0_0_15px_rgba(255,255,255,0.4)] scale-105"
                : "border-white/10 hover:border-white/30"
            }`}
            style={{
              background: "radial-gradient(circle, var(--blob-3) 0%, var(--blob-1) 50%, var(--bg-1) 100%)",
            }}
            title={p.name}
            aria-label={`Switch to ${p.name} theme`}
          >
            {/* Hover Tooltip */}
            <span className="absolute left-14 scale-0 transition-all rounded bg-slate-900 px-2 py-1 text-xs text-white group-hover:scale-100 max-md:left-1/2 max-md:-top-10 max-md:-translate-x-1/2 origin-left max-md:origin-bottom">
              {p.name}
            </span>
          </button>
        ))}
      </div>

      <section className="relative flex w-full max-w-3xl flex-col items-center gap-8 z-10">
        <Orb isListening={isListening} />

        <VoiceControls
          isListening={isListening}
          isSupported={isSupported}
          onStart={startListening}
          onStop={stopListening}
        />

        <AnswerDisplay question={question} answer={answer} error={error} />
      </section>
    </main>
  );
}