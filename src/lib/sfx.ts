let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function tone(freq: number, start: number, dur: number, type: OscillatorType, gain: number, ac: AudioContext) {
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(gain, start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, start + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

export function playShutter(enabled: boolean) {
  if (!enabled) return;
  const ac = getAudioContext(), t = ac.currentTime;
  tone(1200, t, 0.03, "square", 0.18, ac);
  tone(300, t + 0.04, 0.05, "square", 0.12, ac);
}

export function playChime(enabled: boolean) {
  if (!enabled) return;
  const ac = getAudioContext(), t = ac.currentTime;
  tone(523.25, t, 0.18, "sine", 0.14, ac);
  tone(659.25, t + 0.09, 0.18, "sine", 0.14, ac);
  tone(783.99, t + 0.18, 0.3, "sine", 0.15, ac);
}

export function playClick(enabled: boolean) {
  if (!enabled) return;
  const ac = getAudioContext(), t = ac.currentTime;
  tone(800, t, 0.04, "triangle", 0.1, ac);
}

export function playError(enabled: boolean) {
  if (!enabled) return;
  const ac = getAudioContext(), t = ac.currentTime;
  tone(200, t, 0.06, "sawtooth", 0.15, ac);
  tone(150, t + 0.07, 0.08, "sawtooth", 0.1, ac);
}
