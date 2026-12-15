(function (global) {
  'use strict';

  var TH = (global.TwinHarbors = global.TwinHarbors || {});

  function createBufferCanvas(logicalW, logicalH, dpr) {
    var buf = document.createElement('canvas');
    buf.width = Math.round(logicalW * dpr);
    buf.height = Math.round(logicalH * dpr);
    var ctx = buf.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { canvas: buf, ctx: ctx };
  }

  function setupHiDpiCanvas(canvas, logicalW, logicalH, dpr) {
    canvas.width = Math.round(logicalW * dpr);
    canvas.height = Math.round(logicalH * dpr);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  TH.App = {
    state: {
      sceneIndex: 0,
      unlockedUpTo: 0,
      status: 'playing', // playing | complete | timeout
      foundMap: {},
      foundCount: 0,
      wrongClicks: 0,
      streak: 0,
      score: 0,
      scoreAtSceneStart: 0,
      remainingSec: TH.CONFIG.defaultTimeLimit,
      timeLimit: TH.CONFIG.defaultTimeLimit,
      frozen: false,
      fixedPulse: null
    },

    dpr: 1,
    leftBase: null,
    rightBase: null,
    lastFrameMs: 0,
    rafId: 0,

    init: function () {
      this.dpr = Math.min(global.devicePixelRatio || 1, 2);
      this.leftCanvas = document.getElementById('canvas-ledger');
      this.rightCanvas = document.getElementById('canvas-tonight');
      this.leftCtx = setupHiDpiCanvas(
        this.leftCanvas,
        TH.CONFIG.panelWidth,
        TH.CONFIG.panelHeight,
        this.dpr
      );
      this.rightCtx = setupHiDpiCanvas(
        this.rightCanvas,
        TH.CONFIG.panelWidth,
        TH.CONFIG.panelHeight,
        this.dpr
      );

      this.leftBase = createBufferCanvas(
        TH.CONFIG.panelWidth,
        TH.CONFIG.panelHeight,
        this.dpr
      );
      this.rightBase = createBufferCanvas(
        TH.CONFIG.panelWidth,
        TH.CONFIG.panelHeight,
        this.dpr
      );

      var self = this;

      if (TH.Audio && TH.Audio.init) {
        TH.Audio.init();
      }

      TH.HudTimer.init({
        onHint: function () {
          self.triggerHint();
        },
        onRestart: function () {
          self.restartScene();
        },
        onReplayScene: function () {
          self.restartScene();
        },
        onNextScene: function () {
          self.advanceScene();
        },
        onSelectScene: function (idx) {
          self.selectScene(idx);
        }
      });

      TH.InputMarks.bindCanvases(this.leftCanvas, this.rightCanvas, function (side, x, y) {
        self.handlePanelClick(side, x, y);
      });

      global.addEventListener('keydown', function (ev) {
        if (ev.repeat || ev.metaKey || ev.ctrlKey || ev.altKey) return;
        var key = ev.key.toLowerCase();
        if (key === 'h') {
          self.triggerHint();
        } else if (key === 'r') {
          self.restartScene();
        } else if (key === 'm') {
          if (TH.Audio && TH.Audio.toggleMute) {
            TH.Audio.toggleMute();
          }
        } else if (key === '1' || key === '2' || key === '3') {
          var targetIdx = parseInt(key, 10) - 1;
          self.selectScene(targetIdx);
        }
      });

      global.addEventListener('resize', function () {
        self.fitCanvases();
        if (self.state.frozen) {
          self.renderFrame(1000);
        }
      });

      this.fitCanvases();
      var appliedShot = TH.Shots && TH.Shots.applyIfRequested(this);
      if (!appliedShot) {
        this.loadScene(0, false);
        this.startLoop();
      }
    },

    fitCanvases: function () {
      var pairs = [this.leftCanvas, this.rightCanvas];
      var lw = TH.CONFIG.panelWidth;
      var lh = TH.CONFIG.panelHeight;

      for (var i = 0; i < pairs.length; i++) {
        var canvas = pairs[i];
        if (!canvas || !canvas.parentElement) continue;
        var stage = canvas.parentElement;
        var sw = stage.clientWidth;
        var sh = stage.clientHeight;
        if (sw <= 0 || sh <= 0) continue;
        var scale = Math.min(sw / lw, sh / lh);
        canvas.style.width = Math.floor(lw * scale) + 'px';
        canvas.style.height = Math.floor(lh * scale) + 'px';
      }
    },

    getCurrentScene: function () {
      return TH.SCENES[this.state.sceneIndex] || TH.SCENES[0];
    },

    loadScene: function (index, carryScore) {
      var scene = TH.SCENES[index] || TH.SCENES[0];
      if (!scene) return;

      this.state.sceneIndex = index;
      this.state.status = 'playing';
      this.state.foundMap = {};
      this.state.foundCount = 0;
      this.state.wrongClicks = 0;
      this.state.streak = 0;
      this.state.frozen = false;
      this.state.fixedPulse = null;

      if (carryScore) {
        this.state.scoreAtSceneStart = this.state.score;
      } else {
        this.state.score = 0;
        this.state.scoreAtSceneStart = 0;
      }

      this.state.timeLimit = scene.timeLimit || TH.CONFIG.defaultTimeLimit;
      this.state.remainingSec = this.state.timeLimit;

      TH.InputMarks.reset();
      TH.Hints.reset();
      TH.HudTimer.resetTickTracker(this.state.remainingSec);
      TH.HudTimer.hideOverlays();

      this.renderBasePlates(scene);
      TH.HudTimer.renderHud(this.state, scene);
    },

    renderBasePlates: function (scene) {
      var tonightElements = TH.Differences.buildTonightElements(scene);
      TH.SceneRenderer.renderScene(this.leftBase.ctx, scene, scene.elements);
      TH.SceneRenderer.renderScene(this.rightBase.ctx, scene, tonightElements);
    },

    restartScene: function () {
      this.state.score = this.state.scoreAtSceneStart;
      this.loadScene(this.state.sceneIndex, true);
    },

    selectScene: function (index) {
      if (index < 0 || index >= TH.SCENES.length) return;
      if (index > this.state.unlockedUpTo) return;
      // Preserve carried-over score when jumping between unlocked scenes
      this.state.score = this.state.status === 'complete'
        ? this.state.score
        : this.state.scoreAtSceneStart;
      this.loadScene(index, true);
    },

    advanceScene: function () {
      var nextIdx = this.state.sceneIndex + 1;
      if (nextIdx < TH.SCENES.length) {
        this.loadScene(nextIdx, true);
      } else {
        // Completed full 3-scene voyage: start fresh voyage at Dawn Harbor
        this.loadScene(0, false);
      }
    },

    triggerHint: function () {
      if (this.state.status !== 'playing' || this.state.frozen) return;
      var scene = this.getCurrentScene();
      if (!scene) return;

      var now = performance.now();
      var res = TH.Hints.trigger(scene, this.state.foundMap, now);
      if (!res.triggered) return;

      this.state.remainingSec = Math.max(0, this.state.remainingSec - res.penaltySec);
      if (TH.Audio && TH.Audio.playHint) {
        TH.Audio.playHint();
      }
      TH.HudTimer.renderHud(this.state, scene);

      if (this.state.remainingSec <= 0) {
        this.handleTimeout();
      }
    },

    handlePanelClick: function (panelSide, x, y) {
      if (this.state.status !== 'playing' || this.state.frozen) return;
      var scene = this.getCurrentScene();
      if (!scene) return;

      var now = performance.now();
      var res = TH.Differences.hitTest(scene, x, y, this.state.foundMap);

      if (res.status === 'found' && res.diff) {
        this.state.foundMap[res.diff.id] = { foundAt: now };
        this.state.foundCount += 1;
        this.state.streak += 1;
        this.state.score +=
          TH.CONFIG.baseFoundScore +
          Math.max(0, this.state.streak - 1) * TH.CONFIG.streakBonus;

        if (TH.Audio && TH.Audio.playFound) {
          TH.Audio.playFound(this.state.streak);
        }

        if (this.state.foundCount >= scene.differences.length) {
          this.handleSceneComplete();
        } else {
          TH.HudTimer.renderHud(this.state, scene);
        }
      } else if (res.status === 'miss') {
        TH.InputMarks.addWrongMark(panelSide, x, y, now);
        this.state.wrongClicks += 1;
        this.state.streak = 0;
        this.state.remainingSec = Math.max(
          0,
          this.state.remainingSec - TH.CONFIG.wrongClickPenaltySec
        );

        if (TH.Audio && TH.Audio.playWrong) {
          TH.Audio.playWrong();
        }

        TH.HudTimer.renderHud(this.state, scene);
        if (this.state.remainingSec <= 0) {
          this.handleTimeout();
        }
      }
    },

    handleSceneComplete: function () {
      var scene = this.getCurrentScene();
      this.state.status = 'complete';

      // Unlock next scene
      if (this.state.sceneIndex + 1 > this.state.unlockedUpTo) {
        this.state.unlockedUpTo = Math.min(TH.SCENES.length - 1, this.state.sceneIndex + 1);
      }

      var summary = TH.HudTimer.computeSummary(this.state, scene);
      this.state.score = summary.totalScore;
      this.state.scoreAtSceneStart = summary.totalScore;

      if (TH.Audio && TH.Audio.playComplete) {
        TH.Audio.playComplete();
      }

      TH.HudTimer.renderHud(this.state, scene);
      TH.HudTimer.showCompleteModal(
        summary,
        scene,
        this.state.sceneIndex + 1 < TH.SCENES.length
      );
    },

    handleTimeout: function () {
      if (this.state.status !== 'playing') return;
      var scene = this.getCurrentScene();
      this.state.status = 'timeout';
      this.state.remainingSec = 0;
      this.state.streak = 0;

      if (TH.Audio && TH.Audio.playTimeout) {
        TH.Audio.playTimeout();
      }

      TH.HudTimer.renderHud(this.state, scene);
      TH.HudTimer.showTimeoutOverlay(this.state, scene);
    },

    renderFrame: function (nowMs) {
      var scene = this.getCurrentScene();
      if (!scene) return;

      if (!this.state.frozen && this.state.status === 'playing' && this.lastFrameMs > 0) {
        var dtSec = Math.min(0.1, Math.max(0, (nowMs - this.lastFrameMs) / 1000));
        var self = this;
        TH.HudTimer.stepTimer(this.state, dtSec, {
          onCriticalTick: function () {
            if (TH.Audio && TH.Audio.playTick) {
              TH.Audio.playTick();
            }
          },
          onTimeout: function () {
            self.handleTimeout();
          }
        });
        TH.HudTimer.renderHud(this.state, scene);
      }
      this.lastFrameMs = nowMs;

      var lw = TH.CONFIG.panelWidth;
      var lh = TH.CONFIG.panelHeight;

      this.drawPanel(this.leftCtx, this.leftBase.canvas, scene, 'ledger', lw, lh, nowMs);
      this.drawPanel(this.rightCtx, this.rightBase.canvas, scene, 'tonight', lw, lh, nowMs);
    },

    drawPanel: function (ctx, baseCanvas, scene, side, lw, lh, nowMs) {
      var shake = TH.InputMarks.getShakeTransform(side, nowMs);

      ctx.save();
      ctx.clearRect(0, 0, lw, lh);
      ctx.fillStyle = TH.CONFIG.palette.inkDeep;
      ctx.fillRect(0, 0, lw, lh);

      ctx.translate(shake.dx, shake.dy);
      ctx.drawImage(baseCanvas, 0, 0, lw, lh);

      // Hint quadrant pulse (never marks exact difference)
      TH.Hints.drawQuadrantPulse(ctx, nowMs);

      // Pulsing amber rings on BOTH panels for found differences
      TH.InputMarks.drawFoundRings(
        ctx,
        scene,
        this.state.foundMap,
        side,
        nowMs,
        this.state.fixedPulse
      );

      // On timeout, pulse all missed remaining differences
      if (this.state.status === 'timeout') {
        TH.InputMarks.drawMissedRevealRings(ctx, scene, this.state.foundMap, side, nowMs);
      }

      // Wrong-click fading red X marks
      TH.InputMarks.drawWrongMarks(ctx, side, nowMs);

      // Brass magnifier loupe (~1.6x optical lens, purely visual)
      TH.InputMarks.drawLoupe(
        ctx,
        baseCanvas,
        side,
        lw,
        lh,
        this.state.status !== 'playing'
      );

      ctx.restore();
    },

    startLoop: function () {
      var self = this;
      function frame(now) {
        self.renderFrame(now);
        self.rafId = global.requestAnimationFrame(frame);
      }
      this.rafId = global.requestAnimationFrame(frame);
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    TH.App.init();
  });
})(window);
