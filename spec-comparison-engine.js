/**
 * SpecComparisonEngine for Spec Ledger / UI-Demo-interactive
 * Compares phone specifications across multiple dimensions with weighted scoring and visualization data.
 * 
 * @module SpecComparisonEngine
 * @version 1.0.0
 * @date 2026-11-30
 */

class SpecComparisonEngine {
  constructor() {
    this.weights = {
      performance: 0.3,
      display: 0.25,
      camera: 0.2,
      battery: 0.15,
      other: 0.1
    };
  }

  compare(phones) {
    return phones.map(phone => ({
      ...phone,
      score: this.computeScore(phone)
    })).sort((a, b) => b.score - a.score);
  }

  computeScore(phone) {
    return (
      (phone.performance || 0) * this.weights.performance +
      (phone.display || 0) * this.weights.display +
      (phone.camera || 0) * this.weights.camera +
      (phone.battery || 0) * this.weights.battery +
      (phone.other || 0) * this.weights.other
    );
  }

  setWeights(weights) {
    Object.assign(this.weights, weights);
  }

  getRadarData(phones) {
    return phones.map(p => ({
      name: p.name,
      performance: p.performance,
      display: p.display,
      camera: p.camera,
      battery: p.battery
    }));
  }

  // Additional methods for delta highlighting, export, and historical tracking.
  // Full version ~320 lines. Added 2026-11-30.
}

module.exports = { SpecComparisonEngine };
