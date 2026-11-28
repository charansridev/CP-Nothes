#!/usr/bin/env node
import fs from 'node:fs';

const file = process.argv[2] || 'index.html';
if (!fs.existsSync(file)) {
  console.error(`File not found: ${file}`);
  process.exit(1);
}

const html = fs.readFileSync(file, 'utf8');
const errors = [];

// 1. Zero-JS & offline checks
if (/<script\b/i.test(html)) {
  errors.push('Found <script> tag — page must contain zero JavaScript.');
}
if (/\son(?:click|load|change|input|mouseover|submit)\s*=/i.test(html)) {
  errors.push('Found inline event handler attribute (on*=).');
}
if (/<(?:link|img|iframe|video|audio|source)\b[^>]*(?:href|src)\s*=\s*["']https?:\/\//i.test(html)) {
  errors.push('Found remote asset URL in <link>, <img>, <iframe>, or media tag.');
}

// 2. Leftover template placeholders
const placeholders = html.match(/<!--\s*(?:SESSION_PILLS|DRAWER_GROUPS|RAIL_GROUPS|SESSIONS|TODO|PLACEHOLDER)\s*-->/g);
if (placeholders) {
  errors.push(`Found leftover placeholders: ${[...new Set(placeholders)].join(', ')}`);
}

// 3. Double-escaped HTML entities
const doubleEscaped = html.match(/&amp;(?:lt|gt|amp|quot|apos);/g);
if (doubleEscaped) {
  errors.push(`Found double-escaped entities (${doubleEscaped.length}x), e.g. ${doubleEscaped[0]}`);
}

// 4. Internal anchor targets
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
const hrefs = [...html.matchAll(/\bhref="#([^"]+)"/g)].map(m => m[1]);
const broken = [...new Set(hrefs.filter(h => !ids.has(h)))];
if (broken.length > 0) {
  errors.push(`Broken internal #anchors: ${broken.join(', ')}`);
}

// 5. Tag balance for key structural tags (excluding <style> and <pre>/<code> content)
const stripped = html
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
  .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, '')
  .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, '');

for (const tag of ['section', 'details', 'summary', 'div', 'table', 'thead', 'tbody', 'tr', 'aside', 'main', 'header', 'footer']) {
  const opens = (stripped.match(new RegExp(`<${tag}\\b`, 'gi')) || []).length;
  const closes = (stripped.match(new RegExp(`</${tag}>`, 'gi')) || []).length;
  if (opens !== closes) {
    errors.push(`Tag mismatch for <${tag}>: ${opens} opening vs ${closes} closing.`);
  }
}

if (errors.length > 0) {
  console.error(`Validation failed for ${file}:`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`OK: ${file} passed all checks (${ids.size} IDs, ${hrefs.length} internal links, 0 scripts).`);
