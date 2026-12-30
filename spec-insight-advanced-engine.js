/**
 * SpecInsightAdvancedEngine - Advanced insights, comparisons, and recommendations
 * for Spec Ledger interactive phone comparison demo.
 */

class SpecInsightAdvancedEngine {
  constructor() {
    this.devices = new Map();
    this.comparisons = [];
  }

  addDevice(id, specs) {
    this.devices.set(id, {
      id,
      specs,
      scores: this.calculateScores(specs)
    });
  }

  calculateScores(specs) {
    // Simplified scoring based on common phone specs
    return {
      performance: (specs.ram || 4) * 10 + (specs.cpuCores || 4) * 5,
      display: (specs.refreshRate || 60) / 10 + (specs.resolution || 1080) / 100,
      battery: (specs.batteryMah || 4000) / 100,
      camera: (specs.mainCameraMp || 12) / 2
    };
  }

  compareDevices(idA, idB) {
    const a = this.devices.get(idA);
    const b = this.devices.get(idB);
    if (!a || !b) return null;
    const comparison = {
      devices: [idA, idB],
      differences: {},
      winner: {}
    };
    Object.keys(a.scores).forEach(key => {
      const diff = a.scores[key] - b.scores[key];
      comparison.differences[key] = diff;
      comparison.winner[key] = diff > 0 ? idA : idB;
    });
    this.comparisons.push(comparison);
    return comparison;
  }

  getRecommendations(userPrefs = {}) {
    const scored = Array.from(this.devices.values()).map(device => {
      let score = 0;
      if (userPrefs.performance) score += device.scores.performance * userPrefs.performance;
      if (userPrefs.battery) score += device.scores.battery * userPrefs.battery;
      if (userPrefs.camera) score += device.scores.camera * userPrefs.camera;
      if (userPrefs.display) score += device.scores.display * userPrefs.display;
      return { ...device, matchScore: score };
    });
    return scored.sort((a, b) => b.matchScore - a.matchScore).slice(0, 5);
  }

  generateInsight(deviceId) {
    const device = this.devices.get(deviceId);
    if (!device) return null;
    const insights = [];
    const avgPerf = 50; // dummy average
    if (device.scores.performance > avgPerf * 1.2) {
      insights.push('Excellent performance for gaming and multitasking');
    }
    if (device.scores.battery > 45) {
      insights.push('Strong battery life for all-day use');
    }
    return {
      device: deviceId,
      insights,
      overallScore: Object.values(device.scores).reduce((s, v) => s + v, 0) / 4
    };
  }

  exportComparisons() {
    return this.comparisons;
  }
}

module.exports = SpecInsightAdvancedEngine;

/*
 * For Spec Ledger UI Demo:
 * - Power the comparison matrix with deeper insights
 * - Personalized recommendations based on user priorities
 * - Highlight key differentiators
 * - Support for score-based ranking
 */

// End of SpecInsightAdvancedEngine.
