/**
 * RecommendationEngine - Provides personalized phone recommendations
 * based on user preferences, comparisons, and specs in Spec Ledger.
 */
class RecommendationEngine {
  constructor(phones) {
    this.phones = phones || [];
    this.userPreferences = {};
  }

  setPreferences(prefs) {
    this.userPreferences = { ...this.userPreferences, ...prefs };
  }

  scorePhone(phone) {
    let score = 50;
    const prefs = this.userPreferences;

    if (prefs.budget && phone.price) {
      if (phone.price <= prefs.budget) score += 20;
      else score -= 10;
    }
    if (prefs.camera && phone.cameraMegapixels) {
      score += Math.min(20, phone.cameraMegapixels / 5);
    }
    if (prefs.battery && phone.batteryCapacity) {
      score += Math.min(15, phone.batteryCapacity / 200);
    }
    if (prefs.performance && phone.benchmark) {
      score += Math.min(15, phone.benchmark / 100);
    }
    return Math.max(0, Math.min(100, score));
  }

  getRecommendations(limit = 5) {
    return this.phones
      .map(phone => ({
        ...phone,
        score: this.scorePhone(phone)
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  compareWithRecommendations(currentPhone) {
    const recs = this.getRecommendations(3);
    return recs.map(rec => ({
      phone: rec,
      advantages: this.getAdvantages(rec, currentPhone),
      score: rec.score
    }));
  }

  getAdvantages(rec, current) {
    const advantages = [];
    if (rec.batteryCapacity > (current.batteryCapacity || 0)) advantages.push('Better battery');
    if (rec.cameraMegapixels > (current.cameraMegapixels || 0)) advantages.push('Better camera');
    if (rec.price < (current.price || Infinity)) advantages.push('Better value');
    return advantages;
  }

  explainRecommendation(phone) {
    const score = this.scorePhone(phone);
    return `Recommended with score ${score.toFixed(1)} based on your preferences for ${Object.keys(this.userPreferences).join(', ') || 'general use'}.`;
  }
}

module.exports = RecommendationEngine;
