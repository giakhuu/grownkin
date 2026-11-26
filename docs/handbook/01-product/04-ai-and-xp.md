# 04 — AI task assistant and fair XP estimation


## Principle: AI advises; deterministic code awards

A language model cannot reliably determine the 'real' value of a task, and identical inputs may produce different outputs. Therefore AI should **propose a structured estimate and explanation**. A server-owned rule engine validates inputs, calculates XP, stores a rule version, and awards XP on eligible completion.

## V1 scoring proposal (illustrative)

Inputs:
- `estimatedMinutes`: user-confirmed, bounded to 5–240 for the initial per-task reward calculation.
- `difficulty`: `easy`, `medium`, `hard` (user-confirmed).
- `category`: used for pet affinity, not base XP multiplier.

Formula:

```ts
const difficultyBonus = { easy: 0, medium: 10, hard: 20 } as const;

function calculateProposedXp(minutes: number, difficulty: keyof typeof difficultyBonus) {
  const boundedMinutes = Math.min(240, Math.max(5, minutes));
  const effortPoints = Math.min(50, Math.ceil(boundedMinutes / 15) * 8);
  return Math.min(80, 10 + effortPoints + difficultyBonus[difficulty]);
}
```

Examples:

| Task estimate | Difficulty | Proposed XP |
|---|---|---:|
| 15 min | Easy | 18 |
| 30 min | Medium | 36 |
| 90 min | Hard | 78 |
| 180 min | Hard | 80 (cap) |

**Important:** This formula is a starting hypothesis, not a scientifically valid productivity measure. Tune with user testing and record `xpRuleVersion`. Long tasks should be broken into meaningful subtasks; don't reward inflated estimates.

## AI input and output

Example request (user explicitly clicks “Suggest”):

```json
{
  "taskTitle": "Build secure authentication for my project",
  "optionalDescription": "JWT access tokens, refresh sessions, tests",
  "selectedCategory": "Craft",
  "locale": "en",
  "userProvidedEstimateMinutes": null
}
```

Expected structured suggestion:

```json
{
  "category": "Craft",
  "estimatedMinutes": 180,
  "difficulty": "hard",
  "confidence": "medium",
  "reason": "Several backend steps including storage, rotation, and tests",
  "subtasks": [
    "Define session and token model",
    "Implement login and rotation",
    "Protect API routes",
    "Add integration tests"
  ],
  "warnings": ["Estimate depends on existing authentication infrastructure"]
}
```

**Never accept model-produced XP as authority.** Validate the response against a strict schema, whitelist categories, clamp estimated minutes, limit subtasks, strip dangerous markup and show results as suggestions only. Server recomputes XP from validated choices.

## AI features in priority order

### A. Estimate and categorize [P1]

Suggest effort, complexity and category with a short reason. User can edit every field before saving.

### B. Break down big goals [P1]

Generate 3–8 actionable subtasks with sensible time estimates. Require confirmation before creating any task; do not auto-schedule conflicts.

### C. Weekly reflection [P2]

Summarize recorded task categories and chosen milestones. Use factual, nonjudgmental language such as “You completed four coding tasks” rather than “You are more disciplined.” User opts in to which records AI sees.

### D. Planning assistance [P2]

Offer scheduling suggestions using selected tasks and availability. Do not silently read a calendar or auto-modify reminders.

## Non-AI fallback

When AI is off, overloaded, unaffordable or fails:
- User enters minutes and difficulty, or accepts defaults.
- Transparent deterministic XP is still computed.
- User can create/edit tasks, complete them and evolve the pet normally.
- Error message: “AI suggestions are unavailable. You can continue manually.”

## Privacy and data flow

1. Explicit user action triggers AI processing.
2. Explain what text will be sent and to which category of provider (third-party or self-hosted).
3. Prefer sending only the necessary selected task fields; never send entire private task history by default.
4. Do not include friends' names, private posts, access tokens or private attachments.
5. Disable provider training/retention where supported by contract and configuration; do not promise zero retention unless verified.
6. Apply timeouts, token budgets, usage quotas and safe error handling.
7. Log request IDs, latency and outcome, not raw task contents.
8. Allow users to disable AI and delete AI-generated suggestions/history where stored.

## Prompt-injection boundary

Task text, uploaded documents and user-provided descriptions are **untrusted data**. The model may propose structured content, but cannot run arbitrary tools, call internal APIs, read other users' data, modify access controls, grant XP, post socially or schedule tasks without explicit server-authorized user commands.

## Fairness and abuse considerations

- Slight wording differences should not cause wildly different XP.
- Display user-facing explanations and allow adjustments within sane bounds.
- Use the *accepted* estimate/rule version at task creation for normal completion; do not constantly re-score historical tasks.
- Protect against farming through idempotence, once-per-occurrence rules, moderation of extreme patterns if needed, and no cash value or public ranking for XP.
- Avoid treating task difficulty as an objective measure of human effort: disability, experience and context differ.

## AI evaluation plan

Create a small, consented dataset of anonymized example tasks, including simple, ambiguous and sensitive entries. Measure: schema validity, category accuracy, estimate consistency, hallucinated subtasks, user acceptance, median/p95 latency, cost per successful suggestion, and sensitive-text leakage. Include regression tests for prompt injection and giant inputs.

## Acceptance tests

- Invalid model JSON never reaches domain state.
- AI refuses to auto-complete tasks or award points; server rejects attempted direct writes.
- With AI disabled, a new user can still complete the full solo task journey.
- Two equivalent suggestions with the same accepted numerical inputs produce identical XP under the same rule version.
- Every AI-assisted task shows that estimates are approximate and editable.
