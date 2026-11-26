# 02 — Personas, jobs-to-be-done & research


These personas are **hypotheses** designed to guide research; they are not profiles established by user interviews.

## Persona A — Student builder

- **Context:** 20-year-old software engineering student juggling classes, a portfolio app, exam preparation and self-learning.
- **Need:** quick daily planning, seeing that progress continues even when a large project is unfinished.
- **Frustration:** big tasks feel endless; productivity apps are abandoned after a week.
- **Trigger:** “I want to complete my graduation project this semester.”
- **Success:** can split a project into milestones and understand what was achieved each week.

## Persona B — Busy self-improver

- **Context:** early-career worker trying to build fitness, language and reading routines.
- **Need:** one simple place for different categories without rigid streak punishment.
- **Frustration:** existing trackers feel like separate chores.
- **Success:** sees a balanced growth picture; pet makes returning enjoyable.

## Persona C — Close-friend accountability partner

- **Context:** two friends learning a skill together, in different cities.
- **Need:** a lightweight way to encourage one another without sharing full task lists.
- **Frustration:** generic group chats lose updates and leaderboards feel competitive.
- **Success:** optional shared goals, reactions and pet visits with clear audience controls.

## Jobs-to-be-done

1. **When I have many small responsibilities,** help me capture and prioritize them so I can start without friction.
2. **When my progress feels invisible,** remind me what I finished and why it mattered.
3. **When I complete something difficult,** give me a positive moment that doesn't distract from the work.
4. **When I fall behind,** help me restart without punishment or guilt.
5. **When I want a friend to see a win,** let me share only what I explicitly choose.
6. **When I have a big goal,** break it into achievable milestones while preserving my control over the plan.

## Assumptions to validate before writing much code

| Assumption | Cheap test | Failure signal |
|---|---|---|
| Tasks + pet increase willingness to return | Paper prototype; 7-day manual pilot with 10–15 users | Users find pet distracting or irrelevant |
| People want personalized XP | Compare transparent fixed points vs AI suggestions | Users distrust unpredictable rewards |
| Progress history is valuable | Weekly recap prototype | Nobody opens or shares recap |
| Users prefer friend-only sharing | Interviews and consent-based sharing demo | They prefer private use or external messaging |
| Android widgets matter | Ask users to rank features; clickable prototype | Most users never install widget |
| Students are a reachable initial audience | Recruit in one class/club and observe use | No repeat use after initial curiosity |

## Suggested interview guide (20 minutes)

Ask people to describe actual behavior rather than praise an imagined product:

1. Tell me about the last task-management tool you tried. What happened after the first week?
2. Show me (if comfortable) how you plan your next three days.
3. Describe a recent goal that took weeks. How did you know you were improving?
4. When you missed a planned task, how did your current app respond?
5. Have you ever shared a productivity milestone with a friend? Why or why not?
6. What would make a pet fun versus annoying?
7. Would an AI-assigned task score seem fair? What information would it need?
8. What details should never appear on a friend profile or home-screen widget?
9. What do you do when there is no internet?
10. Would you use this for a full week if social features were completely absent?

Avoid asking only “Would you use this?”; it invites polite hypothetical answers.

## Prototype tests

### Test 1 — First task in under a minute

Give a test participant a blank app: “Add one thing you genuinely need to finish tomorrow.” Observe confusion, number of taps and whether AI slows them down. Aim for an intuitive, fast manual path before AI.

### Test 2 — Privacy comprehension

Ask: “Your friend is added. Which of your existing tasks can they see?” The correct answer should be obvious: **none, by default**.

### Test 3 — XP fairness

Show two equivalent tasks with different wording; ask if rewards feel reasonably consistent. Compare with deterministic and fixed-score versions.

### Test 4 — Weekly review

Show a week of real completed tasks and ask, “What did you learn about your progress?” If participants only mention score, the journal needs redesign.

## Research evidence log template

```md
### Interview YYYY-MM-DD · Participant PXX
- Recruitment source:
- Current tools:
- Recent actual workflow:
- Frictions observed:
- Useful exact quotes (consented):
- Surprising behavior:
- Hypothesis supported/refuted:
- Product decision to reconsider:
```

Keep interview notes pseudonymous, minimize private personal information, and obtain consent for quotes.
