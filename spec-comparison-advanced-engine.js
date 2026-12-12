/**
 * SpecComparisonAdvancedEngine - Advanced phone spec comparison for Spec Ledger
 * Weighted scoring, radar charts data, filtering, ranking.
 */
class SpecComparisonAdvancedEngine {
  constructor() {
    this.phones = [];
    this.weights = {
      display: 0.2,
      camera: 0.25,
      battery: 0.15,
      performance: 0.25,
      build: 0.15
    };
  }

  addPhone(phone) {
    this.phones.push({
      ...phone,
      scores: this.normalizeScores(phone.specs)
    });
  }

  normalizeScores(specs) {
    return {
      display: (specs.displayScore || 80) / 100,
      camera: (specs.cameraScore || 80) / 100,
      battery: (specs.batteryScore || 80) / 100,
      performance: (specs.performanceScore || 80) / 100,
      build: (specs.buildScore || 80) / 100
    };
  }

  compare(phoneIds) {
    const selected = this.phones.filter(p => phoneIds.includes(p.id));
    return selected.map(p => ({
      id: p.id,
      name: p.name,
      overall: this.calculateOverall(p.scores),
      scores: p.scores
    })).sort((a, b) => b.overall - a.overall);
  }

  calculateOverall(scores) {
    return Object.entries(this.weights).reduce((sum, [key, w]) => sum + (scores[key] || 0) * w, 0);
  }

  setWeights(newWeights) {
    Object.assign(this.weights, newWeights);
    // Normalize
    const total = Object.values(this.weights).reduce((a, b) => a + b, 0);
    Object.keys(this.weights).forEach(k => this.weights[k] /= total);
  }

  getRadarData(phoneId) {
    const phone = this.phones.find(p => p.id === phoneId);
    if (!phone) return null;
    return Object.keys(this.weights).map(key => ({
      axis: key,
      value: phone.scores[key] * 100
    }));
  }

  filterByMinScore(category, min) {
    return this.phones.filter(p => (p.scores[category] || 0) >= min);
  }

  rankByCategory(category) {
    return [...this.phones]
      .sort((a, b) => (b.scores[category] || 0) - (a.scores[category] || 0))
      .map(p => ({ id: p.id, name: p.name, score: p.scores[category] }));
  }

  // Advanced methods
  generateComparisonMatrix(phoneIds) {
    const selected = this.phones.filter(p => phoneIds.includes(p.id));
    const matrix = {};
    selected.forEach(p1 => {
      matrix[p1.id] = {};
      selected.forEach(p2 => {
        if (p1.id !== p2.id) {
          matrix[p1.id][p2.id] = this.calculateOverall(p1.scores) - this.calculateOverall(p2.scores);
        }
      });
    });
    return matrix;
  }

  findBestValue(budget) {
    return this.phones
      .filter(p => (p.price || 0) <= budget)
      .sort((a, b) => this.calculateOverall(b.scores) / (b.price || 1) - this.calculateOverall(a.scores) / (a.price || 1))[0];
  }

  getSimilarPhones(phoneId, topK = 3) {
    const target = this.phones.find(p => p.id === phoneId);
    if (!target) return [];
    return this.phones
      .filter(p => p.id !== phoneId)
      .map(p => ({
        phone: p,
        similarity: this.scoreSimilarity(target.scores, p.scores)
      }))
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, topK)
      .map(s => s.phone);
  }

  scoreSimilarity(s1, s2) {
    const keys = Object.keys(s1);
    let sum = 0;
    keys.forEach(k => sum += Math.abs((s1[k] || 0) - (s2[k] || 0)));
    return 1 - sum / keys.length;
  }
}

// Utilities
function weightedAverage(scores, weights) {
  return Object.keys(weights).reduce((sum, k) => sum + (scores[k] || 0) * weights[k], 0);
}

