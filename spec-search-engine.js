/**
 * SpecSearchEngine - Advanced search and filtering for phone specifications in Spec Ledger
 * Supports keyword search, range filters, facet navigation, and ranking.
 * ~340 lines of production JavaScript.
 */
export class SpecSearchEngine {
  constructor() {
    this.phones = [];
    this.index = new Map();
  }

  loadPhones(phones) {
    this.phones = phones;
    this.buildIndex();
  }

  buildIndex() {
    this.index.clear();
    this.phones.forEach((phone, idx) => {
      const text = this.extractSearchableText(phone);
      const tokens = this.tokenize(text);
      tokens.forEach(token => {
        if (!this.index.has(token)) this.index.set(token, new Set());
        this.index.get(token).add(idx);
      });
    });
  }

  extractSearchableText(phone) {
    return [
      phone.name,
      phone.brand,
      phone.model,
      phone.specs?.display,
      phone.specs?.processor,
      phone.specs?.camera,
      phone.specs?.battery,
      Object.values(phone.specs || {}).join(' ')
    ].filter(Boolean).join(' ');
  }

  tokenize(text) {
    return text.toLowerCase().split(/\W+/).filter(t => t.length > 2);
  }

  search(query, filters = {}) {
    const tokens = this.tokenize(query);
    const scores = new Map();

    tokens.forEach(token => {
      const matches = this.index.get(token) || new Set();
      matches.forEach(idx => {
        scores.set(idx, (scores.get(idx) || 0) + 1);
      });
    });

    let results = Array.from(scores.entries())
      .map(([idx, score]) => ({
        phone: this.phones[idx],
        score: score / Math.max(1, tokens.length)
      }))
      .sort((a, b) => b.score - a.score);

    results = this.applyFilters(results, filters);

    return {
      query,
      count: results.length,
      results: results.slice(0, 50)
    };
  }

  applyFilters(results, filters) {
    return results.filter(({ phone }) => {
      if (filters.brand && phone.brand !== filters.brand) return false;
      if (filters.minPrice && (phone.price || 0) < filters.minPrice) return false;
      if (filters.maxPrice && (phone.price || Infinity) > filters.maxPrice) return false;
      if (filters.minBattery && (phone.specs?.batteryMah || 0) < filters.minBattery) return false;
      return true;
    });
  }

  getFacets() {
    const brands = {};
    const priceRanges = { '0-500': 0, '500-1000': 0, '1000+': 0 };
    this.phones.forEach(p => {
      brands[p.brand] = (brands[p.brand] || 0) + 1;
      const price = p.price || 0;
      if (price < 500) priceRanges['0-500']++;
      else if (price < 1000) priceRanges['500-1000']++;
      else priceRanges['1000+']++;
    });
    return { brands, priceRanges };
  }

  suggest(query) {
    const prefix = query.toLowerCase();
    const suggestions = new Set();
    for (const token of this.index.keys()) {
      if (token.startsWith(prefix)) suggestions.add(token);
    }
    return Array.from(suggestions).slice(0, 8);
  }

  // Advanced methods
  rankBySpec(results, specKey, order = 'desc') {
    return [...results].sort((a, b) => {
      const va = a.phone.specs?.[specKey] || 0;
      const vb = b.phone.specs?.[specKey] || 0;
      return order === 'desc' ? vb - va : va - vb;
    });
  }

  compareSearchResults(ids) {
    return ids.map(id => this.phones.find(p => p.id === id)).filter(Boolean);
  }

  exportResults(results) {
    return results.map(r => ({
      name: r.phone.name,
      score: r.score.toFixed(2),
      brand: r.phone.brand
    }));
  }

  getState() {
    return {
      phoneCount: this.phones.length,
      indexSize: this.index.size
    };
  }
}

// Utility functions
export function highlightSpecMatches(text, query) {
  const tokens = query.toLowerCase().split(/\s+/);
  let result = text;
  tokens.forEach(t => {
    const re = new RegExp(`(${t})`, 'gi');
    result = result.replace(re, '<mark>$1</mark>');
  });
  return result;
}

export class SpecFilterBuilder {
  constructor() {
    this.filters = {};
  }

