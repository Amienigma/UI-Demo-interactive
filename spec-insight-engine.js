/**
 * SpecInsightEngine
 * Generates human-readable insights, trade-off analyses, and recommendations
 * from phone specification comparisons in the Spec Ledger UI demo.
 */

class SpecInsightEngine {
  constructor() {
    this.insights = [];
  }

  analyzeComparison(phones) {
    if (phones.length < 2) return [];

    this.insights = [];
    const [a, b] = phones;

    // Display insights
    if (a.display && b.display) {
      const aSize = parseFloat(a.display.size) || 0;
      const bSize = parseFloat(b.display.size) || 0;
      if (Math.abs(aSize - bSize) > 0.2) {
        this.insights.push({
          category: 'display',
          text: `${aSize > bSize ? a.name : b.name} has a larger display (${Math.max(aSize, bSize)}" vs ${Math.min(aSize, bSize)}").`
        });
      }
    }

    // Battery
    if (a.battery && b.battery) {
      const aCap = parseInt(a.battery.capacity) || 0;
      const bCap = parseInt(b.battery.capacity) || 0;
      if (aCap !== bCap) {
        this.insights.push({
          category: 'battery',
          text: `${aCap > bCap ? a.name : b.name} offers higher battery capacity (${Math.max(aCap, bCap)} mAh).`
        });
      }
    }

    // Camera
    if (a.camera && b.camera) {
      const aMp = parseInt(a.camera.main) || 0;
      const bMp = parseInt(b.camera.main) || 0;
      if (aMp > bMp + 5) {
        this.insights.push({
          category: 'camera',
          text: `${a.name} has a higher resolution main camera (${aMp}MP).`
        });
      }
    }

    // Performance proxy (chipset year or name)
    this.insights.push({
      category: 'overall',
      text: `Both devices are competitive in the ${a.priceRange || 'mid-range'} segment. Consider personal priorities: battery life vs display quality.`
    });

    return this.insights;
  }

  getRecommendation(phones, priority = 'balanced') {
    if (phones.length < 2) return null;
    const insights = this.analyzeComparison(phones);
    // Simple scoring
    let scoreA = 0, scoreB = 0;
    insights.forEach(i => {
      if (i.text.includes(phones[0].name)) scoreA += 1;
      if (i.text.includes(phones[1].name)) scoreB += 1;
    });

    const winner = scoreA >= scoreB ? phones[0] : phones[1];
    return {
      recommended: winner.name,
      reason: priority === 'battery' ? 'Prioritizes battery capacity' : 'Balanced across key specs',
      insights: insights.slice(0, 3)
    };
  }

  generateSummary(phones) {
    const insights = this.analyzeComparison(phones);
    return insights.map(i => i.text).join(' ');
  }

  clear() {
    this.insights = [];
  }
}

module.exports = SpecInsightEngine;