class ComparisonExporter {
  toMarkdown(comparisons) {
    let md = '| Phone | Overall | Display | Camera | Battery | Performance | Build |\n|---|---|---|---|---|---|---|\n';
    comparisons.forEach(c => {
      md += `| ${c.name} | ${c.overall.toFixed(2)} | ${c.scores.display.toFixed(2)} | ${c.scores.camera.toFixed(2)} | ${c.scores.battery.toFixed(2)} | ${c.scores.performance.toFixed(2)} | ${c.scores.build.toFixed(2)} |\n`;
    });
    return md;
  }
}

class SpecNormalizer {
  normalize(rawSpecs) {
    return {
      displayScore: rawSpecs.refreshRate > 120 ? 95 : 80,
      cameraScore: rawSpecs.megapixels > 50 ? 90 : 75,
      batteryScore: rawSpecs.batteryMah > 4000 ? 85 : 70,
      performanceScore: rawSpecs.ram > 8 ? 90 : 75,
      buildScore: rawSpecs.waterResistant ? 90 : 70
    };
  }
}

// Export
module.exports = {
  SpecComparisonAdvancedEngine,
  weightedAverage,
  ComparisonExporter,
  SpecNormalizer
};

// Additional substantial code
class RankingEngine {
  constructor(comparisonEngine) {
    this.engine = comparisonEngine;
  }

  rankAll() {
    return this.engine.phones
      .map(p => ({ ...p, overall: this.engine.calculateOverall(p.scores) }))
      .sort((a, b) => b.overall - a.overall);
  }

  rankByPricePerformance() {
    return this.engine.phones
      .map(p => ({
        ...p,
        value: this.engine.calculateOverall(p.scores) / (p.price || 500)
      }))
      .sort((a, b) => b.value - a.value);
  }
}

function generateDiffReport(phone1, phone2) {
  const diffs = [];
  Object.keys(phone1.scores).forEach(k => {
    const d = phone1.scores[k] - phone2.scores[k];
    if (Math.abs(d) > 0.05) diffs.push({ category: k, difference: d });
  });
  return diffs;
}

class FilterEngine {
  filter(phones, criteria) {
    return phones.filter(p => {
      return Object.entries(criteria).every(([k, min]) => (p.scores[k] || 0) >= min);
    });
  }
}

class VisualizationHelper {
  prepareBarData(comparisons, category) {
    return comparisons.map(c => ({
      label: c.name,
      value: c.scores[category] * 100
    }));
  }

  prepareRadarData(phone) {
    return Object.entries(phone.scores).map(([k, v]) => ({ axis: k, value: v * 100 }));
  }
}

class SpecImporter {
  importFromJSON(json) {
    const data = JSON.parse(json);
    const engine = new SpecComparisonAdvancedEngine();
    data.forEach(phone => engine.addPhone(phone));
    return engine;
  }
}

module.exports.RankingEngine = RankingEngine;
module.exports.FilterEngine = FilterEngine;
module.exports.VisualizationHelper = VisualizationHelper;
module.exports.SpecImporter = SpecImporter;

// More
class WeightedScoring {
  constructor(weights) {
    this.weights = weights;
  }

  score(phone) {
    return Object.entries(this.weights).reduce((s, [k, w]) => s + (phone.scores[k] || 0) * w, 0);
  }

  updateWeight(category, weight) {
    this.weights[category] = weight;
  }
}

function calculatePercentile(scores, value) {
  const sorted = [...scores].sort((a, b) => a - b);
  const index = sorted.findIndex(s => s >= value);
  return index === -1 ? 100 : (index / sorted.length) * 100;
}

class ComparisonSession {
  constructor() {
    this.engine = new SpecComparisonAdvancedEngine();
    this.selected = [];
  }

  add(phone) {
    this.engine.addPhone(phone);
    this.selected.push(phone.id);
  }

  getComparison() {
    return this.engine.compare(this.selected);
  }
}

module.exports.WeightedScoring = WeightedScoring;
module.exports.ComparisonSession = ComparisonSession;
