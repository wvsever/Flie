# Repository protection

**Pending merge queue activation:** the owner has requested an exemption from GitHub approval for owner-authored PRs. The revised ruleset files separate review from mandatory CI and PR integrity. As of 2026-12-13 the live settings are still the older combined **Protect main** ruleset (one approval, CI not required to be up to date, administrator bypass "always"); the session tools cannot write rulesets, so the owner imports and verifies them. Follow [merge queue activation](merge-queue.md#owner-activation), which supersedes the older import steps and removes the administrator's direct-push bypass when activated. Independent Legal Factory review is unaffected.

[Back to the documentation index](README.md)

Collaborators cannot push to or merge into `main`. They open a pull request from their own branch. It merges only after the repository owner approves it and CI passes. The owner can still push to `main` directly. This is control [SEC-733f82bd-1c42-4f7c-8a0c-c7d0aaf9ae23](security-details.md#sec-733f82bd-1c42-4f7c-8a0c-c7d0aaf9ae23).

The rules live in the repository as files. GitHub only enforces them after the owner imports them in the repository settings. Committing the files does not turn them on. On this repository they were imported and confirmed Active on 2026-11-29; a fork must import them itself.

| File | What it enforces |
|---|---|
| `.github/rulesets/protect-main.json` | Rules for `main`, the default branch |
| `.github/rulesets/protect-release-tags.json` | Only administrators create, move or delete `v*` release tags |
| `.github/CODEOWNERS` | Every path, workflows and this file included, needs the code owner's review |

## Rules on main

- No direct pushes for collaborators. Their changes go through a pull request.
- One approving review, and it must come from a code owner. Another collaborator's approval does not count.
- Pushing new commits dismisses earlier approvals. The last push must be approved by someone other than the person who pushed it.
- All review conversations are resolved.
- The CI job `Lint, test, build, smoke and browser tests` passes on a branch that is up to date with `main`.
- No force pushes and no deletion of `main`.

Repository administrators bypass the rules: they can push to `main` directly and merge their own pull requests, which GitHub does not let them approve. Their pushes still run CI, but a failure does not block them, so the owner should run `npm run check` before pushing. Collaborators on a personal repository have write access and cannot bypass. Give the Admin role to nobody you would not trust to push unreviewed code.

## Turning the rules on

1. Open the repository's **Settings**, then **Rules**, then **Rulesets**.
2. Choose **New ruleset**, then **Import a ruleset**, and select `.github/rulesets/protect-main.json` from a local checkout. Check that **Enforcement status** is **Active** and save.
3. Repeat for `.github/rulesets/protect-release-tags.json`.
4. Under **Settings**, **Branches**, delete any older classic branch protection rule for `main`, so only one set of rules applies.
5. Under **Settings**, **Environments**, give `staging` and `production` the owner as a required reviewer. Set **Deployment branches and tags** to **Selected branches and tags** with only `main`. Otherwise a collaborator could edit `deploy.yml` on their own branch, remove its `main` check and run it.
6. Under **Settings**, **Actions**, **General**, require approval before workflows run on pull requests from forks, at least for first-time contributors. Leave **Allow GitHub Actions to create and approve pull requests** off.
7. Under **Settings**, **Advanced Security**, turn on secret scanning and push protection.

Rulesets on a private repository owned by a personal account need a paid GitHub plan. A public repository gets them free.

## Checking that it works

Check from a collaborator or test account after importing:

- `git push origin HEAD:main` is rejected with a message naming the ruleset.
- On a pull request, the merge button stays disabled until the owner approves and CI is green, and a new push after approval asks for review again.
- In **Settings**, **Rules**, **Rulesets**, **Protect main** shows **Active**.

## Companies running their own fork

Replace the handle in `.github/CODEOWNERS` with the reviewer for your fork before importing the rulesets. If a GitHub team owns the code, use `@organisation/team` instead. In an organisation, collaborators can be given the Triage or Write role, and only Maintain or Admin roles should be trusted to bypass.
