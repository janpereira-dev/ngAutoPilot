---
id: angular.versioning.angular-v22-feature-index
name: Angular v22 Feature Index
description: >
  Index production-ready and experimental Angular 22 features and route them to concern-first skills. For Angular 22 projects and 21-to-22 upgrade planning.
stack:
  - Angular
  - TypeScript
category: versioning
status: stable
version: 0.11.4
owner: NgAutoPilot
triggers:
  - Angular v22 feature index
  - v22 features
  - Angular v22 Feature Index
  - Versioning
  - Angular 22
compatibility:
  angular:
    min: "22"
---

# Angular v22 Feature Index

## Purpose

Index production-ready and experimental Angular 22 features and route them to concern-first skills.

Keep the work concern-first: this skill handles one risk area and does not replace the Angular 21 to 22 hop orchestrator.

## When to Use

- The task is to index production-ready and experimental angular 22 features and route them to concern-first skills.
- The project is on Angular 22 or planning the Angular 22 hop.
- A narrower concern-first skill is better than a generic v22 baseline skill.

## Do Not Use When

- The project version is unknown and the compatibility router has not run.
- The task is unrelated to this risk area.
- The user only needs a general Angular explanation.

## Why This Matters

Angular 22 changes versioning behavior enough that agents need a narrow checklist instead of a generic v22 bucket. The goal is to make the risk visible, testable, and reviewable.

## Inputs Expected

- package.json
- lockfile
- Angular version evidence
- angular.json or workspace config
- tsconfig files
- available build/test/lint scripts

## Version Scope

Angular 22.x and later where this Angular 22 behavior is relevant.

## Angular 22.2 evidence and procedure

Read [the Angular 22.2 baseline](angular--versioning--angular-v22-feature-index--references--angular-22.2.md) for exact-minor feature selection, maturity, source links and acceptance checks. Use this reference for Angular 22.1 → 22.2 updates as well as 21 → 22.2 planning.

1. Record package and lockfile evidence for the installed and target minor; check the oldest consumer of shared libraries.
2. For 22.0/22.1, retain the existing API until the 22.2 delta is validated. For Angular 2–21, use the historical version gate and sequential hops.
3. Separate stable 22.2 router cleanup from developer-preview router resources and @boundary. Skill `status: stable` does not certify any Angular API.
4. Route cleanup, builder, diagnostics, forms, tests and MCP to their satellites. Validate every selected concern; do not mark the entire platform supported from one successful build.

## Procedure

1. Inspect the inputs and confirm the risk is present.
2. Verify API claims against the detected Angular version, local type declarations, and bundled evidence. Record missing evidence as unverified. External citations are for reviewer follow-up.
3. Make the smallest targeted change or produce a concrete audit result.
4. Route adjacent concerns to their own satellite instead of expanding scope.
5. Record validation commands and unresolved follow-ups.

## Do

- Verify Angular version and feature status before changing code.
- Prefer the smallest reversible change that resolves this specific risk.
- Keep upgrade, modernization, testing, and education responsibilities separate.
- Capture commands, warnings, and unresolved risks in the final report.

## Do Not

- Do not invent APIs, versions, commands, or dependency requirements.
- Do not treat roadmap or experimental APIs as stable unless official Angular sources say so.
- Do not hide failed validation or convert blockers into vague follow-ups.
- Do not broaden this satellite into a cross-domain refactor.

## Validation Checklist

- Run only validation commands that exist in the target repository.
- Run TypeScript/template compilation or production build when the change affects Angular code.
- Run unit tests for affected behavior when a test script exists.
- Run lint if the repository exposes a lint script.

## Review Checklist

- [ ] Version evidence is recorded.
- [ ] Local or bundled evidence supports the claim, or the claim is marked unverified.
- [ ] The selected change is scoped to this skill.
- [ ] Adjacent risks are routed to separate skills.
- [ ] Validation outcome is PASS, FAIL, or SKIPPED with reason.

## Exit Criteria

- The risk is resolved, explicitly not applicable, or blocked with evidence.
- The change is narrow enough for a focused review.
- Validation results are documented.

## Risks and Failure Modes

- Using a v22 API without verifying project compatibility.
- Turning a targeted satellite into a broad refactor.
- Missing runtime-only behavior when compile checks pass.

## Examples

- Use this skill to review `Angular v22 feature index` in an Angular 22 migration.
- Do not use it to perform the entire 21-to-22 dependency hop.

## Expected Output

1. A short summary of the inspected risk.
2. Files or configuration areas reviewed.
3. Changes made or a clear no-change decision.
4. Validation commands and results.
5. Remaining risks or follow-up skills, if any.

## References

- Angular v22 announcement: https://blog.angular.dev/announcing-angular-v22-c52bb83a4664
- Angular roadmap: https://angular.dev/roadmap
- Angular changelog: https://github.com/angular/angular/blob/main/CHANGELOG.md
- NgAutoPilot versioning gates: skills/angular/versioning/angular-version-gates/SKILL.md
