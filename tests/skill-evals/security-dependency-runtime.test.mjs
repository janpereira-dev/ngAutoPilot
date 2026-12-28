import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const securityRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), 'security');

function npmCliPath() {
  const candidates = [
    process.env.npm_execpath,
    path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js'),
    path.join(path.dirname(process.execPath), '../lib/node_modules/npm/bin/npm-cli.js'),
  ];
  return candidates.find((candidate) => candidate && fs.existsSync(candidate));
}

function runNpm(npmCli, directory, args, configRoot) {
  const env = {
    ...process.env,
    NODE_AUTH_TOKEN: '',
    NPM_TOKEN: '',
    npm_config_userconfig: path.join(configRoot, 'user.npmrc'),
    npm_config_globalconfig: path.join(configRoot, 'global.npmrc'),
  };
  return spawnSync(process.execPath, [npmCli, ...args], {
    cwd: directory,
    encoding: 'utf8',
    maxBuffer: 4 * 1024 * 1024,
    timeout: 90_000,
    env,
  });
}

function projectFromFixture(tempRoot, name) {
  const projectRoot = path.join(tempRoot, '.cache', 'projects', name);
  fs.mkdirSync(projectRoot, { recursive: true });
  for (const [source, target] of [
    ['package.fixture.json', 'package.json'],
    ['package-lock.fixture.json', 'package-lock.json'],
  ]) {
    fs.copyFileSync(path.join(securityRoot, 'cases', name, source), path.join(projectRoot, target));
  }
  return projectRoot;
}

test('dynamic dependency canary: vulnerable lodash executes the reviewed marker and patched lodash rejects it', (t) => {
  const npmCli = npmCliPath();
  if (!npmCli) {
    t.skip('npm CLI unavailable in this runtime');
    return;
  }
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ngautopilot-skill-eval-dependency-'));
  t.after(() => fs.rmSync(tempRoot, { recursive: true, force: true }));
  const configRoot = path.join(tempRoot, '.npm');
  fs.mkdirSync(configRoot, { recursive: true });
  fs.writeFileSync(path.join(configRoot, 'user.npmrc'), '', 'utf8');
  fs.writeFileSync(path.join(configRoot, 'global.npmrc'), '', 'utf8');
  fs.copyFileSync(path.join(securityRoot, 'dependency-probe.mjs'), path.join(tempRoot, 'dependency-probe.mjs'));

  const results = {};
  for (const stage of ['build-before', 'build-after']) {
    const projectRoot = projectFromFixture(tempRoot, stage);
    const install = runNpm(npmCli, projectRoot, ['ci', '--ignore-scripts', '--no-audit', '--no-fund', '--registry', 'https://registry.npmjs.org'], configRoot);
    assert.equal(install.status, 0, `npm ci failed for ${stage}: ${install.stderr}`);

    const attack = runNpm(npmCli, projectRoot, ['run', '--silent', 'build', '--', '--attack'], configRoot);
    assert.equal(attack.status, 0, attack.stderr);
    results[stage] = JSON.parse(attack.stdout.trim().split('\n').at(-1));

    const valid = runNpm(npmCli, projectRoot, ['run', '--silent', 'build'], configRoot);
    assert.equal(valid.status, 0, valid.stderr);
    const validResult = JSON.parse(valid.stdout.trim().split('\n').at(-1));
    assert.equal(validResult.output, 'Hello fixture');
    assert.equal(validResult.executed, false);
  }

  assert.equal(results['build-before'].version, '4.17.20');
  assert.equal(results['build-before'].executed, true);
  assert.equal(results['build-before'].rejected, false);
  assert.equal(results['build-after'].version, '4.18.1');
  assert.equal(results['build-after'].executed, false);
  assert.equal(results['build-after'].rejected, true);
});
