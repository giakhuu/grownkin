# 03 — Principles, hypotheses & metrics


## Non-negotiable product principles

1. **Useful alone.** Every task, pet, and history flow works without a friend list.
2. **Private by default.** Private tasks must not accidentally surface in feeds, push previews, widgets or AI providers.
3. **Celebrate, never shame.** No pet death, starving mechanics, irreversible streak loss or guilt notifications.
4. **Transparent rewards.** XP derives from explicit rules. AI is advisory, not a source of hidden economic policy.
5. **Trust user autonomy.** Users can manually plan, edit estimates, disable AI and turn off social features.
6. **Small, reliable actions.** A task manager must remain quick and robust when connectivity fails.
7. **No dark patterns.** No unwanted contact imports, forced invites or misleading urgency.
8. **Accessible by design.** Keyboard support, screen-reader labels, motion settings and contrast.
9. **Data is portable.** Give users reasonable export and deletion options.
10. **Engineer for evidence.** Instrument what matters and make performance/security claims only with measurement.

## North-star metric

**Weekly Meaningful Completions (WMC):** count of users who complete at least one deliberately created task or goal milestone during a week **and** return on another day in the same week. This is an initial operational definition and should be validated against interviews, not treated as a universal truth.

Why not total XP? XP can be farmed and changes when scoring rules change. Why not time-on-app? The app should send people back to their lives.

## Supporting metrics

| Category | Metric | Operational definition |
|---|---|---|
| Activation | First meaningful completion | User creates and completes a non-demo task within 24 hours of signup |
| Habit | Week-1 retention | User completes a task in the 7–13 days after signup |
| Task value | Completion rate | Completed tasks / tasks due in a window; exclude archived/cancelled |
| Growth insight | Journal engagement | Weekly active users opening a recap and marking it helpful |
| Pet enjoyment | Pet interaction | Optional pet visits/evolution views, not a success target by itself |
| AI utility | Suggestion acceptance | Accepted AI proposals / shown proposals, segmented by type |
| Social value | Meaningful friend exchange | Reactions/visits or shared challenge activity between consenting friends |
| Reliability | Duplicate XP incidents | Should be zero after idempotence checks |
| Reliability | Sync conflict rate | Conflict prompts per 1,000 eligible edits |
| Trust | Unauthorized disclosure | Target zero; treat any occurrence as a security incident |
| Performance | Task completion latency | p50/p95 time from click to confirmed server response |

## Example analytics events (avoid task-text payloads)

```text
account_created {platform}
task_created {category, has_due_date, source}
task_completed {category, xp_awarded, source}
task_reopened {reason_code}
ai_suggestion_viewed {type, model_version}
ai_suggestion_accepted {type}
pet_evolution_unlocked {stage}
journal_viewed {period}
friend_request_accepted {}
post_shared {audience}
widget_action_invoked {action}
sync_conflict_detected {entity_type}
```

**Never send task titles, descriptions, raw screenshots, notes, email addresses, or friend identifiers to general analytics.** Use pseudonymous IDs if necessary and define short retention periods.

## Guardrail metrics

- Number of users who disable notifications shortly after onboarding.
- Users reporting guilt, pressure or comparison anxiety.
- Unintended public-sharing attempts and canceled shares.
- Per-user AI cost and failed/slow requests.
- Account deletion/export request completion.
- Accessibility and low-end Android performance regressions.

## Example experiment plan

**Hypothesis:** a meaningful weekly recap helps users recognize progress and return voluntarily.  
**Primary outcome:** weekly meaningful completions, not click-through on the recap.  
**Comparison:** simple completion list vs pet-themed narrative recap.  
**Guardrails:** task completion latency, notification opt-outs, self-reported pressure.  
**Decision:** ship the added complexity only if usefulness improves without harming trust.

## Data ethics

Do not infer or label users as lazy, productive, mentally healthy, or professionally successful based on task completion. When aggregating, present activity as **recorded activity within Growkin**, not a complete measure of a person's life. Make reports opt-in or easily hidden, and avoid public comparison by default.
