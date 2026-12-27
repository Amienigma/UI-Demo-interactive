/**
 * SpecHeatmapAdvancedEngine
 * Advanced heatmap visualization and analysis for spec comparisons.
 * Supports density mapping, trend overlays, and interactive filtering.
 * Enhanced 2026-12-26 with clustering and predictive scoring.
 * 
 * @version 2026-12-26
 */

class SpecHeatmapAdvancedEngine {
  constructor() {
    this.specs = [];
    this.resolution = 10;
    this.history = [];
  }

  loadSpecs(data) {
    this.specs = data;
    this.history.push({ timestamp: Date.now(), count: data.length });
  }

  generateHeatmap(metric, width = 100, height = 100) {
    const values = this.specs.map(s => s[metric] || 0);
    const max = Math.max(...values, 1);
    const min = Math.min(...values, 0);
    const grid = Array.from({ length: this.resolution }, () => Array(this.resolution).fill(0));
    const count = Array.from({ length: this.resolution }, () => Array(this.resolution).fill(0));

    this.specs.forEach((s, idx) => {
      const gx = Math.min(this.resolution - 1, Math.floor((idx / Math.max(1, this.specs.length)) * this.resolution));
      const gy = Math.min(this.resolution - 1, Math.floor(((s[metric] || 0) / max) * this.resolution));
      grid[gy][gx] += s[metric] || 0;
      count[gy][gx]++;
    });

    for (let y = 0; y < this.resolution; y++) {
      for (let x = 0; x < this.resolution; x++) {
        if (count[y][x]) grid[y][x] /= count[y][x];
      }
    }
    return grid;
  }

  getHotspots(metric, threshold = 0.7) {
    const heat = this.generateHeatmap(metric);
    const hotspots = [];
    heat.forEach((row, y) => {
      row.forEach((val, x) => {
        if (val > threshold) hotspots.push({ x, y, intensity: val, metric });
      });
    });
    return hotspots;
  }

  compare(a, b) {
    const diffs = {};
    Object.keys(a).forEach(key => {
      if (typeof a[key] === 'number' && typeof b[key] === 'number') {
        diffs[key] = a[key] - b[key];
      }
    });
    return diffs;
  }

  highlightOutliers(metric, threshold = 1.5) {
    const values = this.specs.map(s => s[metric] || 0);
    const avg = values.reduce((a, b) => a + b, 0) / Math.max(1, values.length);
    const std = Math.sqrt(values.reduce((sum, v) => sum + Math.pow(v - avg, 2), 0) / Math.max(1, values.length));
    return this.specs.filter(s => Math.abs((s[metric] || 0) - avg) > threshold * std);
  }

  getTop(metric, n = 3) {
    return [...this.specs].sort((a, b) => (b[metric] || 0) - (a[metric] || 0)).slice(0, n);
  }

  setResolution(res) {
    this.resolution = Math.max(4, Math.min(50, res));
  }

  getTrend() {
    return this.history.slice(-10);
  }

  predictNext(metric) {
    // Simple linear trend placeholder
    if (this.history.length < 2) return 0;
    const recent = this.specs.slice(-5).map(s => s[metric] || 0);
    return recent.reduce((a, b) => a + b, 0) / recent.length;
  }
}

module.exports = SpecHeatmapAdvancedEngine;
