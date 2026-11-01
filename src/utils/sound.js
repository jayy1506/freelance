/**
 * GDPF Sound Engine
 * Uses Web Audio API to synthesize realistic mechanical camera shutter clicks
 * and ambient soundscapes without external audio asset dependencies.
 * OFF by default, respects autoplay rules, persists choice in localStorage.
 */

class SoundEngine {
  constructor() {
    this.audioCtx = null;
    this.isEnabled = localStorage.getItem('gdpf_sound') === 'on';
    this.ambientGain = null;
    this.ambientOsc1 = null;
    this.ambientOsc2 = null;
    this.ambientOsc3 = null;
    this.listeners = [];
  }

  initAudioContext() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  toggle() {
    this.initAudioContext();
    this.isEnabled = !this.isEnabled;
    localStorage.setItem('gdpf_sound', this.isEnabled ? 'on' : 'off');

    if (this.isEnabled) {
      this.playShutterClick();
      this.startAmbient();
    } else {
      this.stopAmbient();
    }

    this.notifyListeners();
    return this.isEnabled;
  }

  notifyListeners() {
    this.listeners.forEach(cb => cb(this.isEnabled));
  }

  onStateChange(cb) {
    this.listeners.push(cb);
  }

  /**
   * Synthesize a dual-stage luxury mechanical camera shutter click:
   * 1. Mirror reflex slap
   * 2. Mechanical focal-plane curtain close
   */
  playShutterClick() {
    if (!this.isEnabled) return;
    this.initAudioContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;

    // First click: Mirror flip (sharp high-frequency snap)
    this.createMechanicalImpulse(now, 1200, 0.035, 0.25);

    // Second click: Shutter curtain closure (~55ms later)
    this.createMechanicalImpulse(now + 0.055, 850, 0.045, 0.28);
  }

  createMechanicalImpulse(startTime, freq, duration, gainValue) {
    if (!this.audioCtx) return;

    // Buffer noise burst for mechanical rasp
    const bufferSize = Math.floor(this.audioCtx.sampleRate * duration);
    const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.audioCtx.createBufferSource();
    whiteNoise.buffer = buffer;

    // Bandpass filter to emulate camera body resonance
    const filter = this.audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq, startTime);
    filter.Q.setValueAtTime(4, startTime);

    // Exponential volume envelope
    const gain = this.audioCtx.createGain();
    gain.gain.setValueAtTime(gainValue, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(this.audioCtx.destination);

    whiteNoise.start(startTime);
    whiteNoise.stop(startTime + duration);
  }

  /**
   * Soft subtle hover tick for UI interaction
   */
  playHoverTick() {
    if (!this.isEnabled) return;
    this.initAudioContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.02);

    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.02);
  }

  /**
   * Warm cinematic ambient drone
   */
  startAmbient() {
    if (!this.isEnabled || this.ambientGain) return;
    this.initAudioContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    this.ambientGain = this.audioCtx.createGain();
    this.ambientGain.gain.setValueAtTime(0.001, now);
    this.ambientGain.gain.linearRampToValueAtTime(0.035, now + 2.5); // Slow gentle fade-in
    this.ambientGain.connect(this.audioCtx.destination);

    // Warm chord (D major - 146.8Hz, 220Hz, 293.7Hz)
    const freqs = [146.83, 220.00, 293.66];
    this.ambientOscs = freqs.map(f => {
      const osc = this.audioCtx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.connect(this.ambientGain);
      osc.start(now);
      return osc;
    });
  }

  stopAmbient() {
    if (!this.ambientGain || !this.audioCtx) return;

    const now = this.audioCtx.currentTime;
    this.ambientGain.gain.linearRampToValueAtTime(0.001, now + 1);
    setTimeout(() => {
      if (this.ambientOscs) {
        this.ambientOscs.forEach(o => {
          try { o.stop(); o.disconnect(); } catch (_) {}
        });
        this.ambientOscs = null;
      }
      if (this.ambientGain) {
        this.ambientGain.disconnect();
        this.ambientGain = null;
      }
    }, 1100);
  }
}

export const sound = new SoundEngine();
