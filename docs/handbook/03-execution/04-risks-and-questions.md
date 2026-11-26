# 04 — Risks, constraints & open questions


## Risk register

| Risk | Likelihood | Impact | Mitigation / experiment |
|---|---|---|---|
| Users see Growkin as novelty, not a useful task app | High | High | Build task quality first; weekly usability tests |
| AI task estimates appear arbitrary/unfair | High | Medium | Transparent server formula + user-confirmed inputs |
| XP farming displaces meaningful work | Medium | Medium | No public ranking or cash-value rewards; idempotence and caps |
| Pet artwork is time-consuming | High | Medium | Start with one species, optimized original/licensed GLB/glTF and three authored animation clips |
| Social network fails to attract activity | High | Medium | Delay social until solo engagement; small friend circles |
| Private task accidentally leaks through post/widget/feed | Medium | Very high | Private defaults, audience preview, negative auth tests |
| Offline sync duplicates rewards | Medium | High | Stable command IDs, DB constraints, transactional ledger |
| App becomes overwhelming with features | High | High | Phased roadmap, explicit P0/P1/P2 boundaries |
| Android widgets behave inconsistently across devices | Medium | Medium | Native QA, safe fallback, no continuous updates |
| Notification fatigue makes users uninstall | Medium | Medium | Granular opt-in and quiet hours |
| AI inference cost grows before revenue | Medium | Medium | Rate quotas, cache suitable requests, manual fallback |
| User-generated content leads to harassment/spam | Medium | High | Limited social launch, block/report/moderation |
| Personal data retention/erasure is poorly implemented | Medium | High | Data inventory, export/deletion tests, retention policy |
| Choosing too many tools slows delivery | High | Medium | Modular monolith, minimal dependencies, postpone complex services |
| App's name/brand conflicts with an existing mark | Unknown | Medium | Verify naming/domain/trademark before public launch |

Likelihood is a planning guess, not an empirical forecast.

## Product questions to answer with users

1. Is the pet the primary reason to return, or a pleasant extra after task management?
2. Should XP be auto-estimated, user-edited, fixed per task, or customizable?
3. How much of growth should be explained through numbers versus narrative milestones?
4. Which life categories feel natural to the initial audience?
5. Do users prefer one pet forever, pet species choice, or multiple pets?
6. Do recurring habits belong in Today with normal tasks or in a separate view?
7. Would friends rather see pets, achievements, task titles, or only curated posts?
8. What makes an Android widget genuinely useful rather than decorative?
9. Should the MVP require an account, or can local guest mode precede sign-up?
10. How should users distinguish self-reported completion from verified outcomes?

## Engineering decisions still open

- Spring persistence: JPA/Hibernate vs JDBC; choose with the first PostgreSQL feature.
- Managed identity provider vs maintained auth library.
- Android local persistence and sync queue implementation (for example Room/WorkManager; decide when needed).
- Web pet rendering is settled as Three.js with GLB/glTF assets. Asset authoring/licensing and performance validation remain; native Android 3D renderer is undecided.
- File/media service and cleanup jobs.
- AI model/provider selection and prompt-data retention configuration.
- Email/push provider and budget.
- Whether a self-hosted stack or managed platform is appropriate for the initial pilot.

Make decisions with a short **Architecture Decision Record (ADR)**: context, options, trade-offs, decision, consequences and review trigger.

## Privacy-sensitive scenarios

- A student writes a personal task and accidentally taps “share.” Preview and explicit confirmation are essential.
- A user opens the widget on a shared family device. Task titles may be visible; use a safe mode.
- Users post an achievement linked to a private task. Post must be a sanitized standalone snapshot.
- User opts into AI for a task with sensitive details. Explain what will leave the system and let them edit/redact it.
- Someone blocks a friend, but the friend has cached images. Authorization can revoke future access, not erase copies already seen.

## What would cause a pivot?

- Persistent users value the checklist but dislike pet gamification → make pet optional or remove it.
- Pet novelty attracts users but tasks feel cumbersome → simplify task capture and planning.
- Students find tasks too generic → focus on study sessions, exams and project milestones.
- Close-friends sharing creates anxiety → keep private journals and shareable exports only.
- Native widgets are rarely used → postpone advanced widget work and prioritize mobile reliability.

## Constraints to keep visible

- Solo developer time and art/animation production.
- Cloud and AI inference budget.
- Device and OS compatibility.
- Operational obligations for user data/security.
- Internationalization, time zones and accessibility.
- Commercial use rights for images, fonts, music and third-party APIs.

## Decision checklist before building a feature

1. Which concrete user problem does it solve?
2. Can one person use it without friends?
3. What data does it collect or expose?
4. How can it fail under retries, concurrency or offline use?
5. What metric or observation would tell us to keep/remove it?
6. What is the smallest testable vertical slice?
