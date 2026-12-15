(function (global) {
  'use strict';

  var TH = (global.TwinHarbors = global.TwinHarbors || {});

  var harborScene = {
    id: 'harbor',
    order: 1,
    folio: 'FOLIO I',
    title: 'Dawn Harbor',
    subtitle: 'Berth 4 — 04:40 Ferry Approach',
    difficultyLabel: 'I · Calm Watch',
    timeLimit: 120,
    seed: 101,
    horizonY: 278,
    backdrop: {
      skyTop: '#08101e',
      skyMid: '#12223a',
      skyHorizon: '#244b5c',
      waterTop: '#164c5c',
      waterMid: '#0f3947',
      waterBottom: '#08222c',
      mistAlpha: 0.24
    },
    elements: [
      {
        id: 'harbor-stars',
        name: 'Dawn Stars',
        type: 'stars',
        layer: 1,
        x: 290,
        y: 80,
        seed: 1011,
        count: 34,
        maxY: 165,
        color: '#e8e4d5'
      },
      {
        id: 'harbor-moon',
        name: 'Crescent Moon',
        type: 'moon',
        layer: 2,
        x: 474,
        y: 74,
        radius: 24,
        phase: 0.38,
        color: '#f4eedb',
        haloColor: 'rgba(220, 232, 232, 0.16)',
        scale: 1
      },
      {
        id: 'cloud-west',
        name: 'West Cloud Bank',
        type: 'cloud',
        layer: 2,
        x: 164,
        y: 72,
        width: 118,
        height: 20,
        color: 'rgba(34, 62, 84, 0.65)',
        scale: 1
      },
      {
        id: 'cloud-east',
        name: 'East Cloud Bank',
        type: 'cloud',
        layer: 2,
        x: 382,
        y: 118,
        width: 130,
        height: 22,
        color: 'rgba(38, 70, 92, 0.55)',
        scale: 1
      },
      {
        id: 'distant-headland',
        name: 'Distant Headland',
        type: 'hills',
        layer: 3,
        x: 0,
        y: 278,
        color: '#0e1d30',
        points: [
          [0, 278], [0, 224], [62, 212], [134, 228], [218, 218],
          [308, 240], [404, 214], [492, 224], [580, 206], [580, 278]
        ]
      },
      {
        id: 'mid-headland',
        name: 'Harbor Ridge',
        type: 'hills',
        layer: 4,
        x: 0,
        y: 278,
        color: '#13263d',
        points: [
          [0, 278], [0, 246], [96, 238], [186, 250], [282, 256],
          [378, 248], [468, 236], [580, 244], [580, 278]
        ]
      },
      {
        id: 'harbor-lighthouse',
        name: 'Point Lighthouse',
        type: 'lighthouse',
        layer: 5,
        x: 78,
        y: 278,
        height: 122,
        baseWidth: 30,
        bodyColor: '#eae1cd',
        stripeColor: '#9e4c46',
        roofColor: '#1a2e47',
        beamDir: 1,
        lit: true,
        reflection: true,
        scale: 1
      },
      {
        id: 'customs-house',
        name: 'Customs House',
        type: 'building',
        layer: 6,
        x: 132,
        y: 204,
        width: 108,
        height: 82,
        wallColor: '#1d324d',
        roofColor: '#2d4666',
        trimColor: '#c9bfa8',
        roofStyle: 'gable',
        chimney: true,
        reflection: true
      },
      {
        id: 'customs-win-1',
        name: 'Customs Upper Left Window',
        type: 'window',
        layer: 7,
        x: 152,
        y: 222,
        width: 16,
        height: 20,
        lit: true,
        frameColor: '#101d2e',
        litColor: '#f4eed9',
        darkColor: '#122136'
      },
      {
        id: 'customs-win-2',
        name: 'Customs Upper Center Window',
        type: 'window',
        layer: 7,
        x: 178,
        y: 222,
        width: 16,
        height: 20,
        lit: false,
        frameColor: '#101d2e',
        litColor: '#f4eed9',
        darkColor: '#122136'
      },
      {
        id: 'customs-win-3',
        name: 'Customs Upper Right Window',
        type: 'window',
        layer: 7,
        x: 204,
        y: 222,
        width: 16,
        height: 20,
        lit: true,
        frameColor: '#101d2e',
        litColor: '#f4eed9',
        darkColor: '#122136'
      },
      {
        id: 'customs-win-4',
        name: 'Customs Lower Window',
        type: 'window',
        layer: 7,
        x: 152,
        y: 254,
        width: 18,
        height: 20,
        lit: true,
        frameColor: '#101d2e',
        litColor: '#f4eed9',
        darkColor: '#122136'
      },
      {
        id: 'customs-sign',
        name: 'Berth Signboard',
        type: 'sign',
        layer: 7,
        x: 186,
        y: 258,
        width: 48,
        height: 18,
        text: 'BERTH 4',
        bgColor: '#efe5cf',
        borderColor: '#142338',
        textColor: '#132136'
      },
      {
        id: 'harbor-crane',
        name: 'Quay Cargo Crane',
        type: 'crane',
        layer: 6,
        x: 274,
        y: 288,
        height: 86,
        boomLength: 62,
        color: '#344f6e',
        accentColor: '#d9ceb8',
        flipX: false,
        scale: 1
      },
      {
        id: 'ferry-pier',
        name: 'Timber Ferry Pier',
        type: 'pier',
        layer: 7,
        x: 0,
        y: 330,
        width: 326,
        deckHeight: 16,
        pilingCount: 6,
        deckColor: '#373b4a',
        beamColor: '#222836',
        highlightColor: '#677487'
      },
      {
        id: 'pier-lamp-left',
        name: 'West Pier Lamp',
        type: 'lamp-post',
        layer: 8,
        x: 68,
        y: 330,
        height: 54,
        postColor: '#19283d',
        lit: true,
        glowColor: '#f5efdb',
        reflection: true
      },
      {
        id: 'pier-lamp-right',
        name: 'East Pier Lamp',
        type: 'lamp-post',
        layer: 8,
        x: 246,
        y: 330,
        height: 54,
        postColor: '#19283d',
        lit: true,
        glowColor: '#f5efdb',
        reflection: true
      },
      {
        id: 'pier-crates',
        name: 'Pier Cargo Crates',
        type: 'crates',
        layer: 8,
        x: 146,
        y: 330,
        count: 3,
        color: '#6b5a4e',
        strokeColor: '#252633',
        scale: 1
      },
      {
        id: 'pier-bollard',
        name: 'Mooring Bollard',
        type: 'bollard',
        layer: 8,
        x: 304,
        y: 330,
        color: '#203047',
        capColor: '#d6ccb6',
        scale: 1
      },
      {
        id: 'pier-flag',
        name: 'Harbor Pennant',
        type: 'flag',
        layer: 8,
        x: 40,
        y: 330,
        height: 44,
        flagColor: '#b35750',
        poleColor: '#d8ceb8',
        flipX: false
      },
      {
        id: 'night-ferry',
        name: 'The Night Ferry',
        type: 'ferry',
        layer: 8,
        x: 432,
        y: 326,
        width: 196,
        height: 68,
        hullColor: '#172940',
        stripeColor: '#b35750',
        cabinColor: '#ede4cf',
        funnelColor: '#26415e',
        windowLit: true,
        flipX: false,
        reflection: true,
        scale: 1
      },
      {
        id: 'harbor-skiff',
        name: 'Moored Skiff',
        type: 'skiff',
        layer: 9,
        x: 170,
        y: 444,
        width: 112,
        hullColor: '#26465c',
        trimColor: '#eae0cb',
        sailColor: '#d9d0bc',
        flipX: false,
        reflection: true,
        scale: 1
      },
      {
        id: 'channel-buoy',
        name: 'Channel Bell Buoy',
        type: 'buoy',
        layer: 9,
        x: 492,
        y: 446,
        color: '#a84f48',
        trimColor: '#efe6d1',
        lit: true,
        reflection: true,
        scale: 1
      },
      {
        id: 'dawn-gulls',
        name: 'Dawn Gull Flock',
        type: 'birds',
        layer: 10,
        x: 328,
        y: 112,
        count: 3,
        spread: 34,
        color: '#e6dfd0',
        scale: 1
      }
    ],
    differences: [
      {
        id: 'harbor-lighthouse-stripe',
        targetId: 'harbor-lighthouse',
        kind: 'color',
        label: 'Lighthouse stripe color',
        changes: {
          stripeColor: '#376c75'
        },
        zone: { x: 78, y: 220, rx: 28, ry: 44 },
        marker: { x: 78, y: 222, r: 30 }
      },
      {
        id: 'harbor-customs-window',
        targetId: 'customs-win-2',
        kind: 'lit-window',
        label: 'Customs center window lit',
        changes: {
          lit: true
        },
        zone: { x: 186, y: 232, rx: 20, ry: 22 },
        marker: { x: 186, y: 232, r: 22 }
      },
      {
        id: 'harbor-berth-sign',
        targetId: 'customs-sign',
        kind: 'sign-text',
        label: 'Berth number changed',
        changes: {
          text: 'BERTH 7'
        },
        zone: { x: 210, y: 267, rx: 32, ry: 18 },
        marker: { x: 210, y: 267, r: 28 }
      },
      {
        id: 'harbor-gulls-count',
        targetId: 'dawn-gulls',
        kind: 'count',
        label: 'Missing dawn gull',
        changes: {
          count: 2
        },
        zone: { x: 330, y: 108, rx: 52, ry: 26 },
        marker: { x: 332, y: 108, r: 36 }
      },
      {
        id: 'harbor-pier-flag',
        targetId: 'pier-flag',
        kind: 'flip',
        label: 'Harbor pennant reversed',
        changes: {
          flipX: true
        },
        zone: { x: 40, y: 300, rx: 30, ry: 28 },
        marker: { x: 40, y: 298, r: 26 }
      },
      {
        id: 'harbor-skiff-reflection',
        targetId: 'harbor-skiff',
        kind: 'reflection',
        label: 'Skiff water reflection missing',
        changes: {
          reflection: false
        },
        zone: { x: 170, y: 462, rx: 58, ry: 34 },
        marker: { x: 170, y: 468, r: 34 }
      },
      {
        id: 'harbor-buoy-missing',
        targetId: 'channel-buoy',
        kind: 'missing',
        label: 'Channel bell buoy missing',
        changes: {
          hidden: true
        },
        zone: { x: 492, y: 438, rx: 28, ry: 34 },
        marker: { x: 492, y: 438, r: 30 }
      }
    ]
  };

  TH.registerScene(harborScene);
})(window);
