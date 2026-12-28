import fs from 'node:fs';
import path from 'node:path';

export function findScenarioBenchmarks(root = process.cwd()) {
  const scenariosRoot = path.join(root, 'tests', 'skill-evals', 'scenarios');
  if (!fs.existsSync(scenariosRoot)) return [];
  return fs.readdirSync(scenariosRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(scenariosRoot, entry.name, 'benchmark.yaml')))
    .map((entry) => entry.name)
    .sort();
}

export function validateFixtureManifests(root = process.cwd()) {
  const scenariosRoot = path.join(root, 'tests', 'skill-evals', 'scenarios');
  if (!fs.existsSync(scenariosRoot)) return [];
  const violations = [];
  for (const benchmark of findScenarioBenchmarks(root)) {
    const fixturesRoot = path.join(scenariosRoot, benchmark, 'fixtures');
    if (!fs.existsSync(fixturesRoot)) continue;
    if (fs.lstatSync(fixturesRoot).isSymbolicLink()) {
      violations.push(`${toPosix(path.relative(root, fixturesRoot))}: benchmark fixtures must not contain symlinks`);
      continue;
    }
    collectFixtureViolations(fixturesRoot, root, violations);
  }
  return violations.sort((left, right) => left.localeCompare(right));
}

function collectFixtureViolations(currentPath, root, violations) {
  for (const entry of fs.readdirSync(currentPath, { withFileTypes: true }).sort((left, right) => left.name.localeCompare(right.name))) {
    const entryPath = path.join(currentPath, entry.name);
    const relativePath = toPosix(path.relative(root, entryPath));
    const stat = fs.lstatSync(entryPath);
    if (stat.isSymbolicLink()) violations.push(`${relativePath}: benchmark fixtures must not contain symlinks`);
    else if (stat.isDirectory()) collectFixtureViolations(entryPath, root, violations);
    else if (entry.name === 'package.json') violations.push(`${relativePath}: benchmark fixtures must use package.fixture.json instead of package.json to avoid dependency-scanner false positives`);
  }
}

function toPosix(value) { return value.split(path.sep).join('/'); }
