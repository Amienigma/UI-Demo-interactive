/**
 * SpecRecommendationEngine - Suggests phone specs based on user priorities for UI-Demo-interactive
 */
class SpecRecommendationEngine {
  constructor(specsDatabase = []) {
    this.db = specsDatabase;
    this.priorities = { battery: 0.3, camera: 0.25, performance: 0.25, price: 0.2 };
  }

  setPriorities(p) {
    this.priorities = { ...this.priorities, ...p };
  }

  recommend(constraints = {}, limit = 5) {
    const scored = this.db.map(phone => {
      let score = 0;
      score += (phone.battery || 0) / 5000 * this.priorities.battery * 100;
      score += (phone.camera || 0) / 200 * this.priorities.camera * 100;
      score += (phone.performance || 0) / 100 * this.priorities.performance * 100;
      const priceScore = Math.max(0, 1 - (phone.price || 1000) / 2000);
      score += priceScore * this.priorities.price * 100;
      if (constraints.maxPrice && phone.price > constraints.maxPrice) score *= 0.3;
      if (constraints.minBattery && phone.battery < constraints.minBattery) score *= 0.5;
      return { ...phone, recommendationScore: score };
    });
    return scored
      .sort((a, b) => b.recommendationScore - a.recommendationScore)
      .slice(0, limit);
  }

  compare(phoneA, phoneB) {
    const dims = ['battery', 'camera', 'performance', 'price'];
    const diffs = {};
    dims.forEach(d => {
      diffs[d] = {
        a: phoneA[d],
        b: phoneB[d],
        winner: phoneA[d] > phoneB[d] ? 'A' : phoneB[d] > phoneA[d] ? 'B' : 'tie'
      };
    });
    return diffs;
  }

  explainRecommendation(phone) {
    const reasons = [];
    if (phone.battery > 4500) reasons.push('excellent battery life');
    if (phone.camera > 100) reasons.push('strong camera system');
    if (phone.performance > 80) reasons.push('flagship performance');
    if (phone.price < 800) reasons.push('competitive pricing');
    return reasons.length ? `Recommended for ${reasons.join(', ')}.` : 'Balanced choice.';
  }
}

module.exports = { SpecRecommendationEngine };
