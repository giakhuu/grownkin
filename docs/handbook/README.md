# Growkin — Product & Engineering Blueprint

> **Working title:** Growkin (name, logo, domain and trademark availability are **not verified**)  
> **Tagline:** Grow your life. Grow your companion.  
> **Document status:** Draft v0.1 · 2026-11-21  
> **Primary platforms:** Responsive web; native Android mobile; Android home-screen widgets (later). iOS is undecided.  
> **Suggested starting audience:** Students and early-career developers, expandable to anyone who wants gentle task planning

## The one-paragraph pitch

Growkin is a personal productivity and growth journal where completing meaningful real-world tasks earns experience points (XP) and helps a customizable virtual pet evolve. Users organize tasks, goals and habits, reflect on progress, and optionally ask AI to estimate effort and suggest task breakdowns. Once the single-player experience is genuinely useful, friends can visit pets, share selectively chosen achievements, and cooperate on challenges. Web and mobile clients share a secure backend; Android widgets make today's tasks and pet status visible at a glance. **Private by default; useful without friends; rewarding without guilt.**

## The product in one minute

1. Create a task: “Finish the authentication API.”
2. Select a category and an estimate, or request optional AI suggestions.
3. Accept a transparent XP estimate before saving.
4. Complete the task; the server grants XP exactly once.
5. The pet celebrates and progresses; the Growth Journal records the achievement.
6. Optionally share a *separate, reviewed* celebration card with friends.
7. Return tomorrow for useful planning, not just for rewards.

## Important differentiation

- **Utility first:** credible task management and progress history work with no social graph or AI subscription.
- **Growth with evidence:** pet evolution reflects categories and user-chosen milestones; XP is playful, not a valid measure of human worth.
- **Small-circle social:** Locket-like friend intimacy rather than a global engagement feed.
- **Calm design:** no pet injury, public shame, punitive streak loss, or pay-to-win.
- **Engineering substance:** deterministic XP ledger, idempotent completion, permissions, offline synchronization, queues, observability and native widgets.

## Documentation map

Read in this order if you are new to the project.

### Foundations
- [01 — Product vision & positioning](00-foundation/01-product-vision.md)
- [02 — Personas, jobs-to-be-done & user research](00-foundation/02-personas-and-research.md)
- [03 — Principles, hypotheses & metrics](00-foundation/03-principles-and-metrics.md)

### Product specification
- [01 — Full functional requirements](01-product/01-functional-requirements.md)
- [02 — Tasks, habits, goals & focus sessions](01-product/02-tasks-goals-habits.md)
- [03 — Pet evolution, economy & achievements](01-product/03-pet-progression.md)
- [04 — AI assistant & XP scoring](01-product/04-ai-and-xp.md)
- [05 — Friends, posts & collaboration](01-product/05-social-and-collaboration.md)
- [06 — Growth Journal & analytics](01-product/06-growth-journal.md)
- [07 — Information architecture, screens & UX flows](01-product/07-ux-and-screens.md)
- [08 — Mobile, Android widgets & notifications](01-product/08-mobile-and-widgets.md)

### Engineering specification
- [01 — Architecture & stack](02-engineering/01-architecture.md)
- [02 — Database schema & invariants](02-engineering/02-data-model.md)
- [03 — HTTP API contracts](02-engineering/03-api-design.md)
- [04 — Offline sync, realtime & background jobs](02-engineering/04-sync-and-events.md)
- [05 — Cybersecurity, privacy & trust](02-engineering/05-security-and-privacy.md)
- [06 — Quality, deployment & observability](02-engineering/06-quality-and-devops.md)

### Execution
- [01 — MVP and phased roadmap](03-execution/01-roadmap.md)
- [02 — Prioritized implementation backlog](03-execution/02-backlog.md)
- [03 — Organic growth & launch experiments](03-execution/03-growth-plan.md)
- [04 — Risks, unanswered questions & validation](03-execution/04-risks-and-questions.md)
- [05 — Architecture decisions & glossary](03-execution/05-decisions-glossary.md)

## The smallest useful release (MVP)

**Must have:** account + secure sessions; create/edit/complete personal tasks; due dates; recurring tasks (basic); category tagging; deterministic XP; one pet with a few visual states; basic growth history; responsive web; server-side tests; privacy controls; deletion/export basics.  
**Can be next:** optional AI suggestions; richer evolution; native mobile app; offline completion; Android widgets.  
**Later if validated:** friends, posts, pet visits, collaboration, public sharing, advanced AI coaching.

> **Scope rule:** The social network is an extension of an already useful solo tool. Avoid a social-feed-first launch.

## Accepted repository layout and implementation stack

The user accepted Java/Spring Boot backend and native Kotlin/Jetpack Compose Android on 2026-11-26. See [the current architecture](../architecture.md). This maintained handbook applies that decision; the original draft is archived unchanged under `../reference/`.

```text
grownkin/
  grownkin-web/        # Next.js + React + TypeScript
  grownkin-backend/    # Java + Spring Boot modular monolith
  android-grownkin/    # Native Kotlin + Jetpack Compose
  docs/
  .firstmate-desktop/  # Local runtime only, excluded from Git
  .github/workflows/
```

OpenAPI will describe HTTP contracts across Java, TypeScript and Kotlin. Shared contract generation and infrastructure will be added when real consumers require them. There is no shared TypeScript backend domain package.

## What is decided versus exploratory?

| Topic | Initial decision | Can change after research? |
|---|---|---|
| User value | Personal tasks + visible growth | Not without rethinking the product |
| Audience | Students / early-career builders to start | Yes |
| Solo usability | Mandatory | No |
| Pet | Friendly virtual companion | Art style and species: yes |
| XP | Server-awarded, transparent, idempotent | Formula: yes, with versioning |
| AI | Optional assistant; never final authority over XP | Provider/model: yes |
| Sharing | Private by default, deliberate audience choice | Exact social surfaces: yes |
| Backend | Java/Spring Boot modular monolith | Yes, if evidence demands |
| Database | PostgreSQL | Possible, but not urgent |
| Mobile | Native Kotlin + Jetpack Compose; future Jetpack Glance widgets | Accepted by user; revisit only with an explicit decision |

## Definition of success

- An individual user can plan and complete real tasks without a friend, pet purchase, or paid AI.
- A returning user can answer: “What did I meaningfully accomplish this week?”
- XP cannot be gained twice for the same completion, even with retries and concurrent requests.
- A private task is never disclosed through feeds, widgets, notifications, AI calls or public API responses.
- A new engineer can use this documentation to implement and test a thin end-to-end version.

## Conventions

- **MVP / P0** = required to release the first solo product. **P1** = next phase. **P2** = later experiment.
- Examples of user data, analytics and XP amounts are **illustrative**, not validated research or production metrics.
- When uncertain, choose the simplest secure, testable implementation and record the decision.
- References to commercial products are conceptual inspiration, not a claim of affiliation.

**Local use:** This folder is plain Markdown; it works offline in VS Code, Obsidian, Typora or a Git repository. Start with this README.
