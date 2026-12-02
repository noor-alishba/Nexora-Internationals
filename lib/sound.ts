/**
 * Nexora UI sound engine.
 *
 * Sounds are synthesised with the Web Audio API — zero audio files to download,
 * crisp on every device, and nothing can play before the user interacts
 * (the AudioContext is only created/resumed inside a user gesture, which
 * satisfies browser autoplay rules on desktop and iOS/Android).
 *
 * To use your own audio files instead, drop them into /public/audio and call
 * `registerSample("click", "/audio/click.mp3")` — samples take priority.
 */

export type SoundName = "click" | "hover" | "open" | "close" | "swap" | "toggle" | "success" | "error" | "cta";

const STORAGE_KEY = "nexora-sound";
const MASTER_VOLUME = 0.18;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = true;
let lastHover = 0;
const samples = new Map<SoundName, AudioBuffer>();
const sampleUrls = new Map<SoundName, string>();
const listeners = new Set<(v: boolean) => void>();

export function initSoundPreference() {
  if (typeof window === "undefined") return enabled;
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (stored !== null) enabled = stored === "on";
  } catch {
    /* storage unavailable — keep default */
  }
  return enabled;
}

export const isSoundEnabled = () => enabled;

export function setSoundEnabled(v: boolean) {
  enabled = v;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, v ? "on" : "off");
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l(v));
}

export function onSoundChange(fn: (v: boolean) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Must be called from inside a user gesture (pointerdown / keydown / click). */
export function unlockAudio() {
  if (typeof window === "undefined") return;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = MASTER_VOLUME;
    master.connect(ctx.destination);
    sampleUrls.forEach((url, name) => void loadSample(name, url));
  }
  if (ctx.state === "suspended") void ctx.resume();
}

export function registerSample(name: SoundName, url: string) {
  sampleUrls.set(name, url);
  if (ctx) void loadSample(name, url);
}

async function loadSample(name: SoundName, url: string) {
  if (!ctx) return;
  try {
    const res = await fetch(url);
    const buf = await ctx.decodeAudioData(await res.arrayBuffer());
    samples.set(name, buf);
  } catch {
    /* fall back to synth */
  }
}

function tone(freq: number, endFreq: number, dur: number, type: OscillatorType, gain: number, delay = 0) {
  if (!ctx || !master) return;
  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 1), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

function noise(dur: number, from: number, to: number, gain: number) {
  if (!ctx || !master) return;
  const t = ctx.currentTime;
  const len = Math.floor(ctx.sampleRate * dur);
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = 1.2;
  filter.frequency.setValueAtTime(from, t);
  filter.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filter).connect(g).connect(master);
  src.start(t);
}

export function playSound(name: SoundName) {
  if (!enabled || !ctx || !master) return;
  if (ctx.state !== "running") {
    // first gesture: resume, then play once the context is live
    void ctx.resume().then(() => ctx?.state === "running" && playSound(name));
    return;
  }

  const sample = samples.get(name);
  if (sample) {
    const src = ctx.createBufferSource();
    src.buffer = sample;
    src.connect(master);
    src.start();
    return;
  }

  switch (name) {
    case "click":
      tone(1650, 820, 0.055, "sine", 0.55);
      tone(3300, 2400, 0.025, "triangle", 0.12);
      break;
    case "cta":
      tone(880, 880, 0.07, "sine", 0.45);
      tone(1320, 1320, 0.11, "sine", 0.35, 0.055);
      break;
    case "hover": {
      const now = performance.now();
      if (now - lastHover < 70) return; // throttle — never machine-gun
      lastHover = now;
      tone(2600, 2200, 0.022, "sine", 0.09);
      break;
    }
    case "open":
      tone(520, 980, 0.12, "sine", 0.32);
      tone(1040, 1400, 0.08, "triangle", 0.08, 0.03);
      break;
    case "close":
      tone(900, 480, 0.11, "sine", 0.28);
      break;
    case "swap":
      noise(0.22, 600, 3200, 0.35);
      tone(700, 1100, 0.09, "sine", 0.12, 0.04);
      break;
    case "toggle":
      tone(1200, 1200, 0.04, "square", 0.08);
      tone(1800, 1800, 0.05, "sine", 0.2, 0.05);
      break;
    case "success":
      tone(660, 660, 0.12, "sine", 0.3);
      tone(880, 880, 0.12, "sine", 0.3, 0.1);
      tone(1320, 1320, 0.22, "sine", 0.28, 0.2);
      break;
    case "error":
      tone(320, 220, 0.18, "triangle", 0.3);
      tone(300, 200, 0.18, "triangle", 0.25, 0.14);
      break;
  }
}
