(function (global) {
  'use strict';

  var TH = (global.TwinHarbors = global.TwinHarbors || {});

  var marketScene = {
    id: 'market',
    order: 2,
    folio: 'FOLIO II',
    title: 'Night Market',
    subtitle: 'Canal Quay — 23:15 Lantern Bazaar',
    difficultyLabel: 'II · Dense Watch',
    timeLimit: 135,
    seed: 202,
    horizonY: 314,
    backdrop: {
      skyTop: '#070e1b',
      skyMid: '#0e1b30',
      skyHorizon: '#1a364d',
      waterTop: '#124252',
      waterMid: '#0c313f',
      waterBottom: '#071d26',
      mistAlpha: 0.16
    },
    elements: [
      {
        id: 'market-stars',
        name: 'Night Stars',
        type: 'stars',
        layer: 1,
        x: 290,
        y: 60,
        seed: 2022,
        count: 42,
        maxY: 120,
        color: '#e8e2d0'
      },
      {
        id: 'market-moon',
        name: 'High Crescent Moon',
        type: 'moon',
        layer: 2,
        x: 94,
        y: 54,
        radius: 19,
        phase: 0.42,
        color: '#f4eedb',
        haloColor: 'rgba(220, 232, 232, 0.14)',
        scale: 1
      },
      {
        id: 'market-cloud',
        name: 'Canal Cloud',
        type: 'cloud',
        layer: 2,
        x: 454,
        y: 62,
        width: 112,
        height: 18,
        color: 'rgba(26, 52, 74, 0.58)',
        scale: 1
      },
      // Dense row of 4 tiered waterfront shophouses
      {
        id: 'shop-west',
        name: 'West Tea House',
        type: 'market-building',
        layer: 3,
        x: 10,
        y: 138,
        width: 124,
        height: 146,
        wallColor: '#172940',
        roofColor: '#243c59',
        trimColor: '#d2c7b0',
        roofHeight: 24,
        balcony: true
      },
      {
        id: 'shop-mid-left',
        name: 'Silk Merchant Hall',
        type: 'market-building',
        layer: 3,
        x: 134,
        y: 150,
        width: 112,
        height: 134,
        wallColor: '#1d324d',
        roofColor: '#2b4463',
        trimColor: '#d8ceb8',
        roofHeight: 20,
        balcony: false
      },
      {
        id: 'shop-center-tower',
        name: 'Bell & Spice House',
        type: 'market-building',
        layer: 3,
        x: 246,
        y: 126,
        width: 128,
        height: 158,
        wallColor: '#16273d',
        roofColor: '#253d5c',
        trimColor: '#cfc5ae',
        roofHeight: 22,
        balcony: true,
        upperTier: true
      },
      {
        id: 'shop-east',
        name: 'Canal Fish Exchange',
        type: 'market-building',
        layer: 3,
        x: 374,
        y: 146,
        width: 196,
        height: 138,
        wallColor: '#1a2e47',
        roofColor: '#28415e',
        trimColor: '#d4cab4',
        roofHeight: 22,
        balcony: true
      },
      // Shophouse clock & rooftop pennant
      {
        id: 'market-tower-clock',
        name: 'Market Gable Clock',
        type: 'clock-face',
        layer: 5,
        x: 310,
        y: 108,
        radius: 10,
        hour: 11,
        minute: 15
      },
      {
        id: 'market-roof-flag',
        name: 'Merchant Roof Pennant',
        type: 'flag',
        layer: 5,
        x: 332,
        y: 102,
        height: 28,
        flagColor: '#b5544d',
        poleColor: '#d8ceb8',
        flipX: false
      },
      // Dense grid of named windows across all 4 shophouses
      { id: 'mkt-w1', name: 'Tea House Win 1', type: 'window', layer: 5, x: 26, y: 162, width: 15, height: 19, lit: true },
      { id: 'mkt-w2', name: 'Tea House Win 2', type: 'window', layer: 5, x: 56, y: 162, width: 15, height: 19, lit: false },
      { id: 'mkt-w3', name: 'Tea House Win 3', type: 'window', layer: 5, x: 86, y: 162, width: 15, height: 19, lit: true },
      { id: 'mkt-w4', name: 'Silk Hall Win 1', type: 'window', layer: 5, x: 152, y: 170, width: 16, height: 20, lit: true },
      { id: 'mkt-w5', name: 'Silk Hall Win 2', type: 'window', layer: 5, x: 184, y: 170, width: 16, height: 20, lit: true },
      { id: 'mkt-w6', name: 'Silk Hall Win 3', type: 'window', layer: 5, x: 214, y: 170, width: 16, height: 20, lit: false },
      { id: 'mkt-w7', name: 'Spice House Win 1', type: 'window', layer: 5, x: 264, y: 150, width: 16, height: 22, lit: true },
      { id: 'mkt-w8', name: 'Spice House Win 2', type: 'window', layer: 5, x: 298, y: 150, width: 16, height: 22, lit: false },
      { id: 'mkt-w9', name: 'Spice House Win 3', type: 'window', layer: 5, x: 332, y: 150, width: 16, height: 22, lit: true },
      { id: 'mkt-w10', name: 'Exchange Win 1', type: 'window', layer: 5, x: 396, y: 164, width: 16, height: 20, lit: true },
      { id: 'mkt-w11', name: 'Exchange Win 2', type: 'window', layer: 5, x: 472, y: 164, width: 16, height: 20, lit: true },
      { id: 'mkt-w12', name: 'Exchange Win 3', type: 'window', layer: 5, x: 506, y: 164, width: 16, height: 20, lit: false },
      { id: 'mkt-w13', name: 'Exchange Win 4', type: 'window', layer: 5, x: 538, y: 164, width: 16, height: 20, lit: true },

      // Hanging cloth banners & signboards
      {
        id: 'banner-tea',
        name: 'Tea Banner',
        type: 'banner',
        layer: 6,
        x: 118,
        y: 160,
        width: 20,
        height: 52,
        text: 'TEA',
        bgColor: '#efe5cf',
        textColor: '#132136'
      },
      {
        id: 'banner-silk',
        name: 'Silk Banner',
        type: 'banner',
        layer: 6,
        x: 244,
        y: 158,
        width: 20,
        height: 56,
        text: 'SILK',
        bgColor: '#487970',
        textColor: '#f3ebd8'
      },
      {
        id: 'banner-salt',
        name: 'Salt Banner',
        type: 'banner',
        layer: 6,
        x: 382,
        y: 162,
        width: 20,
        height: 54,
        text: 'SALT',
        bgColor: '#efe5cf',
        textColor: '#132136'
      },
      {
        id: 'market-pier-sign',
        name: 'Quay Pier Sign',
        type: 'sign',
        layer: 6,
        x: 416,
        y: 166,
        width: 48,
        height: 19,
        text: 'PIER 8',
        bgColor: '#f1e7d2',
        borderColor: '#142338',
        textColor: '#132136'
      },
      {
        id: 'market-bazaar-sign',
        name: 'Spice Stall Sign',
        type: 'sign',
        layer: 6,
        x: 278,
        y: 194,
        width: 58,
        height: 17,
        text: 'SPICES',
        bgColor: '#203752',
        borderColor: '#d9ceb8',
        textColor: '#f3ead8'
      },

      // Overhead catenary lantern strings (dense!)
      {
        id: 'lantern-string-left',
        name: 'West Lantern String',
        type: 'lantern-string',
        layer: 7,
        x1: 12,
        y1: 112,
        x2: 248,
        y2: 124,
        sag: 24,
        count: 6,
        size: 6.2,
        color: '#b8564e',
        colorAlt: '#f2ead6'
      },
      {
        id: 'lantern-string-right',
        name: 'East Lantern String',
        type: 'lantern-string',
        layer: 7,
        x1: 356,
        y1: 122,
        x2: 570,
        y2: 112,
        sag: 22,
        count: 5,
        size: 6,
        color: '#f2ead6',
        colorAlt: '#4f8278'
      },
      // Prominent single hanging lanterns
      {
        id: 'lantern-center-silk',
        name: 'Center Silk Lantern',
        type: 'lantern-single',
        layer: 8,
        x: 358,
        y: 214,
        rx: 8,
        ry: 11,
        color: '#f4ecd7',
        tasselColor: '#b5544d',
        lit: true,
        scale: 1
      },
      {
        id: 'lantern-left-eave',
        name: 'West Eave Lantern',
        type: 'lantern-single',
        layer: 8,
        x: 34,
        y: 218,
        rx: 7,
        ry: 9.5,
        color: '#b8564e',
        tasselColor: '#efe5cf',
        lit: true,
        scale: 1
      },

      // Stone Quay Promenade Wall
      {
        id: 'market-quay',
        name: 'Canal Quay Promenade',
        type: 'quay-wall',
        layer: 7,
        x: 0,
        y: 284,
        width: 580,
        height: 46
      },

      // 4 Dense Waterfront Market Stalls
      {
        id: 'stall-1',
        name: 'Lantern & Tea Stall',
        type: 'stall',
        layer: 8,
        x: 18,
        y: 238,
        width: 96,
        height: 52,
        stripeColorA: '#264f5e',
        stripeColorB: '#efe6d2',
        stripes: 6,
        interiorLit: true
      },
      {
        id: 'stall-2',
        name: 'Coral Cloth Stall',
        type: 'stall',
        layer: 8,
        x: 128,
        y: 238,
        width: 100,
        height: 52,
        stripeColorA: '#b5544d',
        stripeColorB: '#efe6d2',
        stripes: 6,
        interiorLit: true
      },
      {
        id: 'stall-3',
        name: 'Night Spice Stall',
        type: 'stall',
        layer: 8,
        x: 274,
        y: 238,
        width: 96,
        height: 52,
        stripeColorA: '#233b59',
        stripeColorB: '#efe6d2',
        stripes: 6,
        interiorLit: true
      },
      {
        id: 'stall-4',
        name: 'Canal Fish Stall',
        type: 'stall',
        layer: 8,
        x: 388,
        y: 238,
        width: 86,
        height: 52,
        stripeColorA: '#497a71',
        stripeColorB: '#efe6d2',
        stripes: 6,
        interiorLit: true
      },

      // Promenade details: spice jars, cargo crates, lamp post
      {
        id: 'market-jars',
        name: 'Quay Spice Jars',
        type: 'stacked-jars',
        layer: 9,
        x: 252,
        y: 292,
        count: 3,
        color: '#a3564e',
        colorAlt: '#d8ceb8',
        scale: 1
      },
      {
        id: 'market-crates',
        name: 'Quay Fish Crates',
        type: 'crates',
        layer: 9,
        x: 492,
        y: 292,
        count: 2,
        color: '#5c524b',
        strokeColor: '#1b2230',
        scale: 0.85
      },
      {
        id: 'market-quay-lamp',
        name: 'West Canal Lamp',
        type: 'lamp-post',
        layer: 9,
        x: 118,
        y: 292,
        height: 46,
        postColor: '#152438',
        lit: true,
        glowColor: '#f5efdb',
        reflection: true
      },

      // Stone Arched Canal Bridge on the right + under-arch hanging lantern
      {
        id: 'market-canal-bridge',
        name: 'Stone Canal Bridge',
        type: 'canal-bridge',
        layer: 9,
        x: 416,
        y: 306,
        width: 162,
        height: 68,
        color: '#20354f',
        trimColor: '#d2c7b0'
      },
      {
        id: 'bridge-arch-lantern',
        name: 'Bridge Arch Lantern',
        type: 'lantern-single',
        layer: 10,
        x: 497,
        y: 344,
        rx: 6.5,
        ry: 9,
        color: '#f5efdb',
        tasselColor: '#b5544d',
        lit: true,
        reflection: true,
        reflectionOffsetY: 34,
        scale: 1
      },

      // 3 Canal Boats in the Teal Night Water
      {
        id: 'canal-boat-left',
        name: 'West Tea Sampan',
        type: 'canal-boat',
        layer: 10,
        x: 122,
        y: 414,
        width: 118,
        hullColor: '#1d324a',
        canopyColor: '#304e66',
        trimColor: '#e4dac4',
        baskets: 2,
        lanternLit: true,
        reflection: true,
        flipX: false,
        scale: 1
      },
      {
        id: 'canal-boat-center',
        name: 'Central Merchant Boat',
        type: 'canal-boat',
        layer: 11,
        x: 324,
        y: 466,
        width: 136,
        hullColor: '#182b42',
        canopyColor: '#8c4b47',
        trimColor: '#ece2cc',
        baskets: 3,
        lanternLit: true,
        reflection: true,
        flipX: true,
        scale: 1
      },
      {
        id: 'canal-boat-east',
        name: 'Bridge Skiff',
        type: 'canal-boat',
        layer: 10,
        x: 484,
        y: 408,
        width: 86,
        hullColor: '#223850',
        canopy: false,
        trimColor: '#dcd2bc',
        baskets: 2,
        lanternLit: true,
        reflection: true,
        flipX: false,
        scale: 0.9
      }
    ],
    // First 4 differences span Q1, Q2, Q3, Q4 for balanced ?shot=cover presentation
    differences: [
      {
        id: 'market-lantern-count',
        targetId: 'lantern-string-left',
        kind: 'count',
        label: 'West lantern string count',
        changes: { count: 5 },
        zone: { x: 130, y: 142, rx: 64, ry: 26 },
        marker: { x: 130, y: 142, r: 30 }
      },
      {
        id: 'market-pier-sign-num',
        targetId: 'market-pier-sign',
        kind: 'sign-text',
        label: 'Pier signboard number',
        changes: { text: 'PIER 3' },
        zone: { x: 440, y: 176, rx: 32, ry: 18 },
        marker: { x: 440, y: 176, r: 26 }
      },
      {
        id: 'market-boat-left-move',
        targetId: 'canal-boat-left',
        kind: 'move',
        label: 'West canal boat shifted',
        dx: 24,
        dy: -8,
        zone: { x: 122, y: 408, rx: 56, ry: 28 },
        altZone: { x: 146, y: 400, rx: 56, ry: 28 },
        marker: { x: 122, y: 408, r: 34 },
        tonightMarker: { x: 146, y: 400, r: 34 }
      },
      {
        id: 'market-bridge-lantern-missing',
        targetId: 'bridge-arch-lantern',
        kind: 'missing',
        label: 'Bridge arch lantern missing',
        changes: { hidden: true },
        zone: { x: 497, y: 344, rx: 24, ry: 26 },
        marker: { x: 497, y: 344, r: 24 }
      },
      {
        id: 'market-window-tea-lit',
        targetId: 'mkt-w2',
        kind: 'lit-window',
        label: 'Tea house window lit',
        changes: { lit: true },
        zone: { x: 64, y: 172, rx: 18, ry: 20 },
        marker: { x: 64, y: 172, r: 20 }
      },
      {
        id: 'market-roof-flag-flip',
        targetId: 'market-roof-flag',
        kind: 'flip',
        label: 'Rooftop pennant reversed',
        changes: { flipX: true },
        zone: { x: 332, y: 84, rx: 28, ry: 22 },
        marker: { x: 332, y: 84, r: 24 }
      },
      {
        id: 'market-stall-awning-color',
        targetId: 'stall-2',
        kind: 'color',
        label: 'Stall awning color changed',
        changes: { stripeColorA: '#467c72' },
        zone: { x: 178, y: 248, rx: 52, ry: 20 },
        marker: { x: 178, y: 248, r: 30 }
      },
      {
        id: 'market-jars-count',
        targetId: 'market-jars',
        kind: 'count',
        label: 'Quay spice jars count',
        changes: { count: 2 },
        zone: { x: 252, y: 284, rx: 24, ry: 20 },
        marker: { x: 252, y: 284, r: 22 }
      },
      {
        id: 'market-silk-lantern-size',
        targetId: 'lantern-center-silk',
        kind: 'size',
        label: 'Hanging silk lantern larger',
        changes: { scale: 1.5 },
        zone: { x: 358, y: 214, rx: 22, ry: 26 },
        marker: { x: 358, y: 214, r: 24 }
      },
      {
        id: 'market-boat-center-reflection',
        targetId: 'canal-boat-center',
        kind: 'reflection',
        label: 'Merchant boat reflection missing',
        changes: { reflection: false },
        zone: { x: 324, y: 484, rx: 64, ry: 28 },
        marker: { x: 324, y: 486, r: 32 }
      }
    ]
  };

  TH.registerScene(marketScene);
})(window);
