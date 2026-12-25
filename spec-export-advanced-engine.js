/**
 * SpecExportAdvancedEngine - Advanced export functionality for Spec Ledger comparisons.
 */
class SpecExportAdvancedEngine {
  constructor() {
    this.formats = ['json', 'csv', 'markdown', 'html'];
    this.templates = new Map();
  }

  export(data, format = 'json', options = {}) {
    switch (format.toLowerCase()) {
      case 'json':
        return this.toJSON(data, options);
      case 'csv':
        return this.toCSV(data, options);
      case 'markdown':
        return this.toMarkdown(data, options);
      case 'html':
        return this.toHTML(data, options);
      default:
        return this.toJSON(data, options);
    }
  }

  toJSON(data, options) {
    const output = {
      exportedAt: new Date().toISOString(),
      source: 'Spec Ledger',
      items: data,
      metadata: options.metadata || {}
    };
    return JSON.stringify(output, null, options.pretty ? 2 : 0);
  }

  toCSV(data, options) {
    if (!Array.isArray(data) || data.length === 0) return '';
    const headers = Object.keys(data[0]);
    const rows = data.map(item => headers.map(h => JSON.stringify(item[h] || '')).join(','));
    return [headers.join(','), ...rows].join('\n');
  }

  toMarkdown(data, options) {
    let md = '# Spec Comparison\n\n';
    md += `Exported: ${new Date().toLocaleString()}\n\n`;
    if (Array.isArray(data)) {
      md += '| Property | Value |\n|----------|-------|\n';
      data.forEach(item => {
        Object.entries(item).forEach(([k, v]) => {
          md += `| ${k} | ${v} |\n`;
        });
        md += '\n';
      });
    }
    return md;
  }

  toHTML(data, options) {
    let html = '<!DOCTYPE html><html><head><title>Spec Export</title></head><body>';
    html += '<h1>Spec Comparison Export</h1>';
    html += `<p>Exported: ${new Date().toLocaleString()}</p>`;
    html += '<table border="1"><thead><tr><th>Property</th><th>Value</th></tr></thead><tbody>';
    if (Array.isArray(data)) {
      data.forEach(item => {
        Object.entries(item).forEach(([k, v]) => {
          html += `<tr><td>${k}</td><td>${v}</td></tr>`;
        });
      });
    }
    html += '</tbody></table></body></html>';
    return html;
  }

  addTemplate(name, templateFn) {
    this.templates.set(name, templateFn);
  }

  exportWithTemplate(data, templateName, options) {
    const template = this.templates.get(templateName);
    if (template) {
      return template(data, options);
    }
    return this.export(data, 'json', options);
  }

  getSupportedFormats() {
    return this.formats;
  }
}

module.exports = SpecExportAdvancedEngine;
