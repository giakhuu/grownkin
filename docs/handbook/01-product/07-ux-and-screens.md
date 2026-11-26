# 07 — UX, information architecture & screen specifications


## Product personality

Friendly, focused, cozy, encouraging, uncluttered. Be playful at moments of completion, quiet during planning. Pet animation is secondary to task readability.

## Navigation

### Web (desktop)

Sidebar: **Today · Tasks · Goals (P1) · My Pet · Growth · Friends (later) · Settings**. Main task list in center; compact pet/status pane to the side. On narrow screens collapse sidebar.

### Mobile

Bottom tabs: **Today · Tasks · Pet · Growth · Friends (when enabled)**; prominent quick-add button. Keep deep settings inside Profile. Avoid five tabs until the associated features actually exist.

## Design system starting point

| Token | Direction |
|---|---|
| Color | Warm cream/light neutral backgrounds, muted green/blue accents, optional dark theme |
| Type | Readable modern sans; avoid tiny text in task rows |
| Spacing | 4/8px rhythm, generous touch targets |
| Surfaces | Simple rounded cards; few distracting shadows |
| Motion | 150–300ms interface transitions, brief celebrations; reduced-motion fallback |
| Icons | Consistent outline set; never use icon-only controls without labels |
| Feedback | Explicit loading, saved, offline, pending sync, failure and conflict states |

Pet art: choose original, licensed or commissioned assets; do not copy distinctive characters from other products.

## Primary screens

### 1. Onboarding

**Goal:** create a task quickly. Screens: value statement → sign up → name pet (optional/skip) → choose one real task → save → optional notifications opt-in (later). Avoid asking for contacts, public profile, calendar or AI consent up front.

### 2. Today

Sections: greeting; pet miniature; priority tasks; upcoming deadlines; quick-add; today's completed tasks; summary progress. An empty state says “What is one thing you want to do today?” instead of implying failure.

### 3. All tasks

Search, status filters, category filters, due dates, bulk archive and edit. Keyboard shortcuts on desktop. Limit gamification visuals in dense list views.

### 4. Task details

Title, notes, category, estimate, difficulty, XP preview, due date, recurrence, visibility, subtasks (P1), activity trail. AI action is opt-in with clear review step. Completion requires one tap.

### 5. Pet world

Pet, level/progress, stage, named companion, cosmetic slots and simple room. Small celebratory animation on confirmed reward. Accessible numerical XP/progress remains available independently of animation.

### 6. Growth Journal

Today/week/month tabs, category counts, milestones, chronological activity timeline, reflections and export shortcut. Include textual summaries and explicit reporting timezone.

### 7. Friend activity (later)

Only friend-shared posts; pet visits; invite flow; pending requests; mute/block controls; no endless algorithmic feed. Each post shows its audience and source-free snapshot.

### 8. Shared challenges (later)

Challenge header, accepted participants, roles, milestone list, progress and participant contributions. Permission checks for all mutations.

### 9. Settings

Profile, account/session security, time zone, notifications, AI consent, privacy defaults, data export/deletion, reduced motion, accessibility, widget privacy and support/report abuse.

## UX flows

```mermaid
flowchart TD
  Launch --> Today
  Today --> AddTask[Quick add task]
  AddTask --> OptionalAI{Ask AI?}
  OptionalAI -->|No| Review[Review task & XP]
  OptionalAI -->|Yes| Suggest[AI suggestion]
  Suggest --> Review
  Review --> Save[Save private task]
  Save --> Today
  Today --> Complete[Mark completed]
  Complete --> Confirm[Server confirms XP]
  Confirm --> Celebrate[Brief pet celebration]
  Celebrate --> Share{Share win?}
  Share -->|No| Journal[Private Growth Journal]
  Share -->|Yes| Preview[Audience + content preview]
  Preview --> Post[Publish approved snapshot]
```

## Detailed states for every important screen

Design before implementation:
- Initial load / skeleton
- Empty first-time state
- Success (server confirmed)
- Network error and retry
- Offline with local pending changes
- Authorization denied / resource removed
- Partial AI suggestion failure
- Older client version or database conflict
- Reduced-motion, keyboard and screen-reader equivalents

## Completion microinteraction

1. User checks task; UI responds instantly with subtle feedback.
2. If online, show short pending state; prevent repeated award animations.
3. On server success, show `+XP`, small pet motion and an accessible message.
4. If award is corrected/denied, explain why, restore canonical task state, provide retry when appropriate.
5. Never block input with a long unskippable animation.

## Accessibility checklist

- Logical heading hierarchy and visible keyboard focus.
- All interaction targets comfortable on touch screens.
- Pet/cosmetic state accessible as text.
- Text alternatives for illustrations and progress charts.
- Dark mode and contrast checks.
- No critical meaning encoded only in color, sound or animation.
- Allow reduced animation and optional celebration sound (off by default).
- Internationalization: user locale, pluralization, date/time formats and font expansion.

## Suggested delightful but optional extras

- The pet holds a tiny book when the active task is in Knowledge.
- A “focus adventure” plays quietly while a timer runs.
- Milestone completion adds a new object to the room.
- Monthly recap is a shareable illustration with explicit data choices.

Keep them optional to avoid excluding users who only want a fast task list.
