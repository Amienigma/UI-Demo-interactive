/**
 * SpecHeatmapEngine - Visual heatmap generation for spec comparisons in UI-Demo
 * Maps differences across devices into color-coded intensity maps.
 * Daily addition 2026-12-19
 */

class SpecHeatmapEngine {
  constructor() {
    this.data = [];
    this.dimensions = [];
  }

  loadSpecs(specs) {
    this.data = specs;
    if (specs.length > 0) {
      this.dimensions = Object.keys(specs[0]).filter(k => k !== 'device');
    }
  }

  generateHeatmap() {
    if (this.data.length === 0) return [];
    const heatmap = [];
    this.dimensions.forEach(dim => {
      const values = this.data.map(s => parseFloat(s[dim]) || 0);
      const min = Math.min(...values);
      const max = Math.max(...values);
      const range = max - min || 1;
      const row = {
        dimension: dim,
        cells: values.map((v, i) => ({
          device: this.data[i].device,
          value: v,
          intensity: (v - min) / range,
          color: this._intensityToColor((v - min) / range)
        }))
      };
      heatmap.push(row);
    });
    return heatmap;
  }

  _intensityToColor(intensity) {
    // Blue (low) to Red (high)
    const r = Math.floor(intensity * 255);
    const b = Math.floor((1 - intensity) * 255);
    return `rgb(${r}, 50, ${b})`;
  }

  getTopDifferences(limit = 5) {
    const heatmap = this.generateHeatmap();
    const scored = heatmap.map(row => {
      const intensities = row.cells.map(c => c.intensity);
      const variance = this._variance(intensities);
      return { dimension: row.dimension, variance };
    });
    return scored.sort((a, b) => b.variance - a.variance).slice(0, limit);
  }

  _variance(arr) {
    const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
    return arr.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / arr.length;
  }
}

module.exports = { SpecHeatmapEngine };
