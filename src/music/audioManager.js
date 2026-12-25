import { ALL_TRACKS } from '../data/discography';

/**
 * Single-channel audio preview manager.
 * Guarantees at most one preview plays at a time, avoids repeating tracks
 * across a session, and never restarts a track that is already playing.
 */
class AudioManager {
  constructor() {
    this.audio = new Audio();
    this.audio.crossOrigin = 'anonymous';
    this.audio.volume = 0.55;
    this.currentTrack = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.usedTrackIds = new Set();
    this.listeners = new Set();
    this.playToken = 0;

    this.audio.addEventListener('ended', () => {
      this.isPlaying = false;
      this.notify();
    });

    this.audio.addEventListener('error', () => {
      this.isPlaying = false;
      this.notify();
    });
  }

  subscribe(fn) {
    this.listeners.add(fn);
    fn(this.getState());
    return () => this.listeners.delete(fn);
  }

  getState() {
    return {
      currentTrack: this.currentTrack,
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
    };
  }

  notify() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  resetSessionPool() {
    this.usedTrackIds.clear();
  }

  stop() {
    this.playToken++;
    this.audio.pause();
    this.audio.currentTime = 0;
    this.isPlaying = false;
    this.notify();
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    this.audio.muted = this.isMuted;
    if (!this.isMuted && this.currentTrack && !this.isPlaying) {
      this.audio.play().then(() => {
        this.isPlaying = true;
        this.notify();
      }).catch(() => {});
    }
    this.notify();
  }

  togglePlayPause() {
    if (!this.currentTrack) return;
    if (this.isPlaying) {
      this.audio.pause();
      this.isPlaying = false;
      this.notify();
    } else {
      this.audio.play().then(() => {
        this.isPlaying = true;
        this.notify();
      }).catch(() => {});
    }
  }

  /**
   * Picks an unused track from `pool`. Reshuffles/clears usedTrackIds
   * if every track in `pool` has already been played.
   */
  pickUnusedTrack(pool) {
    const valid = (pool || []).filter((t) => t && t.previewUrl);
    if (valid.length === 0) return null;

    let available = valid.filter((t) => !this.usedTrackIds.has(t.id));
    if (available.length === 0) {
      valid.forEach((t) => this.usedTrackIds.delete(t.id));
      available = valid;
    }
    const idx = Math.floor(Math.random() * available.length);
    return available[idx];
  }

  /**
   * Plays a specific track. If it's already the active track and playing (or user muted),
   * does not restart unnecessarily unless `forceRestart` is true.
   */
  async playTrack(track, { forceRestart = false, fallbackPool = ALL_TRACKS } = {}) {
    if (!track || !track.previewUrl) {
      const alt = this.pickUnusedTrack(fallbackPool);
      if (!alt) return;
      track = alt;
    }

    if (!forceRestart && this.currentTrack?.id === track.id && this.isPlaying) {
      return;
    }

    const token = ++this.playToken;
    this.audio.pause();
    this.currentTrack = track;
    this.usedTrackIds.add(track.id);
    this.audio.src = track.previewUrl;
    this.audio.muted = this.isMuted;

    try {
      await this.audio.play();
      if (token !== this.playToken) return;
      this.isPlaying = true;
      this.notify();
    } catch {
      if (token !== this.playToken) return;
      // If autoplay or URL failed, try one fallback track if available
      const fallback = this.pickUnusedTrack(fallbackPool.filter((t) => t.id !== track.id));
      if (fallback && !this.isMuted) {
        try {
          this.currentTrack = fallback;
          this.usedTrackIds.add(fallback.id);
          this.audio.src = fallback.previewUrl;
          await this.audio.play();
          if (token !== this.playToken) return;
          this.isPlaying = true;
          this.notify();
          return;
        } catch {
          // Ignore if browser blocked autoplay
        }
      }
      this.isPlaying = false;
      this.notify();
    }
  }

  /**
   * Plays a random unused track from the given pool.
   */
  playRandomFromPool(pool, { force = false } = {}) {
    if (!force && this.currentTrack && pool.some((t) => t.id === this.currentTrack.id) && this.isPlaying) {
      return;
    }
    const chosen = this.pickUnusedTrack(pool);
    if (chosen) {
      this.playTrack(chosen, { fallbackPool: pool });
    }
  }
}

export const audioManager = new AudioManager();
