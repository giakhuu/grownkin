# 06 — Testing, CI/CD, observability & operations


## Quality strategy

A polished interview project should demonstrate correctness under realistic failures, not only a beautiful UI. Adopt a test pyramid: fast domain unit tests; API/database integration tests; a smaller number of end-to-end flows; focused security/concurrency/load tests.

The matrix and release pipeline below describe planned product coverage. Current starter checks are documented in [local setup](../../setup.md). Firstmate runs relevant tests, lint and builds by default; a separate agent review runs only when the user explicitly requests it.

## Test matrix

| Layer | Scenarios | Tools (examples) |
|---|---|---|
| Java domain unit | XP formula, level thresholds, recurrence generation, permissions | JUnit Jupiter + AssertJ (versions managed by Spring Boot) |
| Database integration | Unique award, reversal, ownership, transaction rollback | Testcontainers + PostgreSQL |
| API integration | Auth, task CRUD, idempotency replay, version conflicts | Spring Boot random-port HTTP tests + Java HttpClient |
| Web E2E | Onboarding, quick add, complete, journal, privacy | Playwright |
| Native Android UI/E2E | Login, offline queue, reconnect, widget deep link | Compose UI tests / Espresso; Maestro for device flows |
| Contract | OpenAPI schemas match web/mobile client types | Generated contracts + CI checks |
| Security | BOLA, token replay, CSRF, permission revocation | Automated negative tests + review |
| Load | Concurrent completions, task list reads, worker spikes | k6 or Artillery |
| Accessibility | Keyboard, screen reader, reduced motion, contrast | axe + manual testing |

## Priority correctness tests

### Exactly one award

Launch many completion requests against the same task (mix duplicate and distinct idempotency keys). Assert one positive award, one canonical completion, correct pet projection and no duplicated unlocks. Repeat with deliberately lost responses.

### Privacy

Create users A and B. A creates private task X. B must not obtain X through read, update, search, journal, feed, WebSocket, export or media endpoints. Accepting a friend request must not change this automatically.

### Offline sync

A completes a task offline while another client edits it online. On reconnect, no duplicate XP and no silently overwritten content. Pending state must be explained.

### AI failure

Model times out or returns malformed text. Task creation remains usable and no invalid XP is stored.

## CI pipeline

```mermaid
flowchart LR
  Push[Pull request] --> Lint[Lint + typecheck]
  Lint --> Unit[Unit tests]
  Unit --> Int[DB/API integration]
  Int --> Security[Dependency + secret scans]
  Security --> Build[Build web/API/mobile artifacts]
  Build --> Preview[Deploy preview/staging]
  Preview --> E2E[E2E smoke tests]
  E2E --> Approve[Review + controlled release]
```

Do not deploy straight to production on a broken test suite. Use protected branches, reviewed secrets, migration checks and a documented rollback path.

## Deployment environments

### Local

`docker compose up` starts API dependencies. Seed demo data with fake users; mock AI/push providers so development does not depend on external credentials.

### Staging

Separate config, DB, storage and push credentials. Run E2E and migration rehearsals. Avoid real user private data.

### Production

Apply changes using controlled migrations and health checks. Monitor task completion latency/errors, database saturation and worker backlog. Separate app logs from sensitive user content.

## Observability

### Metrics

- HTTP requests/sec, error rate, latency p50/p95/p99.
- DB connection pool and slow queries.
- Queue depth, retry counts, oldest job age, dead-letter count.
- Completion idempotency replay and XP correction rate.
- AI call success rate, latency, token/cost budget.
- Notification failures, sync-conflict rate.
- Core funnel events using non-sensitive analytics metadata.

### Tracing/logging

Correlate API request ID → DB transaction → outbox event → worker execution. Sample detailed traces to control cost. Scrub task titles, email addresses, auth headers, refresh tokens and model prompts from logs.

### Initial service objectives (hypotheses)

- Task management APIs target >=99.5% monthly availability when the service is operating publicly; revisit after deployment budget choices.
- p95 ordinary task API latency target under 500ms at server side, excluding client network.
- XP consistency invariant: zero duplicate eligible awards.
- Private-data leak tolerance: zero known incidents; rapid incident response if detected.

These are **goals**, not measured current performance. Don't put them on a résumé as achievements until verified.

## Performance tests

Define synthetic test profiles (e.g. 1k/10k users, dozens of tasks per user) and realistic read/write ratios; test both burst and steady load. Measure DB queries, cache hit rates, CPU/memory and p95 latency. Avoid inventing claims like “supports 1M users” without actual evidence and reproducible scripts.

## Backup/restore and incident plan

- Scheduled PostgreSQL backups and object storage protections.
- Restore drill with documented commands and verification checks.
- Runbook: incident detection → impact assessment → mitigation/rollback → recovery validation → postmortem.
- Keep an incident template with timeline, contributing factors, customer impact and follow-up tasks.

## Development quality bar

- Every P0 feature has at least one negative and happy-path test.
- Domain code is separated from UI and network layers.
- Schema migrations and client compatibility are part of each PR.
- New admin functionality requires authorization and audit events.
- Each launch claim is tied to a screenshot, reproducible test or production metric.

## Portfolio demonstration plan

Show a 3-minute demo: create task on web → complete from phone → inspect server XP ledger → replay completion request to prove no double XP → show the pet/state and Growth Journal update → attempt an unauthorized task lookup (denied) → show deployment pipeline and monitoring. This tells an engineering story through real evidence.
