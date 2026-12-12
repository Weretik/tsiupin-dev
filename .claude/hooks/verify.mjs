#!/usr/bin/env node
// Stop hook: before Claude says it is done, builds the site and runs the page check when site files changed.
// Runs `npm run build` and `npm run check:pages`, the same steps as the Build workflow. A failure sends the errors
// back to Claude, which keeps working. Unchanged files are not checked twice.
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

let data = '';
for await (const chunk of process.stdin) data += chunk;
const input = JSON.parse(data || '{}');
const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();

const changed = git(['status', '--porcelain=v1', '-uall'])
  .split('\n')
  .filter((line) => line && line[0] !== 'D' && line[1] !== 'D')
  .map((line) => line.slice(3).split(' -> ').pop().replace(/^"|"$/g, ''));
const site = changed.filter((f) =>
  /^(src|public|scripts)\/|^(astro\.config\.mjs|package\.json|tsconfig\.json)$/.test(f),
);
// Without node_modules there is nothing to build with; CI still checks the pull request.
if (site.length === 0 || !existsSync(path.join(root, 'node_modules', 'astro'))) process.exit(0);

const hash = createHash('sha1');
for (const file of site.sort()) {
  hash.update(file);
  try {
    hash.update(readFileSync(path.join(root, file)));
  } catch {
    // A file removed between status and read only changes the hash.
  }
}
const fingerprint = hash.digest('hex');
const stampFile = path.resolve(root, git(['rev-parse', '--git-dir']).trim(), 'claude-verify.json');
// Same files as the last check: it already passed, or Claude already saw the errors.
if (readStamp()?.fingerprint === fingerprint) process.exit(0);

let output = '';
let ok = true;
for (const script of ['build', 'check:pages']) {
  const run = spawnSync('npm', ['run', script], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    shell: process.platform === 'win32',
    env: { ...process.env, FORCE_COLOR: '0' },
  });
  if (run.error || run.status !== 0) {
    ok = false;
    output = `npm run ${script}\n${run.stdout ?? ''}${run.stderr ?? ''}${run.error ?? ''}`;
    break;
  }
}
writeFileSync(stampFile, JSON.stringify({ fingerprint, ok }));
if (!ok) {
  const tail = output.split('\n').filter(Boolean).slice(-60).join('\n');
  process.stdout.write(
    JSON.stringify({
      decision: 'block',
      reason: `The site check failed for your uncommitted changes. Fix these errors before finishing:\n${tail}`,
    }),
  );
}

function readStamp() {
  try {
    return JSON.parse(readFileSync(stampFile, 'utf8'));
  } catch {
    return null;
  }
}

function git(args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8' });
}
