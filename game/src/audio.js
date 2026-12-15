(function (global) {
  'use strict';

  var TH = (global.TwinHarbors = global.TwinHarbors || {});

  // Pentatonic-flavored ascending scale (Hz) for streak-rising found plings
  var STREAK_NOTES = [
    523.25, // C5
    587.33, // D5
    659.25, // E5
    783.99, // G5
    880.0,  // A5
    1046.5, // C6
    1174.66,// D6
    1318.51,// E6
    1567.98 // G6
  ];

  TH.Audio = {
    ctx: null,
    muted: false,
    muteBtn: null,

    init: function () {
      this.muteBtn = document.getElementById('btn-mute');
      var self = this;
      if (this.muteBtn) {
        this.muteBtn.addEventListener('click', function () {
          self.toggleMute();
        });
      }
      this.syncMuteButton();
    },

    ensureContext: function () {
      if (this.muted) return null;
      var AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        try {
          this.ctx = new AudioCtx();
        } catch (_err) {
          return null;
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        try {
          this.ctx.resume();
        } catch (_err2) {
          // Ignore autoplay restriction until next gesture
        }
      }
      return this.ctx;
    },

    toggleMute: function () {
      this.muted = !this.muted;
      this.syncMuteButton();
      if (!this.muted) {
        this.ensureContext();
      }
    },

    isMuted: function () {
      return this.muted;
    },

    syncMuteButton: function () {
      if (!this.muteBtn) return;
      this.muteBtn.textContent = this.muted ? 'SFX OFF [M]' : 'SFX ON [M]';
      this.muteBtn.setAttribute('aria-pressed', this.muted ? 'true' : 'false');
    },

    // Crisp bell-like pling rising in pitch with streak
    playFound: function (streak) {
      var ctx = this.ensureContext();
      if (!ctx) return;
      var now = ctx.currentTime;
      var idx = Math.max(0, Math.min(STREAK_NOTES.length - 1, (streak || 1) - 1));
      var freq = STREAK_NOTES[idx];

      // Fundamental sine bell
      var osc1 = ctx.createOscillator();
      var gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      gain1.gain.setValueAtTime(0.0001, now);
      gain1.gain.exponentialRampToValueAtTime(0.18, now + 0.012);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.36);

      // Gentle octave overtone shimmer
      var osc2 = ctx.createOscillator();
      var gain2 = ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);
      gain2.gain.setValueAtTime(0.0001, now);
      gain2.gain.exponentialRampToValueAtTime(0.06, now + 0.01);
      gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now);
      osc2.stop(now + 0.21);
    },

    // Low muted wooden thud on wrong click
    playWrong: function () {
      var ctx = this.ensureContext();
      if (!ctx) return;
      var now = ctx.currentTime;

      var osc = ctx.createOscillator();
      var filter = ctx.createBiquadFilter();
      var gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(162, now);
      osc.frequency.exponentialRampToValueAtTime(58, now + 0.14);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.24, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    },

    // Crisp chronometer tick under 10s
    playTick: function () {
      var ctx = this.ensureContext();
      if (!ctx) return;
      var now = ctx.currentTime;

      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1120, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.032);

      var filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200, now);
      filter.Q.setValueAtTime(3.2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.11, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    },

    // Soft resonant fifth chime when triggering a quadrant hint
    playHint: function () {
      var ctx = this.ensureContext();
      if (!ctx) return;
      var now = ctx.currentTime;
      var freqs = [440, 659.25];

      for (var i = 0; i < freqs.length; i++) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        var t0 = now + i * 0.06;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freqs[i], t0);
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.36);
      }
    },

    // Small nautical completion fanfare (ascending major triad + octave)
    playComplete: function () {
      var ctx = this.ensureContext();
      if (!ctx) return;
      var now = ctx.currentTime;
      var notes = [
        { freq: 523.25, t: 0.0, dur: 0.24 },
        { freq: 659.25, t: 0.11, dur: 0.24 },
        { freq: 783.99, t: 0.22, dur: 0.26 },
        { freq: 1046.5, t: 0.34, dur: 0.52 }
      ];

      for (var i = 0; i < notes.length; i++) {
        var n = notes[i];
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        var start = now + n.t;
        osc.type = i === notes.length - 1 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(n.freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.15, start + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + n.dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + n.dur + 0.04);
      }
    },

    // Distant ferry horn fade on timeout
    playTimeout: function () {
      var ctx = this.ensureContext();
      if (!ctx) return;
      var now = ctx.currentTime;
      var freqs = [146.83, 110.0];

      for (var i = 0; i < freqs.length; i++) {
        var osc = ctx.createOscillator();
        var filter = ctx.createBiquadFilter();
        var gain = ctx.createGain();
        var t0 = now + i * 0.22;
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freqs[i], t0);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(320, t0);
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.exponentialRampToValueAtTime(0.11, t0 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.38);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.42);
      }
    }
  };
})(window);
