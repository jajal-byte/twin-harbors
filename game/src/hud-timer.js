(function (global) {
  'use strict';

  var TH = (global.TwinHarbors = global.TwinHarbors || {});

  function formatClock(sec) {
    var clamped = Math.max(0, Math.ceil(sec));
    var mins = Math.floor(clamped / 60);
    var rem = clamped % 60;
    return mins + ':' + (rem < 10 ? '0' : '') + rem;
  }

  function formatElapsed(sec) {
    var clamped = Math.max(0, Math.round(sec));
    var mins = Math.floor(clamped / 60);
    var rem = clamped % 60;
    return mins + 'm ' + (rem < 10 ? '0' : '') + rem + 's';
  }

  TH.HudTimer = {
    els: {},
    lastTickWholeSec: -1,

    init: function (handlers) {
      this.els = {
        counter: document.getElementById('hud-counter'),
        score: document.getElementById('hud-score'),
        streak: document.getElementById('hud-streak'),
        stamps: document.getElementById('hud-stamps'),
        timerFill: document.getElementById('timer-fill'),
        timerClock: document.getElementById('timer-clock'),
        hintBtn: document.getElementById('btn-hint'),
        restartBtn: document.getElementById('btn-restart'),
        sceneSubtitle: document.getElementById('scene-subtitle'),
        sceneTabs: document.querySelectorAll('#scene-tabs .scene-tab'),
        modalBackdrop: document.getElementById('modal-backdrop'),
        completeCard: document.getElementById('modal-complete'),
        timeoutBar: document.getElementById('modal-timeout'),
        completeFolio: document.getElementById('complete-folio'),
        completeTitle: document.getElementById('complete-title'),
        completeStars: document.getElementById('complete-stars'),
        completeGrade: document.getElementById('complete-grade'),
        completeFolios: document.getElementById('complete-folios'),
        completeTime: document.getElementById('complete-time'),
        completeAccuracy: document.getElementById('complete-accuracy'),
        completeHints: document.getElementById('complete-hints'),
        completeScore: document.getElementById('complete-score'),
        completeBonus: document.getElementById('complete-bonus'),
        btnNextScene: document.getElementById('btn-next-scene'),
        btnReplayScene: document.getElementById('btn-replay-scene'),
        timeoutStats: document.getElementById('timeout-stats'),
        btnRetryTimeout: document.getElementById('btn-retry-timeout')
      };

      if (this.els.hintBtn && handlers.onHint) {
        this.els.hintBtn.addEventListener('click', handlers.onHint);
      }
      if (this.els.restartBtn && handlers.onRestart) {
        this.els.restartBtn.addEventListener('click', handlers.onRestart);
      }
      if (this.els.btnNextScene && handlers.onNextScene) {
        this.els.btnNextScene.addEventListener('click', handlers.onNextScene);
      }
      if (this.els.btnReplayScene && handlers.onReplayScene) {
        this.els.btnReplayScene.addEventListener('click', handlers.onReplayScene);
      }
      if (this.els.btnRetryTimeout && handlers.onRestart) {
        this.els.btnRetryTimeout.addEventListener('click', handlers.onRestart);
      }

      if (this.els.sceneTabs && handlers.onSelectScene) {
        for (var i = 0; i < this.els.sceneTabs.length; i++) {
          (function (btn) {
            btn.addEventListener('click', function () {
              var idx = parseInt(btn.getAttribute('data-scene'), 10);
              if (!isNaN(idx)) {
                handlers.onSelectScene(idx);
              }
            });
          })(this.els.sceneTabs[i]);
        }
      }
    },

    resetTickTracker: function (remainingSec) {
      this.lastTickWholeSec = Math.ceil(remainingSec);
    },

    stepTimer: function (state, dtSec, callbacks) {
      if (state.status !== 'playing') return;
      if (dtSec <= 0) return;

      state.remainingSec = Math.max(0, state.remainingSec - dtSec);
      var wholeSec = Math.ceil(state.remainingSec);

      if (
        wholeSec > 0 &&
        wholeSec <= TH.CONFIG.tickTimerSec &&
        wholeSec !== this.lastTickWholeSec
      ) {
        this.lastTickWholeSec = wholeSec;
        if (callbacks && callbacks.onCriticalTick) {
          callbacks.onCriticalTick(wholeSec);
        }
      }

      if (state.remainingSec <= 0) {
        state.remainingSec = 0;
        if (callbacks && callbacks.onTimeout) {
          callbacks.onTimeout();
        }
      }
    },

    renderHud: function (state, scene) {
      var total = scene ? scene.differences.length : 0;
      var found = state.foundCount;
      var remain = Math.max(0, total - found);

      if (this.els.counter) {
        this.els.counter.textContent =
          found + '/' + total + ' FOUND - ' + remain + ' REMAIN';
      }
      if (this.els.score) {
        this.els.score.textContent = 'SCORE ' + state.score;
      }
      if (this.els.streak) {
        this.els.streak.textContent = 'STREAK ' + state.streak;
      }
      if (this.els.sceneSubtitle && scene) {
        this.els.sceneSubtitle.textContent =
          scene.folio + ' · ' + scene.title + ' — ' + scene.subtitle;
      }

      // Timer bar & warning/critical state
      var pct = state.timeLimit > 0
        ? Math.max(0, Math.min(100, (state.remainingSec / state.timeLimit) * 100))
        : 0;
      var isCritical = state.remainingSec <= TH.CONFIG.tickTimerSec;
      var isWarning = !isCritical && state.remainingSec <= TH.CONFIG.criticalTimerSec;

      if (this.els.timerFill) {
        this.els.timerFill.style.width = pct.toFixed(2) + '%';
        this.els.timerFill.classList.toggle('warning', isWarning);
        this.els.timerFill.classList.toggle('critical', isCritical);
      }
      if (this.els.timerClock) {
        this.els.timerClock.textContent = formatClock(state.remainingSec);
        this.els.timerClock.classList.toggle('warning', isWarning);
        this.els.timerClock.classList.toggle('critical', isCritical);
      }

      // Hint button
      if (this.els.hintBtn) {
        var hintsLeft = TH.Hints.hintsRemaining;
        this.els.hintBtn.textContent = 'HINT (' + hintsLeft + ') [H]';
        this.els.hintBtn.disabled = state.status !== 'playing' || hintsLeft <= 0 || remain <= 0;
      }

      // Diegetic ledger stamp bar (one box per difference in current scene)
      if (this.els.stamps && scene) {
        var diffs = scene.differences || [];
        var stampsHtml = '';
        for (var d = 0; d < diffs.length; d++) {
          var isFound = Boolean(state.foundMap && state.foundMap[diffs[d].id]);
          stampsHtml +=
            '<span class="stamp-box' +
            (isFound ? ' found' : '') +
            '">' +
            (isFound ? '\u2713' + (d + 1) : String(d + 1)) +
            '</span>';
        }
        this.els.stamps.innerHTML = stampsHtml;
      }

      // Scene unlock tabs
      if (this.els.sceneTabs) {
        for (var i = 0; i < this.els.sceneTabs.length; i++) {
          var btn = this.els.sceneTabs[i];
          var idx = parseInt(btn.getAttribute('data-scene'), 10);
          var unlocked = idx <= state.unlockedUpTo;
          btn.classList.toggle('active', idx === state.sceneIndex);
          btn.classList.toggle('locked', !unlocked);
          btn.disabled = !unlocked;
        }
      }
    },

    computeSummary: function (state, scene) {
      var total = scene.differences.length;
      var totalClicks = state.foundCount + state.wrongClicks;
      var accuracy = totalClicks > 0 ? Math.round((state.foundCount / totalClicks) * 100) : 100;
      var elapsedSec = Math.max(1, state.timeLimit - state.remainingSec);
      var hintsUsed = TH.Hints.hintsUsed;
      var timeBonus = Math.round(state.remainingSec * TH.CONFIG.timeBonusPerSec);
      var remainRatio = state.timeLimit > 0 ? state.remainingSec / state.timeLimit : 0;

      var stars = 1;
      if (accuracy >= 80 && hintsUsed <= 1 && remainRatio >= 0.25) {
        stars = 3;
      } else if (accuracy >= 60 || remainRatio >= 0.12) {
        stars = 2;
      }

      var grade = 'C';
      if (stars === 3 && accuracy >= 90) {
        grade = 'S';
      } else if (stars === 3 || (stars === 2 && accuracy >= 80)) {
        grade = 'A';
      } else if (stars === 2) {
        grade = 'B';
      }

      return {
        totalDiffs: total,
        elapsedSec: elapsedSec,
        remainingSec: state.remainingSec,
        accuracy: accuracy,
        hintsUsed: hintsUsed,
        timeBonus: timeBonus,
        stars: stars,
        grade: grade,
        totalScore: state.score + timeBonus
      };
    },

    hideOverlays: function () {
      if (this.els.modalBackdrop) this.els.modalBackdrop.hidden = true;
      if (this.els.completeCard) this.els.completeCard.hidden = true;
      if (this.els.timeoutBar) this.els.timeoutBar.hidden = true;
    },

    showCompleteModal: function (summary, scene, hasNextScene) {
      if (this.els.timeoutBar) this.els.timeoutBar.hidden = true;
      if (this.els.modalBackdrop) this.els.modalBackdrop.hidden = false;
      if (this.els.completeCard) this.els.completeCard.hidden = false;

      if (this.els.completeFolio) {
        this.els.completeFolio.textContent = scene.folio + ' · LEDGER VERIFIED';
      }
      if (this.els.completeTitle) {
        this.els.completeTitle.textContent = scene.title.toUpperCase() + ' COMPLETE';
      }
      if (this.els.completeStars) {
        var starsHtml = '';
        for (var s = 1; s <= 3; s++) {
          starsHtml += s <= summary.stars
            ? '<span class="star-filled" aria-hidden="true">&#9733;</span>'
            : '<span class="star-empty" aria-hidden="true">&#9734;</span>';
        }
        this.els.completeStars.innerHTML = starsHtml;
        this.els.completeStars.setAttribute('aria-label', summary.stars + ' of 3 stars');
      }
      if (this.els.completeGrade) {
        this.els.completeGrade.textContent = summary.grade || 'A';
      }
      if (this.els.completeFolios) {
        var manifest = (TH.CONFIG && TH.CONFIG.sceneManifest) || [];
        var currentOrder = (scene && scene.order) || 1;
        var folioHtml = '';
        for (var f = 0; f < manifest.length; f++) {
          var item = manifest[f];
          var cls = 'folio-stamp';
          var statusText = 'LOCKED';
          if (item.order <= currentOrder) {
            cls += ' done';
            statusText = 'DONE';
          } else if (item.order === currentOrder + 1) {
            cls += ' next';
            statusText = 'NEXT';
          }
          folioHtml +=
            '<span class="' +
            cls +
            '">' +
            item.folio +
            ' \u00b7 ' +
            statusText +
            '</span>';
        }
        this.els.completeFolios.innerHTML = folioHtml;
      }
      if (this.els.completeTime) {
        this.els.completeTime.textContent = formatElapsed(summary.elapsedSec);
      }
      if (this.els.completeAccuracy) {
        this.els.completeAccuracy.textContent = summary.accuracy + '%';
      }
      if (this.els.completeHints) {
        this.els.completeHints.textContent = summary.hintsUsed + ' / ' + TH.CONFIG.hintsPerScene;
      }
      if (this.els.completeBonus) {
        this.els.completeBonus.textContent = '+' + summary.timeBonus;
      }
      if (this.els.completeScore) {
        this.els.completeScore.textContent = String(summary.totalScore);
      }
      if (this.els.btnNextScene) {
        this.els.btnNextScene.textContent = hasNextScene
          ? 'NEXT SCENE \u2192'
          : 'NEW VOYAGE (HARBOR)';
      }
    },

    showTimeoutOverlay: function (state, scene) {
      if (this.els.modalBackdrop) this.els.modalBackdrop.hidden = true;
      if (this.els.completeCard) this.els.completeCard.hidden = true;
      if (this.els.timeoutBar) this.els.timeoutBar.hidden = false;

      var total = scene ? scene.differences.length : 0;
      var missed = Math.max(0, total - state.foundCount);
      if (this.els.timeoutStats) {
        this.els.timeoutStats.textContent =
          'FERRY DEPARTED · ' + state.foundCount + '/' + total +
          ' FOUND — ' + missed + ' REMAINING PULSING ON BOTH PLATES';
      }
    }
  };
})(window);
