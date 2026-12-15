(function (global) {
  'use strict';

  var TH = (global.TwinHarbors = global.TwinHarbors || {});

  var QUADRANT_LABELS = ['NW SECTOR', 'NE SECTOR', 'SW SECTOR', 'SE SECTOR'];

  TH.Hints = {
    hintsRemaining: TH.CONFIG.hintsPerScene,
    hintsUsed: 0,
    activeHint: null, // { quadrant, startedAt, durationMs, fixed }
    lastTargetId: null,

    reset: function () {
      this.hintsRemaining = TH.CONFIG.hintsPerScene;
      this.hintsUsed = 0;
      this.activeHint = null;
      this.lastTargetId = null;
    },

    setFixedHint: function (quadrant, remaining) {
      this.hintsRemaining = typeof remaining === 'number' ? remaining : 2;
      this.hintsUsed = Math.max(0, TH.CONFIG.hintsPerScene - this.hintsRemaining);
      this.activeHint = {
        quadrant: quadrant,
        startedAt: 0,
        durationMs: TH.CONFIG.hintDurationMs,
        fixed: true
      };
    },

    trigger: function (scene, foundMap, nowMs) {
      if (!scene || this.hintsRemaining <= 0) {
        return { triggered: false, reason: 'none-left' };
      }

      var unfound = [];
      var diffs = scene.differences || [];
      for (var i = 0; i < diffs.length; i++) {
        if (!foundMap[diffs[i].id]) {
          unfound.push(diffs[i]);
        }
      }
      if (unfound.length === 0) {
        return { triggered: false, reason: 'all-found' };
      }

      // Prefer a different unfound target if player triggers consecutive hints
      var chosen = unfound[0];
      if (unfound.length > 1 && chosen.id === this.lastTargetId) {
        chosen = unfound[1];
      }
      this.lastTargetId = chosen.id;

      var quadrant = TH.Differences.getQuadrant(chosen);
      this.hintsRemaining -= 1;
      this.hintsUsed += 1;
      this.activeHint = {
        quadrant: quadrant,
        startedAt: nowMs,
        durationMs: TH.CONFIG.hintDurationMs,
        fixed: false
      };

      return {
        triggered: true,
        quadrant: quadrant,
        penaltySec: TH.CONFIG.hintPenaltySec
      };
    },

    isActive: function (nowMs) {
      if (!this.activeHint) return false;
      if (this.activeHint.fixed) return true;
      var elapsed = nowMs - this.activeHint.startedAt;
      if (elapsed >= this.activeHint.durationMs) {
        this.activeHint = null;
        return false;
      }
      return elapsed >= 0;
    },

    drawQuadrantPulse: function (ctx, nowMs) {
      if (!this.isActive(nowMs)) return;

      var q = this.activeHint.quadrant;
      var halfW = TH.CONFIG.panelWidth / 2;
      var halfH = TH.CONFIG.panelHeight / 2;
      var qx = (q % 2) * halfW;
      var qy = Math.floor(q / 2) * halfH;

      var pulse;
      var fade = 1;
      if (this.activeHint.fixed) {
        pulse = 0.78;
      } else {
        var elapsed = nowMs - this.activeHint.startedAt;
        var t = elapsed / this.activeHint.durationMs;
        pulse = 0.5 + 0.5 * Math.sin(elapsed * 0.014);
        fade = t > 0.8 ? (1 - t) / 0.2 : 1;
      }

      var pad = 6;
      var rx = qx + pad;
      var ry = qy + pad;
      var rw = halfW - pad * 2;
      var rh = halfH - pad * 2;

      ctx.save();
      ctx.globalAlpha = fade;

      // Subtle pulsing amber quadrant wash (~0.10 alpha so scene detail stays crisp)
      ctx.fillStyle = 'rgba(240, 165, 31, ' + (0.05 + pulse * 0.06).toFixed(3) + ')';
      ctx.fillRect(rx, ry, rw, rh);

      // Dashed amber quadrant outline
      ctx.strokeStyle = 'rgba(255, 190, 61, ' + (0.62 + pulse * 0.36).toFixed(3) + ')';
      ctx.lineWidth = 2.6;
      ctx.setLineDash([10, 6]);
      ctx.strokeRect(rx + 1, ry + 1, rw - 2, rh - 2);
      ctx.setLineDash([]);

      // Solid amber corner brackets
      var b = 18;
      ctx.strokeStyle = TH.CONFIG.palette.amberBright;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      // TL
      ctx.moveTo(rx, ry + b);
      ctx.lineTo(rx, ry);
      ctx.lineTo(rx + b, ry);
      // TR
      ctx.moveTo(rx + rw - b, ry);
      ctx.lineTo(rx + rw, ry);
      ctx.lineTo(rx + rw, ry + b);
      // BL
      ctx.moveTo(rx, ry + rh - b);
      ctx.lineTo(rx, ry + rh);
      ctx.lineTo(rx + b, ry + rh);
      // BR
      ctx.moveTo(rx + rw - b, ry + rh);
      ctx.lineTo(rx + rw, ry + rh);
      ctx.lineTo(rx + rw, ry + rh - b);
      ctx.stroke();

      // Subtle sector tag inside quadrant corner
      var label = 'HINT · ' + (QUADRANT_LABELS[q] || 'SECTOR');
      ctx.font = 'bold 11px "Courier New", Courier, monospace';
      var tagW = 114;
      var tagH = 20;
      var tagX = rx + 10;
      var tagY = ry + 10;
      ctx.fillStyle = 'rgba(9, 17, 31, 0.86)';
      ctx.fillRect(tagX, tagY, tagW, tagH);
      ctx.strokeStyle = TH.CONFIG.palette.amberBright;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(tagX, tagY, tagW, tagH);
      ctx.fillStyle = TH.CONFIG.palette.amberBright;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, tagX + tagW / 2, tagY + tagH / 2 + 0.5);

      ctx.restore();
    }
  };
})(window);
