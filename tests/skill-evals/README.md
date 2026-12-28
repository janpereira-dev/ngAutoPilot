# NgAutoPilot skill evaluations

Minimal checkout-only evaluation harness for skill behavior. It is intentionally outside the npm package (`tests/` is not in `package.json#files`) and keeps no historical model outputs.

## Covered

- `scenarios/angular-upgrade-validation-gate/`: deterministic behavioral cases from the retired Skill Lab benchmark, including train, validation, test and adversarial splits plus fixtures.
- `lib/`: deterministic scoring, case loading, gate decisions, regression detection, frontmatter protection, redaction and simple skill parsing.
- `runner/`: fixture validation and evaluation entry point (`node tests/skill-evals/runner/run-evals.mjs`).
- `security/dependency-runtime.test.mjs`: dynamic security canary against vulnerable `lodash@4.17.20` versus patched `lodash@4.18.1`; requires npm registry access for the isolated fixture install.

## Not covered yet

- The retired browser/Angular security-runtime scenarios and TLS suites are not restored (no Playwright/Angular fixture dependency added).
- No model-backed agent invocation is performed. These evaluations are deterministic and repeatable in CI.
