# 02 — Data model, relational schema & invariants


## Approach

Use PostgreSQL as the source of truth. UUIDs for public identifiers. Timestamps stored as UTC instants (`timestamptz`), plus explicit IANA time zone for calendar semantics. Every user-owned row must have a clear authorization path. Persist immutable XP and completion history; do not trust UI counters.

## Core entities (P0)

| Table | Essential fields | Notes |
|---|---|---|
| `users` | id, handle, display_name, email_verified_at, timezone, created_at | Email/auth details may be delegated to identity provider |
| `sessions` | id, user_id, device_label, expires_at, revoked_at | Or provider-owned session store |
| `user_settings` | user_id, locale, motion, ai_opt_in, widget_preview_mode | Defaults are private |
| `categories` | id, owner_id nullable, name, color_token | Nullable owner for built-in categories |
| `tasks` | id, owner_id, title, description, category_id, due_at, due_local_date, timezone, status, visibility, estimated_minutes, difficulty, accepted_xp, xp_rule_version, version, created_at, updated_at | Enforce ownership and bounded fields |
| `recurrence_rules` | id, owner_id, task_template_id, rrule_subset, timezone, active | Model accepted limited rule shape |
| `task_occurrences` | id, rule_id, scheduled_local_date, status, version | Unique `(rule_id, scheduled_local_date)` for daily/weekly V1 |
| `task_completions` | id, task_id, occurrence_id nullable, actor_id, completed_at, reverted_at nullable, command_id | Distinct logical completion, with uniqueness rules |
| `xp_ledger` | id, user_id, source_type, source_id, delta, rule_version, reverses_entry_id nullable, created_at | Append-only changes with unique source references |
| `pets` | id, owner_id, name, species, palette, current_level, total_xp_projection, stage, created_at | Projection derived from ledger |
| `pet_unlocks` | id, pet_id, unlock_key, unlocked_at, trigger_event_id | Unique `(pet_id, unlock_key)` |
| `pet_equipment` | pet_id, slot, cosmetic_id | Unique per slot |
| `user_achievements` | id, user_id, achievement_key, earned_at, source_event_id | Unique `(user_id, achievement_key)` |
| `outbox_events` | id, type, aggregate_id, payload_json, created_at, processed_at | Reliable async dispatch |
| `idempotency_records` | user_id, route_scope, request_key, request_hash, response_json, expires_at | Replay protection for commands |

### Phase 1 additions (P1)

`goals`, `goal_milestones`, `reflections`, `focus_sessions`, `notification_preferences`, `notification_jobs`, `device_tokens`, `ai_suggestion_audits` (minimal metadata), `user_exports`.

### Social phase additions (P2)

`friend_requests`, `friendships`, `blocks`, `posts`, `post_audiences`, `reactions`, `challenges`, `challenge_members`, `shared_tasks`, `contributions`, `moderation_reports`.

## Core invariant list

1. A personal task has exactly one owner.
2. A task is private unless the owner explicitly changes visibility.
3. An API request can mutate a task only if its actor is authorized.
4. A one-off task can have at most one active eligible XP-earning completion cycle under V1 policy.
5. A recurrence occurrence can earn XP at most once unless explicit audited policy allows otherwise.
6. One completion event creates at most one positive XP ledger award for a given user.
7. Every XP correction references an existing eligible award and is idempotent.
8. Pet level/total XP is a projection of ledger, not the source of truth.
9. Friend acceptance does not alter existing resource visibility.
10. Published posts are separate approved snapshots, not automatic views into source tasks.
11. Outbox jobs may run more than once; handlers must be idempotent.
12. No user-supplied value directly sets `total_xp_projection` or pet stage.

## Illustrative DDL fragment (adapt to chosen ORM)

```sql
CREATE TABLE tasks (
  id UUID PRIMARY KEY,
  owner_id UUID NOT NULL REFERENCES users(id),
  title VARCHAR(160) NOT NULL CHECK (length(trim(title)) > 0),
  description TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'open',
  visibility VARCHAR(20) NOT NULL DEFAULT 'private',
  estimated_minutes INT CHECK (estimated_minutes BETWEEN 5 AND 1440),
  difficulty VARCHAR(10),
  accepted_xp INT NOT NULL DEFAULT 18 CHECK (accepted_xp BETWEEN 0 AND 80),
  xp_rule_version VARCHAR(24) NOT NULL DEFAULT 'xp-v1',
  version INT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (status IN ('open','completed','archived','cancelled')),
  CHECK (visibility IN ('private','friends','public','shared'))
);

CREATE INDEX idx_tasks_owner_status_due
  ON tasks(owner_id, status, updated_at DESC);

CREATE TABLE xp_ledger (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  source_type VARCHAR(32) NOT NULL,
  source_id UUID NOT NULL,
  delta INT NOT NULL,
  rule_version VARCHAR(24) NOT NULL,
  reverses_entry_id UUID REFERENCES xp_ledger(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, source_type, source_id)
);

CREATE UNIQUE INDEX uq_xp_single_reversal
  ON xp_ledger(reverses_entry_id)
  WHERE reverses_entry_id IS NOT NULL;
```

**Schema notes:** This excerpt intentionally omits FKs to categories, due dates, recurrence and additional constraints for readability. For reversals, use a unique **correction event ID as `source_id`** so the unique source constraint is not in conflict with the original award. Prevent cycles and duplicate reversal attempts in domain code and DB constraints where feasible. One-off task recompletion policy should be modeled explicitly rather than relying on the `status` field alone.

## Illustrative transaction pseudocode

```text
BEGIN
  read idempotency record, if exact-match return its stored result
  SELECT task FOR UPDATE
  assert actor is permitted and task/occurrence is eligible
  INSERT completion with unique logical source reference
  INSERT xp_ledger award with unique source reference
  UPDATE task status/version and pet derived projection
  INSERT outbox event (task.completed)
  INSERT idempotency response record
COMMIT
```

If a uniqueness conflict occurs due to a concurrent request, fetch canonical completion and return a consistent response. Keep isolation/concurrency tests around this transaction.

## Index and query planning

- `tasks(owner_id, status, due_at)` for lists; partial indexes can help active tasks.
- `task_occurrences(rule_id, scheduled_local_date)` unique.
- `xp_ledger(user_id, created_at DESC)` for history.
- `posts(author_id, created_at DESC)` and per-audience auth-aware feed queries later.
- `friendships(user_low_id, user_high_id)` canonical pair unique; friend request IDs distinct.
- Cursor pagination for activity feeds; offset pagination acceptable for tiny local lists initially.

## Privacy and deletion

- Account deletion needs a documented cascade/anonymization policy for tasks, ledger, posts and shared challenge activity.
- Deleting a private task shouldn't accidentally leave its full contents in outbox payloads or audit logs.
- Do not store raw task text in general analytics.
- Public post snapshots may require explicit user action to remove; clarify semantics before release.

## Migration strategy

Version all migrations. Use additive changes when possible, backfill in batches, then enforce stricter constraints. Write tests using a real PostgreSQL instance, not only mocks. Seed only synthetic demo accounts/data in public environments.
