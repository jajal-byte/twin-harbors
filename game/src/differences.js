(function (global) {
  'use strict';

  var TH = (global.TwinHarbors = global.TwinHarbors || {});

  function cloneValue(val) {
    if (Array.isArray(val)) {
      var outArr = [];
      for (var i = 0; i < val.length; i++) {
        outArr.push(cloneValue(val[i]));
      }
      return outArr;
    }
    if (val && typeof val === 'object') {
      var outObj = {};
      var keys = Object.keys(val);
      for (var k = 0; k < keys.length; k++) {
        var key = keys[k];
        outObj[key] = cloneValue(val[key]);
      }
      return outObj;
    }
    return val;
  }

  function applyPatch(el, patch) {
    if (!el || !patch) return;
    var keys = Object.keys(patch);
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      el[key] = cloneValue(patch[key]);
    }
  }

  function pointInZone(x, y, zone) {
    if (!zone) return { hit: false, distSq: Infinity };
    var dx = x - zone.x;
    var dy = y - zone.y;
    var rx = zone.rx || zone.r || 24;
    var ry = zone.ry || zone.r || 24;
    var norm = (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry);
    return {
      hit: norm <= 1,
      distSq: dx * dx + dy * dy
    };
  }

  TH.Differences = {
    buildTonightElements: function (scene) {
      var cloned = cloneValue(scene.elements || []);
      var byId = {};
      for (var i = 0; i < cloned.length; i++) {
        byId[cloned[i].id] = cloned[i];
      }

      var diffs = scene.differences || [];
      for (var d = 0; d < diffs.length; d++) {
        var diff = diffs[d];
        var target = byId[diff.targetId];
        if (target) {
          if (diff.changes) {
            applyPatch(target, diff.changes);
          }
          if (typeof diff.dx === 'number') {
            target.x = (target.x || 0) + diff.dx;
          }
          if (typeof diff.dy === 'number') {
            target.y = (target.y || 0) + diff.dy;
          }
        }
        if (Array.isArray(diff.extraChanges)) {
          for (var e = 0; e < diff.extraChanges.length; e++) {
            var extra = diff.extraChanges[e];
            var extraTarget = byId[extra.targetId];
            if (extraTarget) {
              applyPatch(extraTarget, extra.changes);
            }
          }
        }
      }

      return cloned;
    },

    getMarker: function (diff, panelSide) {
      if (panelSide === 'tonight' && diff.tonightMarker) {
        return diff.tonightMarker;
      }
      if (diff.marker) {
        return diff.marker;
      }
      var z = diff.zone || { x: 0, y: 0, r: 24 };
      return {
        x: z.x,
        y: z.y,
        r: Math.max(20, Math.min(36, Math.round(((z.rx || z.r || 24) + (z.ry || z.r || 24)) * 0.5)))
      };
    },

    hitTest: function (scene, x, y, foundMap) {
      var diffs = scene.differences || [];
      var bestUnfound = null;
      var bestUnfoundDist = Infinity;
      var hitAlreadyFound = null;

      for (var i = 0; i < diffs.length; i++) {
        var diff = diffs[i];
        var primary = pointInZone(x, y, diff.zone);
        var alt = diff.altZone ? pointInZone(x, y, diff.altZone) : { hit: false, distSq: Infinity };

        if (primary.hit || alt.hit) {
          var distSq = Math.min(primary.distSq, alt.distSq);
          if (foundMap && foundMap[diff.id]) {
            hitAlreadyFound = diff;
          } else if (distSq < bestUnfoundDist) {
            bestUnfound = diff;
            bestUnfoundDist = distSq;
          }
        }
      }

      if (bestUnfound) {
        return { status: 'found', diff: bestUnfound };
      }
      if (hitAlreadyFound) {
        return { status: 'already-found', diff: hitAlreadyFound };
      }
      return { status: 'miss', diff: null };
    },

    getQuadrant: function (diff) {
      var m = this.getMarker(diff, 'ledger');
      var halfW = TH.CONFIG.panelWidth / 2;
      var halfH = TH.CONFIG.panelHeight / 2;
      var col = m.x < halfW ? 0 : 1;
      var row = m.y < halfH ? 0 : 1;
      return row * 2 + col; // 0: TL, 1: TR, 2: BL, 3: BR
    }
  };
})(window);
