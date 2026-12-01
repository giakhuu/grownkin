# Initialization decisions

Date: 2026-11-26. Status: starter foundation only.

The user's accepted stack is **native Android with Kotlin + Jetpack Compose** and **Java + Spring Boot backend**. See [the accepted architecture](architecture.md). This overrides the original draft's mobile/backend suggestions.

| Topic | Initial choice | Reason and boundary |
| --- | --- | --- |
| Name | Grownkin | Matches the repository and requested directories. Original Growkin documents remain unchanged. |
| Layout | Three root folders | Explicit request overrides the draft's suggested `apps/` layout. |
| Web | Next.js App Router + React + TypeScript | Static welcome shell, one npm workspace and root lockfile. |
| Web pet | Three.js + optimized GLB/glTF assets | Expanded on 2026-11-30 to four round game species, four growth stages, five animation clips and static fallback portraits. Web implementation includes a local XP preview. Native Android renderer remains undecided. |
| Backend | Java + Spring Boot modular monolith | Maven wrapper and `GET /v1/health`; no database or domain modules yet. |
| Android | Kotlin + Jetpack Compose | Native Gradle app with one welcome activity; no JavaScript mobile runtime. |
| Native widgets | Jetpack Glance, deferred | Requires privacy-safe snapshots and native QA when requested. |
| Database | PostgreSQL planned, not connected | Spring persistence/auth choices remain open. |
| Contracts | OpenAPI, when APIs exist | Language-neutral HTTP contracts across Java, TypeScript and Kotlin. |
| Firstmate | One project-local runtime | Supervisor records and Treehouse pool belong to the canonical source root. |

The handbook is maintained documentation. `docs/reference/` contains the two supplied documents verbatim, including their older stack proposals. The draft is product reference material, not authority to implement all proposed features. Suggested XP figures, timelines and research metrics remain hypotheses.

The next product release prioritizes private solo tasks, secure identity, deterministic server-awarded XP, a companion and growth history. AI stays optional; social comes later. The 2026-11-30 addition implements the web companion presentation and local demonstration of growth, not the authoritative task/XP system. The approved full UI remains in `.lavish/grownkin-ui.html`; migrating its other screens is outside this pet feature.
