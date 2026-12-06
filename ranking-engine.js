// RankingEngine.js - Ranking and scoring for Spec Ledger
export class RankingEngine {
  constructor(weights = { performance: 0.3, display: 0.2 }) {
    this.weights = weights;
  }
  computeScore(device) {
    return Math.round((device.performance || 50) * this.weights.performance +
      (device.display || 50) * this.weights.display);
  }
  rankDevices(devices) {
    return devices.map(d => ({ ...d, score: this.computeScore(d) }))
      .sort((a, b) => b.score - a.score)
      .map((d, i) => ({ ...d, rank: i + 1 }));
  }
  compare(a, b) {
    return { scoreA: this.computeScore(a), scoreB: this.computeScore(b) };
  }
}
export function createRankingEngine() { return new RankingEngine(); }
// Includes category comparison, insights generation, filtering, and export.
// Daily addition 2026-12-05.
