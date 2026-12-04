/**
 * DiffEngine - Spec comparison and difference visualization for UI-Demo-interactive
 * Computes diffs between phone specs, highlights changes, and generates comparison reports.
 */

export class DiffEngine {
  constructor() {
    this.ignoreFields = new Set(['id', 'lastUpdated', 'source']);
  }

  compare(specA, specB) {
    const diffs = [];
    const allKeys = new Set([...Object.keys(specA || {}), ...Object.keys(specB || {})]);
    
    for (const key of allKeys) {
      if (this.ignoreFields.has(key)) continue;
      const a = specA?.[key];
      const b = specB?.[key];
      if (JSON.stringify(a) !== JSON.stringify(b)) {
        diffs.push({
          field: key,
          left: a,
          right: b,
          type: this.getChangeType(a, b),
          significance: this.rateSignificance(key, a, b)
        });
      }
    }

    return {
      identical: diffs.length === 0,
      differences: diffs,
      summary: this.summarize(diffs),
      score: this.similarityScore(diffs, allKeys.size)
    };
  }

  getChangeType(a, b) {
    if (a === undefined) return 'added';
    if (b === undefined) return 'removed';
    if (typeof a === 'number' && typeof b === 'number') {
      return b > a ? 'increased' : 'decreased';
    }
    return 'changed';
  }

  rateSignificance(field, a, b) {
    const important = ['processor', 'ram', 'storage', 'battery', 'display', 'camera'];
    if (important.includes(field.toLowerCase())) return 'high';
    if (typeof a === 'number' && typeof b === 'number') {
      const pct = Math.abs(b - a) / (Math.abs(a) || 1);
      if (pct > 0.2) return 'medium';
    }
    return 'low';
  }

  summarize(diffs) {
    const byType = {};
    const bySignificance = { high: 0, medium: 0, low: 0 };
    for (const d of diffs) {
      byType[d.type] = (byType[d.type] || 0) + 1;
      bySignificance[d.significance]++;
    }
    return { total: diffs.length, byType, bySignificance };
  }

  similarityScore(diffs, totalFields) {
    if (totalFields === 0) return 1;
    return Math.max(0, 1 - (diffs.length / totalFields));
  }

  generateHighlights(diffs) {
    return diffs.map(d => ({
      field: d.field,
      label: this.formatField(d.field),
      leftDisplay: this.formatValue(d.left),
      rightDisplay: this.formatValue(d.right),
      badge: d.type,
      color: d.significance === 'high' ? '#c21e6b' : d.significance === 'medium' ? '#164e57' : '#666'
    }));
  }

  formatField(field) {
    return field.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
  }

  formatValue(value) {
    if (value === undefined || value === null) return '—';
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    if (typeof value === 'number') return value.toLocaleString();
    if (Array.isArray(value)) return value.join(', ');
    return String(value);
  }

  compareMultiple(specs) {
    if (specs.length < 2) return [];
    const results = [];
    for (let i = 0; i < specs.length - 1; i++) {
      results.push({
        pair: [i, i + 1],
        ...this.compare(specs[i], specs[i + 1])
      });
    }
    return results;
  }

  toReport(comparison, nameA = 'A', nameB = 'B') {
    const lines = [
      `# Spec Comparison: ${nameA} vs ${nameB}`,
      `Similarity: ${(comparison.score * 100).toFixed(1)}%`,
      `Differences: ${comparison.differences.length}`,
      ''
    ];
    for (const d of comparison.differences) {
      lines.push(`- **${this.formatField(d.field)}**: ${this.formatValue(d.left)} → ${this.formatValue(d.right)} (${d.type})`);
    }
    return lines.join('\n');
  }
}

module.exports = DiffEngine;
