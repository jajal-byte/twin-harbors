(function (global) {
  'use strict';

  var TH = (global.TwinHarbors = global.TwinHarbors || {});

  var observatoryScene = {
    id: 'observatory',
    order: 3,
    folio: 'FOLIO III',
    title: 'The Observatory',
    subtitle: 'Headland Point — 01:20 Star Watch',
    difficultyLabel: 'III · Fine Watch',
    timeLimit: 150,
    seed: 303,
    horizonY: 396,
    backdrop: {
      skyTop: '#18343e',
      skyMid: '#24464f',
      skyHorizon: '#395758',
      horizonGlow: 'rgba(206, 156, 92, 0.24)',
      waterTop: '#21545f',
      waterMid: '#18404b',
      waterBottom: '#102d36',
      mistAlpha: 0.22
    },
    elements: [
      {
        id: 'obs-stars',
        name: 'Deep Starfield',
        type: 'stars',
        layer: 1,
        x: 290,
        y: 120,
        seed: 3033,
        count: 64,
        maxY: 250,
        color: '#eae4d4'
      },
      {
        id: 'obs-comet',
        name: 'Northern Comet',
        type: 'comet',
        layer: 2,
        x: 112,
        y: 66,
        scale: 1,
        flipX: false
      },
      {
        id: 'obs-constellation-west',
        name: 'Compass Constellation',
        type: 'constellation',
        layer: 2,
        x: 186,
        y: 94,
        count: 4,
        points: [
          [-26, -12],
          [0, -24],
          [26, -6],
          [6, 16]
        ],
        color: '#f2ead6'
      },
      {
        id: 'obs-constellation-east',
        name: 'Mariner Constellation',
        type: 'constellation',
        layer: 2,
        x: 378,
        y: 82,
        count: 5,
        points: [
          [-34, 8],
          [-12, -16],
          [14, -10],
          [32, -26],
          [36, 12]
        ],
        color: '#f2ead6'
      },
      {
        id: 'obs-moon',
        name: 'Observatory Moon',
        type: 'moon',
        layer: 2,
        x: 504,
        y: 74,
        radius: 23,
        phase: 0.28,
        color: '#f5efdb',
        cutColor: '#1d3c46',
        haloColor: 'rgba(240, 232, 206, 0.18)',
        scale: 1
      },
      {
        id: 'obs-cloud',
        name: 'High Horizon Wisp',
        type: 'cloud',
        layer: 2,
        x: 288,
        y: 146,
        width: 142,
        height: 16,
        color: 'rgba(58, 92, 94, 0.44)',
        scale: 1
      },
      // Distant sea headland
      {
        id: 'obs-far-coast',
        name: 'Distant Sea Ridge',
        type: 'hills',
        layer: 3,
        x: 0,
        y: 396,
        color: '#1a333d',
        points: [
          [0, 396], [0, 366], [72, 358], [150, 370], [450, 362], [534, 352], [580, 364], [580, 396]
        ]
      },
      // Main Observatory Cliff Promontory
      {
        id: 'obs-cliff',
        name: 'Observatory Sea Cliff',
        type: 'hills',
        layer: 4,
        x: 0,
        y: 396,
        color: '#1f3b45',
        points: [
          [0, 412], [0, 378], [46, 354], [96, 326], [116, 310],
          [476, 310], [516, 336], [552, 376], [580, 396], [580, 412]
        ]
      },
      // Cliff strata ledge accent
      {
        id: 'obs-cliff-crags',
        name: 'Cliff Strata Crags',
        type: 'hills',
        layer: 4,
        x: 0,
        y: 396,
        color: '#2b4c56',
        points: [
          [56, 396], [88, 358], [136, 352], [220, 364], [340, 354],
          [458, 350], [516, 368], [548, 396]
        ]
      },
      // Left Library Wing
      {
        id: 'obs-library-wing',
        name: 'Observatory Library Wing',
        type: 'building',
        layer: 5,
        x: 118,
        y: 232,
        width: 112,
        height: 82,
        wallColor: '#23404c',
        roofColor: '#345662',
        trimColor: '#e2d6bc',
        roofStyle: 'gable',
        chimney: false,
        reflection: false
      },
      {
        id: 'obs-weathervane',
        name: 'Library Weathervane',
        type: 'weathervane',
        layer: 6,
        x: 174,
        y: 206,
        color: '#e0d6bf',
        flipX: false,
        scale: 1
      },
      // Arched Library Windows (3 small details)
      { id: 'obs-arch-1', name: 'Library Arch Win 1', type: 'arch-window', layer: 6, x: 134, y: 254, width: 16, height: 28, lit: true },
      { id: 'obs-arch-2', name: 'Library Arch Win 2', type: 'arch-window', layer: 6, x: 166, y: 254, width: 16, height: 28, lit: true },
      { id: 'obs-arch-3', name: 'Library Arch Win 3', type: 'arch-window', layer: 6, x: 198, y: 254, width: 16, height: 28, lit: false },

      // Central Grand Observatory Dome + Protruding Telescope
      {
        id: 'obs-main-dome',
        name: 'Grand Telescope Dome',
        type: 'observatory-dome',
        layer: 6,
        x: 294,
        y: 314,
        radius: 56,
        drumHeight: 62,
        domeColor: '#325c66',
        drumColor: '#24424e',
        trimColor: '#e6d8bc',
        hasTelescope: true,
        flipX: false,
        scale: 1
      },
      {
        id: 'obs-drum-win-l',
        name: 'Main Drum Left Window',
        type: 'window',
        layer: 7,
        x: 254,
        y: 274,
        width: 13,
        height: 18,
        lit: true
      },
      {
        id: 'obs-drum-win-r',
        name: 'Main Drum Right Window',
        type: 'window',
        layer: 7,
        x: 320,
        y: 274,
        width: 13,
        height: 18,
        lit: true
      },
      {
        id: 'obs-date-plaque',
        name: 'Observatory Date Plaque',
        type: 'sign',
        layer: 7,
        x: 273,
        y: 276,
        width: 42,
        height: 16,
        text: '1884',
        bgColor: '#ece2cc',
        borderColor: '#132136',
        textColor: '#132136'
      },

      // Right Transit Wing & Smaller Dome
      {
        id: 'obs-east-wing',
        name: 'East Transit Annex',
        type: 'building',
        layer: 5,
        x: 356,
        y: 258,
        width: 60,
        height: 56,
        wallColor: '#203b47',
        roofColor: '#2e4e5a',
        trimColor: '#dfd3b8',
        roofStyle: 'flat',
        chimney: true,
        reflection: false
      },
      {
        id: 'obs-east-win',
        name: 'Transit Annex Window',
        type: 'window',
        layer: 6,
        x: 378,
        y: 274,
        width: 15,
        height: 18,
        lit: false
      },
      {
        id: 'obs-small-dome',
        name: 'East Transit Dome',
        type: 'observatory-dome',
        layer: 6,
        x: 446,
        y: 314,
        radius: 34,
        drumHeight: 42,
        domeColor: '#345f69',
        drumColor: '#213d49',
        trimColor: '#e6d8bc',
        hasTelescope: false,
        flipX: false,
        scale: 1
      },
      {
        id: 'obs-small-win',
        name: 'Transit Dome Window',
        type: 'arch-window',
        layer: 7,
        x: 439,
        y: 282,
        width: 14,
        height: 22,
        lit: true
      },

      // Stone Arched Terrace Wall along cliff crest
      {
        id: 'obs-terrace-wall',
        name: 'Cliff Terrace Wall',
        type: 'terrace-wall',
        layer: 7,
        x: 102,
        y: 316,
        width: 392,
        height: 36,
        arches: 7,
        wallColor: '#223e4a',
        trimColor: '#e2d4b8'
      },

      // Courtyard Instruments & Terrace Props
      {
        id: 'obs-armillary',
        name: 'Courtyard Armillary Sphere',
        type: 'armillary',
        layer: 8,
        x: 196,
        y: 315,
        ringColor: '#d9a44a',
        shadow: true,
        scale: 1
      },
      {
        id: 'obs-tripod',
        name: 'Terrace Refractor Telescope',
        type: 'telescope-tripod',
        layer: 8,
        x: 386,
        y: 315,
        tubeColor: '#e8d9b8',
        flipX: false,
        shadow: true,
        scale: 1.12
      },
      {
        id: 'obs-lamp-left',
        name: 'West Terrace Lantern',
        type: 'lamp-post',
        layer: 8,
        x: 122,
        y: 314,
        height: 36,
        postColor: '#152538',
        lit: true,
        glowColor: '#f5efdb',
        reflection: false
      },
      {
        id: 'obs-lamp-right',
        name: 'East Terrace Lantern',
        type: 'lamp-post',
        layer: 8,
        x: 484,
        y: 314,
        height: 36,
        postColor: '#152538',
        lit: true,
        glowColor: '#f5efdb',
        reflection: false
      },

      // Coastal Cypress Silhouettes framing the cliff
      { id: 'obs-cypress-1', name: 'West Cliff Cypress 1', type: 'cypress', layer: 8, x: 76, y: 344, height: 62, width: 16, color: '#11303d', scale: 1 },
      { id: 'obs-cypress-2', name: 'West Cliff Cypress 2', type: 'cypress', layer: 8, x: 96, y: 332, height: 48, width: 13, color: '#153845', scale: 1 },
      { id: 'obs-cypress-3', name: 'East Cliff Cypress', type: 'cypress', layer: 8, x: 512, y: 344, height: 58, width: 15, color: '#11303d', scale: 1 },

      // Lower Waterfront Landing & Bay Ferry
      {
        id: 'obs-landing-pier',
        name: 'Cliff Landing Jetty',
        type: 'pier',
        layer: 8,
        x: 0,
        y: 416,
        width: 146,
        deckHeight: 12,
        pilingCount: 6,
        crossBracing: true,
        pilingReflections: true,
        deckColor: '#453d36',
        beamColor: '#252a2e',
        highlightColor: '#8c7f6c'
      },
      {
        id: 'obs-landing-lamp',
        name: 'Jetty Beacon Lamp',
        type: 'lamp-post',
        layer: 9,
        x: 128,
        y: 416,
        height: 36,
        postColor: '#152438',
        lit: true,
        glowColor: '#f5efdb',
        reflection: true
      },
      {
        id: 'obs-landing-skiff',
        name: 'Landing Dinghy',
        type: 'skiff',
        layer: 9,
        x: 214,
        y: 472,
        width: 84,
        hullColor: '#254856',
        trimColor: '#ebe0c8',
        sailColor: '#dfd3b8',
        flipX: true,
        reflection: true,
        scale: 0.82
      },
      {
        id: 'obs-bay-ferry',
        name: 'Distant Bay Ferry',
        type: 'ferry',
        layer: 9,
        x: 454,
        y: 462,
        width: 164,
        height: 58,
        hullColor: '#1d3642',
        stripeColor: '#c84b36',
        cabinColor: '#f2e8d2',
        funnelColor: '#2d4f5d',
        windowLit: true,
        flipX: false,
        reflection: true,
        scale: 0.84
      },
      // Bay water reflection streaks under jetty, cliff lamps & moonlight (identical both panels)
      {
        id: 'obs-bay-water-details',
        name: 'Bay & Jetty Water Reflections',
        type: 'water-details',
        layer: 8,
        streaks: [
          { x: 66, y: 440, width: 32, height: 58, color: '#0d2630', alpha: 0.36 },
          { x: 128, y: 446, width: 24, height: 76, color: '#f5e4bc', alpha: 0.3 },
          { x: 294, y: 414, width: 42, height: 84, color: '#dce8e4', alpha: 0.14 },
          { x: 356, y: 426, width: 26, height: 72, color: '#f5e4bc', alpha: 0.16 },
          { x: 506, y: 410, width: 34, height: 92, color: '#f6eed6', alpha: 0.22 }
        ]
      },
      // Foreground coastal rock outcrops framing lower corners (identical both panels)
      {
        id: 'obs-fg-rocks-left',
        name: 'West Shore Rocks',
        type: 'hills',
        layer: 11,
        x: 0,
        y: 540,
        color: '#152b34',
        points: [
          [0, 540], [0, 480], [22, 476], [48, 490], [74, 496], [104, 514], [142, 526], [176, 540]
        ]
      },
      {
        id: 'obs-fg-rocks-left-ridge',
        name: 'West Shore Rock Ridge',
        type: 'hills',
        layer: 11,
        x: 0,
        y: 540,
        color: '#254550',
        points: [
          [0, 540], [0, 502], [28, 494], [58, 508], [94, 522], [126, 540]
        ]
      },
      {
        id: 'obs-fg-rocks-right',
        name: 'East Shore Rocks',
        type: 'hills',
        layer: 11,
        x: 0,
        y: 540,
        color: '#152b34',
        points: [
          [466, 540], [496, 526], [526, 508], [550, 490], [580, 482], [580, 540]
        ]
      },
      {
        id: 'obs-fg-rocks-right-ridge',
        name: 'East Shore Rock Ridge',
        type: 'hills',
        layer: 11,
        x: 0,
        y: 540,
        color: '#254550',
        points: [
          [506, 540], [534, 518], [562, 502], [580, 498], [580, 540]
        ]
      },
      {
        id: 'obs-night-birds',
        name: 'Night Petrels',
        type: 'birds',
        layer: 10,
        x: 78,
        y: 164,
        count: 3,
        spread: 24,
        color: '#dcd6c4',
        scale: 0.78
      }
    ],
    // 12 fine-detail differences; first 5 are cleanly spaced for ?shot=observatory (5/12 found)
    differences: [
      {
        id: 'obs-comet-missing',
        targetId: 'obs-comet',
        kind: 'missing',
        label: 'Northern comet absent',
        changes: { hidden: true },
        zone: { x: 90, y: 58, rx: 36, ry: 22 },
        marker: { x: 96, y: 60, r: 24 }
      },
      {
        id: 'obs-constellation-star',
        targetId: 'obs-constellation-east',
        kind: 'count',
        label: 'Constellation star missing',
        changes: { count: 4 },
        zone: { x: 392, y: 80, rx: 40, ry: 30 },
        marker: { x: 406, y: 88, r: 24 }
      },
      {
        id: 'obs-plaque-year',
        targetId: 'obs-date-plaque',
        kind: 'sign-text',
        label: 'Observatory year plaque',
        changes: { text: '1889' },
        zone: { x: 294, y: 284, rx: 28, ry: 16 },
        marker: { x: 294, y: 284, r: 22 }
      },
      {
        id: 'obs-armillary-shadow',
        targetId: 'obs-armillary',
        kind: 'shadow',
        label: 'Armillary ground shadow missing',
        changes: { shadow: false },
        zone: { x: 204, y: 312, rx: 30, ry: 22 },
        marker: { x: 206, y: 314, r: 22 }
      },
      {
        id: 'obs-bay-ferry-reflection',
        targetId: 'obs-bay-ferry',
        kind: 'reflection',
        label: 'Bay ferry reflection missing',
        changes: { reflection: false },
        zone: { x: 454, y: 492, rx: 66, ry: 26 },
        marker: { x: 454, y: 494, r: 30 }
      },
      // Remaining 7 differences (including Q2 & Q4 & Q1 & Q3 targets for hints)
      {
        id: 'obs-small-dome-color',
        targetId: 'obs-small-dome',
        kind: 'color',
        label: 'Transit dome roof color',
        changes: { domeColor: '#c84b36' },
        zone: { x: 446, y: 254, rx: 36, ry: 24 },
        marker: { x: 446, y: 254, r: 28 }
      },
      {
        id: 'obs-weathervane-flip',
        targetId: 'obs-weathervane',
        kind: 'flip',
        label: 'Weathervane reversed',
        changes: { flipX: true },
        zone: { x: 174, y: 186, rx: 24, ry: 20 },
        marker: { x: 174, y: 186, r: 22 }
      },
      {
        id: 'obs-main-telescope-flip',
        targetId: 'obs-main-dome',
        kind: 'flip',
        label: 'Main telescope orientation',
        changes: { flipX: true },
        zone: { x: 294, y: 206, rx: 56, ry: 28 },
        marker: { x: 294, y: 206, r: 30 }
      },
      {
        id: 'obs-library-arch-dark',
        targetId: 'obs-arch-2',
        kind: 'lit-window',
        label: 'Library arch window dark',
        changes: { lit: false },
        zone: { x: 174, y: 268, rx: 16, ry: 20 },
        marker: { x: 174, y: 268, r: 20 }
      },
      {
        id: 'obs-moon-size',
        targetId: 'obs-moon',
        kind: 'size',
        label: 'Moon size smaller',
        changes: { scale: 0.72 },
        zone: { x: 504, y: 74, rx: 26, ry: 26 },
        marker: { x: 504, y: 74, r: 26 }
      },
      {
        id: 'obs-tripod-move',
        targetId: 'obs-tripod',
        kind: 'move',
        label: 'Terrace telescope shifted',
        dx: -20,
        dy: 0,
        zone: { x: 386, y: 302, rx: 22, ry: 22 },
        altZone: { x: 366, y: 302, rx: 22, ry: 22 },
        marker: { x: 386, y: 302, r: 22 },
        tonightMarker: { x: 366, y: 302, r: 22 }
      },
      {
        id: 'obs-terrace-lamp-dark',
        targetId: 'obs-lamp-left',
        kind: 'lit-window',
        label: 'West terrace lantern unlit',
        changes: { lit: false },
        zone: { x: 122, y: 282, rx: 18, ry: 20 },
        marker: { x: 122, y: 282, r: 20 }
      }
    ]
  };

  TH.registerScene(observatoryScene);
})(window);
