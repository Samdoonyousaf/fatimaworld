// Web Audio API synthesizer for game UI, 3D gameplay SFX, and celebratory music.
// Respects browser autoplay restrictions: AudioContext is created/resumed only on user interaction.

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.soundVolume = 0.75;
    this.musicVolume = 0.45;
    this.musicPlaying = false;
    this.musicTimer = null;
    this.noteIndex = 0;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
    if (muted) {
      this.stopMusic();
    }
  }

  setVolumes(soundVolume, musicVolume) {
    if (typeof soundVolume === 'number') this.soundVolume = soundVolume;
    if (typeof musicVolume === 'number') this.musicVolume = musicVolume;
  }

  playTone(freq, duration = 0.14, type = 'sine', baseVol = 0.12, delay = 0, isMusic = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const scale = isMusic ? this.musicVolume : this.soundVolume;
    const vol = Math.max(0.0001, baseVol * scale);
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playGameStart() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, 0.22, 'triangle', 0.16, i * 0.08));
  }

  playClick() {
    this.playTone(680, 0.07, 'sine', 0.1);
  }

  playJump() {
    this.playTone(340, 0.08, 'sine', 0.1, 0);
    this.playTone(540, 0.12, 'triangle', 0.1, 0.05);
  }

  playStarCollect() {
    this.playTone(880, 0.1, 'triangle', 0.14, 0);
    this.playTone(1318.5, 0.16, 'sine', 0.14, 0.06);
  }

  playCheckpoint() {
    this.playTone(587.33, 0.12, 'triangle', 0.14, 0);
    this.playTone(880, 0.18, 'triangle', 0.15, 0.09);
  }

  playWarning() {
    this.playTone(220, 0.14, 'sawtooth', 0.1, 0);
    this.playTone(196, 0.16, 'sawtooth', 0.1, 0.14);
  }

  playGiftReveal() {
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    fanfare.forEach((n, i) => this.playTone(n, 0.3, 'triangle', 0.15, i * 0.075));
  }

  playMissionComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    notes.forEach((n, i) => this.playTone(n, 0.28, 'triangle', 0.16, i * 0.09));
  }

  startMusic() {
    if (this.muted || this.musicPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.musicPlaying = true;
    const melody = [
      523.25, 659.25, 783.99, 1046.5,
      783.99, 659.25, 587.33, 698.46,
      880.0, 1046.5, 880.0, 783.99,
      659.25, 587.33, 523.25, 659.25,
    ];
    this.musicTimer = window.setInterval(() => {
      if (!this.musicPlaying || this.muted) return;
      const freq = melody[this.noteIndex % melody.length];
      this.playTone(freq, 0.24, 'sine', 0.06, 0, true);
      if (this.noteIndex % 4 === 0) {
        this.playTone(freq / 2, 0.35, 'triangle', 0.045, 0, true);
      }
      this.noteIndex += 1;
    }, 260);
  }

  stopMusic() {
    this.musicPlaying = false;
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  toggleMusic() {
    if (this.musicPlaying) {
      this.stopMusic();
      return false;
    }
    this.muted = false;
    this.startMusic();
    return true;
  }
}

export const soundEngine = new SoundEngine();
