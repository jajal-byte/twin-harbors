(function (global) {
  'use strict';

  var TH = (global.TwinHarbors = global.TwinHarbors || {});

  function getParams() {
    var search = (global.location && global.location.search) || '';
    var params = new URLSearchParams(search);
    var shot = (params.get('shot') || '').trim().toLowerCase();
    var seedRaw = parseInt(params.get('seed') || '1', 10);
    var seed = isNaN(seedRaw) ? 1 : seedRaw;
    return { shot: shot, seed: seed };
  }

  function markFirstNDifferences(scene, n, state) {
    state.foundMap = {};
    var count = Math.min(n, scene.differences.length);
    for (var i = 0; i < count; i++) {
      state.foundMap[scene.differences[i].id] = { foundAt: 0 };
    }
    state.foundCount = count;
  }

  TH.Shots = {
    getActiveShot: function () {
      var p = getParams();
      if (
        p.shot === 'cover' ||
        p.shot === 'harbor' ||
        p.shot === 'observatory' ||
        p.shot === 'complete'
      ) {
        return p;
      }
      return null;
    },

    applyIfRequested: function (app) {
      var active = this.getActiveShot();
      if (!active) return false;

      var shot = active.shot;
      var state = app.state;

      if (shot === 'harbor') {
        // Dawn Harbor mid-hunt: 2/7 found ringed on both panels, ~75% timer, 3 hints
        state.unlockedUpTo = 0;
        app.loadScene(0, false);
        var harborScene = app.getCurrentScene();
        markFirstNDifferences(harborScene, 2, state);
        state.streak = 2;
        state.score = 335;
        state.wrongClicks = 0;
        state.frozen = true;
        state.fixedPulse = 0.85;
        state.remainingSec = Math.round(harborScene.timeLimit * 0.75); // 90s / 120s = 75%
        TH.Hints.reset();
        TH.HudTimer.renderHud(state, harborScene);
        app.renderFrame(1000);
      } else if (shot === 'cover') {
        // Lantern Market mid-hunt: 4/10 found ringed on both panels, ~60% timer, 2 hints left
        state.unlockedUpTo = 1;
        state.score = 1320; // Carried over from Dawn Harbor
        app.loadScene(1, true);
        var marketScene = app.getCurrentScene();
        markFirstNDifferences(marketScene, 4, state);
        state.streak = 2;
        state.score = 1990;
        state.wrongClicks = 1;
        state.remainingSec = Math.round(marketScene.timeLimit * 0.6); // 81s / 135s = 60%
        state.frozen = true;
        state.fixedPulse = 0.85;
        TH.Hints.reset();
        TH.Hints.hintsRemaining = 2;
        TH.Hints.hintsUsed = 1;
        // Park brass magnifier loupe over unfound bold center boat canopy diff on TONIGHT panel
        TH.InputMarks.setFixedLoupe('tonight', 302, 422);
        TH.HudTimer.renderHud(state, marketScene);
        app.renderFrame(1000);
      } else if (shot === 'observatory') {
        // The Observatory mid-hunt: 5/12 found, one hint quadrant pulsing visibly in a still frame
        state.unlockedUpTo = 2;
        state.score = 3150;
        app.loadScene(2, true);
        var obsScene = app.getCurrentScene();
        markFirstNDifferences(obsScene, 5, state);
        state.streak = 3;
        state.score = 4005;
        state.wrongClicks = 1;
        state.remainingSec = Math.round(obsScene.timeLimit * 0.52); // 78s / 150s
        state.frozen = true;
        state.fixedPulse = 0.85;
        // Pulse NE quadrant (quadrant 1) where unfound dome/telescope/moon differences sit
        TH.Hints.setFixedHint(1, 2);
        TH.HudTimer.renderHud(state, obsScene);
        app.renderFrame(1000);
      } else if (shot === 'complete') {
        // Lantern Market complete summary: 3 stars, score shown
        state.unlockedUpTo = 2;
        state.score = 1520;
        app.loadScene(1, true);
        var compScene = app.getCurrentScene();
        markFirstNDifferences(compScene, compScene.differences.length, state);
        state.status = 'complete';
        state.streak = 6;
        state.wrongClicks = 1; // 10/11 = 91% accuracy -> 3 stars
        state.remainingSec = 58; // 43% remaining -> 3 stars, elapsed 1m 17s
        state.score = 3680;
        state.frozen = true;
        state.fixedPulse = 0.85;
        TH.Hints.reset();
        TH.Hints.hintsRemaining = 2;
        TH.Hints.hintsUsed = 1;
        var summary = TH.HudTimer.computeSummary(state, compScene);
        state.score = summary.totalScore;
        TH.HudTimer.renderHud(state, compScene);
        TH.HudTimer.showCompleteModal(summary, compScene, true);
        app.renderFrame(1000);
      }

      if (document.documentElement) {
        document.documentElement.dataset.shot = shot;
        document.documentElement.dataset.seed = String(active.seed);
      }
      global.__TWIN_HARBORS_SHOT_READY__ = true;
      return true;
    }
  };
})(window);
