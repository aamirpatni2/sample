// Tiny Web Audio sound effects so the prototype needs no audio files.
let ctx: AudioContext | null = null;
function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 0.18) {
  ctx ??= new AudioContext();
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  const t = ctx.currentTime + start;
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur);
}
export const sfx = {
  tap: () => tone(660, 0, 0.08, 'triangle', 0.12),
  good: () => { tone(523, 0, 0.15); tone(659, 0.1, 0.15); tone(784, 0.2, 0.25); },
  oops: () => { tone(300, 0, 0.15, 'square', 0.08); tone(220, 0.12, 0.2, 'square', 0.08); },
  win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.22)),
};

// Placeholder narration with the device's text-to-speech. In the real app every card gets
// a recorded Urdu voice-over and the duas are recorded by a qari (see SPEC.md).
export function speak(text: string) {
  if (!('speechSynthesis' in window)) return false;
  const voices = speechSynthesis.getVoices();
  const v = voices.find((x) => x.lang.startsWith('ur')) || voices.find((x) => x.lang.startsWith('ar'));
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = v?.lang || 'ur-PK';
  if (v) u.voice = v;
  u.rate = 0.85;
  speechSynthesis.speak(u);
  return true;
}
