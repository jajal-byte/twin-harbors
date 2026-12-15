(function (global) {
  'use strict';

  var TH = (global.TwinHarbors = global.TwinHarbors || {});

  function clientToLogical(canvas, clientX, clientY) {
    var rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return { x: -1, y: -1 };
    }
    var x = ((clientX - rect.left) / rect.width) * TH.CONFIG.panelWidth;
    var y = ((clientY - rect.top) / rect.height) * TH.CONFIG.panelHeight;
    return { x: x, y: y };
  }

  TH.InputMarks = {
    wrongMarks: [], // { panelSide, x, y, createdAt }
    shakes: {
      ledger: 0,
      tonight: 0
    },

    bindCanvases: function (leftCanvas, rightCanvas, onPanelClick) {
      function attach(canvas, side) {
        canvas.addEventListener('pointerdown', function (ev) {
          if (ev.button !== 0) return;
          var pt = clientToLogical(canvas, ev.clientX, ev.clientY);
          if (pt.x < 0 || pt.y < 0 || pt.x > TH.CONFIG.panelWidth || pt.y > TH.CONFIG.panelHeight) {
            return;
          }
          onPanelClick(side, pt.x, pt.y);
        });
      }

      attach(leftCanvas, 'ledger');
      attach(rightCanvas, 'tonight');
    },

    reset: function () {
      this.wrongMarks = [];
      this.shakes.ledger = 0;
      this.shakes.tonight = 0;
    },

    addWrongMark: function (panelSide, x, y, nowMs) {
      this.wrongMarks.push({
        panelSide: panelSide,
        x: x,
        y: y,
        createdAt: nowMs
      });
      this.shakes[panelSide] = nowMs;
    },

    getShakeTransform: function (panelSide, nowMs) {
      var started = this.shakes[panelSide] || 0;
      var elapsed = nowMs - started;
      var duration = 260;
      if (started <= 0 || elapsed >= duration || elapsed < 0) {
        return { dx: 0, dy: 0 };
      }
      var decay = 1 - elapsed / duration;
      var amp = 5.5 * decay;
      var dx = Math.sin(elapsed * 0.075) * amp;
      var dy = Math.cos(elapsed * 0.055) * (amp * 0.35);
      return { dx: dx, dy: dy };
    },

    drawFoundRings: function (ctx, scene, foundMap, panelSide, nowMs, fixedPulse) {
      var diffs = scene.differences || [];
      var pal = TH.CONFIG.palette;

      for (var i = 0; i < diffs.length; i++) {
        var diff = diffs[i];
        var foundEntry = foundMap[diff.id];
        if (!foundEntry) continue;

        var m = TH.Differences.getMarker(diff, panelSide);
        var age = Math.max(0, nowMs - (foundEntry.foundAt || 0));
        var pulse =
          typeof fixedPulse === 'number'
            ? fixedPulse
            : 0.5 + 0.5 * Math.sin(nowMs * 0.0052 + i * 0.9);
        var baseR = m.r || 26;
        var ringR = baseR + pulse * 3.2;

        ctx.save();

        // Outer soft amber halo pulse
        ctx.strokeStyle = 'rgba(240, 165, 31, ' + (0.28 + pulse * 0.24).toFixed(3) + ')';
        ctx.lineWidth = 8.5;
        ctx.beginPath();
        ctx.arc(m.x, m.y, ringR + 1.5, 0, Math.PI * 2);
        ctx.stroke();

        // Dark ink backing ring for crisp contrast against ivory highlights
        ctx.strokeStyle = 'rgba(9, 17, 31, 0.78)';
        ctx.lineWidth = 5.2;
        ctx.beginPath();
        ctx.arc(m.x, m.y, ringR, 0, Math.PI * 2);
        ctx.stroke();

        // Primary amber ring
        ctx.strokeStyle = pal.amberBright;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(m.x, m.y, ringR, 0, Math.PI * 2);
        ctx.stroke();

        // Subtle cardinal cross-ticks on the ring (nautical compass-reticle feel)
        ctx.strokeStyle = pal.amber;
        ctx.lineWidth = 1.6;
        var tickIn = ringR - 4;
        var tickOut = ringR + 4;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y - tickOut);
        ctx.lineTo(m.x, m.y - tickIn);
        ctx.moveTo(m.x, m.y + tickIn);
        ctx.lineTo(m.x, m.y + tickOut);
        ctx.moveTo(m.x - tickOut, m.y);
        ctx.lineTo(m.x - tickIn, m.y);
        ctx.moveTo(m.x + tickIn, m.y);
        ctx.lineTo(m.x + tickOut, m.y);
        ctx.stroke();

        // Expanding discovery burst during first 450ms
        if (age < 450 && typeof fixedPulse !== 'number') {
          var bt = age / 450;
          ctx.strokeStyle = 'rgba(255, 190, 61, ' + ((1 - bt) * 0.75).toFixed(3) + ')';
          ctx.lineWidth = 2.4 * (1 - bt * 0.5);
          ctx.beginPath();
          ctx.arc(m.x, m.y, baseR + bt * 24, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.restore();
      }
    },

    drawMissedRevealRings: function (ctx, scene, foundMap, panelSide, nowMs) {
      var diffs = scene.differences || [];
      var pulse = 0.5 + 0.5 * Math.sin(nowMs * 0.009);

      for (var i = 0; i < diffs.length; i++) {
        var diff = diffs[i];
        if (foundMap[diff.id]) continue;

        var m = TH.Differences.getMarker(diff, panelSide);
        var r = (m.r || 26) + pulse * 4;

        ctx.save();
        ctx.setLineDash([6, 4]);
        ctx.strokeStyle = 'rgba(201, 60, 60, ' + (0.55 + pulse * 0.45).toFixed(3) + ')';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(m.x, m.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    },

    drawWrongMarks: function (ctx, panelSide, nowMs) {
      var duration = 780;
      var active = [];
      for (var i = 0; i < this.wrongMarks.length; i++) {
        var mark = this.wrongMarks[i];
        var age = nowMs - mark.createdAt;
        if (age < duration) {
          active.push(mark);
        }
        if (mark.panelSide !== panelSide || age < 0 || age >= duration) continue;

        var t = age / duration;
        var alpha = 1 - t * t;
        var size = 12 + t * 3;
        var rise = t * 14;

        ctx.save();
        ctx.globalAlpha = alpha;

        // Backing shadow for red X
        ctx.strokeStyle = 'rgba(9, 17, 31, 0.85)';
        ctx.lineWidth = 5.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(mark.x - size, mark.y - size);
        ctx.lineTo(mark.x + size, mark.y + size);
        ctx.moveTo(mark.x + size, mark.y - size);
        ctx.lineTo(mark.x - size, mark.y + size);
        ctx.stroke();

        // Crisp red X
        ctx.strokeStyle = TH.CONFIG.palette.dangerRed;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(mark.x - size, mark.y - size);
        ctx.lineTo(mark.x + size, mark.y + size);
        ctx.moveTo(mark.x + size, mark.y - size);
        ctx.lineTo(mark.x - size, mark.y + size);
        ctx.stroke();

        // Floating -5s penalty readout
        var labelX = Math.min(TH.CONFIG.panelWidth - 28, Math.max(28, mark.x));
        var labelY = Math.max(22, mark.y - 18 - rise);
        ctx.font = 'bold 13px "Courier New", Courier, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(9, 17, 31, 0.85)';
        ctx.fillText('-' + TH.CONFIG.wrongClickPenaltySec + 's', labelX + 1, labelY + 1);
        ctx.fillStyle = '#f26a6a';
        ctx.fillText('-' + TH.CONFIG.wrongClickPenaltySec + 's', labelX, labelY);

        ctx.restore();
      }
      this.wrongMarks = active;
    }
  };
})(window);
