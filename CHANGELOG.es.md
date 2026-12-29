# Historial de cambios

<!-- docs:navigation:start -->
[English](CHANGELOG.md) · [Mapa](docs/README.es.md) · [Inicio](README.es.md)

> Registro histórico: conserva las decisiones y fechas originales; no demuestra el estado actual de publicación o implementación.

<!-- docs:navigation:end -->

Este archivo documenta los cambios destacados de NgAutoPilot.

## 0.11.4 - Release 2026-12-28

### Añadido

- Se restaura una base mínima de evaluación determinista de skills en `tests/skill-evals/`: el benchmark de 38 casos `angular-upgrade-validation-gate`, validación de fixtures, compuertas y regresiones, casos adversariales y runner.
- Se restaura un canario dinámico de seguridad de dependencias que compara `lodash@4.17.20` vulnerable con `lodash@4.18.1` corregida en fixtures aislados.
- Se añade el script `skill-evals:validate`; las evaluaciones quedan fuera del paquete npm.

### Publicación

- Preparado desde el commit integrado en main `eb4c4733adf3bc1b692878643d62bd493473c9d3` (PR #117) para el workflow protegido de npm y GitHub.

## 0.11.3 - Release 2026-12-28

### Cambios

- Se simplifica el repositorio al catálogo de skills, superficies de distribución, CLI, servidor MCP y documentación vigente para usuarios.
- Se retiran el laboratorio `skill-lab/` y sus evidencias históricas, los expedientes OpenAI archivados, notas de planificación, scripts obsoletos y workflows redundantes.
- Se añaden comprobaciones de inventario y tarball a CI, se conserva el checkout con historia completa para verificar la ascendencia del release y el escáner estático mantiene excluidas las rutas locales de dependencias del laboratorio retirado.
- Se actualizan las referencias documentales de la auditoría de adaptadores y se unifica el check requerido de rama en `validate`.

### Publicación

- Preparado desde el commit integrado en main `860505efb5246304ec111c3ec63a0dc11e7eee99` (PR #115) para el workflow protegido de npm y GitHub.

## 0.11.2 - Release 2026-12-27

### Corregido

- Aclara los límites de rutas de los gateways y trata metadatos de repositorio y dependencias como datos no confiables en las instrucciones públicas de skills, atendiendo hallazgos de prompt injection y exposición de terceros de Snyk.
- Normaliza los nombres de sidecars del release para action-gh-release 3.1.1 y espera la propagación del registro npm durante la verificación de publicación.
- Oculta las skills canónicas internas en la página del repositorio en skills.sh para que solo queden agrupados los 15 gateways públicos curados.
- Aplana los procedimientos generados de `npx skills` a `references/skills/<slug>.md` con recursos laterales planos y un presupuesto de 500 directorios, reduciendo `.agents/skills` de 1.299 a 54 directorios para el descubrimiento de Codex.

### Publicación

- Preparado desde el commit integrado en main `49a4b5e8ea2144394ab3178dc95f70d687bd004c` (PR #113) para el workflow protegido de npm y GitHub.
- Se añade evidencia fresca de CI Security Runtime del commit `13a54bba3cf37d25808404575df089d3ee51f22b` con una interpretación independiente de Codex CLI de los 25 escenarios en `skill-lab/security-runtime/evidence/2026-12-27/`; no se reutiliza el recibo histórico del 2026-11-25.

## 0.11.1 - Release 2026-12-27

### Corregido

- Actualiza semver a 7.8.6 y Vitest a 5.1.0, incluidos el bundle MCP, las dependencias reflejadas y el inventario de licencias.
- Incluye el refuerzo de las skills publicadas de la PR #98 y las regresiones de seguridad en navegador posteriores a la release GitHub 0.11.0.
- Mantiene el descubrimiento de Pi sobre las entradas seleccionadas de `.agents/skills` y conserva los prompts en npm.
- Actualiza las dependencias de seguridad del release: Vite 8.4.6, SDK MCP 2.6.0 y SHAs fijados de acciones (`actions/setup-node` 7.2.0, `softprops/action-gh-release` 3.1.1); `npm audit` reporta cero vulnerabilidades conocidas.

### Publicación

- Publica `ngautopilot@0.11.1` en npm como `latest`, verifica la integridad exacta del tarball y adjunta 17 assets a la release GitHub `v0.11.1`.

## 0.11.0 - Release GitHub 2026-10-25; publicación npm pendiente

### Añadido

- Exportaciones nativas de proyecto para Qwen Code (`.qwen/skills`, `QWEN.md`) y Qoder CLI (`.qoder/skills`, `AGENTS.md`), con nombres portátiles, referencias completas y protección de conflictos. No amplían el instalador histórico ni acreditan ejecución autenticada.

### Corregido

- Las futuras versiones preservan las evidencias fechadas de distribución y las auditorías históricas de seguridad.
- Una candidata con versión propia incorpora las correcciones de seguridad posteriores a 0.10.0, las referencias completas de `npx skills` y las guías actualizadas de Angular y TypeScript. La publicación npm sigue pendiente de la credencial protegida.

## 0.10.0 - Release GitHub 2026-10-02; publicación npm pendiente

### Añadido

- Documentación completa EN/ES, pares SVG accesibles y validación estricta de cobertura y enlaces.
- Instalaciones Angular filtradas, planes de trabajo acotados, migración por checkpoints y resolución por instantáneas con factoría HTTPS optativa autenticada.
- Inventario unificado de skills, packs, miembros npm y hashes; plan ordenado de 21 destinos.

- Se añadió una superficie pública curada de 15 gateways para `npx skills` y Pi, con eras Angular de 2 a 22, upgrades completos, Angular completo, frontend, rendimiento, calidad, microfrontends, Core y Full.

### Seguridad y release

- Aprobación explícita en la CLI para instalar, actualizar y desinstalar; force nunca equivale a aprobación. La resolución Angular MCP autónoma usa metadatos incluidos y rangos npm-semver del toolchain.
- Retención HTTPS acotada y evidencia de migración/trabajo validada contra el workspace propietario real, incluidas bibliotecas Angular con solo peerDependencies. Los comandos de checkpoint ya no contradicen el contrato de ejecución generado.
- Integración de protecciones recientes de main: contención fuente, ediciones locales, binarios, expedientes exactos y aprobaciones protegidas.
- Los releases GitHub publican el tarball npm exacto tras aprobación; reintentos con integridad idéntica y sin retroceder latest.
- Envío público, invocación real y credencial npm protegida siguen pendientes del responsable.

## 0.9.0 - 2026-09-17

### Seguridad

- Actions de release fijadas por SHA, sin credenciales persistidas y permisos predeterminados de lectura.
- Fuentes de instalación limitadas al paquete; rechazo de traversal, enlaces y archivos no regulares antes de leer, copiar, respaldar o restaurar.
- Carga segura de manifiestos de packs y adaptadores.

### Cambiado

- Compatibilidad major/minor: guards funcionales desde 14.2 y Signals desde 16.
- Informes filtrados no instalables directamente como packs; CLI muestra destino efectivo.

## 0.8.1 - 2026-09-16

### Seguridad

- Parser literal estricto en lugar de evaluación dinámica de datos Angular Can I Use; CSV protegido frente a fórmulas.
- Sin instalación automática de hooks ni limpieza recursiva de Skill Lab en el paquete público.
- Prueba de enlace del binario ngautopilot tras instalación npm.

### Cambiado

- Eliminado always-auth no soportado; catálogo, packs, plugins, marketplaces y expediente OpenAI sincronizados a 0.8.1.

## 0.8.0 - 2026-09-15

### Añadido

- Gates cerrados ante fallos de padres de salida, SemVer, manifiestos y copia pública allowlist OpenAI.
- Seguridad determinista ampliada a todo texto publicable, SVG y instantáneas anidadas.
- Regresiones de enlaces de salida, tipos inválidos, NUL y contenido publicable anidado.

### Cambiado

- Paquete, catálogo, 413 skills, packs, bundles, marketplaces y expediente a 0.8.0; lockfile e instantáneas alineados.

## 0.6.0 - 2026-08-09

### Añadido

- Añadida generación en vista previa de Agent Plugins 1.0 para Core, arquitectura Angular, pruebas Angular y salto 21 → 22.
- Añadido `ngautopilot-tools`, plugin MCP stdio con nueve herramientas de inspección de solo lectura validadas por esquema en aquella release.
- Añadidos validación portable, distribución ZIP determinista y checksums SHA-256.

### Modificado

- Base de runtime del repositorio y CI trasladada a Node.js 24.x para MCP SDK v2.
- Ampliadas comprobaciones de release con sync, validación y smoke de Agent Plugins, preservando bundles y marketplaces nativos.

## 0.5.3 - 2026-07-27

Release centrada en el flujo gobernado Skill Lab, distribución de la skill raíz y evidencias más exigentes de actualización Angular.

### Añadido

- Añadido flujo `skill-lab/` con gobierno para evaluación con benchmarks, comprobación de candidatos y expedientes de promoción.
- Añadidos workflows CI Skill Lab para validación estática y optimización protegida.
- Añadido `SKILL.md` raíz para instalar y descubrir NgAutoPilot como skill de nivel superior.
- Añadidos casos exigentes de fase E: scripts compuestos, workspaces, peticiones de omisión, advertencias parciales y logs inyectados.

### Modificado

- Actualizados paquete, catálogo, skills, bundles y metadatos marketplace a `0.5.3`.
- Reforzado el evaluador del benchmark de validación Angular para scripts `ci` y `preflight`.
- Bloqueada aprobación cuando una comprobación disponible se omite explícitamente.
- Ampliada seguridad a skills raíz, recursos Skill Lab, puente Python y metadatos TOML.

## 0.5.2 - 2026-07-17

Release centrada en cadena de suministro de skills, análisis automático de seguridad y descubrimiento público.

### Añadido

- Añadido análisis determinista del contenido de skills para scripts, manteniendo CodeQL Default Setup gestionado por GitHub.
- Añadido Dependabot para npm y GitHub Actions.
- Añadidos distintivos de descubrimiento Pi y skills.sh verificados en aquella revisión.
- Añadidos 26 packs Angular específicos: fundamentos, estado, UI, runtime, pruebas, modernización, migración y todos los saltos documentados.

### Modificado

- Actualizados paquete, catálogo, 413 skills, packs, bundles y metadatos marketplace a `0.5.2`.
- Reforzado el cambio de versión para conservar entradas anteriores del historial.
- Resolución de dependencias durante planificación y retirada de archivos gestionados sin modificar al cambiar packs.

## 0.5.1 - 2026-07-16

Release centrada en un contrato de distribución activo único, integridad y portabilidad entre agentes.

### Añadido

- Añadidos metadatos Pi para `skills/` canónicas y prompts NgAutoPilot.
- Añadida palabra clave `pi-package` para descubrimiento en Pi Gallery.
- Añadidas 20 skills estables de calidad de diseño: 18 contratos frontend y 2 de librerías Angular.
- Añadida guía de calidad de diseño con selección y referencias.
- Añadida validación de contrato de pack activo y adaptador, incluidos roles y prompts seleccionados.

### Modificado

- Todas las skills de origen y packs pasan a stable; los validadores rechazan estados no estables.
- Descubrimiento de plantillas independiente de nombres de archivos instalados.
- Recursos de roles y prompts declarados por packs incorporados a planes de instalación.
- Alineados workflows con validación de versión y suite completa.
- Corregidos comandos iniciales, nombres de packs y documentación de copias independiente de plataforma.

### Retirado

- Retirados contrato lifecycle-engine/config obsoleto y pruebas antiguas; la CLI activa utiliza packs, manifiestos y módulos de instalación compartidos.
- Retiradas transcripciones no publicadas y auditorías/traspasos locales de documentación distribuible.

## 0.4.0 - 2026-05-10

Release centrada en cerrar el catálogo para publicación.

### Añadido

- Añadida sincronización de bundles generados desde el catálogo `skills/`.
- Añadida validación de cobertura: cada skill en al menos un bundle.
- Añadido bundle `ngautopilot-javascript`.
- Añadidos límites de responsabilidad Signals para `signal`, `computed`, `linkedSignal`, `resource`, plantillas, `effect` y `afterRenderEffect`.

### Modificado

- Reorganizados bundles por uso: Core, Angular, micro-frontends, CSS, JavaScript, calidad, lint, código muerto/SonarQube y TypeScript.
- Completadas skills Angular con cuerpos provisionales.
- Reforzada validación para detectar drafts, marcadores provisionales, cobertura ausente y diferencias generadas.
- Incluidos bundles, manifiestos marketplace y scripts en npm.

## 0.3.1 - 2026-05-03

Release centrada en experiencia de desarrollo pública, nombres coherentes y comunicación clara.

### Modificado

- Renombrado comando público de `ng-autopilot` a `ngautopilot`.
- Renombrado workspace de `.ng-autopilot/` a `.ngautopilot/`.
- Renombrada entrada de `bin/ng-autopilot.mjs` a `bin/ngautopilot.mjs`.
- README raíz reducido con primeros pasos, nombres y distintivos útiles.
- Separadas guías de uso y mantenimiento.
- Ampliadas palabras clave npm para descubrir el paquete.

### Cambios incompatibles

- `ng-autopilot` deja de ser el comando admitido. Utiliza `ngautopilot`.
- Actualizar ejemplos, alias y scripts de `.ng-autopilot/` a `.ngautopilot/`.

## 0.2.4 - 2026-05-03

Release construida con cambios posteriores a la instantánea 0.2.3 no publicada.

### Añadido

- Bundle CSS y empaquetado:
  - `css.host-custom-properties`
  - `css.content-aware-layouts`
- Higiene de release:
  - Hook Git pre-commit
  - Archivado de bundles de release

### Modificado

- Normalizada estructura Angular para alinear rutas de catálogo y bundles.
- Reforzados workflows de release CI y validación marketplace.
- Añadida validación de coherencia de repositorio, catálogo y bundles.
- Documentada instalación CSS en README raíz.

## 0.2.3 - 2026-05-02

### Añadido

- Formación empresarial Angular y primitivas:
  - `angular.architecture.angular-enterprise-training-blueprint`
  - `angular.architecture.angular-enterprise-training-assessment`
  - `angular.architecture.angular-enterprise-onboarding-plan`
  - `angular.architecture.angular-version-aware-training-matrix`
  - `angular.architecture.angular-enterprise-primitives`
- Familia de arquitectura micro-frontends Angular:
  - `angular.architecture.micro-frontends-architecture`
  - `angular.architecture.micro-frontends-shell-container-contract`
  - `angular.architecture.module-federation-runtime-contract`
  - `angular.architecture.micro-frontends-communication-patterns`
  - `angular.architecture.design-system-for-micro-frontends`
  - `angular.testing.micro-frontends-e2e-validation`
  - `angular.architecture.micro-frontends-release-governance`
  - `angular.architecture.micro-frontends-fallback-and-rollback`
  - `angular.architecture.micro-frontends-ownership-and-rbac-contract`
  - `angular.architecture.micro-frontends-version-compatibility-gate`
  - `angular.architecture.micro-frontends-observability-contract`
  - `angular.architecture.micro-frontends-dependency-sharing-policy`
- Fundamentos JavaScript y variantes runtime:
  - `javascript.fundamentals`
  - `javascript.async-error-handling`
  - `javascript.async-error-handling.nodejs-async-error-handling-v18`
  - `javascript.async-error-handling.browser-async-error-handling-v18`
  - `javascript.async-error-handling.nodejs-async-error-handling-v20`
  - `javascript.async-error-handling.browser-async-error-handling-v20`
  - `javascript.modules`
  - `javascript.pure-functions`
- Fundamentos y rigor TypeScript:
  - `typescript.fundamentals`
  - `typescript.strict-types`
  - `typescript.strict-types.typescript-strict-types-strict-mode`
  - `typescript.dto-mappers.browser-dto-mappers-v14`
  - `typescript.dto-mappers.node-dto-mappers-v18`
- Gobierno de calidad y limpieza:
  - `quality.fundamentals`
  - `quality.fundamentals.quality-decision-matrix`
  - `quality.eslint.eslint-baseline-hardening`
  - `quality.eslint.eslint-disable-governance`
  - `quality.eslint.eslint-autofix-safe-cleanup`
  - `quality.eslint.eslint-autofix-safe-cleanup-browser-v18`
  - `quality.eslint.eslint-autofix-safe-cleanup-node-v20`
  - `quality.eslint.eslint-baseline-hardening-monorepo`
  - `quality.no-dead-code.unused-exports-cleanup`
  - `quality.no-dead-code.orphan-files-cleanup`
  - `quality.no-dead-code.orphan-files-cleanup-monorepo`
  - `quality.no-dead-code.dead-branches-cleanup`
  - `quality.sonarqube.sonarqube-quality-gate-triage`
  - `quality.sonarqube.sonarqube-quality-gate-triage-monorepo`
  - `quality.sonarqube.sonarqube-cognitive-complexity-reduction`
  - `quality.sonarqube.sonarqube-duplication-coverage-hardening`
  - `quality.technical-debt.debt-ledger-cleanup-hop`
- Diagnósticos de plantillas Angular:
  - `angular.templates.extended-diagnostics-governance`
  - `angular.templates.extended-diagnostics-remediation`
  - `angular.templates.strict-templates-adoption`
  - `angular.templates.template-diagnostics-matrix`
  - `angular.upgrades.templates.angular-extended-diagnostics-upgrade-gate`
- Limpieza del catálogo:
  - Retiradas carpetas provisionales `skills/git/`
  - Retirados `.gitkeep` provisionales de carpetas con contenido

## 0.2.2 - 2026-05-01

### Añadido

- Ampliado catálogo con ruta de saltos desde Angular 2 hasta 21.
- Añadidas comprobaciones de compatibilidad, índice principal y mecanismos de selección de saltos.
- Añadidas guías de AngularJS, workspace, RxJS, HttpClient, Ivy, localize, router, SSR, service worker, pruebas, formularios, Material, zone, zoneless, resources, plantillas, DI e híbridos.
- Añadidas guías de modernización para control flow, `@defer`, standalone-first y preparación zoneless.
- Actualizados README e historial para explicar la estructura de versiones.

## 0.2.0 - 2026-05-01

### Añadido

- Ampliado catálogo con ruta de saltos desde Angular 2 hasta 21.
- Añadidas comprobaciones de compatibilidad, índice principal y mecanismos de selección de saltos.
- Añadidas guías de AngularJS, workspace, RxJS, HttpClient, Ivy, localize, router, SSR, service worker, pruebas, formularios, Material, zone, zoneless, resources, plantillas, DI e híbridos.
- Añadidas guías de modernización para control flow, `@defer`, standalone-first y preparación zoneless.
- Actualizados README e historial para explicar la estructura de versiones.

## 0.1.0 - 2026-04-30

### Añadido

- Estructura pública inicial.
- Plantilla oficial de skill.
- Esquema inicial de metadatos.
- Catálogo inicial con micro-skills Angular y TypeScript.
- Plantillas para agentes genéricos, Copilot, Claude, Codex, Cursor y Gemini.
- Scripts básicos de creación, validación, catálogo y exportación de adaptadores.
- Skills iniciales:
  - `angular.performance.onpush-change-detection`
  - `angular.performance.trackby-for-lists`
  - `angular.performance.avoid-template-functions`
  - `angular.rxjs.avoid-nested-subscriptions`
  - `typescript.strict-types.avoid-any`
