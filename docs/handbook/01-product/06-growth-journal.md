# 06 — Growth Journal, analytics & personal reflection


## Why this exists

The pet provides emotion; the Growth Journal provides **evidence**. Users should be able to look back after months and see completed tasks, goal milestones, recorded practice and chosen reflections. XP and streaks alone are incomplete summaries.

## Core views

### Today

- Completed/open counts; upcoming priority tasks.
- XP awarded today, clearly labeled as an in-app metric.
- One optional reflection: “What felt meaningful today?”

### Week

- Completed tasks by category, not just the total.
- Active days, recurring-task completion and goal milestone movement.
- Short factual recap with links to source items.
- Optional focus minutes, labeled as timer-recorded time rather than verified attention.

### Month / lifetime

- Trends by category and task type.
- Milestones the user explicitly pinned (first shipped app, finished a book, completed a course).
- Pet evolution and customization timeline.
- Notes and attachment thumbnails only inside authorized private views.

## Example weekly recap

> You recorded 12 completed tasks this week: 5 Craft, 3 Knowledge, 2 Vitality and 2 Balance. You finished the authentication milestone and wrote a reflection about a bug you solved. Mochi reached Level 4. What would you like to focus on next week?

This example avoids judging the person or claiming actual skill increases based solely on task records.

## Data visualization requirements

- Chart underlying data remains accessible as text/table for screen readers.
- Label zeros and missing periods correctly; no fake continuity.
- Allow users to exclude private/sensitive categories from recaps or AI summaries.
- Historical counts use recorded completion timestamp/time-zone rules; show corrections transparently.
- Avoid misleading comparisons between people, especially when scoring rules change.

## Reflection model

Optional reflection on a day, task or milestone:
- free-form text;
- optional mood chosen by user (never inferred from behavior);
- tags;
- visibility always private unless published as a separate post;
- export and delete support.

## Suggested derived analytics

```text
Tasks completed per day = count of confirmed eligible completions
Active day = local calendar day with >=1 confirmed completed task
Category share = completed items in category / total completed items
Goal progress = completed required milestones / total required milestones
XP per week = sum of XP ledger deltas in local-week window
Focus minutes = sum of recorded completed focus sessions
```

Treat archived/cancelled tasks separately. For recurring tasks, count occurrences, not rules. When completion is undone, reflect the correction in charts with an understandable explanation.

## Data correctness

- Base charts on canonical completed-task and ledger events, not mutable client counters.
- Materialized weekly aggregates are caches that can be rebuilt from source events.
- Date grouping uses the user's **selected reporting time zone**; changing it may change past day boundaries. Explain this if relevant.
- Avoid storing long-term unnecessary raw analytics event payloads; retain aggregate signals where feasible.

## Personal growth is not a score

A user can have a low-task day for good reasons. Do not treat zero recorded tasks as failure or infer mental/physical health, motivation or intelligence. Celebrate rest when chosen, and let users intentionally hide metrics if they become stressful.

## Export

Provide machine-readable JSON or CSV for tasks, completions, XP ledger, goals and journal entries, plus a human-readable summary if desired. Photos/files may require a separate bundle. Keep export accessible without a paid plan.
