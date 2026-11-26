# 05 — Architecture decisions, terminology & changelog


## Initial Architecture Decision Records (ADRs)

### ADR-001 — Modular monolith over microservices

- **Status:** Accepted for MVP; Java/Spring Boot confirmed by user on 2026-11-26.
- **Context:** Small team, correctness-sensitive XP ledger, limited operational budget.
- **Decision:** One Java/Spring Boot deployable with modules and PostgreSQL transaction boundaries.
- **Alternatives:** independent microservices, serverless per-feature functions.
- **Consequences:** fast local development and atomic task/XP writes; later extraction possible if measured bottleneck demands it.
- **Review trigger:** distinct scaling/security requirements or team ownership boundaries.

### ADR-002 — AI suggestions, deterministic XP awards

- **Status:** Accepted product principle.
- **Context:** Model outputs vary; users need fairness and trust.
- **Decision:** AI suggests estimates; validated user-confirmed inputs feed a versioned backend formula.
- **Consequences:** predictable XP, explainability and manual fallback; less 'magical' than opaque AI scoring.
- **Review trigger:** user research proves a better, similarly transparent model.

### ADR-003 — XP ledger is append-only

- **Status:** Accepted for MVP.
- **Context:** Retried requests, corrections and pet projections require auditability.
- **Decision:** Store awards and reversal entries rather than updating only a `total_xp` field.
- **Consequences:** more schema/transaction work; easier reconciliation and investigation.
- **Review trigger:** none expected without strong reason.

### ADR-004 — Private by default, social later

- **Status:** Accepted product principle.
- **Context:** Users must find value alone; public tasks can expose sensitive details.
- **Decision:** Solo task workflow ships first; all personal resources private unless shared explicitly.
- **Consequences:** slower network effects, lower social/privacy complexity at launch.
- **Review trigger:** strong evidence of unmet collaboration need plus moderation readiness.

### ADR-005 - Native Kotlin/Compose Android with future Glance widgets

- **Status:** Accepted by user on 2026-11-26; supersedes the draft React Native proposal.
- **Context:** The user selected native Android development and a Java/Spring Boot backend.
- **Decision:** Kotlin + Jetpack Compose app in `android-grownkin/`; future Jetpack Glance widgets consume a minimal private snapshot.
- **Consequences:** Native Android tooling and device QA are required. Web, Java API and Android share HTTP/OpenAPI contracts rather than a TypeScript domain package. iOS is undecided.
- **Review trigger:** Explicit user decision based on product needs.

### ADR-006 — Do not use CRDTs for basic tasks

- **Status:** Proposed.
- **Context:** Basic task CRUD does not require live simultaneous character-level collaborative editing.
- **Decision:** local command queue + optimistic version check + human-facing conflicts.
- **Consequences:** easier correctness and debugging; rich realtime document editing would need a different design.
- **Review trigger:** users require true multiwriter editing of rich documents.

### ADR-007 - Java/Spring Boot backend and language-neutral contracts

- **Status:** Accepted by user on 2026-11-26.
- **Context:** The original blueprint suggested a TypeScript backend and cross-platform mobile tooling. The user explicitly selected Java/Spring Boot and Android Jetpack Compose.
- **Decision:** `grownkin-backend/` is a Java/Spring Boot modular monolith; `grownkin-web/` remains Next.js; `android-grownkin/` is native Kotlin/Compose. PostgreSQL remains planned, with persistence/auth/job choices deferred. OpenAPI is the contract direction across the three languages.
- **Consequences:** NestJS, Expo, Prisma/Drizzle and BullMQ suggestions are superseded. Server-side domain rules are implemented in Java, not shared TypeScript. No unused shared packages are scaffolded.
- **Review trigger:** Explicit architecture decision backed by product or operational requirements.

### ADR-008 - Three.js for the web pet's 3D presentation

- **Status:** Accepted by user on 2026-11-26.
- **Decision:** Render the web pet with Three.js using optimized original or suitably licensed GLB/glTF assets and authored idle/celebrate/rest clips. Keep the Next.js scene client-only and lazy, with a static fallback, reduced motion, hidden-scene pause and owned-resource cleanup.
- **Consequences:** Model artwork/animation authoring is separate work. Java backend progression stays authoritative. Native Kotlin/Compose Android rendering is undecided; no WebView requirement is introduced. Widgets remain static projections. No dependency or model is added by this documentation change.
- **Review trigger:** Explicit user request or measured device/performance constraints.

## Glossary

| Term | Definition |
|---|---|
| **XP** | Internal, non-cash progress points awarded under versioned rules |
| **Accepted XP** | Reward estimate frozen on a task after user/server validation |
| **Ledger** | Append-only record of XP awards/corrections |
| **Pet stage** | Visual evolution tier; driven by eligible progression |
| **Affinity** | Non-spendable category record influencing cosmetic themes |
| **Task occurrence** | Specific scheduled instance of a recurring task |
| **Idempotency key** | Client-stable ID enabling safe replay of a command |
| **Optimistic UI** | Temporary client update awaiting authoritative server response |
| **Outbox event** | Event written transactionally with DB changes for eventual async processing |
| **Projection** | Derived view such as pet total XP or weekly journal count |
| **Public post snapshot** | Explicitly approved content distinct from the source private task |
| **BOLA / IDOR** | Unauthorized access to another person's object by changing an ID |
| **P0/P1/P2** | Launch critical / next phase / optional later |
| **WMC** | Weekly Meaningful Completions metric proposed in this blueprint |
| **IANA timezone** | Named locale time zone used for schedules (e.g. Asia/Ho_Chi_Minh) |

## Changelog

### 2026-11-26 - Accepted implementation stack

- Confirmed Java/Spring Boot backend, Kotlin/Jetpack Compose Android and Next.js web.
- Applied the three requested top-level folders and language-neutral OpenAPI contract direction.
- Preserved the original supplied documents under `docs/reference/` without edits.


### 2026-11-21 — v0.1 initial blueprint

- Converted initial idea into a multi-file product and engineering specification.
- Chose utility-first, companion-driven and private-by-default principles.
- Defined tasks, XP, pet, AI, social, Growth Journal, mobile/widgets and roadmap.
- Added modular monolith, data integrity, security, offline sync and test strategy.
- Marked unvalidated user/market assumptions as hypotheses.

## How to maintain these docs

- Keep this handbook in a versioned Git repository alongside code.
- Update acceptance criteria whenever behavior changes.
- Write a new ADR for meaningful architectural reversals rather than silently editing history.
- Mark speculative features P2 instead of pretending they are promised scope.
- Keep example XP, launch timelines and success metrics labeled as proposals until measured.
