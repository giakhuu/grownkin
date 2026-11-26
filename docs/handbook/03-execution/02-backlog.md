# 02 — Prioritized engineering backlog & acceptance tests


This backlog is organized for **vertical slices**: each early story should be usable from browser all the way to database, rather than building all frontend first and all backend later.

## Sprint/Slice A — Foundation

### BK-001 [P0] Authenticated user can access private workspace

- Implement chosen auth provider/session layer; `GET /me`.
- Settings: time zone, display name, accessibility preference.
- Guest cannot access private routes; revoked session fails.
- **Done when:** integration tests cover logged-out and cross-account access; tokens remain out of logs.

### BK-002 [P0] Database and CI baseline

- Create `users`, `tasks`, `pets`, `xp_ledger`, `task_completions`, idempotency and outbox schema.
- Add migrations, seed demo data, lint/typecheck/test CI.
- **Done when:** clean checkout can boot locally and integration tests run on real PostgreSQL.

### BK-003 [P0] Design system and app shell

- Responsive navigation; light/dark basics; typography and tokens.
- Shared loading/empty/error patterns and reduced-motion support.
- **Done when:** keyboard and mobile touch flows are usable on task list.

## Slice B — Actual productivity

### BK-010 [P0] Create a task

- Fast title-only path and full edit form.
- Server validates title/estimate/category and ignores client-provided owner.
- Private default.
- **Done when:** task appears in Today/All Tasks with accepted XP preview and persists after refresh.

### BK-011 [P0] Edit task safely

- Version check; `409` conflict with canonical version.
- **Done when:** two stale clients cannot silently overwrite each other's notes.

### BK-012 [P0] Complete/reopen/archive

- Server-owned commands; audit completions/corrections.
- **Done when:** repeated requests, distinct idempotency keys and concurrency yield one eligible award.

### BK-013 [P0] Due date/category/list filters

- Today, Upcoming, Completed; sensible local-date behavior.
- **Done when:** task doesn't accidentally shift a day due to UTC conversion.

### BK-014 [P0] Basic recurring tasks

- Daily/weekly rules and stable occurrence IDs.
- **Done when:** each occurrence can be completed once; repeated generation doesn't duplicate rows.

## Slice C — Meaningful game layer

### BK-020 [P0] Versioned XP calculator

- Implement transparent formula and test examples.
- Persist accepted XP and rule version before completion.
- **Done when:** two requests with same accepted inputs/rule version get same proposed reward.

### BK-021 [P0] XP ledger and pet projection

- Transactional award/correction, level thresholds, one pet per user.
- **Done when:** net ledger sum reconciles with pet total, even after retry/rollback.

### BK-022 [P0] Three.js web pet UI/animation

- One original or suitably licensed optimized GLB/glTF species with authored idle/celebrate/rest clips, loaded and rendered by Three.js.
- Client-only lazy Next.js scene; static image/text fallback, reduced motion, pause when hidden and disposal of owned resources on unmount.
- Native Android renderer stays undecided; widgets use a static projection.
- **Done when:** pet update follows confirmed completion, fallback preserves task/progress usability on load/GPU failure, and the scene does not block task list interaction.

### BK-023 [P0] Growth Journal baseline

- History, category counts and weekly summary.
- **Done when:** undo/corrections appear accurately, not inflated by cached counts.

## Slice D — Security, launch, ops

### BK-030 [P0] Privacy, export and deletion

- Private defaults, settings, basic JSON export and account deletion path.
- **Done when:** another user cannot fetch private task/ledger/history by guessed IDs.

### BK-031 [P0] Production readiness

- Env segregation, TLS, secret management, backups, monitoring, rollback plan.
- **Done when:** one restore drill and deployment smoke test have been completed.

### BK-032 [P0] Pilot analytics

- Non-sensitive activation/completion/error metrics.
- **Done when:** product questions can be answered without collecting task text.

## Slice E — Intelligence (P1)

### BK-040 [P1] AI classification and effort estimate

- Explicit opt-in; structured schema; user approval; provider fallback.
- **Done when:** malformed prompt/model output cannot modify saved tasks or XP.

### BK-041 [P1] Goal breakdown

- Suggest 3–8 subtasks; editable before save.
- **Done when:** no task created without user confirmation.

### BK-042 [P1] Weekly reflection and focus sessions

- Data-driven recap; optional focused sessions.
- **Done when:** report never describes XP as objective competence; timer reward policy resists farming.

## Slice F — Mobile (P1)

### BK-050 [P1] Native Android parity

- Sign in, list/add/edit/complete, pet, Growth Journal.
- **Done when:** same account gives consistent tasks/XP on web and mobile.

### BK-051 [P1] Offline command queue

- Durable local pending commands; idempotent replay; conflict UI.
- **Done when:** lost API response + reconnect still award XP once.

### BK-052 [P1] Android Today widget

- Kotlin/Glance native module; privacy-safe projection.
- **Done when:** user can choose titles hidden, app logout clears snapshot, actions don't double-award XP.

### BK-053 [P1] Notifications

- Time zone, quiet hours, permission management.
- **Done when:** changing/cancelling a task removes obsolete scheduled reminders where technically possible.

## Slice G — Social (P2)

### BK-060 [P2] Friends and blocking

- Invite, accept, remove, block and visibility policy.
- **Done when:** friendship creation never exposes preexisting private tasks.

### BK-061 [P2] Share achievement as reviewed snapshot

- Audience selector, content preview, publish/delete.
- **Done when:** public post never automatically includes private underlying notes.

### BK-062 [P2] Friend feed and pet visit

- Auth-aware feed, reduced pet projections, cache invalidation.
- **Done when:** blocking/unfriending revokes access to friend-only content.

### BK-063 [P2] Shared challenge

- Role-based group membership and attributed completion.
- **Done when:** collaborator cannot grant themselves duplicated group XP.

## Testing checklist by phase

- [ ] Domain unit tests.
- [ ] Task API happy-path + negative auth tests.
- [ ] Completion concurrency and idempotence tests.
- [ ] Recurrent task and time-zone edge-case tests.
- [ ] Basic Playwright web E2E.
- [ ] Mobile offline and native widget tests before mobile release.
- [ ] Friend privacy, block/unfriend tests before social release.
- [ ] Model prompt-injection, malformed JSON and budget tests before AI release.

## Demo data pack

Create synthetic user accounts: “Alex” (coding/student), “Sam” (fitness/language), and “Pat” (friend and collaborator). Prepare tasks with different states, a milestone, a fake XP transaction history and a denied authorization request. **Never ship real user personal details in public demo recordings.**
