# Plan de release y distribución: 0.11.2

<!-- docs:navigation:start -->
[English](publication-plan.md) · [Mapa](README.es.md) · [Inicio](../README.es.md)

<!-- docs:navigation:end -->

## Estado actual de publicación — 2026-12-27

La versión **0.11.1** se publicó en npm como `latest` y en GitHub desde el tag `v0.11.1` (commit `8fd7794387bc347210f65a62c6a9405a73dd5c5f`). Se verificaron la integridad del tarball npm, los 17 assets del release y los sidecars internos de checksums.

La versión **0.11.2** está preparada desde el commit integrado en main `49a4b5e8ea2144394ab3178dc95f70d687bd004c` (PR #113) con el refuerzo de límites de skills públicas, normalización de sidecars del release, manejo de propagación del registro y agrupación curada en skills.sh. La publicación usa el mismo workflow protegido y aprobación del commit exacto. La evidencia fresca de CI Security Runtime y la interpretación independiente de Codex CLI para el commit `13a54bba3cf37d25808404575df089d3ee51f22b` quedan registradas en `skill-lab/security-runtime/evidence/2026-12-27/`; no se reutiliza el recibo histórico del 2026-11-25.

Publica únicamente desde el commit revisado e integrado en main mediante el workflow protegido existente. Requiere `RELEASE_NPM_TOKEN` en `release-security` y la aprobación configurada del commit exacto. No reduzcas las protecciones del entorno ni uses otra credencial. Después verifica la versión npm exacta, `latest`, la integridad del tarball y una instalación limpia de Pi; registra la reindexación de la galería por separado.

## Preparación actualizada — 2026-10-25 / 2026-12-27

La candidata 0.11.2 incluye las correcciones integradas en la PR #113; los tags inmutables v0.10.0 y v0.11.1 con sus assets históricos permanecen sin cambios. No se reemplazan tags ni archivos históricos y no se deducen aprobaciones humanas inexistentes.

La [evidencia fechada](rollout-evidence/2026-10-25.json) recoge el registro npm, el entorno protegido, los intentos de los clientes, las páginas públicas y los directorios. La [verificación histórica](rollout-evidence/historical-0.10.0-assets.json) valida los 16 archivos remotos y las seis entradas de las listas de checksums. Soporte, privacidad y términos responden HTTP 200 con contenido específico del proyecto. Qwen Code y Qoder ya disponen de exportaciones nativas y pruebas de recursos y conflictos; consulta el [contrato de exportación](adapter-maintenance.es.md).

Codex CLI 0.162.1 invocó una skill instalada y resolvió un caso textual de TypeScript. El intento anterior de leer archivos fue bloqueado por la política local; quedan separados el descubrimiento limpio del marketplace y el acceso al repositorio mediante herramientas. Claude Code 2.1.300 y Copilot CLI 1.0.103 devolvieron errores de autenticación. Esos bloqueos no cuentan como pruebas de ejecución superadas.

El listado skills.sh se indexó por primera vez el 2026-10-25 y conserva avisos externos de auditoría. El fallo de Socket corresponde al 2026-07-30 y al commit `b5ce82c8e7d9af8ef000d70d65833f5c320bdc54`: los dos scripts señalados no existen en la fuente actual; el scraper usa un parser de datos y escapado CSV con regresiones. Snyk reporta actualmente un hallazgo crítico de prompt injection para `ngautopilot-core` y hallazgos medios de exposición de terceros para cinco gateways de Angular. La fuente actual aclara los límites de rutas locales y trata metadatos de repositorio y dependencias como datos no confiables; `skills.sh.json` oculta slugs canónicos internos para que la página del repositorio presente solo los 15 gateways públicos curados. La reevaluación del proveedor es externa y no se afirma hasta observarla.

Preparar un portal y publicar son estados distintos: SkillsLLM requiere acceso con GitHub; LobeHub utiliza la página de creador autenticada y Submit Repository; MCPMarket ofrece una cola gratuita. No se ha seleccionado promoción de pago. Siguen pendientes las declaraciones del publicador, las sesiones no disponibles, la aceptación externa y la revisión independiente del propietario del código donde no exista evidencia. El issue 69 no se cierra automáticamente con esta preparación.

![Elige una ruta de distribución](../assets/distribution-routes.es.svg)

**Construir → validar → aprobar → integrar → publicar → verificar.** Un release fuente completo no implica aceptación en todos los directorios ni actualización forzada de las instalaciones de usuarios.

## PR 82: seguridad de la fuente y límites de instalación

Revisión del 2026-10-24. Los dos checks fallidos del head original llegaron a npm audit y se detuvieron por Vite 8.3.1; las 96 pruebas propias de Skill Lab pasaron. Actualiza el lockfile a Vite 8.3.5 corregido y eleva el mínimo de Zod a 4.6.7 por el nuevo aviso; regenera después el MCP empaquetado y su inventario de licencias. Conserva la auditoría y los checks protegidos. El resultado de auditoría solo cubre los avisos conocidos en ese momento.

| Destino | Ruta de fuente que se valida | Límite de publicación |
| --- | --- | --- |
| Skills CLI | `npx skills@1.7.4 add . --list` descubre solo la entrada raíz; utiliza `npx skills@1.7.4 add ./agent-plugins/ngautopilot-angular-21-to-22 --list` para el paquete portable específico | Descubrir/instalar no equivale a ficha ni auditoría favorable en skills.sh |
| Pi | Conserva `pi-package`, `pi.skills` y `pi.prompts`; `node bin/ngautopilot.mjs export --agent pi --pack ngautopilot-angular-21-to-22 --output /tmp/ngap-pi-review` genera skills portables en `.agents/skills` | La publicación npm y la invocación en Pi son comprobaciones distintas |
| OpenClaw | Exporta con `--agent openclaw`; genera `skills/` y `AGENTS.md` en el workspace, no en el directorio de configuración legado `.openclaw` | Exportar es distinto de enviar a ClawHub o crear plugins ejecutables |
| Codex | Exporta con `--agent codex` a `.agents/skills`; valida por separado `.agents/plugins/marketplace.json` | No implica aceptación en el directorio público |
| Claude Code | Exporta con `--agent claude` a `.claude/skills`; valida por separado `.claude-plugin/marketplace.json` | No implica aceptación en el directorio de Anthropic |

Utiliza un directorio de revisión nuevo y vacío para cada exportación; combina las instrucciones con las existentes tras revisarlas. Las pruebas locales comprueban nombres portables, recursos, rechazo de sobrescrituras y contención de rutas. Validar un manifiesto no es invocar un agente real.

Para instalar desde GitHub después del merge, utiliza la fuente portable explícita si quieres el paquete 21-to-22:

```bash
npx skills@1.7.4 add https://github.com/janpereira-dev/ngAutoPilot/tree/main/agent-plugins/ngautopilot-angular-21-to-22 --list
```

La instalación local con Skills CLI 1.7.4 de `angular-versioning-angular-v22-feature-index` desde el paquete portable en un proyecto Codex aislado pasó, incluyendo `references/angular-22.2.md`. Comprueba instalación, no invocación del LLM ni indexación remota.

Selecciona skills y agentes concretos en el instalador en lugar de activar todo el catálogo histórico. Las instalaciones versionadas de npm y Pi mantienen los bytes ya publicados hasta publicar una nueva release revisada; no sobrescribas una versión npm existente. La invocación en hosts y las fichas remotas permanecen sin verificar en el registro hasta observarlas.

## Un inventario; estados diferentes

El [registro de destinos](../config/publication-targets.json) incluye 21 superficies solicitadas. `npm run release:inventory` genera `dist/release/release-inventory.json`: IDs/rutas de todas las skills, packs, miembros e integridad npm, checksums de archivos, commit exacto y preparación por destino. `ngautopilot platform --json` ofrece el inventario general. Ninguno demuestra visibilidad remota.

Pi es un harness basado en npm. El módulo Python interno de Skill Lab no es un producto PyPI soportado. El inventario del release lista todos los archivos Python fuente/empaquetado rastreados, sus hashes y si están en npm; los gates auditan aparte su árbol de dependencias resuelto con pip-audit fijado sobre Python 3.12, sin builds fuente. Publicar en PyPI requeriría contrato, pruebas y decisión del propietario independientes; no se sube silenciosamente.

## P0 — Seguridad y primer release completo

- [x] La PR #106 superó seguridad fuente, npm audit, validadores de skills/frontmatter/distribución, pruebas de scripts/repositorio/Skill Lab, documentos bilingües, gráficos, deriva de generación, ZIP OpenAI y E2E del paquete en main.
- [x] El expediente Sage del commit exacto `8fd7794387bc347210f65a62c6a9405a73dd5c5f` pasó el workflow de release; generarlo no equivalió a aprobar.
- [ ] La evidencia de revisión humana independiente de code owner sigue sin registrar para la PR #106; el propietario del repositorio la integró y publicó. No se infiere aprobación ausente; registrar revisiones futuras explícitamente. [Tareas activas](https://github.com/janpereira-dev/ngAutoPilot/issues/69).
- [x] `RELEASE_NPM_TOKEN` se configuró en `release-security` el 2026-12-27. El `NPM_TOKEN` histórico del repositorio sigue existiendo y el propietario debe rotarlo o revocarlo en lugar de copiarlo. [Publicación confiable OIDC](https://docs.npmjs.com/trusted-publishers/) sigue siendo una migración futura separada.
- [x] Se crearon el tag anotado `v0.11.1` y la release GitHub correspondiente desde el commit revisado `8fd7794387bc347210f65a62c6a9405a73dd5c5f`.
- [x] Se aprobó el deployment protegido y `ngautopilot@0.11.1` se publicó como `latest` en npm; se verificaron 17 assets de GitHub y los sidecars de checksums.
- [ ] Para `0.11.2`, integrar el bump de versión, crear el tag `v0.11.2`, publicar la release GitHub, aprobar el deployment y verificar assets npm/GitHub y la reevaluación del proveedor. La evidencia fresca de auditoría Security Runtime queda registrada en `evidence/2026-12-27/`.

Un reintento acepta una versión npm existente solo con bytes idénticos. Bytes diferentes fallan y latest no puede retroceder. No se reemplazan versiones históricas ni personalizaciones. [Las reglas npm](https://docs.npmjs.com/cli/v11/commands/npm-publish/) exigen otra versión si cambia el contenido. Cada consumidor actualiza explícitamente; los indexadores pueden tardar.

## P1 — Codex primero: los tres gates pendientes

1. **Identidad y ficha:** seleccionar organización/proyecto OpenAI, verificar identidad editorial y contenido de ficha/icono. Website está declarado; soporte, privacidad y términos se comprobaron el 2026-10-25 (HTTP 200 y contenido específico). La titularidad y las declaraciones editoriales requieren confirmación del propietario. Las cuatro URLs son obligatorias para revisión pública de una app MCP adjunta, no una regla universal de paquetes solo con skills. [Requisitos oficiales](https://developers.openai.com/plugins/deploy/submission).
2. **Evidencia real del host:** instalar desde el marketplace del repositorio en un perfil Codex limpio, comprobar Components/Skills e invocar una skill con una tarea de bajo riesgo. Registrar host, tag, nombres, invocación y salida. Los tests locales de manifiesto/MCP no prueban esto. Repetir en Claude Code con su [procedimiento oficial](https://code.claude.com/docs/en/plugin-marketplaces).
3. **Envío, revisión y publicación pública:** validar/construir ZIP solo con skills; el propietario lo sube, declara políticas, envía, resuelve observaciones y publica. Registrar IDs de borrador/envío/aprobación/ficha por separado. No hacen falta casos MCP, demo ni credenciales de revisión para skills-only. Importar traducciones no garantiza todavía que aparezcan en la ficha pública. Añadir MCP después exige revisar sus restricciones.

No se inventan identidad, declaraciones legales, comercio ni países. El SVG y los checks locales son evidencia técnica, no aprobación del portal.

## P2 — Claude y Vercel skills.sh

- Claude: instalación GitHub, inventario de componentes e invocación `/plugin:skill`; el directorio oficial requiere envío separado. Tener marketplace propio no equivale a figurar en el de Anthropic.
- skills.sh: instalación real y autorizada `npx skills add janpereira-dev/ngAutoPilot`, conservando privacidad; comprobar ficha y auditorías con proveedor/fecha. [Usa telemetría de instalaciones](https://www.skills.sh/docs/faq), no una API de subida deducida de JSON. No generar instalaciones, rankings o dictámenes positivos artificiales. Separar corrección local y reindexación externa.
- AutoSkills, SkillsMP, SkillsLLM, LobeHub y MCPMarket: ya hay builders de expedientes fuente. Verificar ruta actual de cada operador, enviar/indexar y guardar URL aceptada; no asumir endpoint genérico ni que un bundle preparado esté enviado.

## P3 — OpenClaw, Hermes, Pi y OpenCode

- **ClawHub:** exportar skills revisadas a carpetas planas con slugs únicos propios. Su workflow recorre carpetas inmediatas; no enviar ciegamente nuestro árbol anidado. Revisar permisos/metadatos e identidad; simular `clawhub skill publish <skill-folder> --slug <owned-slug> --name <title> --version 0.11.2 --dry-run`, publicar solo selecciones revisadas y comprobar versión, scanner y moderación. [Quickstart](https://docs.openclaw.ai/clawhub/quickstart). Publicar skills no es publicar un plugin ejecutable OpenClaw, que requiere otros metadatos. Aquí no se configura ni utiliza token de ese registro.
- **Hermes:** exportación nativa en proyecto confiable y evidencia de listado/invocación. [Uso oficial](https://hermes-agent.nousresearch.com/docs/guides/work-with-skills). Incluirla como built-in u oficial requiere aceptación upstream.
- **Pi:** `pi install npm:ngautopilot@0.11.2`, `pi list` e invocación tras revisar confianza. `pi.skills`, prompts y keyword `pi-package` ya habilitan elegibilidad; [hay que verificar visibilidad en la galería](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/packages.md).
- **OpenCode:** exportar al layout documentado, comprobar descubrimiento e invocar. No confundirlo con otro producto OpenCodex sin verificar identidad.

Copilot, Cursor, Gemini y el adaptador genérico tienen regresiones de archivos; la ejecución real sigue siendo una tarea independiente, no un sello universal.

## P4 — Ecosistemas chinos sin inventar soporte

- **Alibaba Qwen Code:** `export --agent qwen` ya genera `.qwen/skills` y `QWEN.md`, con regresiones independientes de nombres, recursos y conflictos. Faltan el descubrimiento `/skills` y la invocación `/<skill-name>` en un cliente autenticado. [Contrato oficial](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/). Sin mover ni renombrar el catálogo.
- **Qoder:** `export --agent qoder` ya genera `.qoder/skills` y `AGENTS.md`, con las mismas regresiones independientes. Falta la invocación real. [CLI oficial](https://docs.qoder.com/cli/Skills). Importación ZIP local y aceptación pública son cosas distintas.
- **Z.ai / “ZI”:** confirmar identidad del destino antes de crear adaptador o afirmar marketplace. [Integración Claude Code](https://docs.z.ai/devpack/tool/claude) configura un proveedor de modelos; no demuestra registro propio de skills.
- Otros harnesses: añadir de uno en uno con nombre/fuente, alcance/confianza/precedencia, instalación, recursos, descubrimiento, invocación, actualización/desinstalación y propietario de publicación. Lo desconocido sigue desconocido.

## Evidencia para cerrar cada destino

Guardar versión/tag, versión host, instalación, componentes descubiertos, invocación/salida, URL/ID de ficha cuando corresponda, proveedor/estado/fecha de auditoría y aprobación del responsable. Separar fuente preparada, artefacto construido, instalado, verificado en host, enviado, aprobado y publicado. Cerrar únicamente el contrato comprobado de ese destino.
