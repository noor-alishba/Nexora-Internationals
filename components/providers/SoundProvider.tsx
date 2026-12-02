"use client";

import { useEffect } from "react";
import { initSoundPreference, playSound, unlockAudio, type SoundName } from "@/lib/sound";
import { isFinePointer } from "@/lib/utils";

/**
 * Global, delegated sound handling:
 *  - every <a>, <button>, [role=button] plays a click on press
 *  - elements may override with data-sound="cta|open|close|swap|toggle|none"
 *  - elements with data-sound-hover play a soft tick on hover (mouse only)
 * Audio is unlocked on the first user gesture — nothing plays on page load.
 */
export default function SoundProvider() {
  useEffect(() => {
    initSoundPreference();

    const onPointerDown = (e: PointerEvent) => {
      unlockAudio();
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a,button,[role='button'],summary,[data-sound]");
      if (!el || (el as HTMLButtonElement).disabled) return;
      const sound = (el.dataset.sound as SoundName | "none" | undefined) ?? "click";
      if (sound === "none") return;
      // the browser needs a tick to resume a context created in this same gesture
      requestAnimationFrame(() => playSound(sound));
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      unlockAudio();
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a,button,[role='button']");
      if (!el) return;
      const sound = (el.dataset.sound as SoundName | "none" | undefined) ?? "click";
      if (sound !== "none") requestAnimationFrame(() => playSound(sound));
    };

    let lastHoverEl: Element | null = null;
    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !isFinePointer()) return;
      const el = (e.target as HTMLElement | null)?.closest("[data-sound-hover]") ?? null;
      if (el && el !== lastHoverEl) playSound("hover");
      lastHoverEl = el;
    };

    document.addEventListener("pointerdown", onPointerDown, { capture: true });
    document.addEventListener("keydown", onKeyDown, { capture: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, { capture: true });
      document.removeEventListener("keydown", onKeyDown, { capture: true });
      document.removeEventListener("pointerover", onPointerOver);
    };
  }, []);

  return null;
}
