# Release and distribution plan: 0.11.2

<!-- docs:navigation:start -->
[Español](publication-plan.es.md) · [Map](README.md) · [Home](../README.md)

<!-- docs:navigation:end -->

![Choose a distribution route](../assets/distribution-routes.svg)

**Build → validate → approve → merge → release → verify.** A complete source release is not automatic public-directory acceptance or a forced update to every user's installation.

## Current publication status — 2026-12-27

Version **0.11.1** was published to npm as `latest` and to GitHub from tag `v0.11.1` (commit `8fd7794387bc347210f65a62c6a9405a73dd5c5f`). npm tarball integrity, the 17 release assets and the internal checksum sidecars were verified.

Version **0.11.2** is prepared from merged main commit `49a4b5e8ea2144394ab3178dc95f70d687bd004c` (PR #113) with public skill boundary hardening, release sidecar normalization, registry propagation handling and curated skills.sh grouping. Publication uses the same protected workflow and exact-commit approval. Fresh Security Runtime CI evidence and an independent Codex CLI interpretation for commit `13a54bba3cf37d25808404575df089d3ee51f22b` are recorded under `skill-lab/security-runtime/evidence/2026-12-27/`; the historical 2026-11-25 receipt is not reused.

Publish only from the reviewed merged main commit through the existing protected release workflow. It requires `RELEASE_NPM_TOKEN` in `release-security` and the configured exact-commit approval. Do not weaken environment protections or use an unrelated credential. After publication, verify exact npm version, `latest`, tarball integrity and a clean Pi installation; record gallery reindexing separately.

## Preparation update — 2026-10-25 / 2026-12-27

The 0.11.2 candidate includes the fixes integrated in PR #113; the immutable v0.10.0 and v0.11.1 tags and their historical assets remain unchanged. No historical tag/archive is replaced and no missing human approval is inferred.

[Dated rollout evidence](rollout-evidence/2026-10-25.json) records the live registry, environment, host attempts, public pages and directory routes. [Historical asset verification](rollout-evidence/historical-0.10.0-assets.json) verifies all 16 remote assets and six checksum-sidecar entries. Support, privacy and terms each returned HTTP 200 with project-specific content. Qwen Code and Qoder now have source-backed native exports and focused conflict/resource regressions; use the [native export contract](adapter-maintenance.md).

Codex CLI 0.162.1 successfully invoked an installed skill for a bounded text-only TypeScript task. Its earlier file-reading attempt was blocked by local execution policy; clean marketplace discovery and repository tool access remain separate checks. Claude Code 2.1.300 and Copilot CLI 1.0.103 returned authentication failures. These are explicit external prerequisites, not successful host tests.

The skills.sh listing was first indexed on 2026-10-25 and retains external audit findings. Socket's failed snapshot is dated 2026-07-30 at `b5ce82c8e7d9af8ef000d70d65833f5c320bdc54`; the two flagged maintenance scripts are absent from current source, and the scraper uses a data-only parser and CSV escaping covered by regressions. Snyk currently reports a critical prompt-injection finding for `ngautopilot-core` and medium third-party-content findings for five Angular gateways. Current source clarifies local route boundaries and treats repository and dependency metadata as untrusted data; `skills.sh.json` hides internal canonical slugs so the repository page presents only the 15 curated public gateways. Provider re-audit remains external and is not claimed until observed.

Public portal preparation is distinct from publication: SkillsLLM requires GitHub sign-in, LobeHub uses an authenticated creator page and Submit Repository, and MCPMarket offers a free review queue. No paid placement is selected. OpenAI/Anthropic publisher declarations, unavailable host logins, directory review and the required independent code-owner review remain pending where no verified completion exists. This work does not close issue 69 automatically.

## PR 82: source security and installation boundaries

Reviewed 2026-10-24. Both failed checks on the original PR head reached npm audit and stopped on Vite 8.3.1; Skill Lab's own 96 tests passed. Refresh the lockfile to patched Vite 8.3.5 and raise the Zod dependency floor to 4.6.7 for the newly reported advisory, then regenerate the bundled MCP and its license inventory. Do not suppress audit or weaken the protected checks. Audit results are point-in-time evidence, not a guarantee that every dependency is safe.

| Target | Source route to validate | Publication boundary |
| --- | --- | --- |
| Skills CLI | `npx skills@1.7.4 add . --list` discovers the root entry only; use `npx skills@1.7.4 add ./agent-plugins/ngautopilot-angular-21-to-22 --list` for the focused portable pack | Discovery/install is separate from a skills.sh listing or audit verdict |
| Pi | Keep npm `pi-package`, `pi.skills` and `pi.prompts`; `node bin/ngautopilot.mjs export --agent pi --pack ngautopilot-angular-21-to-22 --output /tmp/ngap-pi-review` produces portable skills under `.agents/skills` | npm release and Pi host invocation are separate checks |
| OpenClaw | Export with `--agent openclaw`; output uses workspace `skills/` and `AGENTS.md`, not the legacy `.openclaw` config directory | Native export is distinct from ClawHub submission and executable plugins |
| Codex | Export with `--agent codex` to `.agents/skills`; validate `.agents/plugins/marketplace.json` separately | No public-directory acceptance is implied |
| Claude Code | Export with `--agent claude` to `.claude/skills`; validate `.claude-plugin/marketplace.json` separately | No Anthropic-directory acceptance is implied |

Use a new, empty review directory per export; merge instructions with existing guidance after review. Local export tests check portable names, resources, overwrite refusal and path containment. A manifest validation is not a real agent invocation.

For an install from GitHub after merge, use the explicit portable source when you want the 21-to-22 pack:

```bash
npx skills@1.7.4 add https://github.com/janpereira-dev/ngAutoPilot/tree/main/agent-plugins/ngautopilot-angular-21-to-22 --list
```

A local Skills CLI 1.7.4 installation of `angular-versioning-angular-v22-feature-index` from the portable pack into an isolated Codex project succeeded, including `references/angular-22.2.md`. This checks installation, not LLM invocation or remote indexing.

Choose specific skills and agents in the installer rather than enabling the entire historical catalog. npm and Pi versioned installs still use the previously published bytes until a new reviewed release is published; never overwrite an existing npm version. Host invocation and remote listing remain unverified in the publication register until observed.

## One inventory, distinct states

[Publication target register](../config/publication-targets.json) tracks 21 requested surfaces. `npm run release:inventory` produces `dist/release/release-inventory.json`: all canonical skill IDs/paths, packs, npm member paths and integrity, archive checksums, exact commit and target readiness. `ngautopilot platform --json` provides the broader source asset inventory. These are inventories, not proof of remote visibility.

Pi is an npm-based harness. The internal Python Skill Lab module is not a supported PyPI product. The release inventory lists all tracked Python source/packaging files, hashes and whether each is present in npm; release gates separately audit its resolved dependency tree with pinned pip-audit on Python 3.12, without source builds. A future PyPI distribution needs a separate package contract, tests and owner decision; it is not silently uploaded as part of this release.

## P0 — Security and the first complete release

- [x] PR #106 passed source security scan, npm audit, skill/frontmatter/distribution validation, script/repository/Skill Lab tests, bilingual docs and graphic checks, generation drift, OpenAI archive validation and package E2E on main.
- [x] The exact-commit Sage packet for `8fd7794387bc347210f65a62c6a9405a73dd5c5f` passed the release workflow; generation did not mark approval.
- [ ] Independent human code-owner review evidence remains unrecorded for PR #106; the repository owner merged and published it. Do not infer missing approval; record future reviews explicitly. [Live rollout tasks](https://github.com/janpereira-dev/ngAutoPilot/issues/69).
- [x] `RELEASE_NPM_TOKEN` was configured in `release-security` on 2026-12-27. The historical repository `NPM_TOKEN` still exists and should be rotated or revoked by the owner rather than copied. [Trusted publishing](https://docs.npmjs.com/trusted-publishers/) remains a separate future migration.
- [x] Annotated tag `v0.11.1` and the matching GitHub release were created from reviewed main commit `8fd7794387bc347210f65a62c6a9405a73dd5c5f`.
- [x] The protected deployment was approved and `ngautopilot@0.11.1` published as npm `latest`; 17 GitHub assets and checksum sidecars were verified.
- [ ] For `0.11.2`, merge the version bump, create tag `v0.11.2`, publish the GitHub release, approve the deployment and verify npm/GitHub assets and provider re-audit. Fresh Security Runtime audit evidence is recorded under `evidence/2026-12-27/`.

Retries accept an existing npm version only when its integrity equals the prepared archive. Different bytes fail; `latest` must not move backward. Historical npm versions and user customizations are never replaced. [npm publication rules](https://docs.npmjs.com/cli/v11/commands/npm-publish/) require a new version for changed bytes. Consumers update their chosen host/package explicitly; indexers may lag.

## P1 — Codex first: the three missing completion gates

1. **Publisher and listing:** owner selects the OpenAI organization/project, completes verified publishing identity and checks listing/icon content. The website is present in metadata; support/privacy/terms were checked on 2026-10-25 (HTTP 200 and project-specific content). Ownership and publisher declarations still require the owner. Four URLs are required for attached MCP public review, not a blanket skills-only requirement. [Official submission requirements](https://developers.openai.com/plugins/deploy/submission).
2. **Real host evidence:** install from the repository marketplace in a clean Codex profile, inspect Components/Skills, then invoke an appropriate skill with a low-risk prompt. Record host version, exact package/tag, discovered names, invocation and output. Local manifest/MCP tests are different evidence. Repeat for Claude Code using its [marketplace procedure](https://code.claude.com/docs/en/plugin-marketplaces).
3. **Public submission and approval:** validate/build the skills-only ZIP; owner uploads it, makes required policy declarations, submits, resolves findings and publishes. Record draft/submission/approval/public listing IDs separately. Skills-only packages need no MCP review cases, demo or reviewer credentials. Translated metadata import does not yet guarantee translated public listing display. Do not add MCP later without rechecking the official constraints.

No publisher identity, policy attestation, commerce declaration or country selection is fabricated. The existing SVG icon and local package checks are technical evidence, not portal approval.

## P2 — Claude and Vercel skills.sh

- Claude: GitHub marketplace install, component inventory and `/plugin:skill` invocation; submit separately to the official directory if desired. Owning a repository marketplace does not establish Anthropic directory inclusion.
- skills.sh: test a real, authorized `npx skills add janpereira-dev/ngAutoPilot` install with privacy choices intact; inspect the public listing and provider audit timestamps. [The directory uses installation telemetry](https://www.skills.sh/docs/faq), not an upload API inferred from a JSON file. Never synthesize installs, rankings or positive audit verdicts. Record external reindexing separately from a local fix.
- AutoSkills, SkillsMP, SkillsLLM, LobeHub and MCPMarket: existing builders prepare source-snapshot submission bundles. A maintainer must verify each live operator route, submit/index and save the accepted listing URL. Do not reuse a generic upload endpoint or call these bundles accepted submissions.

## P3 — OpenClaw, Hermes, Pi and OpenCode

- **ClawHub:** export reviewed skills to flat portable directories with unique owned slugs. Its workflow scans immediate skill folders; our nested source tree must not be submitted blindly. Review permissions/metadata and publisher login; dry-run `clawhub skill publish <skill-folder> --slug <owned-slug> --name <title> --version 0.11.2 --dry-run`, then publish only reviewed selections and inspect version/scan/moderation. [Official quickstart](https://docs.openclaw.ai/clawhub/quickstart). This is skill publication, not an OpenClaw executable plugin, which has additional compatibility fields. No registry token is currently configured or used here.
- **Hermes:** use its source-backed native export in a trusted project, then capture list and real invocation evidence. [Skills usage](https://hermes-agent.nousresearch.com/docs/guides/work-with-skills). Built-in/official hub inclusion is an upstream acceptance process, not something a local export can grant.
- **Pi:** `pi install npm:ngautopilot@0.11.2`, inspect `pi list` and invoke a skill after trust review. Existing `pi.skills`, prompts and `pi-package` keyword enable package discovery eligibility; [gallery visibility still needs checking](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/packages.md).
- **OpenCode:** export to its documented native layout, inspect discovery and invoke one skill. Keep the existing adapter distinct from any other product named OpenCodex; verify identity before adding a separate target.

Copilot, Cursor, Gemini and generic exports already have file-layout regressions; their runtime discovery/invocation remains a separate task, not a universal support badge.

## P4 — Chinese ecosystems without invented support

- **Alibaba Qwen Code:** `export --agent qwen` now emits `.qwen/skills` and `QWEN.md`, with independent naming/resource/conflict regressions. Actual `/skills` discovery and `/<skill-name>` invocation still need an authenticated host. [Official skills contract](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/). The source tree is unchanged.
- **Qoder:** `export --agent qoder` now emits `.qoder/skills` and `AGENTS.md`, with the same independent regression coverage. Real host invocation remains pending. [Official CLI skills](https://docs.qoder.com/cli/Skills). Its desktop local ZIP import is distinct from public marketplace acceptance.
- **Z.ai / “ZI”:** clarify target identity before creating an adapter or claiming a marketplace. [Z.ai's Claude Code integration](https://docs.z.ai/devpack/tool/claude) is a model-provider route, not proof of a separate skills registry.
- Other harnesses: add one named, sourced target at a time, with scope/trust/precedence, installation, resources, discovery, invocation, updates/removal and publishing owner. Unknown targets stay unknown rather than inheriting a universal certification.

## Evidence required to close a target

Keep version/tag + host version + install command + discovered component names + actual invocation/output + listing URL/ID (if applicable) + audit provider/status/date + owner approval. Record `source-ready`, `built`, `installed`, `host-verified`, `submitted`, `approved` and `published` separately. Complete only when that target's actual contract is verified.
