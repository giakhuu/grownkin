# 01 — System architecture & stack


Current stack authority: [accepted architecture](../../architecture.md). The original Node/mobile draft is superseded. The diagrams describe the intended product architecture, not services already implemented.

## Design approach

Build a **modular monolith** first, not a maze of microservices. The team (initially one developer) needs correctness, delivery speed and clear boundaries more than independently scaled services. Extract a service only after evidence demonstrates a real bottleneck or ownership boundary.

## Accepted implementation stack

| Layer | Technology | Rationale |
|---|---|---|
| Web | Next.js + React + TypeScript | Responsive UI, server rendering for public landing pages |
| Web pet rendering | Three.js, optimized GLB/glTF model assets | Client-only lazy scene, authored clips, static fallback; backend-authoritative progression |
| Android | Kotlin + Jetpack Compose | Native Android app, accepted by user on 2026-11-26 |
| Android widgets | Kotlin + Jetpack Glance | Native launcher widget integration |
| API | Java + Spring Boot | Modules, guards, validation, OpenAPI support |
| API contracts | OpenAPI with Java server validation | Language-neutral contracts for web TypeScript and Android Kotlin clients |
| Primary DB | PostgreSQL | ACID transactions, constraints, JSON where useful |
| Persistence | Spring-compatible JPA/Hibernate or JDBC, undecided | Select when the first PostgreSQL-backed feature is implemented |
| Cache/rate limits | Redis | Ephemeral state, throttling, cached projections |
| Background jobs | Java/Spring worker consuming DB outbox; transport deferred | Notifications, recurrences and recap jobs when needed |
| File objects | S3-compatible storage | Protected avatar/media uploads and exports |
| Auth | Secure session service with OAuth2/OIDC where needed | Mobile + web sessions, revocation, provider integration |
| AI | Pluggable model adapter with strict schemas | Provider switching, budget controls, fallback |
| Observability | OpenTelemetry + error tracking | Metrics, traces, logs, alerts |
| DevOps | Docker + GitHub Actions | Repeatable environments and deployments |

**Important:** Choose one auth architecture clearly. A sensible start is an identity provider or a robust auth library with centralized API verification. Avoid custom cryptography and unreviewed JWT refresh schemes if a supported solution exists.

The web 3D decision does not select an Android renderer. Kotlin/Compose remains the native application stack, Android pet rendering is undecided, and Glance widgets use static projections. See [accepted architecture](../../architecture.md) for loading, accessibility and resource cleanup boundaries.

## Logical architecture

```mermaid
flowchart TB
  WEB[Next.js web] --> GW[HTTPS API]
  MOB[Kotlin Compose Android] --> GW
  WID[Android widgets] --> MOB
  GW --> AUTH[Auth / Sessions]
  GW --> TASK[Task + Goal module]
  GW --> XP[XP ledger + Pet domain]
  GW --> GROW[Growth Journal]
  GW --> SOC[Friends + Posts, later]
  GW --> AI[AI Suggestions, optional]
  TASK --> PG[(PostgreSQL)]
  XP --> PG
  GROW --> PG
  SOC --> PG
  GW --> REDIS[(Redis)]
  GW --> OUTBOX[DB outbox]
  OUTBOX --> WORK[Java worker - deferred]
  WORK --> PUSH[Push / Local reminder scheduling]
  WORK --> PG
  GW --> OBJ[(Private object storage)]
```

### Module boundaries

```text
identity            users, sessions, providers, preferences
tasks               tasks, recurrence rules, task occurrences, completions
goals               long-term goals and milestones (P1)
progression         XP policies, ledger, level thresholds, achievements, pets
journal             history queries, aggregates, reflections
ai-assistant        suggestion validation and provider adapters (P1)
notifications       schedules, device tokens, delivery attempts
social              friends, posts, blocking, reporting (later)
collaboration       challenges, membership, group task claims (later)
media               upload authorization, metadata, signed URL issuance
admin               limited operational tools with audit logs
```

Modules should expose application services and domain events, not reach directly into one another's database tables from arbitrary controllers. Same DB transaction is permitted across carefully coordinated domain services for XP integrity.

## Key sequence: complete task and award XP

```mermaid
sequenceDiagram
  participant C as Client
  participant API as Spring Boot API
  participant DB as PostgreSQL
  participant W as Event worker
  C->>API: POST task completion + idempotency key
  API->>API: Authenticate, authorize, validate
  API->>DB: BEGIN transaction
  API->>DB: Lock task/occurrence, verify status
  API->>DB: Insert completion and XP ledger award
  API->>DB: Update task state and pet projection
  API->>DB: Insert outbox event
  API->>DB: COMMIT
  API-->>C: Canonical completion + XP + level
  W->>DB: Poll/consume outbox event
  W->>W: Recompute async projections / notify
```

If the request is repeated, return the original stored result (same command identity) instead of granting XP twice. Distinct keys do **not** bypass unique completion constraints.

## Server-authoritative boundaries

Server owns:
- task ownership/authorization;
- accepted XP snapshot, ledger and correction rules;
- pet XP, level and achievement eligibility;
- friend permissions, group roles and feed visibility;
- source of truth for task completion;
- rate limits and abuse flags.

Client owns:
- draft form state, temporary local cache, optimistic UI, animation state and unsynced commands.

## Environments

- **Local:** Docker Compose with PostgreSQL/Redis, local or mock object storage and mock AI provider.
- **Staging:** separate database, test accounts, safe fake notifications; mirror production deployment structure.
- **Production:** managed DB where affordable, TLS, backup, secrets manager and monitoring.

Never share live secrets or production datasets between environments. Don't depend on paid cloud infrastructure during early development if local equivalents suffice.

## Performance/capacity assumptions (targets, not measured claims)

- Most requests are personal task reads/writes; use indexed pagination and modest payloads.
- UI task create/complete should feel immediate; initial API p95 objective might be under 500ms excluding network and AI calls, to be measured and revised.
- AI calls run separately with explicit timeout and cancellation; never block task-save on model latency.
- Public posts/media need CDN consideration only if traffic justifies them.
- Choose sensible horizontal-scale architecture: stateless API processes + shared Postgres/Redis; do not promise million-user capacity without load testing.

## Disaster recovery

- Automated DB backups and retention configured in production.
- Periodic restore drills to staging.
- Document a target RPO/RTO only after understanding provider capabilities and cost.
- Object storage versioning if supported and affordable; media restoration is distinct from DB restore.
- Keep migrations reversible when feasible, with backup before destructive changes.

## Why this looks good in an interview

You can explain where a transaction begins and ends, how retries work, why API auth does not equal resource authorization, what offline means, why social is deferred, and how you measured production behavior. Those decisions matter more than how many technologies appear in the diagram.
