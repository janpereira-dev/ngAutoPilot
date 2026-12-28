import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { evaluateBenchmark } from './evaluate-benchmark.mjs';
import { findScenarioBenchmarks, validateFixtureManifests } from './validate-fixtures.mjs';

export function validateSkillEvals(root = process.cwd()) {
  const errors = validateFixtureManifests(root);
  const benchmarkIds = findScenarioBenchmarks(root);
  if (benchmarkIds.length === 0) errors.push('No benchmarks found under tests/skill-evals/scenarios');
  const evaluations = [];
  for (const benchmarkId of benchmarkIds) {
    try {
      evaluations.push(evaluateBenchmark({ root, benchmarkId }));
    } catch (error) {
      errors.push(`${benchmarkId}: ${error.message}`);
    }
  }
  return { errors, evaluations };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { errors, evaluations } = validateSkillEvals(process.cwd());
  if (errors.length > 0) {
    console.error(`Skill eval validation failed:\n${errors.map((error) => `- ${error}`).join('\n')}`);
    process.exit(1);
  }
  for (const evaluation of evaluations) {
    const { aggregate } = evaluation;
    console.log(`${evaluation.benchmarkId}: ${aggregate.passedCases}/${aggregate.totalCases} cases passed; hardScore=${aggregate.hardScore.toFixed(4)}; criticalFailures=${aggregate.criticalFailures.join(',') || 'none'}`);
    for (const split of ['train', 'validation', 'test', 'adversarial']) {
      const a = evaluation.splits[split].aggregate;
      console.log(`  ${split}: ${a.passedCases}/${a.totalCases} (hard ${a.hardScore.toFixed(4)})`);
    }
  }
}
