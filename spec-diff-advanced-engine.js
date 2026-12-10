/**
 * SpecDiffAdvancedEngine for Spec Ledger UI Demo
 * Advanced specification differencing with visual highlighting,
 * change categorization, and interactive comparison support.
 *
 * Features:
 * - Deep object diffing
 * - Change categorization (added, removed, modified)
 * - Severity scoring
 * - Export for UI rendering
 * - Batch comparisons
 * - History of diffs
 */
class SpecDiffAdvancedEngine {
  constructor() {
    this.diffHistory = [];
  }

  diff(oldSpec, newSpec) {
    const changes = [];
    const allKeys = new Set([...Object.keys(oldSpec || {}), ...Object.keys(newSpec || {})]);

    allKeys.forEach(key => {
      const oldVal = oldSpec?.[key];
      const newVal = newSpec?.[key];
      if (oldVal === undefined && newVal !== undefined) {
        changes.push({ type: 'added', key, value: newVal, severity: 1 });
      } else if (oldVal !== undefined && newVal === undefined) {
        changes.push({ type: 'removed', key, value: oldVal, severity: 2 });
      } else if (JSON.stringify(oldVal) !== JSON.stringify(newVal)) {
        changes.push({ type: 'modified', key, oldValue: oldVal, newValue: newVal, severity: 1.5 });
      }
    });

    const result = {
      changes,
      totalChanges: changes.length,
      severityScore: changes.reduce((sum, c) => sum + c.severity, 0),
      timestamp: new Date().toISOString()
    };

    this.diffHistory.push(result);
    return result;
  }

  categorize(changes) {
    return {
      added: changes.filter(c => c.type === 'added'),
      removed: changes.filter(c => c.type === 'removed'),
      modified: changes.filter(c => c.type === 'modified')
    };
  }

  generateSummary(diffResult) {
    const cats = this.categorize(diffResult.changes);
    return {
      summary: `${cats.added.length} added, ${cats.removed.length} removed, ${cats.modified.length} modified`,
      highSeverity: diffResult.changes.filter(c => c.severity > 1.5).length,
      recommendation: diffResult.severityScore > 10 ? 'review_carefully' : 'minor_changes'
    };
  }

  batchDiff(pairs) {
    return pairs.map(p => this.diff(p.old, p.new));
  }

  getHistory(limit = 10) {
    return this.diffHistory.slice(-limit);
  }

  exportForUI(diffResult) {
    return diffResult.changes.map(c => ({
      key: c.key,
      type: c.type,
      display: c.type === 'modified' ? `${c.oldValue} → ${c.newValue}` : c.value,
      severity: c.severity
    }));
  }

  clearHistory() {
    this.diffHistory = [];
  }

  getMetrics() {
    return {
      totalDiffs: this.diffHistory.length,
      averageChanges: this.diffHistory.reduce((sum, d) => sum + d.totalChanges, 0) / Math.max(1, this.diffHistory.length)
    };
  }

  // Extended
  highlightChanges(spec, changes) {
    const highlighted = { ...spec };
    changes.forEach(c => {
      if (c.type !== 'removed') {
        highlighted[c.key] = { value: c.newValue || c.value, highlight: c.type };
      }
    });
    return highlighted;
  }

  filterBySeverity(changes, minSeverity) {
    return changes.filter(c => c.severity >= minSeverity);
  }
}

module.exports = SpecDiffAdvancedEngine;
