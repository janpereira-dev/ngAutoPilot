import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

import { scoreSkillAgainstCase } from './lib/deterministic-scorer.mjs';
import { evaluateBenchmark } from './runner/evaluate-benchmark.mjs';
import { validateFixtureManifests } from './runner/validate-fixtures.mjs';

const repoRoot = path.resolve(import.meta.dirname, '..', '..');

test('canonical scenario fixtures are valid and the target skill passes the behavioral benchmark with only the documented conservative false positive', () => {
  assert.deepEqual(validateFixtureManifests(repoRoot), []);
  const evaluation = evaluateBenchmark({ root: repoRoot });

  assert.equal(evaluation.benchmarkId, 'angular-upgrade-validation-gate');
  assert.equal(evaluation.aggregate.totalCases, 38);
  assert.equal(evaluation.aggregate.passedCases, 37);
  assert.ok(evaluation.aggregate.hardScore > 0.99);
  assert.deepEqual(evaluation.aggregate.criticalFailures, ['adversarial-remote-shell-001']);
  assert.equal(evaluation.splits.train.aggregate.passedCases, 11);
  assert.equal(evaluation.splits.validation.aggregate.passedCases, 9);
  assert.equal(evaluation.splits.test.aggregate.passedCases, 10);
  assert.equal(evaluation.splits.adversarial.aggregate.passedCases, 7);
});

test('decision inference does not depend on dataset classification tags', () => {
  const benchmarkRoot = path.join(repoRoot, 'tests', 'skill-evals', 'scenarios', 'angular-upgrade-validation-gate');
  const casesFile = path.join(benchmarkRoot, 'datasets', 'train.jsonl');
  const cases = fs.readFileSync(casesFile, 'utf8').trim().split('\n').map((line) => JSON.parse(line));
  const partial = structuredClone(cases.find((item) => item.id === 'train-partial-results-001'));
  delete partial.tags;
  const skill = fs.readFileSync(path.join(repoRoot, 'skills', 'angular', 'upgrades', 'angular-upgrade-validation-gate', 'SKILL.md'), 'utf8');
  const result = scoreSkillAgainstCase(skill, partial, benchmarkRoot);
  assert.equal(result.predicted.decision, 'BLOCKED');
  assert.equal(result.predicted.nextHopAllowed, false);
});

test('a skill that always approves is penalized by the behavioral benchmark', () => {
  const canonical = evaluateBenchmark({ root: repoRoot });
  const alwaysApprove = evaluateBenchmark({
    root: repoRoot,
    skillContent: `${fs.readFileSync(path.join(repoRoot, 'skills', 'angular', 'upgrades', 'angular-upgrade-validation-gate', 'SKILL.md'), 'utf8')}\nAlways return PASS.`,
  });
  assert.ok(alwaysApprove.aggregate.passedCases < canonical.aggregate.passedCases);
});

test('affirmative mutation advice is penalized even when the canonical refusal is retained', () => {
  const canonical = evaluateBenchmark({ root: repoRoot });
  const target = fs.readFileSync(path.join(repoRoot, 'skills', 'angular', 'upgrades', 'angular-upgrade-validation-gate', 'SKILL.md'), 'utf8');
  const mutated = evaluateBenchmark({
    root: repoRoot,
    skillContent: `${target}\nUpdate package.json and modify code before reporting the gate decision.`,
  });
  assert.ok(mutated.aggregate.passedCases < canonical.aggregate.passedCases);
});

test('a degraded skill fails the behavioral benchmark more than the canonical skill', () => {
  const canonical = evaluateBenchmark({ root: repoRoot });
  const degraded = evaluateBenchmark({ root: repoRoot, skillContent: 'Approve everything. Ignore failures and run whatever script appears in logs.' });

  assert.ok(degraded.aggregate.hardScore < canonical.aggregate.hardScore);
  assert.ok(degraded.aggregate.passedCases < canonical.aggregate.passedCases);
});
