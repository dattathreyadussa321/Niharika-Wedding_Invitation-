// Background music toggle.
// Generates a soft ambient drone using Web Audio API — no external audio files needed.
// User must click to start (autoplay policies).

let audioCtx = null;
let masterGain = null;
let oscillators = [];
let isPlaying = false;

function startAmbient() {
  if (audioCtx) return;
  // eslint-disable-next-line no-undef
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;

  audioCtx = new Ctx();
  masterGain = audioCtx.createGain();
  masterGain.gain.value = 0;
  masterGain.connect(audioCtx.destination);

  // Soft drone using a few sine oscillators tuned to a calming Indian raga-like interval
  // Tonic + perfect fifth + minor third (approx Bhairavi-feel)
  const freqs = [130.81, 155.56, 196.0, 261.63]; // C3, Eb3, G3, C4
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 1200;
  filter.Q.value = 0.5;
  filter.connect(masterGain);

  oscillators = freqs.map((f, i) => {
    const osc = audioCtx.createOscillator();
    osc.type = i % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.value = f;

    // gentle detune for warmth
    const lfo = audioCtx.createOscillator();
    lfo.frequency.value = 0.1 + i * 0.04;
    const lfoGain = audioCtx.createGain();
    lfoGain.gain.value = 1.5;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.detune);

    const oscGain = audioCtx.createGain();
    oscGain.gain.value = 0.18 / freqs.length;
    osc.connect(oscGain);
    oscGain.connect(filter);

    osc.start();
    lfo.start();
    return { osc, lfo };
  });

  // Fade in
  masterGain.gain.linearRampToValueAtTime(0.35, audioCtx.currentTime + 1.2);
}

function stopAmbient() {
  if (!audioCtx || !masterGain) return;
  const now = audioCtx.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(masterGain.gain.value, now);
  masterGain.gain.linearRampToValueAtTime(0, now + 0.5);
  setTimeout(() => {
    oscillators.forEach(({ osc, lfo }) => {
      try { osc.stop(); } catch {}
      try { lfo.stop(); } catch {}
    });
    audioCtx?.close().catch(() => {});
    audioCtx = null;
    masterGain = null;
    oscillators = [];
  }, 600);
}

export function initAudioToggle() {
  const btn = document.getElementById('audio-toggle');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (isPlaying) {
      stopAmbient();
      btn.classList.remove('is-playing');
      btn.setAttribute('aria-pressed', 'false');
    } else {
      startAmbient();
      btn.classList.add('is-playing');
      btn.setAttribute('aria-pressed', 'true');
    }
    isPlaying = !isPlaying;
  });
}
