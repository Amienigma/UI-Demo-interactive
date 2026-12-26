/**
 * SpecComparisonDeepEngine - Deep comparison engine for phone specifications with weighted scoring, radar charts data, and recommendation logic.
 * Daily addition 2026-12-25.
 */
export class SpecComparisonDeepEngine {
  constructor() {
    this.weightProfiles = {
      camera: { camera: 0.4, display: 0.2, battery: 0.2, performance: 0.2 },
      battery: { battery: 0.5, display: 0.2, performance: 0.2, camera: 0.1 },
      performance: { performance: 0.5, battery: 0.2, display: 0.2, camera: 0.1 },
      balanced: { camera: 0.25, display: 0.25, battery: 0.25, performance: 0.25 }
    };
  }

  compare(devices, profile = 'balanced') {
    const weights = this.weightProfiles[profile] || this.weightProfiles.balanced;
    const scores = devices.map(device => this.scoreDevice(device, weights));
    const winner = scores.reduce((best, current) => current.total > best.total ? current : best);
    return {
      scores,
      winner: winner.deviceId,
      profile,
      radarData: this.generateRadarData(scores),
      recommendations: this.generateRecommendations(scores)
    };
  }

  scoreDevice(device, weights) {
    const categories = {
      camera: this.normalize(device.cameraScore || 0),
      display: this.normalize(device.displayScore || 0),
      battery: this.normalize(device.batteryScore || 0),
      performance: this.normalize(device.performanceScore || 0)
    };
    const total = Object.entries(weights).reduce((sum, [cat, weight]) => sum + (categories[cat] || 0) * weight, 0);
    return { deviceId: device.id, categories, total, name: device.name };
  }

  normalize(value) {
    return Math.max(0, Math.min(1, value / 100));
  }

  generateRadarData(scores) {
    return scores.map(s => ({
      name: s.name,
      data: Object.values(s.categories)
    }));
  }

  generateRecommendations(scores) {
    return scores.map(s => `For ${s.name}: Best in ${Object.entries(s.categories).sort((a,b) => b[1]-a[1])[0][0]}`);
  }
}

export default SpecComparisonDeepEngine;
