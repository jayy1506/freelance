export class CurtainIntro {
  constructor(curtainElement, flashElement, onEnter) {
    this.curtain = curtainElement;
    this.flash = flashElement;
    this.onEnter = onEnter;
    this.promptBtn = this.curtain.querySelector('.curtain-prompt');
    this.hasRevealed = false;

    this.init();
  }

  init() {
    if (this.promptBtn) {
      this.promptBtn.addEventListener('click', () => this.reveal());
    }

    // Auto-reveal fallback after 4 seconds if user doesn't click
    this.autoTimeout = setTimeout(() => {
      if (!this.hasRevealed) {
        this.reveal();
      }
    }, 4500);
  }

  playShutterSound() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      // Click transient
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.5, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.09);

      // White noise shutter burst
      const bufferSize = ctx.sampleRate * 0.05;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.35, ctx.currentTime);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);

      noise.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start();
    } catch {
      // Audio autoplay policy fallback
    }
  }

  reveal() {
    if (this.hasRevealed) return;
    this.hasRevealed = true;
    clearTimeout(this.autoTimeout);

    // 1. Shutter flash & sound
    this.playShutterSound();
    if (this.flash) {
      this.flash.classList.add('flashing');
      setTimeout(() => {
        this.flash.classList.remove('flashing');
      }, 160);
    }

    // 2. Curtain lift
    this.curtain.classList.add('revealed');

    // 3. Callback
    if (this.onEnter) {
      setTimeout(() => {
        this.onEnter();
      }, 400);
    }
  }
}
