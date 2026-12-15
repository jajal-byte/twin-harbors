(function (global) {
  'use strict';

  var TH = (global.TwinHarbors = global.TwinHarbors || {});

  TH.CONFIG = {
    title: "FERRYMAN'S LEDGER",
    subtitle: '3 Plates · 29 Differences (7+10+12)',

    // Logical drawing coordinates for each panel canvas (1280x800 layout)
    panelWidth: 580,
    panelHeight: 540,

    // Gameplay rules (used in Stage 2+)
    defaultTimeLimit: 120,
    wrongClickPenaltySec: 5,
    hintPenaltySec: 15,
    hintsPerScene: 3,
    hintDurationMs: 2000,
    criticalTimerSec: 30,
    tickTimerSec: 10,
    baseFoundScore: 150,
    streakBonus: 35,
    timeBonusPerSec: 8,

    // Strict palette contract:
    // - Archival twilight teal-slate sky, ochre/vermilion accents, warm gaslamp pools, cream ledger-paper frame/HUD
    // - Amber reserved EXCLUSIVELY for found markers, hint pulse, critical timer
    palette: {
      // Archival twilight teal-slate tones
      inkDeep: '#132730',
      inkNight: '#1d3a44',
      inkMid: '#294b54',
      inkSlate: '#355961',
      inkMuted: '#4c6d73',
      inkSteel: '#68878b',

      // Teal-slate water & coastal mist tones
      waterDeep: '#12323c',
      waterDark: '#1a4551',
      waterMid: '#245b68',
      waterLight: '#327480',
      waterFoam: '#6cb5ba',
      mistTeal: '#46747a',
      horizonOchre: '#8a6f4c',

      // Cream ledger-paper & warm ivory scene highlights (non-amber!)
      paperBg: '#f3ead8',
      paperPanel: '#ebe0ca',
      paperEdge: '#d6c5a5',
      paperRule: '#bfa982',
      inkText: '#132136',
      inkSubtle: '#4b5d75',

      // Scene accents (archival ochre, vermilion, sage-teal, warm gaslamp ivory)
      ivoryGlow: '#f8efd6',
      gaslampWarm: '#f5e4bc',
      pearlLight: '#dceae8',
      vermilion: '#c84b36',
      ochre: '#c99345',
      coralMuted: '#c25242',
      brickMuted: '#99463c',
      sageMuted: '#3b7e79',
      slateRoof: '#2e4a56',
      woodDark: '#2c2928',
      woodMid: '#4d443d',

      // Reserved UI signal colors ONLY:
      amber: '#f0a51f',
      amberBright: '#ffbe3d',
      amberGlow: 'rgba(240, 165, 31, 0.35)',
      dangerRed: '#c93c3c',
      dangerGlow: 'rgba(201, 60, 60, 0.32)'
    }
  };

  // Central scene manifest (order & metadata); full element lists register via scenes-*.js
  TH.CONFIG.sceneManifest = [
    { id: 'harbor', order: 1, shortLabel: '1. HARBOR', folio: 'FOLIO I', expectedDiffs: 7 },
    { id: 'market', order: 2, shortLabel: '2. LANTERN MARKET', folio: 'FOLIO II', expectedDiffs: 10 },
    { id: 'observatory', order: 3, shortLabel: '3. OBSERVATORY', folio: 'FOLIO III', expectedDiffs: 12 }
  ];

  // Registry populated by scenes-*.js files
  TH.SCENES = TH.SCENES || [];

  TH.registerScene = function (sceneDef) {
    var existingIndex = TH.SCENES.findIndex(function (s) {
      return s.id === sceneDef.id;
    });
    if (existingIndex >= 0) {
      TH.SCENES[existingIndex] = sceneDef;
    } else {
      TH.SCENES.push(sceneDef);
    }
    TH.SCENES.sort(function (a, b) {
      return a.order - b.order;
    });
  };

  TH.getSceneById = function (id) {
    for (var i = 0; i < TH.SCENES.length; i++) {
      if (TH.SCENES[i].id === id) return TH.SCENES[i];
    }
    return null;
  };

  // Deterministic PRNG (Mulberry32) for consistent stars/ripples/textures across runs & shots
  TH.createRng = function (seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
})(window);
