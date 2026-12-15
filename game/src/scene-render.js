(function (global) {
  'use strict';

  var TH = (global.TwinHarbors = global.TwinHarbors || {});

  function drawSkyAndWater(ctx, scene, w, h) {
    var bd = scene.backdrop;
    var hy = scene.horizonY;

    // Sky gradient
    var skyGrad = ctx.createLinearGradient(0, 0, 0, hy);
    skyGrad.addColorStop(0, bd.skyTop);
    skyGrad.addColorStop(0.62, bd.skyMid);
    skyGrad.addColorStop(1, bd.skyHorizon);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, hy + 2);

    // Optional warm archival ochre horizon glow
    if (bd.horizonGlow) {
      var glowGrad = ctx.createLinearGradient(0, hy - 86, 0, hy + 8);
      glowGrad.addColorStop(0, 'rgba(208, 158, 92, 0)');
      glowGrad.addColorStop(0.72, bd.horizonGlow);
      glowGrad.addColorStop(1, 'rgba(208, 158, 92, 0.04)');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, hy - 86, w, 94);
    }

    // Subtle horizon coastal mist band
    if (bd.mistAlpha > 0) {
      var mistGrad = ctx.createLinearGradient(0, hy - 38, 0, hy + 18);
      mistGrad.addColorStop(0, 'rgba(92, 162, 168, 0)');
      mistGrad.addColorStop(0.65, 'rgba(116, 178, 180, ' + bd.mistAlpha + ')');
      mistGrad.addColorStop(1, 'rgba(28, 86, 98, 0)');
      ctx.fillStyle = mistGrad;
      ctx.fillRect(0, hy - 38, w, 56);
    }

    // Teal harbor water
    var waterGrad = ctx.createLinearGradient(0, hy, 0, h);
    waterGrad.addColorStop(0, bd.waterTop);
    waterGrad.addColorStop(0.45, bd.waterMid);
    waterGrad.addColorStop(1, bd.waterBottom);
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, hy, w, h - hy);

    // Subtle archival halftone dots & paper grain in sky and water (matches cream ledger frame)
    ctx.save();
    ctx.fillStyle = 'rgba(243, 234, 216, 0.045)';
    var dotStep = 14;
    for (var gy = 8; gy < h - 8; gy += dotStep) {
      var xOff = ((gy / dotStep) % 2) * (dotStep * 0.5);
      for (var gx = 6 + xOff; gx < w - 6; gx += dotStep) {
        ctx.fillRect(gx, gy, 1.4, 1.4);
      }
    }
    var grainRng = TH.createRng((scene.seed || 1) * 97 + 13);
    for (var g = 0; g < 140; g++) {
      var px = grainRng() * w;
      var py = grainRng() * h;
      ctx.fillStyle =
        g % 2 === 0 ? 'rgba(243, 234, 216, 0.05)' : 'rgba(12, 26, 34, 0.06)';
      ctx.fillRect(px, py, 1.6, 1.6);
    }
    ctx.restore();

    // Subtle horizon ink rule
    ctx.strokeStyle = 'rgba(232, 224, 206, 0.28)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, hy + 0.5);
    ctx.lineTo(w, hy + 0.5);
    ctx.stroke();

    // Deterministic gentle water ripples
    var rng = TH.createRng((scene.seed || 1) * 31 + 7);
    ctx.save();
    for (var i = 0; i < 64; i++) {
      var ry = hy + 8 + Math.pow(rng(), 1.35) * (h - hy - 16);
      var rx = rng() * w;
      var rLen = 14 + rng() * 38;
      var depthFactor = (ry - hy) / (h - hy);
      ctx.strokeStyle =
        i % 3 === 0
          ? 'rgba(154, 212, 212, ' + (0.1 + depthFactor * 0.09).toFixed(3) + ')'
          : 'rgba(10, 28, 36, ' + (0.18 + depthFactor * 0.1).toFixed(3) + ')';
      ctx.lineWidth = 1.1 + depthFactor * 0.8;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + rLen, ry);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawGlowHalo(ctx, x, y, rIn, rOut, cIn, cOut) {
    var g = ctx.createRadialGradient(x, y, rIn, x, y, rOut);
    g.addColorStop(0, cIn);
    g.addColorStop(1, cOut || 'rgba(246, 240, 220, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rOut, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawRippleReflection(ctx, x, startY, width, height, color, alpha) {
    ctx.save();
    ctx.fillStyle = color;
    var bands = Math.max(4, Math.floor(height / 6));
    for (var i = 0; i < bands; i++) {
      var t = i / bands;
      var by = startY + t * height;
      var bw = width * (1 - t * 0.45) + Math.sin(i * 1.9) * 4;
      var bx = x - bw / 2 + Math.cos(i * 2.3) * 2.5;
      ctx.globalAlpha = alpha * (1 - t * 0.78);
      ctx.fillRect(bx, by, Math.max(4, bw), 2.5);
    }
    ctx.restore();
  }

  var renderers = {
    stars: function (ctx, el, scene, w) {
      var rng = TH.createRng(el.seed || 99);
      var count = el.count || 30;
      var maxY = el.maxY || scene.horizonY - 60;
      ctx.save();
      for (var i = 0; i < count; i++) {
        var sx = 12 + rng() * (w - 24);
        var sy = 10 + rng() * (maxY - 12);
        var sr = 0.7 + rng() * 1.35;
        ctx.globalAlpha = 0.35 + rng() * 0.55;
        ctx.fillStyle = el.color || '#eae4d4';
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    },

    moon: function (ctx, el) {
      var r = (el.radius || 22) * (el.scale || 1);
      ctx.save();
      ctx.translate(el.x, el.y);
      if (el.flipX) ctx.scale(-1, 1);

      // Soft pearl halo
      drawGlowHalo(ctx, 0, 0, r * 0.5, r * 2.7, el.haloColor || 'rgba(220, 232, 232, 0.2)', 'rgba(220, 232, 232, 0)');

      // Crescent via off-angle clip or layered arc
      ctx.fillStyle = el.color || '#f4eedb';
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();

      if (el.phase && el.phase > 0.05) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = el.cutColor || '#0c182c';
        ctx.beginPath();
        ctx.arc(r * (0.58 - el.phase * 0.35), -r * 0.14, r * 0.88, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    },

    cloud: function (ctx, el) {
      var s = el.scale || 1;
      var cw = (el.width || 110) * s;
      var ch = (el.height || 20) * s;
      ctx.save();
      ctx.translate(el.x, el.y);
      ctx.fillStyle = el.color || 'rgba(34, 62, 84, 0.6)';
      ctx.beginPath();
      ctx.ellipse(0, 0, cw * 0.5, ch * 0.45, 0, 0, Math.PI * 2);
      ctx.ellipse(-cw * 0.22, -ch * 0.2, cw * 0.26, ch * 0.45, 0, 0, Math.PI * 2);
      ctx.ellipse(cw * 0.18, -ch * 0.16, cw * 0.28, ch * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },

    hills: function (ctx, el) {
      var pts = el.points || [];
      if (pts.length < 3) return;
      ctx.save();
      ctx.fillStyle = el.color || '#0e1d30';
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (var i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i][0], pts[i][1]);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    },

    lighthouse: function (ctx, el, scene) {
      var s = el.scale || 1;
      var h = (el.height || 120) * s;
      var bw = (el.baseWidth || 28) * s;
      var tw = bw * 0.58;
      var baseY = el.y;
      var topY = baseY - h;

      ctx.save();

      // Water reflection beneath rock point
      if (el.reflection !== false) {
        drawRippleReflection(
          ctx,
          el.x,
          Math.max(baseY + 8, scene.horizonY + 8),
          bw * 1.25,
          h * 0.72,
          el.bodyColor || '#eae1cd',
          0.32
        );
        if (el.lit !== false) {
          drawRippleReflection(
            ctx,
            el.x + 12 * s,
            Math.max(baseY + 14, scene.horizonY + 14),
            bw * 0.9,
            h * 0.55,
            '#f8efd4',
            0.22
          );
        }
      }

      // Rocky promontory base
      ctx.fillStyle = '#0d1b2c';
      ctx.beginPath();
      ctx.moveTo(el.x - bw * 1.45, baseY + 12);
      ctx.lineTo(el.x - bw * 0.95, baseY - 8);
      ctx.lineTo(el.x + bw * 0.9, baseY - 6);
      ctx.lineTo(el.x + bw * 1.5, baseY + 12);
      ctx.closePath();
      ctx.fill();

      // Light beam (pale ivory, not amber)
      if (el.lit !== false) {
        var dir = el.flipX ? -1 : (el.beamDir || 1);
        var beamY = topY + 13 * s;
        var grad = ctx.createLinearGradient(el.x, beamY, el.x + dir * 185 * s, beamY - 26 * s);
        grad.addColorStop(0, 'rgba(244, 238, 217, 0.36)');
        grad.addColorStop(1, 'rgba(244, 238, 217, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(el.x, beamY - 3 * s);
        ctx.lineTo(el.x + dir * 185 * s, beamY - 40 * s);
        ctx.lineTo(el.x + dir * 185 * s, beamY + 14 * s);
        ctx.lineTo(el.x, beamY + 4 * s);
        ctx.closePath();
        ctx.fill();
      }

      // Tapered tower body
      ctx.fillStyle = el.bodyColor || '#eae1cd';
      ctx.beginPath();
      ctx.moveTo(el.x - bw / 2, baseY - 4);
      ctx.lineTo(el.x - tw / 2, topY + 24 * s);
      ctx.lineTo(el.x + tw / 2, topY + 24 * s);
      ctx.lineTo(el.x + bw / 2, baseY - 4);
      ctx.closePath();
      ctx.fill();

      // Painted horizontal stripes clipped to tower (bold archival bands)
      ctx.save();
      ctx.clip();
      ctx.fillStyle = el.stripeColor || '#c84b36';
      ctx.fillRect(el.x - bw, topY + 38 * s, bw * 2, 22 * s);
      ctx.fillRect(el.x - bw, topY + 76 * s, bw * 2, 22 * s);
      // Right-side shading for volume
      ctx.fillStyle = 'rgba(10, 20, 36, 0.2)';
      ctx.fillRect(el.x + 2 * s, topY, bw, h);
      ctx.restore();

      // Tower outline
      ctx.strokeStyle = '#101d28';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(el.x - bw / 2, baseY - 4);
      ctx.lineTo(el.x - tw / 2, topY + 24 * s);
      ctx.lineTo(el.x + tw / 2, topY + 24 * s);
      ctx.lineTo(el.x + bw / 2, baseY - 4);
      ctx.stroke();

      // Gallery deck
      ctx.fillStyle = el.roofColor || '#1a2e47';
      ctx.fillRect(el.x - tw * 0.72, topY + 21 * s, tw * 1.44, 5 * s);

      // Lantern glass room
      ctx.fillStyle = el.lit !== false ? '#f6f0dc' : '#263a52';
      ctx.fillRect(el.x - tw * 0.44, topY + 8 * s, tw * 0.88, 13 * s);
      ctx.strokeStyle = '#15253b';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(el.x - tw * 0.44, topY + 8 * s, tw * 0.88, 13 * s);

      // Cupola dome & finial
      ctx.fillStyle = el.roofColor || '#1a2e47';
      ctx.beginPath();
      ctx.moveTo(el.x - tw * 0.56, topY + 8 * s);
      ctx.quadraticCurveTo(el.x, topY - 6 * s, el.x + tw * 0.56, topY + 8 * s);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(el.x, topY - 1 * s);
      ctx.lineTo(el.x, topY - 9 * s);
      ctx.stroke();

      ctx.restore();
    },

    building: function (ctx, el, scene) {
      var x = el.x;
      var y = el.y;
      var w = el.width;
      var h = el.height;

      ctx.save();

      // Quay stone foundation down to waterline
      ctx.fillStyle = '#142336';
      ctx.fillRect(x - 6, y + h - 2, w + 12, Math.max(16, scene.horizonY - (y + h) + 22));

      if (el.reflection !== false) {
        drawRippleReflection(ctx, x + w / 2, Math.max(y + h + 14, scene.horizonY + 12), w * 0.9, 44, '#0c1d2b', 0.34);
      }

      // Chimney
      if (el.chimney) {
        ctx.fillStyle = '#182b42';
        ctx.fillRect(x + w - 24, y - 22, 12, 24);
        ctx.fillStyle = el.trimColor || '#c9bfa8';
        ctx.fillRect(x + w - 26, y - 24, 16, 3);
      }

      // Main walls
      ctx.fillStyle = el.wallColor || '#1d324d';
      ctx.fillRect(x, y, w, h);

      // Subtle vertical plank/stone shading
      ctx.fillStyle = 'rgba(9, 17, 31, 0.22)';
      ctx.fillRect(x + w * 0.68, y, w * 0.32, h);

      // Roof
      ctx.fillStyle = el.roofColor || '#2d4666';
      if (el.roofStyle === 'gable') {
        ctx.beginPath();
        ctx.moveTo(x - 7, y + 2);
        ctx.lineTo(x + w / 2, y - 26);
        ctx.lineTo(x + w + 7, y + 2);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#101d2e';
        ctx.lineWidth = 2.2;
        ctx.stroke();
      } else {
        ctx.fillRect(x - 4, y - 8, w + 8, 10);
      }

      // Eave trim
      ctx.fillStyle = el.trimColor || '#c9bfa8';
      ctx.fillRect(x - 4, y, w + 8, 3.5);

      // Building outline
      ctx.strokeStyle = '#0e1b2c';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(x, y, w, h);

      ctx.restore();
    },

    window: function (ctx, el) {
      var x = el.x;
      var y = el.y;
      var w = el.width || 16;
      var h = el.height || 20;

      ctx.save();
      if (el.lit) {
        // Subtle outer glow
        ctx.fillStyle = 'rgba(244, 238, 217, 0.16)';
        ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
      }

      ctx.fillStyle = el.lit ? (el.litColor || '#f4eed9') : (el.darkColor || '#122136');
      ctx.fillRect(x, y, w, h);

      // Frame and cross mullions
      ctx.strokeStyle = el.frameColor || '#101d2e';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(x, y, w, h);
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y);
      ctx.lineTo(x + w / 2, y + h);
      ctx.moveTo(x, y + h / 2);
      ctx.lineTo(x + w, y + h / 2);
      ctx.stroke();

      // Sill
      ctx.fillStyle = '#cfc5ae';
      ctx.fillRect(x - 2, y + h, w + 4, 2.5);
      ctx.restore();
    },

    sign: function (ctx, el) {
      var x = el.x;
      var y = el.y;
      var w = el.width || 52;
      var h = el.height || 18;

      ctx.save();
      ctx.fillStyle = el.bgColor || '#efe5cf';
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = el.borderColor || '#142338';
      ctx.lineWidth = 2.1;
      ctx.strokeRect(x, y, w, h);

      ctx.fillStyle = el.textColor || '#132136';
      ctx.font = 'bold ' + Math.round(h * 0.56) + 'px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(el.text || '', x + w / 2, y + h / 2 + 0.5);
      ctx.restore();
    },

    crane: function (ctx, el) {
      var s = el.scale || 1;
      var h = (el.height || 84) * s;
      var boom = (el.boomLength || 60) * s;
      ctx.save();
      ctx.translate(el.x, el.y);
      if (el.flipX) ctx.scale(-1, 1);

      ctx.strokeStyle = el.color || '#344f6e';
      ctx.lineWidth = 2.6 * s;

      // A-frame base
      ctx.beginPath();
      ctx.moveTo(-14 * s, 0);
      ctx.lineTo(-5 * s, -h);
      ctx.lineTo(5 * s, -h);
      ctx.lineTo(14 * s, 0);
      ctx.stroke();

      // Lattice crossbars
      ctx.lineWidth = 1.3 * s;
      for (var gy = -16 * s; gy > -h + 8 * s; gy -= 16 * s) {
        var t = -gy / h;
        var half = 14 * s * (1 - t * 0.62);
        ctx.beginPath();
        ctx.moveTo(-half, gy);
        ctx.lineTo(half, gy - 12 * s);
        ctx.moveTo(half, gy);
        ctx.lineTo(-half, gy - 12 * s);
        ctx.stroke();
      }

      // Boom arm
      ctx.lineWidth = 3.2 * s;
      ctx.beginPath();
      ctx.moveTo(-18 * s, -h + 4 * s);
      ctx.lineTo(boom, -h - 24 * s);
      ctx.stroke();

      // Crane rigging lines (mast peak, topping lift & backstay)
      if (el.rigging !== false) {
        ctx.strokeStyle = '#d6ccb8';
        ctx.lineWidth = 1.2 * s;
        ctx.beginPath();
        // Top A-mast peak
        ctx.moveTo(0, -h);
        ctx.lineTo(0, -h - 22 * s);
        // Topping lift from peak to boom tip & mid-boom
        ctx.moveTo(0, -h - 22 * s);
        ctx.lineTo(boom - 2 * s, -h - 24 * s);
        ctx.moveTo(0, -h - 22 * s);
        ctx.lineTo(boom * 0.55, -h - 11 * s);
        // Rear stay to counterweight
        ctx.moveTo(0, -h - 22 * s);
        ctx.lineTo(-22 * s, -h + 4 * s);
        ctx.stroke();

        // Counterweight block
        ctx.fillStyle = '#253944';
        ctx.fillRect(-26 * s, -h + 1 * s, 10 * s, 9 * s);
        ctx.strokeStyle = '#0e1922';
        ctx.lineWidth = 1.4 * s;
        ctx.strokeRect(-26 * s, -h + 1 * s, 10 * s, 9 * s);
      }

      // Operator cab
      ctx.fillStyle = el.accentColor || '#d9ceb8';
      ctx.fillRect(-10 * s, -h - 4 * s, 16 * s, 14 * s);
      ctx.strokeStyle = '#101d26';
      ctx.lineWidth = 1.5 * s;
      ctx.strokeRect(-10 * s, -h - 4 * s, 16 * s, 14 * s);
      ctx.fillStyle = '#172940';
      ctx.fillRect(-6 * s, -h - 1 * s, 8 * s, 6 * s);

      // Cable & hook
      ctx.strokeStyle = '#d6ccb8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(boom - 4 * s, -h - 22 * s);
      ctx.lineTo(boom - 4 * s, -h + 24 * s);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(boom - 4 * s, -h + 27 * s, 3.5 * s, 0, Math.PI * 1.35);
      ctx.stroke();

      // Optional hanging cargo crate suspended from crane hook
      if (el.hangingCrate) {
        var cx = boom - 4 * s;
        var cy = -h + 31 * s;
        ctx.strokeStyle = '#c4ae86';
        ctx.lineWidth = 1.2 * s;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 2 * s);
        ctx.lineTo(cx - 8 * s, cy + 5 * s);
        ctx.moveTo(cx, cy - 2 * s);
        ctx.lineTo(cx + 8 * s, cy + 5 * s);
        ctx.stroke();

        ctx.fillStyle = '#8a6845';
        ctx.fillRect(cx - 10 * s, cy + 5 * s, 20 * s, 16 * s);
        ctx.strokeStyle = '#101d26';
        ctx.lineWidth = 1.8 * s;
        ctx.strokeRect(cx - 10 * s, cy + 5 * s, 20 * s, 16 * s);
        ctx.beginPath();
        ctx.moveTo(cx - 10 * s, cy + 5 * s);
        ctx.lineTo(cx + 10 * s, cy + 21 * s);
        ctx.moveTo(cx + 10 * s, cy + 5 * s);
        ctx.lineTo(cx - 10 * s, cy + 21 * s);
        ctx.stroke();
      }

      ctx.restore();
    },

    pier: function (ctx, el) {
      var x = el.x;
      var y = el.y;
      var w = el.width;
      var dh = el.deckHeight || 16;
      var count = el.pilingCount || 6;

      ctx.save();
      // Pilings going into the water
      var spacing = (w - 28) / Math.max(1, count - 1);
      for (var i = 0; i < count; i++) {
        var px = x + 16 + i * spacing;
        // Diagonal timber cross-bracing between pilings
        if (el.crossBracing && i < count - 1) {
          var nextPx = x + 16 + (i + 1) * spacing;
          ctx.strokeStyle = 'rgba(20, 34, 42, 0.72)';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(px + 2, y + dh + 6);
          ctx.lineTo(nextPx - 2, y + dh + 36);
          ctx.moveTo(nextPx - 2, y + dh + 6);
          ctx.lineTo(px + 2, y + dh + 36);
          ctx.stroke();
        }
        // Water reflection streak under each piling
        if (el.pilingReflections !== false) {
          drawRippleReflection(ctx, px, y + dh + 54, 12, 30, '#0a1f28', 0.42);
        }
        ctx.fillStyle = el.beamColor || '#222836';
        ctx.fillRect(px - 5, y + dh - 2, 10, 56);
        ctx.fillStyle = 'rgba(10, 20, 30, 0.35)';
        ctx.fillRect(px, y + dh - 2, 5, 56);
        ctx.strokeStyle = '#0e1922';
        ctx.lineWidth = 1.3;
        ctx.strokeRect(px - 5, y + dh - 2, 10, 56);

        // Subtle waterline foam ring around piling
        ctx.strokeStyle = 'rgba(156, 214, 214, 0.34)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(px - 11, y + dh + 52);
        ctx.lineTo(px + 11, y + dh + 52);
        ctx.stroke();
      }

      // Horizontal under-beam
      ctx.fillStyle = el.beamColor || '#222836';
      ctx.fillRect(x, y + dh - 3, w, 7);

      // Main planked deck
      ctx.fillStyle = el.deckColor || '#373b4a';
      ctx.fillRect(x, y, w, dh - 2);
      ctx.fillStyle = el.highlightColor || '#677487';
      ctx.fillRect(x, y, w, 2.5);

      // Plank joints
      ctx.strokeStyle = 'rgba(12, 18, 28, 0.45)';
      ctx.lineWidth = 1;
      for (var pl = x + 18; pl < x + w; pl += 18) {
        ctx.beginPath();
        ctx.moveTo(pl, y);
        ctx.lineTo(pl, y + dh - 2);
        ctx.stroke();
      }
      ctx.restore();
    },

    'lamp-post': function (ctx, el) {
      var x = el.x;
      var y = el.y;
      var h = el.height || 54;
      var topY = y - h;

      ctx.save();
      // Reflection in water below pier
      if (el.lit !== false && el.reflection !== false) {
        drawRippleReflection(ctx, x, y + 66, 18, 52, el.glowColor || '#f5efdb', 0.28);
      }

      // Post
      ctx.strokeStyle = el.postColor || '#19283d';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, topY + 6);
      ctx.stroke();

      // Base pedestal
      ctx.fillStyle = el.postColor || '#19283d';
      ctx.fillRect(x - 5.5, y - 6, 11, 6);

      // Warm gaslamp glow halo when lit
      if (el.lit !== false) {
        drawGlowHalo(ctx, x, topY + 2, 2, 34, 'rgba(248, 230, 182, 0.62)', 'rgba(245, 224, 172, 0)');
      }

      // Lantern housing
      ctx.fillStyle = el.lit !== false ? (el.glowColor || '#f5efdb') : '#283c54';
      ctx.fillRect(x - 4.5, topY - 4, 9, 11);
      ctx.strokeStyle = el.postColor || '#19283d';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(x - 4.5, topY - 4, 9, 11);

      // Cap
      ctx.fillStyle = el.postColor || '#19283d';
      ctx.beginPath();
      ctx.moveTo(x - 7, topY - 4);
      ctx.lineTo(x, topY - 10);
      ctx.lineTo(x + 7, topY - 4);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    },

    crates: function (ctx, el) {
      var s = el.scale || 1;
      var count = el.count || 3;
      var box = 18 * s;

      function drawOneCrate(cx, cy) {
        ctx.fillStyle = el.color || '#6b5a4e';
        ctx.fillRect(cx, cy, box, box);
        ctx.strokeStyle = el.strokeColor || '#252633';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(cx, cy, box, box);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + box, cy + box);
        ctx.moveTo(cx + box, cy);
        ctx.lineTo(cx, cy + box);
        ctx.stroke();
      }

      ctx.save();
      ctx.translate(el.x, el.y);
      if (count >= 1) drawOneCrate(-box - 1, -box);
      if (count >= 2) drawOneCrate(1, -box);
      if (count >= 3) drawOneCrate(-box * 0.5, -box * 2);
      if (count >= 4) drawOneCrate(box * 1.15, -box);
      ctx.restore();
    },

    bollard: function (ctx, el) {
      var s = el.scale || 1;
      ctx.save();
      ctx.translate(el.x, el.y);
      ctx.scale(s, s);
      ctx.fillStyle = el.color || '#203047';
      ctx.fillRect(-6, -15, 12, 15);
      ctx.fillStyle = el.capColor || '#d6ccb6';
      ctx.fillRect(-8, -18, 16, 4);
      ctx.strokeStyle = '#0e1929';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-6, -15, 12, 15);
      ctx.restore();
    },

    flag: function (ctx, el) {
      var h = el.height || 44;
      ctx.save();
      ctx.translate(el.x, el.y);
      if (el.flipX) ctx.scale(-1, 1);

      ctx.strokeStyle = el.poleColor || '#d8ceb8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -h);
      ctx.stroke();

      ctx.fillStyle = el.flagColor || '#c84b36';
      ctx.beginPath();
      ctx.moveTo(1, -h + 2);
      ctx.lineTo(26, -h + 9);
      ctx.lineTo(1, -h + 16);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#111e2b';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    },

    ferry: function (ctx, el) {
      var s = el.scale || 1;
      var w = (el.width || 196) * s;
      var h = (el.height || 68) * s;

      ctx.save();
      ctx.translate(el.x, el.y);
      if (el.flipX) ctx.scale(-1, 1);

      // Reflection in teal water
      if (el.reflection !== false) {
        drawRippleReflection(ctx, 0, 24 * s, w * 0.88, 52 * s, '#0b2230', 0.42);
        if (el.windowLit !== false) {
          drawRippleReflection(ctx, 0, 32 * s, w * 0.56, 36 * s, '#f2ead4', 0.22);
        }
      }

      // Twin smokestacks
      var fColor = el.funnelColor || '#26415e';
      var stacks = [-26 * s, 14 * s];
      for (var i = 0; i < stacks.length; i++) {
        var sx = stacks[i];
        // Layered drifting twilight smoke plumes
        ctx.fillStyle = 'rgba(232, 236, 232, 0.24)';
        ctx.beginPath();
        ctx.ellipse(sx + 10 * s, -54 * s, 15 * s, 6.5 * s, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(220, 230, 228, 0.16)';
        ctx.beginPath();
        ctx.ellipse(sx + 26 * s, -61 * s, 18 * s, 7.5 * s, -0.12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = fColor;
        ctx.fillRect(sx - 7 * s, -46 * s, 14 * s, 20 * s);
        ctx.fillStyle = el.stripeColor || '#c84b36';
        ctx.fillRect(sx - 7 * s, -40 * s, 14 * s, 5 * s);
        ctx.strokeStyle = '#0e1b2c';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(sx - 7 * s, -46 * s, 14 * s, 20 * s);
      }

      // Upper bridge / wheelhouse
      ctx.fillStyle = el.cabinColor || '#ede4cf';
      ctx.fillRect(-44 * s, -30 * s, 88 * s, 14 * s);
      ctx.strokeStyle = '#142338';
      ctx.lineWidth = 2.0;
      ctx.strokeRect(-44 * s, -30 * s, 88 * s, 14 * s);

      // Main passenger cabin deck
      ctx.fillStyle = el.cabinColor || '#ede4cf';
      ctx.fillRect(-68 * s, -16 * s, 136 * s, 18 * s);
      ctx.strokeRect(-68 * s, -16 * s, 136 * s, 18 * s);

      // Cabin windows row
      var winColor = el.windowLit !== false ? '#f6f0dc' : '#1b2f4a';
      for (var wx = -56 * s; wx <= 48 * s; wx += 17 * s) {
        ctx.fillStyle = '#142338';
        ctx.fillRect(wx - 1, -12 * s - 1, 11 * s + 2, 9 * s + 2);
        ctx.fillStyle = winColor;
        ctx.fillRect(wx, -12 * s, 11 * s, 9 * s);
      }

      // Wheelhouse windows
      for (var bx = -34 * s; bx <= 24 * s; bx += 16 * s) {
        ctx.fillStyle = '#182b42';
        ctx.fillRect(bx, -26 * s, 10 * s, 6 * s);
      }

      // Hull
      ctx.fillStyle = el.hullColor || '#172940';
      ctx.beginPath();
      ctx.moveTo(-w * 0.5, 0);
      ctx.lineTo(w * 0.5, 0);
      ctx.lineTo(w * 0.43, 21 * s);
      ctx.lineTo(-w * 0.44, 21 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#09111f';
      ctx.lineWidth = 2.3;
      ctx.stroke();

      // Waterline stripe
      ctx.fillStyle = el.stripeColor || '#b35750';
      ctx.fillRect(-w * 0.455, 14 * s, w * 0.905, 4.5 * s);

      // Bow mast & stay rigging lines
      ctx.strokeStyle = '#d9ceb8';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-w * 0.39, 0);
      ctx.lineTo(-w * 0.39, -30 * s);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(224, 218, 200, 0.65)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-w * 0.39, -28 * s);
      ctx.lineTo(-w * 0.48, -1 * s);
      ctx.moveTo(-w * 0.39, -28 * s);
      ctx.lineTo(-42 * s, -30 * s);
      ctx.moveTo(42 * s, -30 * s);
      ctx.lineTo(w * 0.46, -1 * s);
      ctx.stroke();

      // Wake foam line
      ctx.strokeStyle = 'rgba(182, 224, 224, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-w * 0.47, 22 * s);
      ctx.lineTo(w * 0.46, 22 * s);
      ctx.stroke();

      ctx.restore();
    },

    skiff: function (ctx, el) {
      var s = el.scale || 1;
      var w = (el.width || 110) * s;

      ctx.save();
      ctx.translate(el.x, el.y);
      if (el.flipX) ctx.scale(-1, 1);

      // Reflection (hull + pale sail shimmer in teal water)
      if (el.reflection !== false) {
        drawRippleReflection(ctx, 0, 16 * s, w * 0.88, 34 * s, '#071822', 0.52);
        drawRippleReflection(ctx, 18 * s, 20 * s, 32 * s, 32 * s, el.sailColor || '#d9d0bc', 0.34);
      }

      // Mast & furled sail
      ctx.strokeStyle = '#d9ceb8';
      ctx.lineWidth = 2.2 * s;
      ctx.beginPath();
      ctx.moveTo(4 * s, -2 * s);
      ctx.lineTo(4 * s, -54 * s);
      ctx.stroke();

      // Sail triangle
      ctx.fillStyle = el.sailColor || '#d9d0bc';
      ctx.beginPath();
      ctx.moveTo(6 * s, -48 * s);
      ctx.lineTo(36 * s, -10 * s);
      ctx.lineTo(6 * s, -10 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#182b42';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Hull
      ctx.fillStyle = el.hullColor || '#26465c';
      ctx.beginPath();
      ctx.moveTo(-w * 0.5, -4 * s);
      ctx.quadraticCurveTo(0, 4 * s, w * 0.5, -6 * s);
      ctx.lineTo(w * 0.38, 12 * s);
      ctx.lineTo(-w * 0.38, 12 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#0c1828';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Trim stripe
      ctx.strokeStyle = el.trimColor || '#eae0cb';
      ctx.lineWidth = 2.2 * s;
      ctx.beginPath();
      ctx.moveTo(-w * 0.45, 0);
      ctx.quadraticCurveTo(0, 5 * s, w * 0.45, -1 * s);
      ctx.stroke();

      // Water ripple under hull
      ctx.strokeStyle = 'rgba(176, 222, 224, 0.35)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-w * 0.44, 13 * s);
      ctx.lineTo(w * 0.44, 13 * s);
      ctx.stroke();

      ctx.restore();
    },

    buoy: function (ctx, el) {
      var s = el.scale || 1;
      ctx.save();
      ctx.translate(el.x, el.y);
      ctx.scale(s, s);

      if (el.reflection !== false) {
        drawRippleReflection(ctx, 0, 12, 24, 28, el.color || '#a84f48', 0.25);
      }

      // Water rings
      ctx.strokeStyle = 'rgba(170, 218, 220, 0.32)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 9, 20, 4.5, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Float base
      ctx.fillStyle = el.color || '#a84f48';
      ctx.beginPath();
      ctx.moveTo(-14, 9);
      ctx.lineTo(-10, -4);
      ctx.lineTo(10, -4);
      ctx.lineTo(14, 9);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#111f33';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // Trim band
      ctx.fillStyle = el.trimColor || '#efe6d1';
      ctx.fillRect(-11, 1, 22, 3.5);

      // Lattice cage
      ctx.strokeStyle = el.trimColor || '#efe6d1';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-7, -4);
      ctx.lineTo(-3, -24);
      ctx.lineTo(3, -24);
      ctx.lineTo(7, -4);
      ctx.moveTo(-5, -14);
      ctx.lineTo(5, -14);
      ctx.stroke();

      // Top beacon light (pearl ivory, non-amber)
      if (el.lit !== false) {
        drawGlowHalo(ctx, 0, -28, 1, 15, 'rgba(246, 240, 220, 0.7)');
      }
      ctx.fillStyle = el.lit !== false ? '#f6f0dc' : '#283d54';
      ctx.beginPath();
      ctx.arc(0, -28, 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    },

    birds: function (ctx, el) {
      var count = el.count || 3;
      var spread = el.spread || 32;
      var s = el.scale || 1;
      var offsets = [
        [0, 0, 1.0],
        [-spread, -10, 0.88],
        [spread * 0.92, -6, 0.92],
        [-spread * 0.45, 14, 0.8]
      ];

      ctx.save();
      ctx.translate(el.x, el.y);
      if (el.flipX) ctx.scale(-1, 1);
      ctx.strokeStyle = el.color || '#e6dfd0';
      ctx.lineWidth = 2.1 * s;
      ctx.lineCap = 'round';

      for (var i = 0; i < Math.min(count, offsets.length); i++) {
        var ox = offsets[i][0] * s;
        var oy = offsets[i][1] * s;
        var bs = offsets[i][2] * s;
        ctx.beginPath();
        ctx.moveTo(ox - 11 * bs, oy + 2 * bs);
        ctx.quadraticCurveTo(ox - 5 * bs, oy - 6 * bs, ox, oy);
        ctx.quadraticCurveTo(ox + 5 * bs, oy - 6 * bs, ox + 11 * bs, oy + 2 * bs);
        ctx.stroke();
      }
      ctx.restore();
    },

    // --- NIGHT MARKET ELEMENT RENDERERS ---

    'quay-wall': function (ctx, el) {
      var x = el.x || 0;
      var y = el.y;
      var w = el.width || 580;
      var h = el.height || 44;

      ctx.save();
      // Main stone promenade deck
      ctx.fillStyle = el.deckColor || '#26354a';
      ctx.fillRect(x, y, w, 12);
      ctx.fillStyle = el.trimColor || '#5e7087';
      ctx.fillRect(x, y, w, 2.5);

      // Vertical masonry quay face
      ctx.fillStyle = el.wallColor || '#152438';
      ctx.fillRect(x, y + 12, w, h - 12);

      // Ashlar stone joints
      ctx.strokeStyle = 'rgba(8, 16, 28, 0.55)';
      ctx.lineWidth = 1;
      for (var row = 0; row < 3; row++) {
        var ry = y + 12 + row * 11;
        ctx.beginPath();
        ctx.moveTo(x, ry);
        ctx.lineTo(x + w, ry);
        ctx.stroke();
        var offset = (row % 2) * 18;
        for (var sx = x + offset; sx < x + w; sx += 36) {
          ctx.beginPath();
          ctx.moveTo(sx, ry);
          ctx.lineTo(sx, Math.min(y + h, ry + 11));
          ctx.stroke();
        }
      }

      // Waterline shadow & foam edge
      ctx.fillStyle = 'rgba(6, 18, 28, 0.5)';
      ctx.fillRect(x, y + h, w, 6);
      ctx.strokeStyle = 'rgba(148, 208, 212, 0.25)';
      ctx.beginPath();
      ctx.moveTo(x, y + h + 0.5);
      ctx.lineTo(x + w, y + h + 0.5);
      ctx.stroke();
      ctx.restore();
    },

    'market-building': function (ctx, el) {
      var x = el.x;
      var y = el.y;
      var w = el.width;
      var h = el.height;

      ctx.save();
      // Main facade
      ctx.fillStyle = el.wallColor || '#182b44';
      ctx.fillRect(x, y, w, h);

      // Side depth shading
      ctx.fillStyle = 'rgba(8, 16, 28, 0.24)';
      ctx.fillRect(x + w * 0.72, y, w * 0.28, h);

      // Timber horizontal beams & balcony rail
      ctx.fillStyle = el.beamColor || '#0f1c2e';
      ctx.fillRect(x - 2, y + h * 0.48, w + 4, 4);
      if (el.balcony) {
        ctx.strokeStyle = el.trimColor || '#cfc5b0';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x + 6, y + h * 0.38, w - 12, h * 0.1);
        for (var bx = x + 12; bx < x + w - 8; bx += 10) {
          ctx.beginPath();
          ctx.moveTo(bx, y + h * 0.38);
          ctx.lineTo(bx, y + h * 0.48);
          ctx.stroke();
        }
      }

      // Curved tiered eaves roof
      ctx.fillStyle = el.roofColor || '#243a57';
      ctx.beginPath();
      ctx.moveTo(x - 10, y + 3);
      ctx.quadraticCurveTo(x + w * 0.15, y - 16, x + w * 0.5, y - (el.roofHeight || 22));
      ctx.quadraticCurveTo(x + w * 0.85, y - 16, x + w + 10, y + 3);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#0c1626';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Roof ridge trim
      ctx.strokeStyle = el.trimColor || '#cfc5b0';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x - 8, y + 2);
      ctx.lineTo(x + w + 8, y + 2);
      ctx.stroke();

      // Optional upper lantern gable tier
      if (el.upperTier) {
        var tw = w * 0.62;
        var tx = x + (w - tw) / 2;
        var ty = y - 34;
        ctx.fillStyle = el.wallColor || '#182b44';
        ctx.fillRect(tx, ty, tw, 20);
        ctx.strokeStyle = '#0c1626';
        ctx.lineWidth = 2.0;
        ctx.strokeRect(tx, ty, tw, 20);
        ctx.fillStyle = el.roofColor || '#243a57';
        ctx.beginPath();
        ctx.moveTo(tx - 8, ty + 2);
        ctx.lineTo(tx + tw / 2, ty - 14);
        ctx.lineTo(tx + tw + 8, ty + 2);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#0c1626';
        ctx.lineWidth = 2.1;
        ctx.stroke();
      }

      ctx.strokeStyle = '#0c1626';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(x, y, w, h);
      ctx.restore();
    },

    stall: function (ctx, el) {
      var x = el.x;
      var y = el.y;
      var w = el.width || 82;
      var h = el.height || 52;
      var awningH = 17;
      var stripeA = el.stripeColorA || '#c84b36';
      var stripeB = el.stripeColorB || '#f3e8d2';

      ctx.save();
      // Interior warm gaslamp shadow backdrop
      ctx.fillStyle = el.interiorLit !== false ? '#283c48' : '#152530';
      ctx.fillRect(x + 4, y + awningH, w - 8, h - awningH);

      // Warm gaslamp pool under awning
      if (el.interiorLit !== false) {
        var g = ctx.createRadialGradient(x + w / 2, y + awningH + 8, 2, x + w / 2, y + awningH + 12, w * 0.56);
        g.addColorStop(0, 'rgba(248, 232, 186, 0.54)');
        g.addColorStop(1, 'rgba(248, 232, 186, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(x + 4, y + awningH, w - 8, h - awningH);
      }

      // Goods silhouettes on counter
      var goodsColor = el.goodsColor || '#dfd2b4';
      for (var gx = x + 12; gx < x + w - 12; gx += 13) {
        ctx.fillStyle = (gx % 2 === 0) ? goodsColor : '#3e7f7a';
        ctx.fillRect(gx, y + h - 22, 8, 8);
      }

      // Support posts
      ctx.fillStyle = '#141e2e';
      ctx.fillRect(x + 3, y + awningH - 2, 4.5, h - awningH + 2);
      ctx.fillRect(x + w - 7.5, y + awningH - 2, 4.5, h - awningH + 2);

      // Wooden counter front
      ctx.fillStyle = el.counterColor || '#443c38';
      ctx.fillRect(x + 2, y + h - 15, w - 4, 15);
      ctx.fillStyle = '#9c9282';
      ctx.fillRect(x, y + h - 16, w, 3);
      ctx.strokeStyle = '#0e1726';
      ctx.lineWidth = 2.0;
      ctx.strokeRect(x + 2, y + h - 15, w - 4, 15);

      // Striped slanted awning
      var stripes = el.stripes || 6;
      var sw = (w + 8) / stripes;
      for (var i = 0; i < stripes; i++) {
        ctx.fillStyle = i % 2 === 0 ? stripeA : stripeB;
        var sx = x - 4 + i * sw;
        ctx.fillRect(sx, y, sw + 0.5, awningH);
        // Scalloped bottom hem
        ctx.beginPath();
        ctx.arc(sx + sw / 2, y + awningH, sw / 2, 0, Math.PI);
        ctx.fill();
      }
      ctx.strokeStyle = '#101d28';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(x - 4, y, w + 8, awningH);

      // Tiny hanging stall gaslamp bulb
      if (el.interiorLit !== false) {
        ctx.fillStyle = '#f8efd4';
        ctx.beginPath();
        ctx.arc(x + w / 2, y + awningH + 7, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    },

    'lantern-string': function (ctx, el) {
      var x1 = el.x1;
      var y1 = el.y1;
      var x2 = el.x2;
      var y2 = el.y2;
      var sag = el.sag || 26;
      var count = el.count || 5;
      var r = (el.size || 6.5) * (el.scale || 1);

      ctx.save();
      // Catenary wire
      ctx.strokeStyle = '#182940';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      var cx = (x1 + x2) / 2;
      var cy = (y1 + y2) / 2 + sag * 2;
      ctx.quadraticCurveTo(cx, cy, x2, y2);
      ctx.stroke();

      // Hanging paper lanterns along quadratic curve
      for (var i = 1; i <= count; i++) {
        var t = i / (count + 1);
        var mt = 1 - t;
        var lx = mt * mt * x1 + 2 * mt * t * cx + t * t * x2;
        var ly = mt * mt * y1 + 2 * mt * t * cy + t * t * y2;
        var altColor = i % 2 === 0 ? (el.colorAlt || '#efe6d0') : (el.color || '#c45b52');

        // Warm gaslamp halo (non-amber)
        drawGlowHalo(ctx, lx, ly + r + 2, 1, r * 3.1, 'rgba(248, 232, 188, 0.44)');

        // String stem
        ctx.strokeStyle = '#182940';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx, ly + 4);
        ctx.stroke();

        // Lantern globe
        ctx.fillStyle = altColor;
        ctx.beginPath();
        ctx.ellipse(lx, ly + r + 3, r * 0.85, r, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#12202d';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Caps & tassel
        ctx.fillStyle = '#162538';
        ctx.fillRect(lx - r * 0.4, ly + 3, r * 0.8, 2);
        ctx.fillRect(lx - r * 0.35, ly + r * 2 + 2, r * 0.7, 2);
        ctx.strokeStyle = altColor;
        ctx.beginPath();
        ctx.moveTo(lx, ly + r * 2 + 4);
        ctx.lineTo(lx, ly + r * 2 + 8);
        ctx.stroke();
      }
      ctx.restore();
    },

    'lantern-single': function (ctx, el) {
      var s = el.scale || 1;
      var rx = (el.rx || 8) * s;
      var ry = (el.ry || 11) * s;

      ctx.save();
      ctx.translate(el.x, el.y);

      // Optional water reflection
      if (el.reflection && el.lit !== false) {
        drawRippleReflection(ctx, 0, el.reflectionOffsetY || 38, rx * 2.4, 34, '#f2ead6', 0.32);
      }

      // Hanging cord
      ctx.strokeStyle = '#162538';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -ry - 10 * s);
      ctx.lineTo(0, -ry);
      ctx.stroke();

      if (el.lit !== false) {
        drawGlowHalo(ctx, 0, 0, 2, rx * 3.8, 'rgba(248, 232, 186, 0.62)');
      }

      ctx.fillStyle = el.lit !== false ? (el.color || '#f4ecd7') : '#293e57';
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#12202d';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Rib line
      ctx.strokeStyle = 'rgba(20, 35, 56, 0.35)';
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * 0.48, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Caps & tassel
      ctx.fillStyle = '#152538';
      ctx.fillRect(-rx * 0.45, -ry - 2, rx * 0.9, 3);
      ctx.fillRect(-rx * 0.4, ry - 1, rx * 0.8, 3);
      ctx.strokeStyle = el.tasselColor || '#b5544d';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, ry + 2);
      ctx.lineTo(0, ry + 9 * s);
      ctx.stroke();

      ctx.restore();
    },

    banner: function (ctx, el) {
      var x = el.x;
      var y = el.y;
      var w = el.width || 22;
      var h = el.height || 56;

      ctx.save();
      ctx.translate(x, y);
      if (el.flipX) ctx.scale(-1, 1);

      // Crossbar
      ctx.fillStyle = '#152438';
      ctx.fillRect(-w / 2 - 4, -2, w + 8, 3);

      // Cloth banner with notched bottom
      ctx.fillStyle = el.bgColor || '#efe5cf';
      ctx.beginPath();
      ctx.moveTo(-w / 2, 1);
      ctx.lineTo(w / 2, 1);
      ctx.lineTo(w / 2, h);
      ctx.lineTo(0, h - 8);
      ctx.lineTo(-w / 2, h);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = el.borderColor || '#152438';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Vertical stacked letters
      var txt = el.text || '';
      ctx.fillStyle = el.textColor || '#132136';
      ctx.font = 'bold 10px "Courier New", Courier, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      var step = (h - 14) / Math.max(1, txt.length);
      for (var i = 0; i < txt.length; i++) {
        ctx.fillText(txt[i], 0, 8 + step * (i + 0.5));
      }

      ctx.restore();
    },

    'canal-bridge': function (ctx, el) {
      var x = el.x;
      var y = el.y;
      var w = el.width || 168;
      var h = el.height || 66;

      ctx.save();
      // Subtle stone reflection in water
      drawRippleReflection(ctx, x + w / 2, y + h + 4, w * 0.9, 32, '#0a1f2c', 0.42);

      // Bridge stone body with arched opening cut cleanly via path
      ctx.fillStyle = el.color || '#21354e';
      ctx.beginPath();
      ctx.moveTo(x, y + 14);
      ctx.quadraticCurveTo(x + w / 2, y - 14, x + w, y + 14);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x + w * 0.78, y + h);
      ctx.arc(x + w / 2, y + h, w * 0.28, 0, Math.PI, true);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();

      // Parapet highlight cap
      ctx.strokeStyle = el.trimColor || '#cfc5ae';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, y + 14);
      ctx.quadraticCurveTo(x + w / 2, y - 14, x + w, y + 14);
      ctx.stroke();

      // Arch voussoir stone ring
      ctx.strokeStyle = '#9aa8b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h, w * 0.28, Math.PI, 0, false);
      ctx.stroke();

      // Outline
      ctx.strokeStyle = '#0d1929';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x, y + 14);
      ctx.quadraticCurveTo(x + w / 2, y - 14, x + w, y + 14);
      ctx.lineTo(x + w, y + h);
      ctx.stroke();

      ctx.restore();
    },

    'canal-boat': function (ctx, el) {
      var s = el.scale || 1;
      var w = (el.width || 118) * s;

      ctx.save();
      ctx.translate(el.x, el.y);
      if (el.flipX) ctx.scale(-1, 1);

      // Water reflection
      if (el.reflection !== false) {
        drawRippleReflection(ctx, 0, 14 * s, w * 0.88, 34 * s, '#071a24', 0.5);
        if (el.lanternLit !== false) {
          drawRippleReflection(ctx, -w * 0.36, 16 * s, 20 * s, 32 * s, '#f2ead6', 0.36);
        }
      }

      // Arched woven canopy
      if (el.canopy !== false) {
        ctx.fillStyle = el.canopyColor || '#324d66';
        ctx.beginPath();
        ctx.moveTo(-w * 0.24, -4 * s);
        ctx.quadraticCurveTo(0, -34 * s, w * 0.26, -4 * s);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#0d1828';
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Canopy ribs
        ctx.strokeStyle = 'rgba(236, 228, 210, 0.42)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-w * 0.08, -17 * s);
        ctx.lineTo(-w * 0.08, -4 * s);
        ctx.moveTo(w * 0.09, -17 * s);
        ctx.lineTo(w * 0.09, -4 * s);
        ctx.stroke();
      }

      // Cargo baskets
      var baskets = el.baskets || 2;
      for (var b = 0; b < baskets; b++) {
        ctx.fillStyle = b % 2 === 0 ? '#8c7a64' : '#587b75';
        ctx.beginPath();
        ctx.arc(w * (0.28 + b * 0.1), -6 * s, 5.5 * s, Math.PI, 0);
        ctx.fill();
        ctx.fillRect(w * (0.28 + b * 0.1) - 5.5 * s, -6 * s, 11 * s, 5 * s);
      }

      // Bow lantern pole & warm gaslamp lantern
      ctx.strokeStyle = '#152538';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-w * 0.36, -3 * s);
      ctx.lineTo(-w * 0.36, -24 * s);
      ctx.stroke();

      if (el.lanternLit !== false) {
        drawGlowHalo(ctx, -w * 0.36, -24 * s, 1, 19 * s, 'rgba(248, 232, 186, 0.72)');
      }
      ctx.fillStyle = el.lanternLit !== false ? '#f8efd4' : '#263a52';
      ctx.beginPath();
      ctx.ellipse(-w * 0.36, -23 * s, 4.5 * s, 6 * s, 0, 0, Math.PI * 2);
      ctx.fill();

      // Sampan wooden hull
      ctx.fillStyle = el.hullColor || '#23364b';
      ctx.beginPath();
      ctx.moveTo(-w * 0.5, -8 * s);
      ctx.quadraticCurveTo(0, 2 * s, w * 0.5, -9 * s);
      ctx.lineTo(w * 0.38, 10 * s);
      ctx.lineTo(-w * 0.38, 10 * s);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#0b1524';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Trim stripe
      ctx.strokeStyle = el.trimColor || '#e4dac4';
      ctx.lineWidth = 2.4 * s;
      ctx.beginPath();
      ctx.moveTo(-w * 0.44, -2 * s);
      ctx.quadraticCurveTo(0, 4 * s, w * 0.44, -2 * s);
      ctx.stroke();

      // Wake line & gentle concentric ripple arcs around boat
      ctx.strokeStyle = 'rgba(182, 224, 224, 0.38)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-w * 0.46, 11 * s);
      ctx.lineTo(w * 0.45, 11 * s);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(176, 222, 222, 0.24)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(0, 12 * s, w * 0.54, 4.2 * s, 0, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(176, 222, 222, 0.14)';
      ctx.beginPath();
      ctx.ellipse(0, 15 * s, w * 0.64, 5.5 * s, 0, 0.16 * Math.PI, 0.84 * Math.PI);
      ctx.stroke();

      ctx.restore();
    },

    'stacked-jars': function (ctx, el) {
      var s = el.scale || 1;
      var count = el.count || 3;
      var positions = [
        [-11, 0],
        [0, 0],
        [11, 0],
        [-5, -12]
      ];
      ctx.save();
      ctx.translate(el.x, el.y);
      ctx.scale(s, s);
      for (var i = 0; i < Math.min(count, positions.length); i++) {
        var jx = positions[i][0];
        var jy = positions[i][1];
        ctx.fillStyle = i % 2 === 0 ? (el.color || '#9d5b52') : (el.colorAlt || '#d6cbb3');
        ctx.beginPath();
        ctx.ellipse(jx, jy - 7, 5.5, 7.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(jx - 3, jy - 16, 6, 3);
        ctx.strokeStyle = '#132033';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
      ctx.restore();
    },

    'clock-face': function (ctx, el) {
      var r = (el.radius || 12) * (el.scale || 1);
      ctx.save();
      ctx.translate(el.x, el.y);
      ctx.fillStyle = el.faceColor || '#f2ead6';
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#142338';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Hands
      var hAng = ((el.hour || 11) / 12) * Math.PI * 2 - Math.PI / 2;
      var mAng = ((el.minute || 20) / 60) * Math.PI * 2 - Math.PI / 2;
      ctx.strokeStyle = '#142338';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(hAng) * r * 0.52, Math.sin(hAng) * r * 0.52);
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(mAng) * r * 0.78, Math.sin(mAng) * r * 0.78);
      ctx.stroke();
      ctx.restore();
    },

    'foreground-quay': function (ctx, el, scene, w, h) {
      var topY = typeof el.y === 'number' ? el.y : 454;
      var deckH = h - topY;

      ctx.save();

      // 1. Lantern reflection streaks in the water ABOVE the foreground quay band
      if (el.waterReflections !== false) {
        drawRippleReflection(ctx, 94, topY - 46, 26, 40, '#f5e4bc', 0.24);
        drawRippleReflection(ctx, 212, topY - 52, 22, 44, '#e6b873', 0.2);
        drawRippleReflection(ctx, 376, topY - 48, 24, 42, '#f5e4bc', 0.22);
        drawRippleReflection(ctx, 468, topY - 44, 30, 42, '#f8efd4', 0.34);
      }

      // Waterline shadow beneath quay overhang
      ctx.fillStyle = 'rgba(8, 20, 28, 0.52)';
      ctx.fillRect(0, topY - 5, w, 6);

      // 2. Perspective timber planks deck (y = topY..h)
      var deckGrad = ctx.createLinearGradient(0, topY, 0, h);
      deckGrad.addColorStop(0, el.deckTopColor || '#3c342e');
      deckGrad.addColorStop(0.45, el.deckMidColor || '#4a3f36');
      deckGrad.addColorStop(1, el.deckBottomColor || '#2f2823');
      ctx.fillStyle = deckGrad;
      ctx.fillRect(0, topY, w, deckH);

      // Horizontal plank courses (narrower near topY, wider near bottom h)
      var courseYs = [topY + 12, topY + 26, topY + 44, topY + 66];
      ctx.strokeStyle = 'rgba(14, 22, 30, 0.62)';
      ctx.lineWidth = 1.6;
      for (var c = 0; c < courseYs.length; c++) {
        var cy = courseYs[c];
        if (cy < h) {
          ctx.beginPath();
          ctx.moveTo(0, cy);
          ctx.lineTo(w, cy);
          ctx.stroke();
        }
      }

      // Perspective plank seams radiating from vanishing point (w * 0.5, topY - 210)
      var vx = w * 0.5;
      var vy = topY - 210;
      ctx.strokeStyle = 'rgba(16, 24, 32, 0.52)';
      ctx.lineWidth = 1.5;
      for (var px = -60; px <= w + 60; px += 44) {
        var tBottom = (h - vy) / (topY - vy);
        var bx = vx + (px - vx) * tBottom;
        ctx.beginPath();
        ctx.moveTo(px, topY + 6);
        ctx.lineTo(bx, h);
        ctx.stroke();
      }

      // Heavy timber curb beam along quay edge
      ctx.fillStyle = '#5c4f43';
      ctx.fillRect(0, topY, w, 8);
      ctx.fillStyle = '#8f816d';
      ctx.fillRect(0, topY, w, 2.2);
      ctx.strokeStyle = '#101d26';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(0, topY);
      ctx.lineTo(w, topY);
      ctx.moveTo(0, topY + 8);
      ctx.lineTo(w, topY + 8);
      ctx.stroke();

      // 3. Three heavy iron bollards with coiled & draped mooring rope
      var bollardXs = el.bollards || [164, 294, 412];
      var by = topY + 15;

      // Draped hemp mooring rope connecting bollards (and leading toward ferry prow if shown)
      ctx.strokeStyle = '#c4ae86';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bollardXs[0], by - 6);
      ctx.quadraticCurveTo((bollardXs[0] + bollardXs[1]) * 0.5, by + 16, bollardXs[1], by - 6);
      ctx.quadraticCurveTo((bollardXs[1] + bollardXs[2]) * 0.5, by + 18, bollardXs[2], by - 6);
      if (el.showFerryProw !== false) {
        ctx.quadraticCurveTo(bollardXs[2] + 24, by + 12, 464, topY + 18);
      }
      ctx.stroke();
      ctx.strokeStyle = '#5e4c36';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      for (var bi = 0; bi < bollardXs.length; bi++) {
        var bxPos = bollardXs[bi];
        // Cast shadow
        ctx.fillStyle = 'rgba(10, 18, 24, 0.45)';
        ctx.beginPath();
        ctx.ellipse(bxPos + 5, by + 4, 14, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Rope coil around base of middle bollard
        if (bi === 1) {
          ctx.strokeStyle = '#bfa87e';
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.ellipse(bxPos - 14, by + 10, 12, 4.5, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = '#756145';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.ellipse(bxPos - 14, by + 10, 8, 2.8, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Base plate
        ctx.fillStyle = '#1b2b34';
        ctx.fillRect(bxPos - 11, by - 2, 22, 6);
        // Post
        ctx.fillStyle = '#253944';
        ctx.fillRect(bxPos - 8, by - 18, 16, 17);
        // Cap
        ctx.fillStyle = '#3b535e';
        ctx.beginPath();
        ctx.ellipse(bxPos, by - 18, 10, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0e1922';
        ctx.lineWidth = 2.0;
        ctx.strokeRect(bxPos - 8, by - 18, 16, 17);
        ctx.beginPath();
        ctx.ellipse(bxPos, by - 18, 10, 4, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 4. Left foreground cargo cluster: stacked wooden crates + dark timber barrel
      // Back crate
      ctx.fillStyle = '#6e5842';
      ctx.fillRect(10, topY + 2, 34, 34);
      ctx.strokeStyle = '#121d24';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(10, topY + 2, 34, 34);
      ctx.beginPath();
      ctx.moveTo(10, topY + 2);
      ctx.lineTo(44, topY + 36);
      ctx.moveTo(44, topY + 2);
      ctx.lineTo(10, topY + 36);
      ctx.stroke();

      // Front lower crate
      ctx.fillStyle = '#7e644a';
      ctx.fillRect(26, topY + 30, 38, 36);
      ctx.strokeStyle = '#121d24';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(26, topY + 30, 38, 36);
      ctx.beginPath();
      ctx.moveTo(26, topY + 30);
      ctx.lineTo(64, topY + 66);
      ctx.moveTo(64, topY + 30);
      ctx.lineTo(26, topY + 66);
      ctx.stroke();

      // Small dark oak cask tucked far-left
      ctx.fillStyle = '#4f3b2e';
      ctx.beginPath();
      ctx.ellipse(18, topY + 62, 13, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#101b22';
      ctx.lineWidth = 2.0;
      ctx.stroke();
      ctx.fillStyle = '#1f2b33';
      ctx.fillRect(6, topY + 54, 24, 3);
      ctx.fillRect(6, topY + 67, 24, 3);

      // 5. Big ferry prow hull entering bottom-right corner
      if (el.showFerryProw !== false) {
        // Bow wave foam at waterline along prow curve
        ctx.strokeStyle = 'rgba(218, 238, 236, 0.46)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(426, topY - 4);
        ctx.quadraticCurveTo(436, topY - 11, 448, topY - 12);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(186, 224, 224, 0.34)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(416, topY - 1);
        ctx.quadraticCurveTo(430, topY - 7, 444, topY - 6);
        ctx.stroke();

        // Hull shadow on planks
        ctx.fillStyle = 'rgba(8, 16, 22, 0.45)';
        ctx.beginPath();
        ctx.moveTo(432, h);
        ctx.lineTo(446, topY + 18);
        ctx.lineTo(w, topY + 12);
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();

        // Main steel-slate ferry prow hull
        ctx.fillStyle = el.hullColor || '#1e3540';
        ctx.beginPath();
        ctx.moveTo(454, h);
        ctx.quadraticCurveTo(440, topY + 22, 446, topY - 12);
        ctx.quadraticCurveTo(506, topY - 26, w + 4, topY - 38);
        ctx.lineTo(w + 4, h + 4);
        ctx.closePath();
        ctx.fill();

        // Subtle hull plating strake seams & lower shading
        ctx.save();
        ctx.clip();
        ctx.fillStyle = 'rgba(8, 18, 24, 0.28)';
        ctx.fillRect(440, topY + 48, 150, 50);
        ctx.strokeStyle = 'rgba(220, 232, 232, 0.14)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(446, topY + 26);
        ctx.quadraticCurveTo(510, topY + 14, w + 4, topY + 4);
        ctx.moveTo(450, topY + 56);
        ctx.quadraticCurveTo(514, topY + 46, w + 4, topY + 36);
        ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = '#0c171f';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(454, h);
        ctx.quadraticCurveTo(440, topY + 22, 446, topY - 12);
        ctx.quadraticCurveTo(506, topY - 26, w + 4, topY - 38);
        ctx.lineTo(w + 4, h + 4);
        ctx.closePath();
        ctx.stroke();

        // Deck railing stanchion posts & double rope along upper prow edge
        var railPts = [
          [454, topY - 13],
          [488, topY - 20],
          [524, topY - 27],
          [560, topY - 34]
        ];
        ctx.strokeStyle = '#12202b';
        ctx.lineWidth = 2.4;
        for (var rp = 0; rp < railPts.length; rp++) {
          ctx.beginPath();
          ctx.moveTo(railPts[rp][0], railPts[rp][1]);
          ctx.lineTo(railPts[rp][0], railPts[rp][1] - 14);
          ctx.stroke();
        }
        ctx.strokeStyle = '#dfd1b4';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(railPts[0][0], railPts[0][1] - 12);
        ctx.quadraticCurveTo(510, topY - 34, w, topY - 49);
        ctx.moveTo(railPts[0][0], railPts[0][1] - 6);
        ctx.quadraticCurveTo(510, topY - 28, w, topY - 43);
        ctx.stroke();

        // Upper cream bulwark trim
        ctx.strokeStyle = '#efe4cc';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(447, topY - 11);
        ctx.quadraticCurveTo(506, topY - 25, w + 2, topY - 36);
        ctx.stroke();

        // Bold vermilion rub-rail stripe along hull
        ctx.strokeStyle = el.stripeColor || '#c84b36';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(447, topY + 6);
        ctx.quadraticCurveTo(508, topY - 6, w + 2, topY - 16);
        ctx.stroke();

        // 3 lit brass-rimmed hull portholes
        var portholes = [
          [480, topY + 46],
          [522, topY + 38],
          [560, topY + 30]
        ];
        for (var ph = 0; ph < portholes.length; ph++) {
          var phx = portholes[ph][0];
          var phy = portholes[ph][1];
          drawGlowHalo(ctx, phx, phy, 2, 16, 'rgba(248, 232, 184, 0.36)', 'rgba(248, 232, 184, 0)');
          ctx.fillStyle = '#f8efd4';
          ctx.beginPath();
          ctx.arc(phx, phy, 7.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#c29843';
          ctx.lineWidth = 2.2;
          ctx.stroke();
          ctx.strokeStyle = '#0e1922';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(phx, phy, 8.6, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Name board on prow
        ctx.save();
        ctx.translate(514, topY + 8);
        ctx.rotate(-0.14);
        ctx.fillStyle = '#f3ead6';
        ctx.fillRect(-34, -10, 68, 20);
        ctx.strokeStyle = '#12202b';
        ctx.lineWidth = 2.0;
        ctx.strokeRect(-34, -10, 68, 20);
        ctx.fillStyle = '#132136';
        ctx.font = 'bold 11px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(el.ferryName || 'FERRY IV', 0, 1);
        ctx.restore();

        // Bow davit post & bigger lit warm gaslamp prow lantern + water reflection streak
        var lx = 468;
        var ly = topY - 26;
        if (el.prowLanternLit !== false) {
          drawRippleReflection(ctx, lx - 10, topY - 46, 26, 44, '#f8efd4', 0.42);
        }
        ctx.strokeStyle = '#101d26';
        ctx.lineWidth = 3.4;
        ctx.beginPath();
        ctx.moveTo(468, topY - 14);
        ctx.lineTo(468, ly - 17);
        ctx.lineTo(458, ly - 13);
        ctx.stroke();

        if (el.prowLanternLit !== false) {
          drawGlowHalo(ctx, lx - 10, ly, 3, 52, 'rgba(248, 232, 182, 0.78)', 'rgba(248, 232, 182, 0)');
        }
        ctx.fillStyle = el.prowLanternLit !== false ? '#f9f1d6' : '#2a3d4a';
        ctx.beginPath();
        ctx.ellipse(lx - 10, ly, 9, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#101d26';
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.fillStyle = '#101d26';
        ctx.fillRect(lx - 17, ly - 15, 14, 3.5);
        ctx.fillRect(lx - 15, ly + 12, 10, 3.5);
      } else {
        // Right-side harbor quay cargo stack & rope coil when no ferry prow
        ctx.fillStyle = '#6b5540';
        ctx.fillRect(w - 58, topY + 6, 36, 34);
        ctx.strokeStyle = '#121d24';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(w - 58, topY + 6, 36, 34);
        ctx.beginPath();
        ctx.moveTo(w - 58, topY + 6);
        ctx.lineTo(w - 22, topY + 40);
        ctx.moveTo(w - 22, topY + 6);
        ctx.lineTo(w - 58, topY + 40);
        ctx.stroke();

        ctx.strokeStyle = '#c4ae86';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.ellipse(w - 84, topY + 30, 15, 5.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#756145';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(w - 84, topY + 30, 10, 3.5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    },

    'quay-barrel': function (ctx, el) {
      var s = el.scale || 1;
      var rx = (el.rx || 17) * s;
      var ry = (el.ry || 21) * s;
      var bodyColor = el.color || '#c84b36';

      ctx.save();
      ctx.translate(el.x, el.y);

      // Ground contact shadow
      ctx.fillStyle = 'rgba(10, 18, 24, 0.48)';
      ctx.beginPath();
      ctx.ellipse(4 * s, ry - 1 * s, rx * 1.08, 6 * s, 0, 0, Math.PI * 2);
      ctx.fill();

      // Coopered barrel body
      ctx.fillStyle = bodyColor;
      ctx.beginPath();
      ctx.moveTo(-rx * 0.82, -ry);
      ctx.quadraticCurveTo(-rx * 1.12, 0, -rx * 0.82, ry);
      ctx.lineTo(rx * 0.82, ry);
      ctx.quadraticCurveTo(rx * 1.12, 0, rx * 0.82, -ry);
      ctx.closePath();
      ctx.fill();

      // Right-side volume shading
      ctx.save();
      ctx.clip();
      ctx.fillStyle = 'rgba(10, 20, 28, 0.24)';
      ctx.fillRect(rx * 0.16, -ry - 2, rx, ry * 2 + 4);
      // Vertical stave lines
      ctx.strokeStyle = 'rgba(14, 24, 32, 0.34)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-rx * 0.36, -ry);
      ctx.quadraticCurveTo(-rx * 0.46, 0, -rx * 0.36, ry);
      ctx.moveTo(rx * 0.36, -ry);
      ctx.quadraticCurveTo(rx * 0.46, 0, rx * 0.36, ry);
      ctx.stroke();
      ctx.restore();

      // Outer ink contour
      ctx.strokeStyle = '#101d26';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-rx * 0.82, -ry);
      ctx.quadraticCurveTo(-rx * 1.12, 0, -rx * 0.82, ry);
      ctx.lineTo(rx * 0.82, ry);
      ctx.quadraticCurveTo(rx * 1.12, 0, rx * 0.82, -ry);
      ctx.closePath();
      ctx.stroke();

      // Iron hoops
      ctx.fillStyle = '#1c2a33';
      ctx.fillRect(-rx * 0.94, -ry * 0.46, rx * 1.88, 4.2 * s);
      ctx.fillRect(-rx * 0.94, ry * 0.32, rx * 1.88, 4.2 * s);

      // Top lid ellipse
      ctx.fillStyle = el.lidColor || '#e2d4b7';
      ctx.beginPath();
      ctx.ellipse(0, -ry, rx * 0.82, 5.2 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#101d26';
      ctx.lineWidth = 2.0;
      ctx.stroke();

      ctx.restore();
    },

    'water-details': function (ctx, el) {
      ctx.save();

      // Subtle vertical lantern/lamp reflection streak columns
      var streaks = el.streaks || [];
      for (var i = 0; i < streaks.length; i++) {
        var st = streaks[i];
        drawRippleReflection(
          ctx,
          st.x,
          st.y,
          st.width || 24,
          st.height || 68,
          st.color || '#f5e4bc',
          typeof st.alpha === 'number' ? st.alpha : 0.22
        );
      }

      // Optional timber mooring posts with draped rope in canal water
      var posts = el.mooringPosts || [];
      if (posts.length >= 2) {
        ctx.strokeStyle = '#bda57c';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(posts[0].x, posts[0].y - 16);
        ctx.quadraticCurveTo(
          (posts[0].x + posts[1].x) * 0.5,
          Math.max(posts[0].y, posts[1].y) - 4,
          posts[1].x,
          posts[1].y - 16
        );
        ctx.stroke();
      }
      for (var p = 0; p < posts.length; p++) {
        var px = posts[p].x;
        var py = posts[p].y;
        // Post water reflection
        drawRippleReflection(ctx, px, py + 2, 10, 22, '#0a1e26', 0.42);
        // Waterline foam ring
        ctx.strokeStyle = 'rgba(176, 222, 222, 0.36)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(px, py + 1, 10, 3, 0, 0, Math.PI * 2);
        ctx.stroke();
        // Timber post
        ctx.fillStyle = '#3d332b';
        ctx.fillRect(px - 4.5, py - 24, 9, 25);
        ctx.fillStyle = '#6e5e4e';
        ctx.fillRect(px - 4.5, py - 24, 3.5, 25);
        ctx.strokeStyle = '#101d26';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(px - 4.5, py - 24, 9, 25);
        // Rope wrap band
        ctx.fillStyle = '#c4ae86';
        ctx.fillRect(px - 5.5, py - 18, 11, 4);
      }

      ctx.restore();
    },

    // --- THE OBSERVATORY ELEMENT RENDERERS ---

    comet: function (ctx, el) {
      var s = el.scale || 1;
      ctx.save();
      ctx.translate(el.x, el.y);
      if (el.flipX) ctx.scale(-1, 1);

      var tail = ctx.createLinearGradient(0, 0, -56 * s, -22 * s);
      tail.addColorStop(0, 'rgba(244, 238, 220, 0.75)');
      tail.addColorStop(1, 'rgba(220, 234, 236, 0)');
      ctx.fillStyle = tail;
      ctx.beginPath();
      ctx.moveTo(0, -2.5 * s);
      ctx.lineTo(-56 * s, -26 * s);
      ctx.lineTo(-48 * s, -12 * s);
      ctx.lineTo(0, 2.5 * s);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#f6f0dc';
      ctx.beginPath();
      ctx.arc(0, 0, 3 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },

    constellation: function (ctx, el) {
      var pts = el.points || [];
      var count = typeof el.count === 'number' ? Math.min(el.count, pts.length) : pts.length;
      if (count < 2) return;

      ctx.save();
      ctx.translate(el.x, el.y);

      // Fine celestial chart lines
      ctx.strokeStyle = 'rgba(220, 234, 236, 0.34)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (var i = 1; i < count; i++) {
        ctx.lineTo(pts[i][0], pts[i][1]);
      }
      ctx.stroke();

      // Star nodes
      for (var j = 0; j < count; j++) {
        var px = pts[j][0];
        var py = pts[j][1];
        ctx.fillStyle = 'rgba(244, 238, 220, 0.25)';
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = el.color || '#f6f0dc';
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    },

    'observatory-dome': function (ctx, el) {
      var s = el.scale || 1;
      var r = (el.radius || 52) * s;
      var drumH = (el.drumHeight || 58) * s;

      ctx.save();
      ctx.translate(el.x, el.y);

      // Protruding refractor telescope barrel through slit
      if (el.hasTelescope) {
        ctx.save();
        ctx.translate(0, -drumH - r * 0.52);
        if (el.flipX) ctx.scale(-1, 1);
        ctx.rotate(-0.56);
        ctx.fillStyle = '#e6d8bc';
        ctx.fillRect(0, -6 * s, r * 1.24, 12 * s);
        ctx.fillStyle = '#c99345';
        ctx.fillRect(r * 0.48, -6.5 * s, 7 * s, 13 * s);
        ctx.fillStyle = '#1d3642';
        ctx.fillRect(r * 1.08, -7 * s, 10 * s, 14 * s);
        ctx.strokeStyle = '#0e1b26';
        ctx.lineWidth = 2.0;
        ctx.strokeRect(0, -6 * s, r * 1.24, 12 * s);
        ctx.restore();
      }

      // Hemispherical dome
      ctx.fillStyle = el.domeColor || '#2a4663';
      ctx.beginPath();
      ctx.arc(0, -drumH, r, Math.PI, 0, false);
      ctx.closePath();
      ctx.fill();

      // Dome shading & meridian ribs
      ctx.save();
      ctx.clip();
      ctx.fillStyle = 'rgba(9, 17, 31, 0.26)';
      ctx.fillRect(r * 0.2, -drumH - r, r, r);
      ctx.strokeStyle = 'rgba(220, 232, 232, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, -drumH, r * 0.45, r, 0, Math.PI, 0, false);
      ctx.stroke();

      // Open dark observation slit
      if (el.hasTelescope) {
        var slitX = el.flipX ? -r * 0.28 : r * 0.06;
        ctx.fillStyle = '#0a1424';
        ctx.fillRect(slitX, -drumH - r, r * 0.22, r);
      }
      ctx.restore();

      ctx.strokeStyle = '#0e1b2c';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, -drumH, r, Math.PI, 0, false);
      ctx.stroke();

      // Cornice balcony ring
      ctx.fillStyle = el.trimColor || '#dfd5be';
      ctx.fillRect(-r - 5 * s, -drumH - 3 * s, (r + 5 * s) * 2, 6 * s);
      ctx.strokeStyle = '#112033';
      ctx.strokeRect(-r - 5 * s, -drumH - 3 * s, (r + 5 * s) * 2, 6 * s);

      // Stone drum tower base
      ctx.fillStyle = el.drumColor || '#1c304a';
      ctx.fillRect(-r * 0.94, -drumH + 3 * s, r * 1.88, drumH - 3 * s);
      ctx.fillStyle = 'rgba(9, 17, 31, 0.25)';
      ctx.fillRect(r * 0.22, -drumH + 3 * s, r * 0.72, drumH - 3 * s);
      ctx.strokeStyle = '#0e1b2c';
      ctx.strokeRect(-r * 0.94, -drumH + 3 * s, r * 1.88, drumH - 3 * s);

      // Finial spire
      if (!el.hasTelescope) {
        ctx.strokeStyle = '#dfd5be';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, -drumH - r);
        ctx.lineTo(0, -drumH - r - 12 * s);
        ctx.stroke();
      }

      ctx.restore();
    },

    'arch-window': function (ctx, el) {
      var x = el.x;
      var y = el.y;
      var w = el.width || 16;
      var h = el.height || 26;
      var r = w / 2;

      ctx.save();
      if (el.lit) {
        ctx.fillStyle = 'rgba(244, 238, 217, 0.18)';
        ctx.beginPath();
        ctx.arc(x + r, y + r, r + 4, Math.PI, 0);
        ctx.lineTo(x + w + 4, y + h + 3);
        ctx.lineTo(x - 4, y + h + 3);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = el.lit ? (el.litColor || '#f4eed9') : (el.darkColor || '#112034');
      ctx.beginPath();
      ctx.arc(x + r, y + r, r, Math.PI, 0);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#0f1c2e';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Mullion lines
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + r, y + h);
      ctx.moveTo(x, y + h * 0.56);
      ctx.lineTo(x + w, y + h * 0.56);
      ctx.stroke();
      ctx.restore();
    },

    weathervane: function (ctx, el) {
      var s = el.scale || 1;
      ctx.save();
      ctx.translate(el.x, el.y);
      if (el.flipX) ctx.scale(-1, 1);
      ctx.scale(s, s);

      ctx.strokeStyle = el.color || '#dfd5be';
      ctx.lineWidth = 1.8;
      // Vertical mast
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -28);
      // Cross arrow shaft
      ctx.moveTo(-14, -22);
      ctx.lineTo(16, -22);
      ctx.stroke();

      // Arrowhead (pointing right unless flipX)
      ctx.fillStyle = el.color || '#dfd5be';
      ctx.beginPath();
      ctx.moveTo(19, -22);
      ctx.lineTo(11, -26);
      ctx.lineTo(11, -18);
      ctx.closePath();
      ctx.fill();

      // Tail fin
      ctx.beginPath();
      ctx.moveTo(-14, -22);
      ctx.lineTo(-19, -27);
      ctx.lineTo(-10, -22);
      ctx.lineTo(-19, -17);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    },

    armillary: function (ctx, el) {
      var s = el.scale || 1;
      ctx.save();
      ctx.translate(el.x, el.y);
      ctx.scale(s, s);

      // Cast terrace shadow
      if (el.shadow !== false) {
        ctx.fillStyle = 'rgba(7, 14, 26, 0.55)';
        ctx.beginPath();
        ctx.ellipse(16, 2, 22, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Stone plinth
      ctx.fillStyle = '#334a66';
      ctx.fillRect(-10, -14, 20, 14);
      ctx.fillStyle = '#cfc5ae';
      ctx.fillRect(-12, -16, 24, 3);
      ctx.strokeStyle = '#0e1b2c';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-10, -14, 20, 14);

      // Celestial rings (ivory/teal — non-amber)
      ctx.strokeStyle = el.ringColor || '#e4dac2';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, -30, 13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, -30, 13, 5, 0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, -30, 5, 13, -0.35, 0, Math.PI * 2);
      ctx.stroke();

      // Axis needle
      ctx.beginPath();
      ctx.moveTo(-11, -20);
      ctx.lineTo(11, -40);
      ctx.stroke();

      ctx.restore();
    },

    'telescope-tripod': function (ctx, el) {
      var s = el.scale || 1;
      ctx.save();
      ctx.translate(el.x, el.y);
      if (el.flipX) ctx.scale(-1, 1);
      ctx.scale(s, s);

      if (el.shadow !== false) {
        ctx.fillStyle = 'rgba(7, 14, 26, 0.5)';
        ctx.beginPath();
        ctx.ellipse(6, 2, 16, 4, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Tripod legs
      ctx.strokeStyle = '#152538';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(-11, 0);
      ctx.moveTo(0, -24);
      ctx.lineTo(11, 0);
      ctx.moveTo(0, -24);
      ctx.lineTo(0, 1);
      ctx.stroke();

      // Refractor tube
      ctx.save();
      ctx.translate(0, -25);
      ctx.rotate(-0.42);
      ctx.fillStyle = el.tubeColor || '#e8dfc9';
      ctx.fillRect(-12, -3.5, 28, 7);
      ctx.fillStyle = '#25425f';
      ctx.fillRect(14, -4.5, 5, 9);
      ctx.strokeStyle = '#0e1b2c';
      ctx.lineWidth = 1.1;
      ctx.strokeRect(-12, -3.5, 28, 7);
      ctx.restore();

      ctx.restore();
    },

    cypress: function (ctx, el) {
      var s = el.scale || 1;
      var h = (el.height || 66) * s;
      var w = (el.width || 18) * s;

      ctx.save();
      ctx.translate(el.x, el.y);
      ctx.fillStyle = '#182433';
      ctx.fillRect(-2 * s, -8 * s, 4 * s, 8 * s);

      ctx.fillStyle = el.color || '#13323e';
      ctx.beginPath();
      ctx.moveTo(0, -h);
      ctx.quadraticCurveTo(w * 0.72, -h * 0.45, w * 0.45, -8 * s);
      ctx.lineTo(-w * 0.45, -8 * s);
      ctx.quadraticCurveTo(-w * 0.72, -h * 0.45, 0, -h);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#0b1926';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    },

    'terrace-wall': function (ctx, el) {
      var x = el.x;
      var y = el.y;
      var w = el.width;
      var h = el.height || 34;

      ctx.save();
      // Main terrace wall
      ctx.fillStyle = el.wallColor || '#1b2e46';
      ctx.fillRect(x, y, w, h);

      // Balustrade rail
      ctx.fillStyle = el.trimColor || '#cfc5ae';
      ctx.fillRect(x - 3, y - 4, w + 6, 4);

      // Recessed stone arches along wall
      var archCount = el.arches || 6;
      var step = w / archCount;
      ctx.fillStyle = '#101e30';
      for (var i = 0; i < archCount; i++) {
        var ax = x + i * step + step * 0.22;
        var aw = step * 0.56;
        ctx.beginPath();
        ctx.arc(ax + aw / 2, y + 12, aw / 2, Math.PI, 0);
        ctx.lineTo(ax + aw, y + h - 4);
        ctx.lineTo(ax, y + h - 4);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  };

  function drawPlateBorder(ctx, w, h) {
    ctx.save();
    ctx.strokeStyle = 'rgba(243, 234, 216, 0.22)';
    ctx.lineWidth = 1;
    ctx.strokeRect(5.5, 5.5, w - 11, h - 11);
    ctx.restore();
  }

  TH.SceneRenderer = {
    registerElementRenderer: function (type, fn) {
      renderers[type] = fn;
    },

    renderScene: function (ctx, scene, elements) {
      var w = TH.CONFIG.panelWidth;
      var h = TH.CONFIG.panelHeight;

      ctx.save();
      ctx.clearRect(0, 0, w, h);

      drawSkyAndWater(ctx, scene, w, h);

      var sorted = (elements || scene.elements).slice().sort(function (a, b) {
        return (a.layer || 0) - (b.layer || 0);
      });

      for (var i = 0; i < sorted.length; i++) {
        var el = sorted[i];
        if (!el || el.hidden) continue;
        var fn = renderers[el.type];
        if (fn) {
          fn(ctx, el, scene, w, h);
        }
      }

      drawPlateBorder(ctx, w, h);
      ctx.restore();
    }
  };
})(window);
