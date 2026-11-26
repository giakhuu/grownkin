# 04 — Offline sync, realtime updates & background jobs


## Consistency model

- PostgreSQL is the authority for tasks, completions, XP and relationship permissions.
- Web/mobile local state may be stale or optimistic but must eventually converge.
- Realtime events improve responsiveness; they never replace fetching canonical state.
- Workers and push providers are **at-least-once** systems. Build idempotent handlers.

## Offline first (P1)

### Local data

Store a limited task cache and pending commands in protected app storage/local DB. Do not cache more sensitive information than necessary; wipe appropriately on sign-out and account switch.

### Command envelope

```json
{
  "commandId": "<uuid>",
  "type": "task.complete",
  "entityId": "<uuid>",
  "expectedVersion": 4,
  "clientCreatedAt": "2026-11-21T08:30:00Z",
  "payload": {}
}
```

`clientCreatedAt` is informational; it must not determine privilege or XP eligibility. Server timestamps and business rules are authoritative.

### Sync cycle

1. Load cached tasks with a visible freshness label.
2. On offline edits, add command to durable local queue with a stable UUID.
3. Show pending state but do not grant confirmed XP locally.
4. On reconnect, send commands in stable order, obeying retry/backoff and rate limits.
5. Server applies commands idempotently or returns a conflict with canonical entity version.
6. Client merges server-confirmed state and fetches incremental changes.
7. Expose conflicts that require user choice; never silently lose long-form task notes.

## Conflict policy

| Operation | Resolution |
|---|---|
| Same task completion from two devices | One canonical completion, one XP award; replay returns existing result |
| Task title edited on two devices | Version conflict, prompt keep server / overwrite intentionally / copy edits |
| Due date updated while offline | Version conflict with diff; choose intentionally |
| Completion while another device archives task | Business rule determines eligibility; show result and explanation |
| Recurrence rule edit conflicting with generated occurrence | Future changes only by default; preserve historical occurrences |
| Pet cosmetic equipped from two devices | Server accepted version wins, client can retry with new version |
| Friend removed while feed cached | Reauthorize on fetch; invalidate cached friend-only content quickly |

**Do not start with CRDTs** unless simultaneous rich-text editing becomes a real requirement. For regular task CRUD, version checks and a command queue are simpler and safer.

## Realtime (social phase)

WebSocket or SSE events may carry **minimal identifiers and versions**:

```json
{
  "event": "task.updated",
  "resourceId": "<uuid>",
  "version": 9,
  "occurredAt": "2026-11-21T12:30:00Z"
}
```

Client then fetches an authorized resource. Never broadcast task descriptions or private notes to broad rooms. Authenticate sockets, authorize subscriptions, revoke access on block/unfriend and enforce connection limits.

## Background job categories

| Job | Trigger | Idempotency key |
|---|---|---|
| `recurrence.generate` | Scheduled daily window | rule ID + local slot |
| `notification.schedule` | Task created/edited | task ID + notification version |
| `notification.deliver` | Due time | notification occurrence ID |
| `journal.aggregate` | Completion/undo event | source event ID + period |
| `pet.unlock` | XP award | ledger ID + unlock key |
| `ai.suggest` | Explicit user request | request ID; cancel/timeout |
| `export.prepare` | User export request | export job ID |

Outbox events should be delivered reliably from the DB transaction; job consumers must deduplicate. A job marked delivered does not mean a push notification was displayed by the OS.

## Recurrence generation details

- Calculate slots with the stored IANA time zone and rule semantics.
- Unique `(rule_id, scheduled_local_date/slot)` prevents duplicates.
- Handle daylight-saving missing/repeated local times using an explicitly selected policy and tests.
- Do not assume a 24-hour day at every offset transition.
- Regenerate only a bounded horizon to avoid exploding row counts.

## Failure scenarios to test

1. API commits completion, response is lost, client retries: one award.
2. Worker crashes after sending push but before marking complete: possible duplicate delivery; dedup as much as provider allows, accept delivery is not guaranteed exactly-once.
3. User logs out while offline queue contains commands: queue must not leak into next account.
4. Mobile clock is incorrect: server does not trust local time for reward decisions.
5. Friend-only post was cached then friendship ends: private content no longer loads and cache is purged on next safe sync.
6. API process restarts during transaction: DB atomicity preserves invariants.

## Observability

Track command retry counts, idempotency replays, sync conflicts, outbox lag, worker failures, notification scheduling drift and version incompatibility. Omit private task text from logs and tracing spans.
