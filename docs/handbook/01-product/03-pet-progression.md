# 03 — Virtual pet, evolution, achievements & game economy


## Purpose

The companion is a positive visualization of the user's recorded effort. It is **not a judgment** about health, value, work ethic or ability. The visual effect should reward finishing something useful, not create endless interactions inside the app.

## Character concept

- User starts with one small friendly creature; pet naming is optional.
- Start with one 3D species and short idle, celebrate and rest animations on web. Focus adventures and more states can follow later.
- User can choose a simple appearance set/palette to feel ownership.
- The pet's room visually accumulates memories: books, tools, plants and art supplies based on categories of recorded activity.
- A missed day **never** makes a pet sick, sad, dead, or smaller.
- Mood is decorative and contextual (e.g. “cozy evening”), **not** derived from user failure.

## Accepted 3D presentation

The web pet uses Three.js with an optimized GLB/glTF model and authored animation clips. Create original assets or record suitable commercial-use licenses for the model, textures and animations. Three.js loads, renders and plays those assets; it does not create the authored character artwork.

Keep the Next.js scene client-only and lazy-loaded so task planning stays usable independently. Show a static pet image and text when loading, unavailable or failed; reduced motion must retain all progress information without continuous animation. Pause rendering when hidden and dispose owned GPU resources/listeners on unmount.

The server owns pet level, stage and unlocks. The scene reflects confirmed state and must never award XP. Native Android remains Kotlin/Compose with its 3D renderer undecided; widgets show a static privacy-safe projection. See [the accepted architecture](../../architecture.md). No 3D code or model is implemented by this documentation decision.

## Experience progression

**Illustrative** level thresholds; tune after usability testing:

| Level | Minimum cumulative net XP | Unlock example |
|---|---:|---|
| 1 | 0 | Newborn + name |
| 2 | 100 | First room decoration |
| 3 | 350 | New idle animation |
| 4 | 800 | Evolved appearance |
| 5 | 1,800 | Seasonal room theme |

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
  petId: string;
  name: string;
  species: "sprout"; // MVP single species
  palette: "mint" | "lavender" | "peach";
  stage: number;
  level: number;
  xpToNextLevel: number;
  unlockedCosmeticIds: string[];
  equippedCosmeticIds: string[];
  roomDecorationIds: string[];
  animationHint?: "idle" | "celebrate" | "focus" | "rest";
};
```

`animationHint` is a safe UI suggestion, not the authoritative game state. Pet display never requires task titles.

## Acceptance criteria

- Two devices displaying the same account converge on the same XP/level after sync.
- A retry after task completion does not replay an unlock or create a new award.
- Disabling animations or using reduced-motion mode retains all functionality.
- Pet is visually stable after a missed week; users are not greeted with punishment.
- Someone who doesn't care about the pet can still use the task app without disruption.
