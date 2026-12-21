/**
 * @fileoverview Identify plain FDC search text and compare it to the raw page.
 * @module services/fdc/search-terms
 */

import type { RawSearchFood } from './types.js';

const operators = new Set(['AND', 'NOT', 'OR']);
const PREFIX_LENGTH = 4;

/** Check the caller's spelling, before barcode expansion or escaping. */
export function isPlainSearch(query: string): boolean {
  return (
    !/[+\-!(){}[\]^"~*?:\\/&|<>]/u.test(query) &&
    !query.split(/\s+/u).some((term) => operators.has(term))
  );
}

/** A literal alternative only. Folding ÁND into a Boolean operator changes the query. */
export function withoutAccents(query: string): string | undefined {
  // Remove existing marks before NFD to avoid quadratic canonical reordering.
  const stripped = query.replace(/\p{M}/gu, '');
  const decomposed = stripped.normalize('NFD');
  const folded = decomposed.replace(/\p{M}/gu, '').normalize('NFC').trim();
  return folded &&
    folded !== query &&
    (stripped !== query || /\p{M}/u.test(decomposed)) &&
    isPlainSearch(folded)
    ? folded
    : undefined;
}

/**
 * Compose equivalent accents before counting prefix characters. Keep a word
 * with over 30 consecutive marks literal to avoid quadratic reordering.
 */
function comparisonKey(word: string): string {
  const lower = word.toLowerCase();
  return /\p{M}{31}/u.test(lower) ? lower : lower.normalize('NFC');
}

/**
 * Compare only unqualified words. Consume delimited expressions once, even
 * when unclosed. A field or unary prefix can qualify a whole nested group.
 */
function plainWords(query: string): Map<string, string> {
  const words = new Map<string, string>();
  let skipNext = false;
  let depth = 0;
  let closer = '';
  let start = 0;
  function finish(end: number) {
    if (depth || start === end) return;
    const term = query.slice(start, end);
    if (skipNext || !isPlainSearch(term)) {
      skipNext = term === 'NOT' || term.endsWith(':') || /^[+!-]$/.test(term);
      return;
    }
    for (const [word] of term.matchAll(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu)) {
      const key = comparisonKey(word);
      if (!words.has(key)) words.set(key, word);
    }
  }
  for (let i = 0; i <= query.length; i++) {
    const char = query.charAt(i);
    if (char === '\\') {
      i++;
    } else if (closer) {
      if (closer.includes(char)) closer = '';
    } else if (char === '"' || char === '[' || char === '{') {
      closer = char === '"' ? '"' : ']}';
    } else if (char === '/' && (i === start || /[:+!-]/.test(query.charAt(i - 1)))) {
      closer = '/';
    } else if (!char || /\s/.test(char) || char === '(' || char === ')') {
      finish(i);
      if (char === '(' && (depth || skipNext)) {
        depth++;
        skipNext = false;
      } else if (char === ')' && depth) depth--;
      start = i + 1;
    }
  }
  return words;
}

/** First-page evidence only. Index the page once so many terms cost no additional scans. */
export function missingSearchWords(query: string, foods: RawSearchFood[]): string[] {
  const words = plainWords(query);
  if (words.size < 2) return [];
  const prefixes = new Set<string>();
  for (const food of foods) {
    const fields = [
      food.description,
      food.scientificName,
      food.commonNames,
      food.additionalDescriptions,
      food.brandName,
      food.brandOwner,
      food.ingredients,
    ];
    for (const field of fields) {
      if (!field) continue;
      for (const [word] of field.matchAll(/[\p{L}\p{M}\p{N}]+/gu)) {
        let prefix = '';
        let length = 0;
        for (const char of comparisonKey(word)) {
          prefix += char;
          prefixes.add(prefix);
          if (++length === PREFIX_LENGTH) break;
        }
      }
    }
  }
  const missing: string[] = [];
  for (const [key, word] of words) {
    const prefix = Iterator.from(key).take(PREFIX_LENGTH).toArray().join('');
    if (!prefixes.has(prefix)) missing.push(word);
  }
  return missing;
}