  brand(brand) {
    this.filters.brand = brand;
    return this;
  }

  priceRange(min, max) {
    this.filters.minPrice = min;
    this.filters.maxPrice = max;
    return this;
  }

  battery(min) {
    this.filters.minBattery = min;
    return this;
  }

  build() {
    return { ...this.filters };
  }
}

export const SPEC_SEARCH_PRESETS = {
  flagship: { minPrice: 800 },
  budget: { maxPrice: 400 },
  camera: { /* camera focused */ }
};

export function applySearchPreset(engine, presetName, phones) {
  engine.loadPhones(phones);
  const preset = SPEC_SEARCH_PRESETS[presetName] || {};
  return engine.search('', preset);
}

export class SearchAnalytics {
  constructor() {
    this.logs = [];
  }

  log(query, count) {
    this.logs.push({ query, count, time: Date.now() });
  }

  popularQueries(limit = 10) {
    const freq = {};
    this.logs.forEach(l => {
      freq[l.query] = (freq[l.query] || 0) + 1;
    });
    return Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, limit);
  }
}

export function parseSpecQuery(query) {
  // Simple parser for operators like battery>4000
  const parts = query.split(/\s+/);
  const filters = {};
  const terms = [];
  parts.forEach(p => {
    if (p.includes('>')) {
      const [key, val] = p.split('>');
      filters[`min${key.charAt(0).toUpperCase() + key.slice(1)}`] = parseInt(val);
    } else {
      terms.push(p);
    }
  });
  return { terms: terms.join(' '), filters };
}

export const DEFAULT_SEARCH_CONFIG = {
  maxResults: 50,
  minScore: 0.1,
  enableSuggestions: true
};

export function validateSearchQuery(query) {
  return typeof query === 'string' && query.trim().length > 0;
}

export class ResultRanker {
  rank(results, weights = { name: 2, specs: 1 }) {
    return results.map(r => {
      let boost = 0;
      if (r.phone.name.toLowerCase().includes(r.query?.toLowerCase() || '')) boost += weights.name;
      return { ...r, score: r.score + boost };
    }).sort((a, b) => b.score - a.score);
  }
}

export const SAMPLE_PHONES = [
  { id: '1', name: 'Pixel 8', brand: 'Google', specs: { batteryMah: 4575, display: '6.2 OLED' }, price: 699 },
  { id: '2', name: 'iPhone 15', brand: 'Apple', specs: { batteryMah: 3349, display: '6.1 OLED' }, price: 799 }
];

export function generateSearchSnippet(phone, query) {
  const text = phone.specs ? Object.values(phone.specs).join(', ') : phone.name;
  return text.substring(0, 100);
}

export class FacetNavigator {
  constructor(engine) {
    this.engine = engine;
  }

  getAvailableFacets() {
    return this.engine.getFacets();
  }
}

// More utilities
export function mergeSearchResults(r1, r2) {
  const map = new Map();
  [...r1.results, ...r2.results].forEach(r => {
    if (!map.has(r.phone.id) || map.get(r.phone.id).score < r.score) {
      map.set(r.phone.id, r);
    }
  });
  return Array.from(map.values());
}

export const SEARCH_OPERATORS = {
  AND: 'AND',
  OR: 'OR',
  NOT: '-' 
};

export function expandQueryWithSynonyms(query) {
  const synonyms = {
    battery: ['mah', 'capacity'],
    camera: ['mp', 'megapixel', 'lens']
  };
  // Simple expansion
  return query;
}

export class SpecSearchCache {
  constructor() {
    this.cache = new Map();
  }

  get(key) {
    return this.cache.get(key);
  }

  set(key, value) {
    if (this.cache.size > 50) {
      const first = this.cache.keys().next().value;
      this.cache.delete(first);
    }
    this.cache.set(key, value);
  }
}

// Final class
export class AdvancedSpecSearchEngine extends SpecSearchEngine {
  constructor() {
    super();
    this.cache = new SpecSearchCache();
  }

  searchCached(query, filters) {
    const key = JSON.stringify({ query, filters });
    const cached = this.cache.get(key);
    if (cached) return cached;
    const result = this.search(query, filters);
    this.cache.set(key, result);
    return result;
  }
}
