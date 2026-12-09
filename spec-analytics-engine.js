/**
 * SpecAnalyticsEngine for Spec Ledger / UI-Demo-interactive
 * Analyzes phone specifications, generates comparison metrics, and scoring for interactive demos.
 */
class SpecAnalyticsEngine {
  constructor() {
    this.phones = [];
  }

  addPhone(specs) {
    this.phones.push(specs);
  }

  compare(phoneA, phoneB, categories = ['display', 'battery', 'camera', 'processor']) {
    const comparison = {};
    for (const cat of categories) {
      comparison[cat] = {
        a: phoneA[cat] || 'N/A',
        b: phoneB[cat] || 'N/A',
        winner: this.determineWinner(phoneA[cat], phoneB[cat])
      };
    }
    return comparison;
  }

  determineWinner(valA, valB) {
    if (typeof valA === 'number' && typeof valB === 'number') {
      return valA > valB ? 'A' : valB > valA ? 'B' : 'tie';
    }
    return 'tie';
  }

  calculateScore(phone) {
    let score = 0;
    if (phone.display) score += 20;
    if (phone.battery) score += 20;
    if (phone.camera) score += 25;
    if (phone.processor) score += 25;
    if (phone.price) score += Math.max(0, 10 - phone.price / 100);
    return Math.min(100, score);
  }

  getRankings() {
    return this.phones.map(p => ({ ...p, score: this.calculateScore(p) })).sort((a, b) => b.score - a.score);
  }

  generateComparisonMatrix(phones) {
    const matrix = [];
    for (let i = 0; i < phones.length; i++) {
      const row = [];
      for (let j = 0; j < phones.length; j++) {
        row.push(i === j ? '-' : this.compare(phones[i], phones[j]));
      }
      matrix.push(row);
    }
    return matrix;
  }

  // Additional methods
  filterByCategory(category, minValue) {
    return this.phones.filter(p => (p[category] || 0) >= minValue);
  }

  exportComparison(phoneA, phoneB) {
    return JSON.stringify(this.compare(phoneA, phoneB));
  }

  getAverageSpecs() {
    if (this.phones.length === 0) return {};
    const avg = {};
    const keys = Object.keys(this.phones[0]);
    for (const key of keys) {
      const vals = this.phones.map(p => p[key]).filter(v => typeof v === 'number');
      if (vals.length) avg[key] = vals.reduce((a, b) => a + b, 0) / vals.length;
    }
    return avg;
  }

  reset() {
    this.phones = [];
  }
}

module.exports = SpecAnalyticsEngine;
