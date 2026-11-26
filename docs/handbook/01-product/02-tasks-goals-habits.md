# 02 — Tasks, habits, goals & focus sessions


## Core mental model

- **Task:** one action with a completion state; may have due date, category and estimate.
- **Recurring task:** rule that generates individual dated task occurrences.
- **Habit:** a recurring behavior tracked gently over time; technically modeled as recurrence + reports at first.
- **Goal:** a desired outcome linked to tasks and milestones (P1).
- **Focus session:** a timed work session associated with a task or independent activity (P1).
- **Completion:** an immutable fact that a particular occurrence was marked done, with possible later correction.

## Task fields

| Field | Required? | Notes |
|---|---|---|
| `id` | Yes | UUID, opaque to clients |
| `ownerId` | Yes | Immutable user owner for personal task |
| `title` | Yes | Trim whitespace, sensible length limit (e.g., 1–160 chars) |
| `description` | No | Plain text or sanitized rich text; never trust as HTML |
| `categoryId` | Yes | Default `General`; user-defined categories later |
| `priority` | No | low / normal / high; default normal |
| `estimatedMinutes` | No | User/AI editable; not a guarantee |
| `difficulty` | No | easy / medium / hard or 1–3 |
| `dueAt` | No | Absolute timestamp when an exact deadline is intended |
| `dueLocalDate` | No | Date-only deadline when no clock time matters |
| `timezone` | Yes for recurrence | IANA time zone, e.g. `Asia/Ho_Chi_Minh` |
| `visibility` | Yes | Default `private`; sharing is explicit |
| `status` | Yes | open / completed / archived / cancelled |
| `version` | Yes | Increment on updates to detect conflicts |
| `source` | Yes | manual / template / AI_approved / shared |
| `createdAt`, `updatedAt` | Yes | UTC instants |

### Example task

```json
{
  "title": "Implement login endpoint",
  "categoryId": "coding",
  "estimatedMinutes": 90,
  "difficulty": "hard",
  "dueLocalDate": "2026-11-23",
  "timezone": "Asia/Ho_Chi_Minh",
  "visibility": "private",
  "source": "manual"
}
```

## Main task flows

### Capture

Tap `+`, enter title, optionally set due date/category, and save. The fastest path should require only a title. AI analysis must not block creation.

### Plan

In Today view: upcoming, overdue (non-shaming), optional recommendations and user-selected top priorities. User can postpone without losing pet health or XP already earned.

### Complete

1. Client submits completion command with unique idempotency key and known task version.
2. Server checks user/role access, task state and completion eligibility.
3. In one DB transaction, server records completion and its one associated XP award.
4. Server returns canonical state, XP amount, and any level/pet changes.
5. Client animates **after confirmation**; offline UI says “pending sync” instead.

### Reopen and undo

A mistaken completion can be undone. Preferred design: append a negative **XP adjustment ledger entry** referencing the original award; do not delete history. Repeated undo is idempotent. Re-completing after a genuine reopen can earn XP only under carefully defined limits (e.g. not twice for a one-off task in the same logical completion cycle). Tests must cover completion→undo→recomplete spam.

## Recurrence

- Allow daily, selected weekdays and weekly recurrence in P0.
- Persist a recurrence rule and create discrete occurrences, each unique by `(rule_id, local_date_or_slot)`.
- Handle time zones explicitly; choose documented behavior for daylight-saving time transitions.
- Generate occurrences within a limited future window instead of indefinitely.
- Editing the rule affects future occurrences by default; historical completions remain stable.
- Skipping an occurrence is not a punishment and does not damage the pet.

## Goals and milestones (P1)

Example:

```text
Goal: Ship my first full-stack project
  Milestone 1: Sketch screens
    - Draft home screen
    - Define task entity
  Milestone 2: Build MVP backend
    - Auth API
    - Task CRUD
    - Completion + XP ledger
  Milestone 3: Deploy and invite testers
```

Represent goal progress as a rollup of milestone states, not as XP alone. Allow the user to mark milestones completed and write a short reflection.

## Focus sessions (P1)

- Modes: 15/25/50 minutes or custom duration.
- Start/pause/end; show pet on a small ambient adventure.
- Use monotonic timers while running and timestamps for recovery after the app backgrounds.
- Log actual elapsed time with clear labeling; do not claim it proves attention.
- Offer optional tiny XP for completed sessions, protected by a daily cap; don't stack unlimited task and timer rewards.
- Support a silent mode, a reduced-motion mode and pause/resume without penalties.

## Edge cases to design early

- Task completed simultaneously on web and Android.
- Repeated taps, flaky connectivity, retried network requests.
- Task edited on phone while web version is older.
- Changing time zone after recurring tasks exist.
- Task deleted after being posted in a public achievement.
- Parent goal completed while child tasks remain open.
- Shared task assignment changes during completion.
- AI estimated 120 minutes but user finished in 15 — reward should not fluctuate arbitrarily afterward.

## UX acceptance examples

- **Given** a user with zero tasks, **when** they open Today, **then** they see a warm empty state and a one-action create flow.
- **Given** a saved private task, **when** the user gains a friend, **then** the task remains invisible to that friend.
- **Given** two concurrent completion requests, **when** both reach the server, **then** exactly one eligible XP award exists.
- **Given** an offline completion, **when** sync fails, **then** the app shows a retryable pending state and does not pretend server confirmation occurred.
