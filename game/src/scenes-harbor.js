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
      skyTop: '#1d3a44',
      skyMid: '#2a4d54',
      skyHorizon: '#3f5d5c',
      horizonGlow: 'rgba(214, 166, 98, 0.3)',
      waterTop: '#265c66',
      waterMid: '#1b4752',
      waterBottom: '#11323b',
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
        cutColor: '#22424c',
        haloColor: 'rgba(240, 232, 206, 0.18)',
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
        color: 'rgba(62, 96, 98, 0.5)',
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
        color: 'rgba(68, 102, 102, 0.46)',
        scale: 1
      },
      {
        id: 'distant-headland',
        name: 'Distant Headland',
        type: 'hills',
        layer: 3,
        x: 0,
        y: 278,
        color: '#1b343e',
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
        color: '#223e48',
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
        height: 128,
        baseWidth: 36,
        bodyColor: '#f2e8d2',
        stripeColor: '#c84b36',
        roofColor: '#213c47',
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
        wallColor: '#24414d',
        roofColor: '#345561',
        trimColor: '#dfd3b8',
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
        x: 180,
        y: 254,
        width: 56,
        height: 22,
        text: 'BERTH 4',
        bgColor: '#f3ead6',
        borderColor: '#12202b',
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
        color: '#3b5d69',
        accentColor: '#e4d8be',
        rigging: true,
        hangingCrate: true,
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
        pilingCount: 9,
        crossBracing: true,
        pilingReflections: true,
        deckColor: '#453d36',
        beamColor: '#272a2e',
        highlightColor: '#8c7f6c'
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
        height: 46,
        flagColor: '#c84b36',
        poleColor: '#e4d8be',
        flipX: false
      },
      {
        id: 'night-ferry',
        name: 'Harbor Ferry',
        type: 'ferry',
        layer: 8,
        x: 432,
        y: 326,
        width: 196,
        height: 68,
        hullColor: '#1e3742',
        stripeColor: '#c84b36',
        cabinColor: '#f2e8d2',
        funnelColor: '#2e505e',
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
        y: 418,
        width: 112,
        hullColor: '#264b59',
        trimColor: '#efe4cc',
        sailColor: '#e4d8be',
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
        y: 424,
        color: '#c84b36',
        trimColor: '#f3ead6',
        lit: true,
        reflection: true,
        scale: 1.32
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
        color: '#ebe4d4',
        scale: 1
      },
      // Foreground quay strip along bottom edge (reuses foreground-quay without ferry prow)
      {
        id: 'harbor-foreground-quay',
        name: 'Foreground Harbor Quay Strip',
        type: 'foreground-quay',
        layer: 12,
        y: 484,
        bollards: [152, 306, 444],
        showFerryProw: false,
        waterReflections: true
      }
    ],
    differences: [
      {
        id: 'harbor-lighthouse-stripe',
        targetId: 'harbor-lighthouse',
        kind: 'color',
        label: 'Lighthouse stripe color',
        changes: {
          stripeColor: '#24858c'
        },
        zone: { x: 78, y: 218, rx: 30, ry: 46 },
        marker: { x: 78, y: 220, r: 30 }
      },
      {
        id: 'harbor-buoy-missing',
        targetId: 'channel-buoy',
        kind: 'missing',
        label: 'Channel bell buoy missing',
        changes: {
          hidden: true
        },
        zone: { x: 492, y: 414, rx: 32, ry: 38 },
        marker: { x: 492, y: 414, r: 32 }
      },
      {
        id: 'harbor-berth-sign',
        targetId: 'customs-sign',
        kind: 'sign-text',
        label: 'Berth number changed',
        changes: {
          text: 'BERTH 7'
        },
        zone: { x: 208, y: 265, rx: 34, ry: 20 },
        marker: { x: 208, y: 265, r: 28 }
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
        zone: { x: 40, y: 298, rx: 30, ry: 28 },
        marker: { x: 40, y: 296, r: 26 }
      },
      {
        id: 'harbor-skiff-reflection',
        targetId: 'harbor-skiff',
        kind: 'reflection',
        label: 'Skiff water reflection missing',
        changes: {
          reflection: false
        },
        zone: { x: 170, y: 438, rx: 58, ry: 34 },
        marker: { x: 170, y: 442, r: 34 }
      }
    ]
  };

  TH.registerScene(harborScene);
})(window);
