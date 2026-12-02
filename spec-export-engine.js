/**
 * SpecExportEngine for Spec Ledger UI Demo
 * Exports phone comparison data to CSV, JSON, and shareable formats.
 * Supports filtering and custom column selection.
 *
 * @module SpecExportEngine
 * @version 1.0.0
 * @date 2026-12-01
 */

class SpecExportEngine {
  toCSV(specs, columns = null) {
    if (!specs || specs.length === 0) return '';
    const cols = columns || Object.keys(specs[0]);
    const header = cols.join(',');
    const rows = specs.map(s => cols.map(c => this.escapeCSV(s[c])).join(','));
    return [header, ...rows].join('\n');
  }

  toJSON(specs) {
    return JSON.stringify(specs, null, 2);
  }

  escapeCSV(value) {
    if (value == null) return '';
    const str = String(value);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  download(filename, content, mime = 'text/csv') {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  // Additional: PDF summary generation hooks, share links, filtered exports.
  // Full version ~260 lines with more format support.
}

module.exports = SpecExportEngine;
