# 01 — MVP and phased development roadmap


## Reality check

This is a broad product. One solo engineer can make a strong MVP, but **not** a polished multi-platform social RPG, production-grade AI coach, and advanced offline system all at once. Treat phases as gates based on user evidence. The rough durations below are planning examples, **not promises or required deadlines**.

## Phase 0 — Discovery and foundation (illustrative 1–2 weeks)

**Purpose:** validate solo use and prepare architecture.

Deliverables:
- Interview 10–15 students/early-career users using real past behavior questions.
- Clickable prototype of Today, Task form, Pet and Growth.
- One original or suitably licensed 3D pet art direction, optimized GLB/glTF asset and idle/celebrate/rest clips for Three.js web rendering.
- Monorepo, lint/typecheck, local Postgres/Redis and CI skeleton.
- Initial DB schema, auth approach, threat model and naming review.

**Gate:** at least some participants want to use the task + pet experience without social features; revise or stop if response is consistently weak.

## Phase 1 — Solo web MVP (illustrative 4–6 weeks)

**Purpose:** create a genuinely usable task manager with a satisfying reward loop.

Ship:
1. Secure account and settings.
2. Task create/edit/complete/reopen/archive; due dates/categories and simple recurrence.
3. Server-authoritative XP estimate and append-only ledger.
4. One named 3D web pet rendered with Three.js, level calculation, idle/celebrate/rest clips and first unlock; lazy loading, static fallback and reduced motion.
5. Today view, All Tasks, Pet and Growth Journal.
6. Responsive web and accessible states.
7. Privacy defaults, export/delete baseline.
8. Integration tests for duplicate awards and unauthorized reads.
9. Deploy staging and a limited production pilot with monitoring.

**Gate:** users complete genuine tasks repeatedly; task save/complete is quick and reliable; private data tests pass. Avoid shipping AI if it delays this.

## Phase 2 — Smarter personal experience (illustrative 2–4 weeks)

**Purpose:** increase value of the single-user product.

Ship selectively:
- Optional AI effort/difficulty suggestions with strict structured outputs.
- Optional goal breakdown and milestones.
- Weekly recap and reflection.
- More pet states and category-themed unlocks.
- Focus sessions and templates (one at a time).

**Gate:** improved repeat usage or perceived usefulness, not simply more animations or more AI calls. Watch AI cost.

## Phase 3 — Mobile + widgets (illustrative 4–8 weeks)

**Purpose:** make Growkin convenient every day.

Ship:
- Kotlin/Jetpack Compose app with secure login, task operations, pet and journal. Select and validate native pet rendering separately; no WebView/Three.js assumption.
- Local caching and clear online/offline status.
- Idempotent offline completion queue and conflict resolution.
- Native Android Today/Pet widgets with privacy-safe snapshots.
- Notifications with granular opt-in and quiet hours.
- Mobile QA on at least one older Android device plus newer test device.

**Gate:** mobile matches web on core integrity, no duplicate XP, widget previews respect settings.

## Phase 4 — Close-friends pilot (after solo retention evidence)

**Purpose:** test whether social interaction adds value without eroding trust.

Ship:
- Invite codes/links, friend request/accept/remove/block.
- Friend-only pet projections.
- Approved achievement snapshot posts and chronological friend feed.
- Share preview and audience settings.
- Report/mute tools and admin review interface.

**Gate:** friend interactions are useful and consented; privacy incidents remain zero; moderation load stays manageable.

## Phase 5 — Collaboration and advanced expansion

Potential additions:
- Shared goal/challenge with attributed contributions.
- User-generated templates and optional public template pages.
- Friend pet widgets with bilateral permissions.
- Rich pet-room customization, more species and optional collectible cosmetics.
- Carefully designed AI planning assistant and integrations.

Avoid launching global discovery and direct messaging until safety and product-market fit justify them.

## Risk-adjusted prioritization

| Feature | User value alone | Engineering depth | Risk/cost | Timing |
|---|---|---|---|---|
| Task CRUD + recurrence | Essential | Medium | Low–medium | Now |
| Correct XP ledger | Core delight | High | Medium | Now |
| One pet + level | Distinctive | Medium | Medium art cost | Now |
| Growth Journal | High | Medium | Low | Now |
| Optional AI suggestions | Medium | High | API cost/privacy | Next |
| Mobile app | High | High | Maintenance | Next |
| Android widgets | High for some users | High | Native complexity | Next |
| Friends/posts | Optional solo value | High | Abuse/privacy | Later |
| Shared challenges | Optional solo value | Very high | Collaboration edge cases | Later |
| Full RPG marketplace | Weak proven need | Very high | Abuse/economy | Avoid |

## Release checklist

- [ ] Empty/loading/error/offline states designed.
- [ ] Auth, privacy, negative authorization tests pass.
- [ ] Completion race/idempotency tests pass.
- [ ] Data export/delete verified with demo account.
- [ ] Database backup restore tested.
- [ ] Operational alerting and on-call contact/path defined.
- [ ] Privacy notice, terms, support/report mechanism appropriate to release audience.
- [ ] Accessibility basics verified.
- [ ] Metrics are descriptive, privacy-safe and consent-aware.
- [ ] Store/app legal and privacy requirements rechecked before public/mobile release.

## What counts as ‘finished’ for a phase?

**Shipped, exercised with real users, measurable and maintainable** — not just present in the Figma file or merged to main. Keep a changelog and known-limits list.
