(function (global) {
  'use strict';

  var TH = (global.TwinHarbors = global.TwinHarbors || {});

  TH.CONFIG = {
    title: 'TWIN HARBORS',
    subtitle: 'The Night Ferry Ledger',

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
    // - Ink-navy night, teal water, cream ledger-paper frame/HUD
    // - Amber reserved EXCLUSIVELY for found markers, hint pulse, critical timer
    palette: {
      // Ink-navy night tones
      inkDeep: '#09111f',
      inkNight: '#0e1a2e',
      inkMid: '#162742',
      inkSlate: '#223859',
      inkMuted: '#344f73',
      inkSteel: '#4e6b8f',

      // Teal water & coastal mist tones
      waterDeep: '#092833',
      waterDark: '#0e3c4a',
      waterMid: '#155466',
      waterLight: '#1f7082',
      waterFoam: '#4aa0ad',
      mistTeal: '#285769',

      // Cream ledger-paper & cool-ivory scene highlights (non-amber!)
      paperBg: '#f3ead8',
      paperPanel: '#ebe0ca',
      paperEdge: '#d6c5a5',
      paperRule: '#bfa982',
      inkText: '#132136',
      inkSubtle: '#4b5d75',

      // Scene accents (strictly non-amber so amber UI stands out unmistakably)
      ivoryGlow: '#f6f0dc',
      pearlLight: '#dce8e8',
      coralMuted: '#b85a52',
      brickMuted: '#8f4844',
      sageMuted: '#4e7d73',
      slateRoof: '#2c415e',
      woodDark: '#2a2b36',
      woodMid: '#45434f',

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
    { id: 'market', order: 2, shortLabel: '2. MARKET', folio: 'FOLIO II', expectedDiffs: 10 },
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
