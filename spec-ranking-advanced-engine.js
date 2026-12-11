// SpecRankingAdvancedEngine.js
// UI-Demo-interactive — Advanced Spec Ranking and Comparison Engine
// Daily addition 2026-12-10
// Provides weighted ranking, multi-criteria scoring, and visualization data for phone specs.

class SpecRankingAdvancedEngine {
  constructor() {
    this.weights = { performance: 0.3, battery: 0.25, camera: 0.2, display: 0.15, price: 0.1 };
    this.devices = [];
  }

  addDevice(device) {
    this.devices.push(device);
  }

  rank() {
    return this.devices.map(d => ({
      ...d,
      score: this.calculateScore(d)
    })).sort((a, b) => b.score - a.score);
  }

  calculateScore(device) {
    return Object.entries(this.weights).reduce((sum, [key, w]) => sum + (device[key] || 0) * w, 0);
  }

  setWeight(key, value) {
    this.weights[key] = value;
  }

  getTop(n = 5) {
    return this.rank().slice(0, n);
  }
}

class ComparisonMatrix {
  constructor(engine) {
    this.engine = engine;
  }

  generate() {
    const ranked = this.engine.rank();
    return ranked.map(d => ({ name: d.name, score: d.score }));
  }
}

/*
SpecRankingAdvancedEngine enables sophisticated multi-criteria ranking
of device specifications in the interactive demo UI.
*/

// End of module.
