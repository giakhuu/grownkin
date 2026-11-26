# 08 — Native mobile, Android widgets & notifications


## Mobile strategy

Web is a strong initial launch surface, but mobile adds repeat-value through fast capture, local reminders, share-sheet integrations and home-screen widgets. The accepted mobile implementation is native Kotlin with Jetpack Compose. Implement Android widgets later with Jetpack Glance in the same Android project. See [the accepted stack](../../architecture.md); the previous React Native/Expo proposal is superseded. iOS is not committed by this decision.

## Mobile app capabilities

- Today task list, quick capture, pet page, growth history and secure account settings.
- Local cached database for task display and queued offline changes (P1).
- Deep links to tasks, goals, posts and pet views with access re-checks.
- Share-sheet input (“Send text to Growkin”) can be added after core flows are stable.
- Secure session material stored in OS-protected storage; no long-lived secrets in AsyncStorage/plain files.
- Background scheduling follows platform restrictions; do not promise perfect minute-level delivery.

## Android widgets

### Widget A — Today's tasks (primary)

**Sizes:** small (count + next task) and medium (3 task previews + progress) if supported by design.  
**Fields:** pet miniature, selected safe task text, next deadline, remaining count.  
**Actions:** open Today, quick-add, and optionally mark a task done via explicit app-authenticated action.  
**Fallback:** if direct action is unreliable or authentication has expired, open the app to confirm.

### Widget B — Your pet

**Fields:** current pet art, level and short progress bar; no task titles needed.  
**Action:** open Pet screen.  
**Update:** refresh after local sync/completion, periodically when permitted by OS and on app/widget interaction; no continuous animation.

### Widget C — Friend pet (later)

Shows one explicitly selected friend's shared pet projection. Requires opt-in from both parties for visibility; do not cache private task information. Revoked friendship must remove the displayed data at next update and invalidate privileged cache access.

## Widget privacy settings

- `Show task titles on widget`: **off by default** on setup if device is likely to be shared, or require an explicit opt-in regardless of device assumptions.
- `Hide sensitive tasks`: per-task flag; always redact in widget summaries.
- `Lock-screen/launcher visibility`: explain that anyone who can view the launcher may see widget content.
- `Show pet only`: safe fallback.
- Never include private notes, attachments, AI input, exact friend activity or auth credentials in widget state.

## Widget data flow

```mermaid
flowchart LR
  APP[Kotlin Compose Android app] --> Local[Protected local app storage]
  API[Spring Boot API] --> APP
  APP --> Writer[Widget snapshot writer]
  Writer --> Snapshot[Minimal shared widget snapshot]
  Snapshot --> Glance[Jetpack Glance widget]
  Glance --> DeepLink[Authenticated app deep link]
```

The widget consumes a *minimal projection* written by the app; it does not own a permanent high-privilege API token. Widget content may persist visibly after logout unless explicitly cleared: treat logout, account switch, privacy change and friendship removal as widget-refresh triggers.

## Push and local notifications

### Candidate notification types

- Task reminder chosen by user.
- Optional daily planning prompt (disabled by default or explicit opt-in).
- Friend request accepted or shared challenge invitation (social phase).
- Milestone unlocked (batchable and avoid spam).

### Notification rules

- Opt in by notification type, not a blanket surprise prompt.
- Honor quiet hours and time-zone changes.
- Hide task titles in push previews when user selects private notifications.
- Use generic payloads and fetch sensitive details only after opening the authenticated app.
- Deduplicate scheduler retries using notification IDs.
- Allow cancellation/rescheduling when tasks change or are completed.

## Offline synchronization behavior

- Reads are from local cache when offline, marked “last synced…”
- New tasks may receive client-generated UUIDs but server validates ownership and conflicts.
- Completing tasks offline writes a pending local command; UI may show local checkmark but **not confirmed XP** until server ack.
- Sync on reconnect with idempotency keys and version checks.
- Expose meaningful conflict UI for incompatible edits; don't silently overwrite private task text.

See [Offline sync & events](../02-engineering/04-sync-and-events.md) for authoritative synchronization rules.

## Mobile quality acceptance

- Task list remains usable on an older Android device under intermittent connectivity.
- App launch from widget deep link always checks current authorization.
- Logging out clears token storage, locally cached sensitive data as appropriate, and widget snapshot.
- Widget changes do not generate duplicate XP on repeated taps.
- Reduced-motion preference affects pet animation and transitions.
- A user who refuses notification permission can still use the entire solo task workflow.
