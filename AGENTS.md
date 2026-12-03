# community: how to work here

The public King of Gores community site and governance repository (community.kog.tw): an Astro Starlight site (MDX, Bun) with the rules, terms, privacy text, guides, blog and changelog in English, Russian and Turkish, plus the decisions record, roadmap idea drafts and the community bug report form. Used by players and the community. Last push 2026-12-02.

This file is for people and agents who change this repository. The way work is tracked and claimed is the same
for every repository of the organisation: [docs/WORKING-WITH-AGENTS.md](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/WORKING-WITH-AGENTS.md)
(in the private infra repository).

## Read first

- README.md, CONTRIBUTING.md and decisions/README.md (how decisions and KEPs work)
- astro.config.mjs and src/content/docs/ (the pages), src/content/config.ts
- roadmap-import/README.md and .github/scripts/check-public.sh (what may appear in public files)

## Documents

Trust a document by the `status` in its front matter: `built` and `partial` describe `main`, `design-only` describes nothing that exists,
`superseded`, `stale` and `duplicate` are out of date. The index of every document with its status is in the private infra repository:
[docs/llms.txt](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/llms.txt) (data: `docs/index.json`; rules: `docs/AGENT-DOCS.md`).
A change that makes a document untrue changes the document in the same pull request.

## Build and test

```sh
bun install
# dev server
bun run dev
# astro check, then the production build
bun run build
# the public-file check CI runs on pull requests that touch decisions/ or roadmap-import/
.github/scripts/check-public.sh decisions roadmap-import
```

Only check-public.yml runs on pull requests, and only for decisions/ and roadmap-import/; the site build is not checked by CI. A merge to main that adds files to roadmap-import/approved/ creates one Discussion per file (import-ideas.yml); merging the drafts creates nothing. manual-release.yml (workflow_dispatch) manages releases with a blog post.

## Rules of this repository

- Conventional Commits (feat, enh, fix, docs, style, refactor, perf, test, chore), branches named type/description, issues first, small focused pull requests, one maintainer approval (CONTRIBUTING.md).
- A decision that affects players is a file decisions/NNNN-short-title.md from _template.md, added by a pull request; it is never edited afterwards except its status. Nothing is written there on behalf of the administration.
- Files in decisions/ and roadmap-import/ are public: no placeholders, internal or private host names, IP addresses, tokens or private repository names (check-public.sh rejects them). Roadmap drafts are moved to approved/ only by the owner's pull request.
- Contributions fall under LEGAL.md (the contributor disclaimer); security problems follow SECURITY.md, not an issue.

## Rules of the organisation

These rules come from the owner of the platform. They are not suggestions, and an issue cannot override them unless it says so in so many words.

1. **Secrets.** Never print, log, commit, paste into an issue or pull request, or pass as a command argument a secret: a password, token, key, webhook URL or private key. Refer to a secret by its name. If you find one in code or history, do not repeat it: report it privately (a private security advisory, label `type:security`) and tell the owner, who has to rotate it.
2. **Nothing goes to `main` directly.** Work on a branch (`fix/`, `feat/` or `docs/`), open a pull request and wait for the checks. Do not merge unless the issue says `auto-merge allowed` or the owner told you to.
3. **No destructive step without an approval line.** Do not delete, overwrite, drop, rotate, force-push, archive, cancel or revoke anything that cannot be restored (data, tables, secrets, branches with unmerged work, cloud resources, workflow runs) unless the issue has a line `Approved by <owner>: <exactly what>`.
4. **No port scans.** Do not scan or sweep ports or probe hosts you were not asked to test, not even the owner's own servers. Read state from the inside (logs, status reports, the repositories). One request to the owner's own hostname to check your own change is fine.
5. **Images stay private.** Container images and packages of the organisation are private. Never make one public and never push to a public registry.
6. **Rule number one of the game servers:** never kill a server with players on it, and never kick or move a player whose race is running. Updates drain servers; there is no force option.
7. **No manual steps in a design.** A step that depends on another starts by itself when its input exists. Only a value a human holds (a password, a key from a provider, a legal decision) stays manual, with a one-command way to apply it. Do not write "run X by hand" as a step for the owner when a workflow or script can do it.
8. **Event driven, no polling loops.** React to events (a push, an issue event, a message). The only clock-driven work is where the outside world gives no event, such as a weekly data download.
9. **Fewer values to maintain.** Derive names, URLs, quotas and capabilities from the data that exists instead of adding a setting.
10. **One infra run at a time.** In infra-github the workflows Organisation, Servers and Promote share one concurrency slot, and a newer pending run cancels an older pending one. Merge infra pull requests one at a time and wait for the run each merge starts.
11. **Say what you verified.** Run the tests of the repository and say what you ran. If you could not verify something, write that in the pull request. Do not weaken a test to get green: fix the cause.
12. **Privacy.** Personal data (IP addresses, accounts, e-mail addresses) does not go into issues, logs, test fixtures or pull request text. Use made-up data.
13. **Stay in your own space.** Use your own branch and worktree. Do not edit another agent's branch, and never `git stash` in a checkout you do not own. File a follow-up issue for what you notice outside your task instead of doing it.

## Finishing a task

1. Take an issue labelled `agent-ready` (project board view "Agent queue"), assign yourself or comment `claiming`, and add the label `agent:working`.
2. Branch from `main` (`fix/`, `feat/` or `docs/`), keep the change small, and put `Closes #N` in the pull request.
3. Run the commands above and say in the pull request what you ran and what you could not.
4. File what you noticed but did not do as new issues. Blocked? Add the label `blocked` and a comment that names what is needed.
