# Project instructions

## Communication and commits

- Follow [the repository commit rules](CONTRIBUTING.md#commit-messages): English Conventional Commits, imperative descriptions, subjects of at most 50 characters and body lines of at most 72 characters. These repository rules take precedence over external commit-message formatting guidance.
- Never use em dashes in new prose or code comments. Use plain hyphens.
- Never add an agent as a commit co-author.
- Preserve supplied reference documents verbatim, including their historical spelling and punctuation.

## Engineering

- Prioritize quality, simplicity, robustness, scalability and maintainability.
- Follow consistent code style; keep changes focused and avoid unrelated edits.
- Implement only requested behavior. Prefer direct functions over speculative abstractions.
- Apply the Rule of 3. Tolerate a second occurrence of similar logic; extract only genuinely shared behavior at the third.
- Do not introduce interfaces, factories or frameworks without at least two concrete use cases.
- Reproduce bugs in an E2E context close to real user behavior before fixing them, then verify the reproduced scenario.
- Match any supplied UI design in layout, spacing, typography, colors and states.

## Boundaries

- `grownkin-web`: responsive Next.js client.
- `grownkin-backend`: Java/Spring Boot API and future authoritative product rules.
- `android-grownkin`: native Kotlin/Jetpack Compose Android app; Jetpack Glance widgets are deferred.
- Personal data is private by default. Future XP awards must be server-authoritative, deterministic and idempotent. AI can only suggest.
- Read `docs/architecture.md`, `docs/initial-decisions.md` and the relevant handbook before changing product behavior. The reference blueprint is not authorization to expand task scope.
- Keep Firstmate runtime data in the canonical source root's `.firstmate-desktop/`, excluded through local Git `info/exclude`. Never commit it or create a separate runtime inside a leased worktree.

## External rules

The user additionally references `/Users/moniqtap/.claude/rules/android.md` for Android work and `/Users/moniqtap/.claude/rules/github-guideline.md` for commits. These paths are absent on the current machine; local copies are available at `/home/gia/.codex/rules/android.md` and `/home/gia/.codex/rules/github-guideline.md`. Recheck availability before related work. Do not invent missing rules, and report any resulting limitation. For commit-message formatting, follow this repository's `CONTRIBUTING.md`.

## Web typography

- In `grownkin-web/` and web UI prototypes, never set UI text below 12px. This includes captions, metadata, navigation, buttons, forms, charts and helper text.
- Relative units must also produce a computed font size of at least 12px at supported viewport sizes. Prefer larger, comfortable body text.
- Never shrink painted text with transforms, zoom or global scale rules to evade the minimum. Allow wrapping or adjust layout instead of reducing text below the floor.

## Validation

Use relevant native tests, lint and builds by default. Run a separate agent review only when the user explicitly requests it; do not impose a mandatory review gate.

Run `npm run check` for relevant source changes. For native Android changes, run `./gradlew --no-daemon :app:assembleDebug :app:lintDebug` from `android-grownkin/` with the required SDK installed, then perform device/emulator QA. Report missing SDK components precisely. Do not install system/SDK tooling without user authorization.
