import fs from 'node:fs';
import path from 'node:path';

import { loadBenchmark } from '../lib/benchmark-loader.mjs';
import { loadBenchmarkCases, validateBenchmarkCases } from '../lib/case-loader.mjs';
import { aggregateResults, scoreSkillAgainstCase } from '../lib/deterministic-scorer.mjs';

export const SPLIT_NAMES = Object.freeze(['train', 'validation', 'test', 'adversarial']);

export function resolveTargetSkillPath(root, benchmark) {
  const skillsRoot = fs.realpathSync(path.join(root, 'skills'));
  const target = fs.realpathSync(path.join(root, benchmark.targetSkill.path));
  const relative = path.relative(skillsRoot, target);
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative) || path.basename(target) !== 'SKILL.md') {
    throw new Error(`target skill must be under skills/**/SKILL.md: ${benchmark.targetSkill.path}`);
  }
  return target;
}

export function evaluateBenchmark({ root = process.cwd(), benchmarkId = 'angular-upgrade-validation-gate', skillContent } = {}) {
  const benchmarkPath = path.join(root, 'tests', 'skill-evals', 'scenarios', benchmarkId, 'benchmark.yaml');
  const benchmark = loadBenchmark(benchmarkPath);
  validateBenchmarkCases(benchmark, { failFast: false });
  const targetPath = resolveTargetSkillPath(root, benchmark);
  const content = skillContent ?? fs.readFileSync(targetPath, 'utf8');
  const allCases = loadBenchmarkCases(benchmark);
  const splits = {};
  for (const split of SPLIT_NAMES) {
    const cases = allCases[split] ?? [];
    const results = cases.map((item) => scoreSkillAgainstCase(content, item, benchmark.root));
    splits[split] = { cases: results.length, results, aggregate: aggregateResults(results) };
  }
  const all = SPLIT_NAMES.flatMap((split) => splits[split].results);
  return { benchmarkId, targetPath, splits, aggregate: aggregateResults(all) };
}
