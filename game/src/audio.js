// Small, entirely local WebAudio sound effects: no files, no network, no autoplay. The context is
// created on the first click or key press and every cue is a short oscillator envelope. If a
// browser refuses WebAudio the adventure simply plays silently.

export function createAudio() {
  let context = null;
  let enabled = true;

  function unlockAudio() {
    if (context === null) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      try {
        context = new AudioCtor();
      } catch {
        context = null;
        return;
      }
    }
    if (context.state === 'suspended') context.resume().catch(() => {});
  }

  function tone(frequency, duration, options = {}) {
    if (!enabled || context === null) return;
    const {
      type = 'sine',
      volume = 0.045,
      slide = 0,
      delay = 0,
    } = options;
    const start = context.currentTime + delay;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (slide !== 0) oscillator.frequency.exponentialRampToValueAtTime(Math.max(30, frequency + slide), start + duration);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  }

  function click() {
    tone(520, 0.05, { type: 'triangle', volume: 0.026, slide: -180 });
  }

  function collect() {
    tone(660, 0.09, { type: 'sine', volume: 0.05 });
    tone(990, 0.16, { type: 'sine', volume: 0.045, delay: 0.07 });
    tone(1320, 0.18, { type: 'triangle', volume: 0.026, delay: 0.14 });
  }

  function insertGear() {
    tone(120, 0.18, { type: 'square', volume: 0.035, slide: -50 });
    tone(180, 0.1, { type: 'triangle', volume: 0.035, delay: 0.08 });
    for (let i = 0; i < 5; i += 1) tone(240 + i * 90, 0.07, { type: 'sawtooth', volume: 0.018, delay: 0.16 + i * 0.09, slide: 60 });
    tone(880, 0.35, { type: 'sine', volume: 0.035, delay: 0.68 });
  }

  function unlockDrawer() {
    tone(330, 0.06, { type: 'square', volume: 0.028 });
    tone(190, 0.13, { type: 'triangle', volume: 0.04, delay: 0.06 });
    tone(140, 0.22, { type: 'sine', volume: 0.035, delay: 0.17 });
  }

  function error() {
    tone(180, 0.16, { type: 'sawtooth', volume: 0.024, slide: -55 });
  }

  function win() {
    const notes = [523, 659, 784, 1046, 1318];
    notes.forEach((note, i) => tone(note, 0.42, { type: 'sine', volume: 0.04, delay: i * 0.12 }));
    tone(262, 0.9, { type: 'triangle', volume: 0.03, delay: 0.18 });
  }

  function setEnabled(value) {
    enabled = value;
    return enabled;
  }

  return { unlockAudio, click, collect, insertGear, unlockDrawer, error, win, setEnabled, isEnabled: () => enabled };
}
