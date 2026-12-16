/**
 * SpecTrendEngine for UI-Demo-interactive / Spec Ledger
 * Tracks trends in phone specifications over time, calculates deltas,
 * and generates comparison insights for the interactive demo.
 */

class SpecTrendEngine {
  constructor() {
    this.history = [];
  }

  recordSpecs(device, specs, timestamp = Date.now()) {
    this.history.push({ device, specs, timestamp });
  }

  getTrends(device, metric) {
    const relevant = this.history.filter(h => h.device === device && h.specs[metric] !== undefined);
    if (relevant.length < 2) return null;
    const first = relevant[0].specs[metric];
    const last = relevant[relevant.length - 1].specs[metric];
    return {
      start: first,
      end: last,
      delta: last - first,
      percentChange: ((last - first) / first) * 100,
      dataPoints: relevant.length
    };
  }

  compareDevices(deviceA, deviceB, metrics) {
    const results = {};
    metrics.forEach(metric => {
      const trendA = this.getTrends(deviceA, metric);
      const trendB = this.getTrends(deviceB, metric);
      results[metric] = { a: trendA, b: trendB };
    });
    return results;
  }

  getLatest(device) {
    const items = this.history.filter(h => h.device === device);
    return items.length > 0 ? items[items.length - 1] : null;
  }

  clearHistory() {
    this.history = [];
  }
}

function createSpecTrendEngine() {
  return new SpecTrendEngine();
}

module.exports = { SpecTrendEngine, createSpecTrendEngine };

console.log('SpecTrendEngine loaded');
