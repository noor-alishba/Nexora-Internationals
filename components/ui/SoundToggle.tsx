"use client";

import { useEffect, useState } from "react";
import { initSoundPreference, onSoundChange, playSound, setSoundEnabled, unlockAudio } from "@/lib/sound";
import { cn } from "@/lib/utils";

/** Visible sound on/off control with animated equaliser bars. */
export default function SoundToggle({ className }: { className?: string }) {
  const [on, setOn] = useState(true);

  useEffect(() => {
    setOn(initSoundPreference());
    const off = onSoundChange(setOn);
    return () => { off(); };
  }, []);

  const toggle = () => {
    unlockAudio();
    const next = !on;
    setSoundEnabled(next);
    if (next) requestAnimationFrame(() => playSound("toggle"));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      data-sound="none"
      aria-pressed={on}
      aria-label={on ? "Turn sound effects off" : "Turn sound effects on"}
      title={on ? "Sound on" : "Sound off"}
      className={cn(
        "group inline-flex h-10 items-center gap-2 rounded-full border px-3 font-mono text-[10px] uppercase tracking-widest transition-colors",
        className,
      )}
    >
      <span className="flex h-3.5 items-end gap-[2px]" aria-hidden>
        {[0.55, 1, 0.7, 0.4].map((h, i) => (
          <span
            key={i}
            className={cn("w-[3px] rounded-full bg-red transition-all duration-300", on ? "animate-[eq_1s_ease-in-out_infinite]" : "")}
            style={{ height: on ? `${h * 100}%` : "20%", animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </span>
      <span className="hidden sm:inline">{on ? "Sound on" : "Sound off"}</span>
      <style>{`@keyframes eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.35)}} .animate-\\[eq_1s_ease-in-out_infinite\\]{transform-origin:bottom}`}</style>
    </button>
  );
}
