# Contributing

## Commit messages

Write all commit subjects, bodies and trailers in English. Use Conventional
Commits with a required type and scope:

```text
type(scope): description

Optional body explaining what changed and why.

Optional trailers, such as Fixes: #123.
```

### Subject rules

- Keep the complete subject at 50 characters or fewer, including the prefix.
- Use a lowercase type and scope.
- Start the description with a lowercase imperative verb, such as `add`,
  `fix`, `document` or `pin`. Use `add`, not `added` or `adds`.
- Preserve the normal capitalization of names such as Java and Gradle.
- Describe the concrete change. Avoid vague subjects such as `update code`.
- Do not end the subject with a period.

### Types and scopes

| Type | Use for |
| --- | --- |
| `feat` | New user-facing functionality |
| `fix` | Corrections to existing behavior |
| `docs` | Documentation and design review artifacts |
| `refactor` | Code restructuring without behavior changes |
| `perf` | Performance improvements |
| `test` | Tests and test-only changes |
| `build` | Dependencies, compilation and build tooling |
| `ci` | Continuous integration workflows |
| `style` | Formatting without behavior changes |
| `chore` | Maintenance that does not fit another type |
| `revert` | Reverting an earlier commit |

Use a concrete scope matching the affected area, such as `web`, `backend`,
`android`, `pets`, `design` or `repo`. Do not use `style` for visual UI
behavior changes; use `feat` or `fix` as appropriate.

### Body and trailers

- Separate the subject, body and trailers with blank lines.
- Wrap body lines at 72 characters. Leave unbreakable URLs intact.
- Explain intent, user-visible effects and material limitations when useful.
- Report validation accurately. Never claim checks passed unless they ran.
- Reference issues only when they exist and relate to the change.
- For a breaking change, add `!` before the colon and a
  `BREAKING CHANGE:` trailer explaining the impact and migration.
- Never add an agent as a co-author, or use em dashes.

### Examples

```text
feat(web): add animated pet companions
docs(pets): document assets and demo progression
docs(design): add pet review and references
build(android): pin Gradle daemon to Java 25
```

## Commit and push workflow

- Keep each commit focused on one coherent change.
- Inspect the staged diff and exclude secrets, local runtime data and build
  output. Preserve supplied reference documents and licenses verbatim.
- Run the relevant checks required by `AGENTS.md`. For documentation-only
  edits, inspect the diff and verify local links; no application build is
  required.
- Push commits in order. Rewrite published history only when the user asks
  for it. Before rewriting, retain a local backup ref, confirm the remote
  head, and push with `--force-with-lease` tied to that exact head.
