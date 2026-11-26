# 05 — Friends, achievements, posts & collaboration


## Strategy

Social is **optional** and **close-friends-first**. The goal is mutual encouragement and occasional teamwork, not endless browsing or performance comparison. Ship it only after solo usage demonstrates real value.

## Relationship model

- User sends a request via username/invite link or a consented discovery mechanism.
- Recipient accepts or declines.
- Friendship is mutual only after acceptance; no unilateral task visibility.
- Either side can remove, mute or block. Blocking prevents future invites, comments and visits within the product.
- No forced contact-book upload. Rate-limit invites and apply privacy preferences.

## Visibility matrix

| Resource | Private (default) | Friends | Public | Shared group |
|---|---|---|---|---|
| Task title/notes | Owner | Only if explicitly set to friends | Only if explicitly published | Authorized members only |
| Task completion | Owner | Only if explicitly allowed | Only if explicitly published | Authorized members only |
| Pet appearance | Owner by default | With pet-profile permission | With public-profile permission | N/A |
| Pet room | Owner | With permission | With public-profile permission | N/A |
| Achievement | Owner | If shared as post/card | If shared as public post/card | If explicitly shared |
| Journal details | Owner | **Never by default** | **Never by default** | N/A |
| Friend identity list | Owner | Optional visibility | Off by default | N/A |

**Crucial:** Becoming friends never changes existing task visibility. Changing one task to `friends` must be an explicit per-task action and is reversible.

## Posts: separate copies, not accidental task leaks

When sharing a completed task:

1. User taps **Share achievement**.
2. App generates a **new post draft** with a sanitized title and optional illustration.
3. User chooses audience: only me / friends / public.
4. App previews exactly what recipients see, including image alt text and metadata.
5. User confirms publication.
6. The post stores a user-approved snapshot; it does not automatically expose underlying task description, checklist, attachments or future edits.
7. Deleting the post removes access to its own content, but copies/screenshots made by viewers cannot be recalled.

For public posts, require an extra deliberate confirmation and default search-indexing to off unless consciously enabled.

## Friend activity feed

- Chronological feed of explicitly shared items from accepted friends.
- No hidden algorithmic virality in V1.
- Reactions can be simple, encouraging emoji; comments can come later.
- No rewards/XP for posting, reacting or inviting users.
- Show only approved post snapshots, not raw tasks or event logs.
- Support mute, report, block and delete functions before opening the feed to broad audiences.

## Visit a friend's pet

The feature is lightweight: load a pet public/friends projection with permitted cosmetics, pet name and a curated room snapshot. Hide private activity statistics. No direct access to the owner's tasks or storage URLs. Pet visits do not generate XP.

## Collaborative challenges (P2)

### Example

“Build a mini app together in 14 days.” Two people agree to a challenge, define milestones, and mark contributions. Each gets their own progress history and optional cosmetic reward when the group reaches the objective.

### Roles

- **Owner:** invite/remove participants, edit challenge details and archive challenge.
- **Collaborator:** view permitted group tasks, update assigned tasks and comment.
- **Viewer (optional):** read approved progress without edits.

Enforce roles on every API route and on realtime subscriptions; a UI-hidden control is not authorization.

### XP in team contexts

- Shared-task creation grants no XP.
- Assignment isn't automatically an XP award.
- A participant earns only for their own eligible completion or a specifically attributed milestone.
- A shared milestone has stable participant contribution IDs to prevent duplicate XP claims.
- Group rewards should primarily be non-tradable cosmetics, not enormous XP bonuses.

## Trust and safety

- Mute, block, report, content takedown, appeal route and a minimal admin moderation interface.
- Rate-limit friend requests, reactions and posting.
- Restrict media types, scan uploads where feasible, strip image metadata where appropriate, use authorized access links.
- Set an age policy before launching publicly; avoid designing for children without appropriate safeguards.
- Avoid showing exact activity times or sensitive locations to friends by default.

## Interesting edge cases

- Users become friends, then unfriend: access to friend-only posts and pet projections is revoked immediately at authorization layer.
- A private task was once shared as a public snapshot: unsharing the task does not silently delete the post; prompt the user to manage both independently.
- Blocking a user must suppress direct access even to formerly shared friend-only posts.
- Friend request arrives on two devices: acceptance is idempotent.
- A shared task moves owners or gets archived: permissions and future edit rights stay consistent.

## MVP boundary

No social functionality is required for first release. Add it only after validating personal-task usefulness and establishing safety controls. Avoid direct messaging in the initial social release; comments and limited reactions are simpler to moderate.
