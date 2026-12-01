# 03 — Virtual pet, evolution, achievements & game economy


## Purpose

The companion is a positive visualization of the user's recorded effort. It is **not a judgment** about health, value, work ethic or ability. The visual effect should reward finishing something useful, not create endless interactions inside the app.

## Character concept

- User starts with one small friendly creature; pet naming is optional.
- Four original round game species follow the selected theme: Forest plant creature, Lavender bunny, Peach fox and Black & white panda. Changing theme preserves the chosen name and progress.
- Each species has four visually distinct growth stages, with short idle, react, celebrate, rest and evolve clips. They stay round at every stage. The plant creature is original and does not reproduce an existing franchise character.
- A click, tap, Enter or Space says hello. Interaction is decorative and never awards XP. Focus adventures and additional customization remain deferred.
- The pet's room visually accumulates memories: books, tools, plants and art supplies based on categories of recorded activity.
- A missed day **never** makes a pet sick, sad, dead, or smaller.
- Mood is decorative and contextual (e.g. “cozy evening”), **not** derived from user failure.

## Accepted 3D presentation

The web pet uses Three.js with an optimized GLB/glTF model and authored animation clips. Create original assets or record suitable commercial-use licenses for the model, textures and animations. Three.js loads, renders and plays those assets; it does not create the authored character artwork.

Keep the Next.js scene client-only and lazy-loaded so task planning stays usable independently. Show a static pet image and text when loading, unavailable or failed; reduced motion must retain all progress information without continuous animation. Pause rendering when hidden and dispose owned GPU resources/listeners on unmount.

The server owns authoritative pet level, stage and unlocks. The scene receives state and confirmed event IDs and never awards XP. Native Android remains Kotlin/Compose with its 3D renderer undecided; widgets show a static privacy-safe projection. See [the accepted architecture](../../architecture.md).

The current web release implements `/pet` and `/pet/preview` with original GLBs and rendered fallback portraits. Until task and XP APIs exist, both pages clearly label progress as demo XP. Only the preview route has sample tasks, stage selection and reset. These controls use separate browser-local storage and are not production game rules.

## Experience progression

**Preview-only** growth thresholds, approved for visual testing on 2026-11-30:

| Stage | Minimum cumulative demo XP | Visual chapter |
|---|---:|---|
| 1 | 0 | Little seed: tiny body and initial species features |
| 2 | 350 | Finding your feet: fuller body and developing details |
| 3 | 1,000 | Growing together: leaf hands, fuller fur, tail or paws |
| 4 | 2,500 | In full bloom: mature silhouette and finishing details |

The real backend progression curve remains unselected. Growth stage is separate from any future numerical level. The display accepts the current stage's starting XP and next-stage XP from its caller; it does not hard-code demo thresholds into the 3D component. Reaching stage four shows a complete growth bar while further recorded effort remains visible.

Higher levels should use a predictable, versioned threshold function/table. Do not silently rewrite users' historical experience after changing rules.

**Rule:** Pet cosmetic evolution unlocks can be permanent when legitimately earned; an XP correction may adjust the displayed level without erasing already-unlocked non-transferable cosmetics. Fraud/admin corrections can follow a separately documented policy.

## Category affinities

Category XP is an *affinity signal*, not an extra bank of spendable currency.

| Category | Example activities | Room/character motif |
|---|---|---|
| Knowledge | Study, books, language | Books, stars, telescope |
| Craft | Coding, building, work projects | Tools, workbench, tiny robot |
| Vitality | Walk, run, sport | Trail, playful pose, sneakers |
| Creativity | Drawing, music, writing | Flowers, paints, music notes |
| Balance | Rest, mindful breaks, life maintenance | Soft lighting, cushions, plants |

Use named categories with neutral language. **Balance should include genuine rest and maintenance**, not become an obligation to 'earn' self-care.

### Evolution model

- **Base stage:** computed from net XP threshold.
- **Visual identity:** chosen species/palette + equipped cosmetics.
- **Category motifs:** unlocked when meaningful milestones occur, not at every trivially repeated task.
- **Pet room state:** data-driven and deterministic; render consistently across platforms.
- **Animations:** optional, limited duration, follow reduced-motion preference.

## Economy and reward integrity

Growkin should not launch with tradable currency or financialized items. MVP has XP and cosmetic unlocks only.

1. XP rules run on the server, not client-side values.
2. A task's proposed XP is shown to the user before they save/accept the task.
3. A snapshot of the accepted XP/rule version is stored with the task; completion rewards that snapshot when eligible.
4. The ledger records immutable awards and explicit corrections.
5. No XP for creating tasks, sharing posts, likes or inviting friends.
6. Completing the same one-off task twice through retries earns no duplicate XP.
7. Repeated very-small tasks and focus sessions may have diminishing XP to limit farming, but always retain their task-history value.
8. No public XP leaderboard at launch.

## Achievements

Achievements should celebrate **real milestones**, not tricks that incentivize spam.

| Achievement | Trigger | Can be private? |
|---|---|---|
| First Step | First eligible task completed | Yes |
| Small Steps | Ten distinct completed task occurrences | Yes |
| Builder | User marks a long-term goal completed with milestones | Yes |
| Explorer | Meaningful recorded activity in three categories | Yes |
| Steady Return | Recorded activity on several different days, nonconsecutive allowed | Yes |
| Together | Finish a consent-based shared challenge | Yes |

Achievements are private records by default. The user chooses whether to turn one into a shareable post.

## Cosmetic examples

- **Free basics:** a scarf, desk plant, leaf crown and room wallpaper.
- **Milestone unlocks:** reading corner, tiny workstation, walking trail, painting easel.
- **Long-term expansions:** seasonal themes, furniture arrangement, multiple preset poses.

Avoid monetizing competitive progression. If monetization is ever introduced, prefer tasteful cosmetic subscriptions or optional convenience features with strong export support, not XP multipliers.

## State and animation contract

```ts
type PetViewState = {
  theme: "green" | "lavender" | "peach" | "mono";
  name: string;
  stage: 1 | 2 | 3 | 4;
  xp: number;
  stageStartXp: number;
  nextStageXp: number | null;
};

type PetEvent = {
  id: string;
  type: "task-completed" | "stage-changed";
};
```

These are web presentation types, not a newly implemented HTTP API. Pet display never requires task titles. A fresh confirmed event animates once; mounting an existing snapshot does not replay historical rewards. Evolution takes priority over celebration, which takes priority over hello. Repeated taps do not queue. Reduced motion retains the portrait, progress and textual feedback, and hidden scenes discard transient animation rather than replaying it on return.

## Acceptance criteria

- Two devices displaying the same account converge on the same XP/level after sync.
- A retry after task completion does not replay an unlock or create a new award.
- Disabling animations or using reduced-motion mode retains all functionality.
- Pet is visually stable after a missed week; users are not greeted with punishment.
- Someone who doesn't care about the pet can still use the task app without disruption.

## Visual revision after first review

The user requested smooth game characters, referencing Pokémon, Palworld and Animal Crossing for shape and expression. Assets remain original. The current review cards embed live 3D scenes rather than still portraits. Studio controls preview hello, celebration and rest next to the visible model. Completing a sample task brings the pet into view before the resulting animation. Idle includes breathing, head turns, blinks and secondary motion. Automatic rest begins after 75 seconds and returns to idle after six seconds.
