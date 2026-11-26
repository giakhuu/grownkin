# Firstmate Desktop in this repository

Use the globally installed `firstmate-desktop` skill. Do not copy its implementation or private runtime data into this repository.

The canonical project source is the primary checkout opened for this project. One Firstmate instance owns that source and its linked task worktrees. Its local records and Treehouse pool live at:

```text
<canonical-source>/.firstmate-desktop/
  project.md
  supervisor.md
  supervisor.claim
  tasks/
  reports/
  pool/
  worktreeinclude
```

This directory sits beside the three app folders and `docs/`. It is local operational state, excluded through this repository's `.git/info/exclude`, and is never staged or committed. A fresh clone has no runtime directory until Firstmate is actually invoked there.

Before dispatch, the supervisor reads the installed skill and its operations/Treehouse references, resolves the canonical source, atomically establishes project-local ownership, records the user's scope and acquires a durable Treehouse lease. Mates work in the leased task checkout. They do not mutate source checkout files, shared records or leases. Relevant native tests, lint and builds are the default validation. A separate agent review runs only when the user explicitly requests review; it is not a mandatory delivery gate. When requested, the reviewer is read-only unless an explicit writer handoff occurs.

When resuming, reconcile the existing owner, task records, live native agents, durable leases and Git state. A new chat on the same project needs an explicit supervisor handoff and confirmation that previous writers are inactive; an old timestamp does not establish this. Do not create another runtime inside an app folder or task worktree.

Local readiness, confirmed landing and safe pool return are separate steps. Pushes, PRs, deployment and remote merges require their own authorization. The initialization task is local-only. Native mates are temporary agents, not persistent sidebar chats, and the skill does not imply work continues after the chat or app stops.
