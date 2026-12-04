#!/usr/bin/env node
// Scan skills/**, README.md, and docs/** for public-content violations.
// Usage: node scripts/check-public-text.mjs
// Exits 1 when a scanned file breaks the rules. No writes.

import { readdir, readFile } from 'node:fs/promises';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const TEXT_EXT = new Set(['.md', '.markdown', '.txt', '.yml', '.yaml', '.html']);

function word(parts) {
  return new RegExp(`\\b${parts.join('')}\\b`, 'giu');
}

function text(parts) {
  return new RegExp(parts.join(''), 'giu');
}

// Patterns are assembled so the forbidden literals are not stored in one piece.
const BANS = [
  { label: 'banned-token', re: word(['BP', '1']) },
  { label: 'banned-token', re: text(['certif', 'ied']) },
  { label: 'banned-token', re: word(['certif', 'y']) },
  { label: 'banned-token', re: text(['certif', 'ication']) },
  { label: 'banned-token', re: text(['accredit', 'ed']) },
  { label: 'banned-token', re: text(['carlosj', 'perez']) },
  { label: 'banned-word', re: word(['prev', 'iew']) },
  {
    label: 'banned-host',
    re: new RegExp(`(?:^|[^A-Za-z0-9-])${['brik', '64.dev'].join('')}\\b`, 'giu'),
  },
];

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function lineOf(textBody, index) {
  let line = 1;
  for (let i = 0; i < index; i += 1) {
    if (textBody.charCodeAt(i) === 10) line += 1;
  }
  return line;
}

function githubRootFindings(rel, textBody) {
  const findings = [];
  const re = /https?:\/\/github\.com\/[^\s)\]>'"]+/gi;
  for (const match of textBody.matchAll(re)) {
    const raw = match[0].replace(/[.,;:]+$/u, '');
    let url;
    try {
      url = new URL(raw);
    } catch {
      continue;
    }
    const host = url.hostname.toLowerCase().replace(/^www\./u, '');
    if (host !== 'github.com') continue;
    const parts = url.pathname.split('/').filter(Boolean);
    if (parts.length !== 2 || parts[0] !== 'brik64') continue;
    if (url.search || url.hash !== '#readme') {
      findings.push({
        rel,
        line: lineOf(textBody, match.index ?? 0),
        label: 'github-root',
      });
    }
  }
  return findings;
}

function nonLatinFindings(rel, textBody) {
  let index = 0;
  for (const ch of textBody) {
    if (/\p{L}/u.test(ch) && !/\p{Script=Latin}/u.test(ch)) {
      return [{ rel, line: lineOf(textBody, index), label: 'non-latin-letter' }];
    }
    index += ch.length;
  }
  return [];
}

function banFindings(rel, textBody) {
  const findings = [];
  for (const ban of BANS) {
    for (const match of textBody.matchAll(ban.re)) {
      findings.push({
        rel,
        line: lineOf(textBody, match.index ?? 0),
        label: ban.label,
      });
    }
  }
  return findings;
}

async function collect(dir, { required }) {
  const out = [];
  async function walk(current) {
    let entries;
    try {
      entries = await readdir(current, { withFileTypes: true });
    } catch (error) {
      if (error && error.code === 'ENOENT') {
        if (required) fail(`${relative(root, current) || dir} is missing`);
        return;
      }
      throw error;
    }
    for (const entry of entries) {
      if (entry.name === '.git' || entry.name === 'node_modules') continue;
      const path = join(current, entry.name);
      if (entry.isDirectory()) await walk(path);
      else if (entry.isFile()) out.push(path);
    }
  }
  await walk(dir);
  return out;
}

async function loadText(path) {
  const rel = relative(root, path).split('\\').join('/');
  if (!TEXT_EXT.has(extname(path))) {
    const buf = await readFile(path);
    if (buf.includes(0)) return { rel, text: null, binary: true };
    return { rel, text: buf.toString('utf8'), binary: false };
  }
  const textBody = await readFile(path, 'utf8');
  if (textBody.includes('\0')) return { rel, text: null, binary: true };
  return { rel, text: textBody, binary: false };
}

async function main() {
  if (process.argv.length !== 2) fail('usage: scripts/check-public-text.mjs');

  const readmePath = join(root, 'README.md');
  const paths = [
    readmePath,
    ...(await collect(join(root, 'skills'), { required: true })),
    ...(await collect(join(root, 'docs'), { required: false })),
  ];

  const findings = [];
  let scanned = 0;
  for (const path of paths) {
    let loaded;
    try {
      loaded = await loadText(path);
    } catch (error) {
      if (error && error.code === 'ENOENT' && path === readmePath) fail('README.md is missing');
      throw error;
    }
    if (loaded.binary || loaded.text == null) {
      fail(`${loaded.rel} is not text`);
    }
    scanned += 1;
    findings.push(
      ...banFindings(loaded.rel, loaded.text),
      ...githubRootFindings(loaded.rel, loaded.text),
      ...nonLatinFindings(loaded.rel, loaded.text),
    );
  }

  if (findings.length === 0) {
    console.log(`public-text: ok (${scanned} files)`);
    return;
  }

  const shown = findings.slice(0, 100);
  for (const finding of shown) {
    console.log(`${finding.rel}:${finding.line}: ${finding.label}`);
  }
  if (findings.length > shown.length) {
    console.log(`... ${findings.length - shown.length} more`);
  }
  console.log(`public-text: ${findings.length} violation(s)`);
  process.exit(1);
}

main().catch((error) => {
  console.error(error && error.stack ? error.stack : String(error));
  process.exit(1);
});
