import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const scriptPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../scripts/bump-release-version.mjs');

test('updates versioned assets without rewriting changelog history', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'ngautopilot-version-bump-'));

  try {
    write(directory, 'package.json', '{"version":"0.5.1"}\n');
    write(directory, 'package-lock.json', JSON.stringify({ version: '0.5.1', packages: { '': { version: '0.5.1' }, 'node_modules/example': { version: '0.5.1' } } }, null, 2));
    write(directory, 'catalog.json', '{"version":"0.5.1"}\n');
    write(directory, 'skills/example/SKILL.md', 'version: 0.5.1\n');
    write(directory, 'skills/example/references/matrix.md', 'Node ^20.5.1 and release 0.5.1.\n');
    write(directory, 'packs/example.json', '{"version":"0.5.1"}\n');
    write(directory, 'agent-plugins/example/plugin.json', '{"version":"0.5.1"}\n');
    write(directory, 'mcp/server-entry.mjs', "const version = '0.5.1';\n");
    write(directory, 'CHANGELOG.md', '# Changelog\n\n## 0.5.1 - 2026-07-16\n');
    write(directory, 'openai/plugin.json', '{\"version\":\"0.5.1\"}\n');
    write(directory, 'openai/submission/0.5.1/release-notes.md', 'Release version: 0.5.1\n');
    write(directory, 'docs/superpowers/plans/archived.md', 'Historical release 0.5.1\n');
    write(directory, 'docs/rollout-evidence/snapshot.json', '{"publishedVersion":"0.5.1"}\n');
    write(directory, 'docs/security-release-audit.md', 'Historical audit of 0.5.1\n');
    write(directory, 'docs/security-release-audit.es.md', 'Auditoria historica de 0.5.1\n');

    const result = spawnSync(process.execPath, [scriptPath, '0.5.2'], {
      cwd: directory,
      encoding: 'utf8',
    });

    assert.equal(result.status, 0, result.stderr);
    assert.match(fs.readFileSync(path.join(directory, 'package.json'), 'utf8'), /0\.5\.2/);
    assert.match(fs.readFileSync(path.join(directory, 'skills/example/SKILL.md'), 'utf8'), /0\.5\.2/);
    assert.equal(fs.readFileSync(path.join(directory, 'skills/example/references/matrix.md'), 'utf8'), 'Node ^20.5.1 and release 0.5.2.\n');
    assert.match(fs.readFileSync(path.join(directory, 'packs/example.json'), 'utf8'), /0\.5\.2/);
    assert.match(fs.readFileSync(path.join(directory, 'agent-plugins/example/plugin.json'), 'utf8'), /0\.5\.2/);
    assert.match(fs.readFileSync(path.join(directory, 'mcp/server-entry.mjs'), 'utf8'), /0\.5\.2/);
    assert.match(fs.readFileSync(path.join(directory, 'CHANGELOG.md'), 'utf8'), /0\.5\.1/);
    assert.match(fs.readFileSync(path.join(directory, 'openai/plugin.json'), 'utf8'), /0\.5\.2/);
    assert.match(fs.readFileSync(path.join(directory, 'openai/submission/0.5.2/release-notes.md'), 'utf8'), /0\.5\.2/);
    assert.match(fs.readFileSync(path.join(directory, 'openai/submission/0.5.1/release-notes.md'), 'utf8'), /0\.5\.1/);
    const lockfile = JSON.parse(fs.readFileSync(path.join(directory, 'package-lock.json'), 'utf8'));
    assert.equal(lockfile.version, '0.5.2');
    assert.equal(lockfile.packages[''].version, '0.5.2');
    assert.equal(lockfile.packages['node_modules/example'].version, '0.5.1');
    assert.match(fs.readFileSync(path.join(directory, 'docs/superpowers/plans/archived.md'), 'utf8'), /0\.5\.1/);
    assert.equal(fs.readFileSync(path.join(directory, 'docs/rollout-evidence/snapshot.json'), 'utf8'), '{"publishedVersion":"0.5.1"}\n');
    for (const name of ['docs/security-release-audit.md', 'docs/security-release-audit.es.md']) {
      assert.match(fs.readFileSync(path.join(directory, name), 'utf8'), /0\.5\.1/);
    }
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

function write(root, relative, content) {
  const target = path.join(root, relative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, 'utf8');
}
