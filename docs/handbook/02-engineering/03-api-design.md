# 03 — API design & contracts


## Conventions

- Base URL `/v1`; HTTPS only outside local development.
- JSON request/response bodies, UTC ISO 8601 timestamps, stable error codes.
- Auth required for personal routes; never trust a user ID sent as an ownership claim.
- Cursor pagination for feeds/history.
- Write commands support an `Idempotency-Key` (UUID recommended).
- `If-Match` or explicit `version` for mutable objects to prevent lost updates.
- Validate inputs server-side and generate OpenAPI documentation/types.

## Initial endpoint map

| Method | Path | Purpose | Phase |
|---|---|---|---|
| `GET` | `/v1/me` | Account + preferences | P0 |
| `PATCH` | `/v1/me` | Profile/settings update | P0 |
| `POST` | `/v1/tasks` | Create task | P0 |
| `GET` | `/v1/tasks?status=open&cursor=...` | List own permitted tasks | P0 |
| `GET` | `/v1/tasks/:id` | Read task details | P0 |
| `PATCH` | `/v1/tasks/:id` | Edit task with version | P0 |
| `POST` | `/v1/tasks/:id/complete` | Complete + award XP | P0 |
| `POST` | `/v1/tasks/:id/reopen` | Reopen with correction rules | P0 |
| `POST` | `/v1/tasks/:id/archive` | Archive | P0 |
| `GET` | `/v1/progression` | XP + levels + categories | P0 |
| `GET` | `/v1/pets/me` | Own pet projection | P0 |
| `PATCH` | `/v1/pets/me` | Rename/appearance | P0 |
| `GET` | `/v1/journal/summary?period=week` | History summary | P0 |
| `POST` | `/v1/ai/task-suggestions` | Opt-in suggestions | P1 |
| `GET` | `/v1/sync/changes?cursor=...` | Incremental sync | P1 |
| `POST` | `/v1/sync/commands` | Offline command batch | P1 |
| `POST` | `/v1/friend-requests` | Request friend | P2 |
| `POST` | `/v1/friend-requests/:id/accept` | Accept request | P2 |
| `GET` | `/v1/feed` | Allowed friend posts | P2 |
| `POST` | `/v1/posts` | Publish approved snapshot | P2 |
| `POST` | `/v1/challenges` | Create shared challenge | P2 |

Authentication endpoints depend on whether auth is delegated to a managed identity provider. Do not invent a custom password system when a supported solution is available.

## Create task example

```http
POST /v1/tasks
Authorization: Bearer <access-token>
Idempotency-Key: 877bd01c-a711-48a1-b47d-4f1a41abc001
Content-Type: application/json

{
  "title": "Finish auth integration tests",
  "categoryId": "<uuid>",
  "estimatedMinutes": 90,
  "difficulty": "hard",
  "visibility": "private"
}
```

Illustrative response:

```json
{
  "data": {
    "id": "<uuid>",
    "title": "Finish auth integration tests",
    "status": "open",
    "version": 1,
    "acceptedXp": 78,
    "xpRuleVersion": "xp-v1",
    "visibility": "private"
  }
}
```

## Complete task example

```http
POST /v1/tasks/<uuid>/complete
Authorization: Bearer <access-token>
Idempotency-Key: d2f3e4c5-b6a7-4811-a123-123412341234
If-Match: "3"

{}
```

```json
{
  "data": {
    "taskId": "<uuid>",
    "taskVersion": 4,
    "status": "completed",
    "completionId": "<uuid>",
    "xpAwarded": 78,
    "ledgerEntryId": "<uuid>",
    "progression": {
      "totalXp": 428,
      "level": 3,
      "nextLevelAt": 800,
      "newUnlocks": ["workbench"]
    },
    "serverConfirmedAt": "2026-11-21T12:00:00Z"
  }
}
```

The response above is a **sample**, not the output of a running service.

## Standard errors

```json
{
  "error": {
    "code": "VERSION_CONFLICT",
    "message": "This task changed on another device.",
    "requestId": "req_abc123",
    "details": { "currentVersion": 5 }
  }
}
```

| Code | HTTP | Meaning |
|---|---:|---|
| `UNAUTHENTICATED` | 401 | Reauthenticate |
| `FORBIDDEN` | 403 | Authenticated but not authorized; avoid leaking existence where appropriate |
| `NOT_FOUND` | 404 | Missing or concealed resource |
| `VALIDATION_ERROR` | 422 | Invalid fields |
| `VERSION_CONFLICT` | 409 | Stale edit |
| `ALREADY_COMPLETED` | 409 or 200 replay | Not eligible for a new completion |
| `RATE_LIMITED` | 429 | Retry with backoff |
| `AI_UNAVAILABLE` | 503 | Manual workflow still available |

## Authorization rules

- `GET /tasks/:id`: owner or explicit permitted collaborator/friend depending on field-level view; defaults to owner.
- `PATCH /tasks/:id`: owner or scoped collaborator with edit rights; friend-only viewers cannot edit.
- `/complete`: eligible owner/assignee only; server verifies completion source.
- `/pets/me`: authenticated owner; friend's pet is a separate reduced projection endpoint later.
- `/posts`: only author can publish on their behalf; audience must be explicit and validated.
- Bulk actions: authorize each target, do not rely on a single user-supplied owner filter.

## API documentation practices

Keep example payloads and generated OpenAPI in the repository. Every endpoint should include schema, authorization policy, error states, idempotency behavior and a corresponding integration test. Use contract tests between web/mobile clients and backend rather than guessing field names independently.
