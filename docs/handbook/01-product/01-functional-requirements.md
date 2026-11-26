# 01 — Functional requirements


This is the high-level product contract. Detailed behavior lives in the linked feature documents. Requirement priorities: **P0** first solo release, **P1** post-MVP, **P2** optional expansion.

## Accounts and identity

- **FR-001 [P0]** Create account, sign in, sign out; support email/password or a well-integrated identity provider.
- **FR-002 [P0]** Secure password reset (if password login), session revocation and verified email where relevant.
- **FR-003 [P0]** Edit display name, time zone, profile image (optional), accessibility and notification preferences.
- **FR-004 [P0]** Delete account and export core personal data.
- **FR-005 [P1]** Link additional login provider without accidentally creating duplicate identities.

## Tasks, habits and goals

- **FR-010 [P0]** Create/edit/archive personal tasks with title, optional notes, category, due date, estimate and priority.
- **FR-011 [P0]** Complete a task and grant XP once for its distinct eligible completion.
- **FR-012 [P0]** Undo/reopen task with defined XP correction rules.
- **FR-013 [P0]** Today and upcoming task lists with sorting/filtering.
- **FR-014 [P0]** Basic daily/weekly recurrence; each occurrence is independently completable.
- **FR-015 [P1]** Parent goals, subtasks, milestones and progress rollups.
- **FR-016 [P1]** Focus timer with interruption-safe elapsed-time handling.
- **FR-017 [P1]** Quick capture, templates and optional calendar integration.

## AI assistance

- **FR-020 [P1]** Suggest category, estimate, complexity and task breakdown on explicit request.
- **FR-021 [P1]** Show rationale and allow user to edit/reject the suggestion.
- **FR-022 [P1]** Return a safe deterministic fallback if AI is unavailable.
- **FR-023 [P1]** Ask user approval before saving AI-created tasks or altering a plan.
- **FR-024 [P2]** Weekly reflection, adaptive planning and personalized goal suggestions; user controls context.

## Rewards and pet

- **FR-030 [P0]** Calculate XP using versioned server-side rules and store an append-only ledger entry.
- **FR-031 [P0]** Show total XP, current level, progress to next level and celebration after confirmed completion.
- **FR-032 [P0]** Give each user one companion, a name and a small set of expressive states.
- **FR-033 [P1]** Unlock stage changes and category-themed cosmetics based on defined achievements.
- **FR-034 [P1]** Inventory, equip/unequip and pet-room decorations.
- **FR-035 [P0]** Never punish the pet for missed tasks or inactivity.

## Growth Journal

- **FR-040 [P0]** View completed-task history and weekly counts by category.
- **FR-041 [P1]** Personal timeline of selected milestones, weekly recaps and long-term goals.
- **FR-042 [P1]** Export history and user-entered reflections.
- **FR-043 [P2]** Compare time periods and visualize pet-room evolution over time.

## Social

- **FR-050 [P1/P2]** Find people through a consent-based invite code or link and manage friend requests.
- **FR-051 [P1/P2]** View only permitted friend profiles, pet appearances and shared achievements.
- **FR-052 [P1/P2]** Create posts with explicit audience: private, friends or public.
- **FR-053 [P2]** React/comment on permitted posts; block and report abuse.
- **FR-054 [P2]** Invite friends to shared challenges and assign shared tasks.
- **FR-055 [P1]** Existing tasks stay private even after adding friends unless individually shared.

## Mobile and widgets

- **FR-060 [P1]** Native-feeling mobile navigation, notifications, app links and secure credential storage.
- **FR-061 [P1]** Cached task list and offline queued completion, with conflict/error visibility.
- **FR-062 [P1]** Android Today widget displays privacy-safe tasks and allows quick actions.
- **FR-063 [P1]** Android Pet widget displays pet state and opens the relevant in-app screen.
- **FR-064 [P2]** Friend-themed widget with explicit consent and cached safe display content.

## Cross-cutting nonfunctional requirements

- **NFR-001** Every server write requiring authorization checks both identity and resource access.
- **NFR-002** Duplicate task-completion requests do not duplicate XP, including retries and races.
- **NFR-003** Core personal task functionality works when AI is disabled or degraded.
- **NFR-004** Private content is not embedded in public pages, caches, telemetry or notifications unexpectedly.
- **NFR-005** Responsive and accessible interface, keyboard navigation and reduced-motion support.
- **NFR-006** Monitoring for error rates, job failures, auth failures and completion latency.
- **NFR-007** Database backups are tested by actual restoration in a nonproduction environment.
- **NFR-008** User-visible state distinguishes optimistic offline changes from server-confirmed changes.
- **NFR-009** Account time zone is explicit; recurrence and day boundaries are not assumed to be UTC.
- **NFR-010** AI input/output handling follows data-minimization, validation and abuse limits.

## Feature dependency map

```mermaid
flowchart LR
  Auth --> Tasks
  Tasks --> XP
  XP --> Pet
  Tasks --> Journal
  Tasks --> AI
  Auth --> Friends
  Friends --> Posts
  Friends --> SharedGoals
  Tasks --> SharedGoals
  Tasks --> MobileSync
  MobileSync --> Widgets
```

## Out of scope for MVP

Public rankings, global discovery, pet trading, user-to-user payments, paid virtual currency, multi-pet breeding, unrestricted messaging with strangers, full computer vision processing, AI that autonomously edits plans, and complex real-time multiplayer worlds. Each expands safety and maintenance burden without proving the single-player product works.
