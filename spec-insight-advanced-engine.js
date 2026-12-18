/**
 * SpecInsightAdvancedEngine
 * Advanced insights and comparisons for Spec Ledger phone specs.
 * Supports scoring, recommendations, trend analysis, and export.
 */

class SpecInsightAdvancedEngine {
  constructor() {
    this.weights = {
      display: 0.2,
      camera: 0.25,
      battery: 0.2,
      performance: 0.25,
      price: 0.1
    };
  }

  calculateScore(specs) {
    let score = 0;
    score += (specs.displayScore || 50) * this.weights.display;
    score += (specs.cameraScore || 50) * this.weights.camera;
    score += (specs.batteryScore || 50) * this.weights.battery;
    score += (specs.performanceScore || 50) * this.weights.performance;
    score += (100 - (specs.priceScore || 50)) * this.weights.price; // lower price better
    return Math.round(score);
  }

  generateInsights(specs) {
    const insights = [];
    if (specs.batteryScore > 80) insights.push('Excellent battery life');
    if (specs.cameraScore > 85) insights.push('Top-tier camera system');
    if (specs.performanceScore > 90) insights.push('Flagship performance');
    if (specs.priceScore > 70) insights.push('Premium pricing');
    return insights;
  }

  compare(specsA, specsB) {
    const scoreA = this.calculateScore(specsA);
    const scoreB = this.calculateScore(specsB);
    return {
      winner: scoreA > scoreB ? 'A' : scoreB > scoreA ? 'B' : 'tie',
      scoreA,
      scoreB,
      difference: Math.abs(scoreA - scoreB),
      insights: {
        A: this.generateInsights(specsA),
        B: this.generateInsights(specsB)
      }
    };
  }

  recommendBasedOnPriorities(specsList, priorities) {
    // priorities: { camera: 0.4, battery: 0.3, ... }
    return specsList.map(specs => ({
      specs,
      weightedScore: this.calculateWeightedScore(specs, priorities)
    })).sort((a, b) => b.weightedScore - a.weightedScore);
  }

  calculateWeightedScore(specs, priorities) {
    let score = 0;
    for (const [key, weight] of Object.entries(priorities)) {
      const specKey = `${key}Score`;
      score += (specs[specKey] || 50) * weight;
    }
    return score;
  }

  exportComparison(comparison) {
    return JSON.stringify(comparison, null, 2);
  }

  getDefaultWeights() {
    return { ...this.weights };
  }

  setWeights(newWeights) {
    this.weights = { ...this.weights, ...newWeights };
  }
}

module.exports = SpecInsightAdvancedEngine;
