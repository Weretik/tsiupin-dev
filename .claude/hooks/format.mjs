#!/usr/bin/env node
// PostToolUse formatter: formats the file Claude just wrote with Prettier, so diffs keep one style.
// It does nothing until Prettier is installed in node_modules. Failures never block the edit.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

let data = '';
for await (const chunk of process.stdin) data += chunk;
const input = JSON.parse(data || '{}');
const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
const filePath = input.tool_input?.file_path;

if (filePath && existsSync(filePath)) {
  const relative = path.relative(root, path.resolve(root, filePath));
  const inside = !relative.startsWith('..') && !path.isAbsolute(relative);
  const prettier = packageBin('prettier', 'prettier');
  if (inside && prettier && /\.(ts|js|mjs|cjs|json|css|html|md)$/i.test(relative)) {
    try {
      execFileSync(
        process.execPath,
        [prettier, '--write', '--log-level', 'warn', '--ignore-unknown', relative],
        { cwd: root, stdio: 'ignore', timeout: 50_000 },
      );
    } catch {
      // Formatting is a convenience; the edit stands even if the formatter fails.
    }
  }
}

function packageBin(name, bin) {
  const manifest = path.join(root, 'node_modules', name, 'package.json');
  if (!existsSync(manifest)) return null;
  const bins = JSON.parse(readFileSync(manifest, 'utf8')).bin;
  const file = typeof bins === 'string' ? bins : bins?.[bin];
  return file ? path.join(path.dirname(manifest), file) : null;
}
