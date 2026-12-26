#!/usr/bin/env node
// Replace the documented CLI version token in README.md and skills/**.
// Usage: node scripts/sync-cli-version.mjs <version>
// Other text is left as written. Exits 1 when <version> is not semver.

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// MAJOR.MINOR.PATCH with an optional prerelease. Build metadata is rejected.
const SEMVER_SRC =
  '(?:0|[1-9]\\d*)\\.(?:0|[1-9]\\d*)\\.(?:0|[1-9]\\d*)(?:-(?:(?:0|[1-9]\\d*|\\d*[A-Za-z-][0-9A-Za-z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[A-Za-z-][0-9A-Za-z-]*))*))?';

const SEMVER_EXACT = new RegExp(`^v?(${SEMVER_SRC})$`);
const TEXT_EXT = new Set(['.md', '.markdown', '.txt', '.yml', '.yaml']);

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function normalizeVersion(raw) {
  if (typeof raw !== 'string' || raw.length === 0) fail('missing version');
  const match = SEMVER_EXACT.exec(raw);
  if (!match) fail(`version is not semver: ${JSON.stringify(raw)}`);
  return match[1];
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// A trailing sentence period is part of the prose. A fourth numeric
// component (0.1.3.1) and a digit glued on either side are not this token.
function versionToken(source) {
  return new RegExp(`(?<![0-9.])(?:${source})(?![0-9])(?!\\.\\d)`, 'g');
}

function replaceToken(text, from, to) {
  const re = versionToken(escapeRegExp(from));
  let count = 0;
  const next = text.replace(re, () => {
    count += 1;
    return to;
  });
  return { text: next, count };
}

function documentedVersion(readme) {
  const re = new RegExp(`^Aligned to BRIK64 CLI v(${SEMVER_SRC})\\.\\s*$`, 'gm');
  const matches = [...readme.matchAll(re)];
  if (matches.length !== 1) {
    fail('README.md must contain exactly one "Aligned to BRIK64 CLI v<semver>." line');
  }
  return matches[0][1];
}

function assertConsistent(rel, text, from) {
  const cli = new RegExp(`BRIK64 CLI v(${SEMVER_SRC})(?![0-9])(?!\\.\\d)`, 'g');
  for (const match of text.matchAll(cli)) {
    if (match[1] !== from) {
      fail(`${rel} documents BRIK64 CLI v${match[1]}, expected v${from}`);
    }
  }
  const official = new RegExp(`Official v(${SEMVER_SRC})(?![0-9])(?!\\.\\d)`, 'g');
  for (const match of text.matchAll(official)) {
    if (match[1] !== from) {
      fail(`${rel} documents Official v${match[1]}, expected v${from}`);
    }
  }
  if (!text.startsWith('---\n')) return;
  const end = text.indexOf('\n---\n', 4);
  if (end === -1) return;
  const version = text.slice(4, end).match(/^version:\s*(\S+)\s*$/m);
  if (version && version[1] !== from) {
    fail(`${rel} frontmatter version is ${version[1]}, expected ${from}`);
  }
}

async function skillFiles() {
  const dir = join(root, 'skills');
  const out = [];
  async function walk(current) {
    let entries;
    try {
      entries = await readdir(current, { withFileTypes: true });
    } catch (error) {
      if (error && error.code === 'ENOENT') fail('skills/ is missing');
      throw error;
    }
    for (const entry of entries) {
      if (entry.name === '.git' || entry.name === 'node_modules') continue;
      const path = join(current, entry.name);
      if (entry.isDirectory()) {
        await walk(path);
      } else if (entry.isFile()) {
        out.push(path);
      }
    }
  }
  await walk(dir);
  return out.sort();
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length !== 1) fail('usage: scripts/sync-cli-version.mjs <version>');
  const next = normalizeVersion(args[0]);

  const readmePath = join(root, 'README.md');
  let readme;
  try {
    readme = await readFile(readmePath, 'utf8');
  } catch (error) {
    if (error && error.code === 'ENOENT') fail('README.md is missing');
    throw error;
  }
  const from = documentedVersion(readme);

  const paths = [readmePath, ...(await skillFiles())];
  const docs = [];
  for (const path of paths) {
    const rel = relative(root, path).split('\\').join('/');
    if (path !== readmePath && !TEXT_EXT.has(extname(path))) {
      fail(`${rel} is not a text file the sync knows how to edit`);
    }
    const text = path === readmePath ? readme : await readFile(path, 'utf8');
    if (text.includes('\0')) fail(`${rel} is not a text file`);
    assertConsistent(rel, text, from);
    docs.push({ path, rel, text });
  }

  console.log(`sync-cli-version: ${from} -> ${next}`);
  if (next === from) {
    console.log('0 files, 0 replacements');
    return;
  }

  const updates = [];
  let total = 0;
  for (const doc of docs) {
    const { text, count } = replaceToken(doc.text, from, next);
    if (count > 0) {
      updates.push({ path: doc.path, rel: doc.rel, text, count });
      total += count;
    }
  }
  if (total === 0) fail(`no explicit ${from} version strings found`);

  for (const update of updates) {
    await writeFile(update.path, update.text);
    console.log(`${update.rel}: ${update.count}`);
  }
  console.log(`${updates.length} files, ${total} replacements`);
}

main().catch((error) => {
  console.error(error && error.stack ? error.stack : String(error));
  process.exit(1);
});
