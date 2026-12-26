# community: how to work here

The public King of Gores community site and governance repository (community.kog.tw): an Astro Starlight site (MDX, Bun) with the rules, terms, privacy text, guides, blog and changelog in English, Russian and Turkish, plus the decisions record, roadmap idea drafts and the community bug report form. Used by players and the community. Last push 2026-12-02.

## Start here

Start with [docs/START-HERE.md](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/START-HERE.md), the section "Your first hour" (access, connecting, finding work, identity, what never to do), then ask your agent to use the skill `kog-onboarding`. Documents to read, in this order, for your task (at most eight each; the files are in the private infra repository):

- **feature:** [START-HERE](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/START-HERE.md), [ARCHITECTURE-MAP](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/ARCHITECTURE-MAP.md), [EVENT-BACKBONE](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/EVENT-BACKBONE.md), [WORKING-WITH-AGENTS](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/WORKING-WITH-AGENTS.md), [PR-WORKFLOW](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/PR-WORKFLOW.md), [FLAG-DELIVERY](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/FLAG-DELIVERY.md), [DATA-ARCHITECTURE](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/DATA-ARCHITECTURE.md), [GLOSSARY](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/GLOSSARY.md)
- **fix:** [START-HERE](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/START-HERE.md), [ARCHITECTURE-MAP](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/ARCHITECTURE-MAP.md), [WORKING-WITH-AGENTS](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/WORKING-WITH-AGENTS.md), [PR-WORKFLOW](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/PR-WORKFLOW.md), [MERGE-GATE](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/MERGE-GATE.md), [TEST-HEALTH](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/TEST-HEALTH.md), [GLOSSARY](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/GLOSSARY.md)
- **infra:** [START-HERE](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/START-HERE.md), [ARCHITECTURE-MAP](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/ARCHITECTURE-MAP.md), [ANSIBLE-VS-ARGOCD](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/ANSIBLE-VS-ARGOCD.md), [PR-WORKFLOW](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/PR-WORKFLOW.md), [PROMOTION](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/PROMOTION.md), [ROLLOUTS](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/ROLLOUTS.md), [TOKENS-AND-SECRETS](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/TOKENS-AND-SECRETS.md), [OWNER-STEPS](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/OWNER-STEPS.md)
- **incident:** [START-HERE](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/START-HERE.md), [ARCHITECTURE-MAP](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/ARCHITECTURE-MAP.md), [CLUSTER-DEBUGGING](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/CLUSTER-DEBUGGING.md), [RESTARTS](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/RESTARTS.md), [ALERTS](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/ALERTS.md), [DEPLOY-HEALTH](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/DEPLOY-HEALTH.md), [RECOVERY](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/RECOVERY.md), [BREAK-GLASS](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/BREAK-GLASS.md)
- **docs:** [START-HERE](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/START-HERE.md), [ARCHITECTURE-MAP](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/ARCHITECTURE-MAP.md), [DOCS-SYSTEM](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/DOCS-SYSTEM.md), [AGENT-DOCS](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/AGENT-DOCS.md), [GLOSSARY](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/GLOSSARY.md), [PR-WORKFLOW](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/PR-WORKFLOW.md), [DOCS-PORTAL](https://github.com/KoG-teeworlds/infra-github/blob/main/docs/DOCS-PORTAL.md)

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

## Standards that apply to every change

- Requirements are written in EARS form ("When ..., the <system> shall ...") and each has acceptance criteria that say how it is checked; the pull request says which passed and how, and an agent that stops writes a handoff note. (docs/REQUIREMENTS.md (ADR 0048, open pull request 933); the skills kog-requirements and kog-takeover (open pull request 934))
- Events are hints: a consumer re-reads the source of truth, is idempotent, acks after the effect, and retries a bounded number of times. An envelope carries id (UUIDv7), type (kog.<area>.<name>.v<N>, for example kog.portal.request.created.v1), source, subject, time, correlation and causation ids; the new flows of the admin portal are CloudEvents 1.0. (docs/EVENT-BACKBONE.md section 3; docs/ADMIN-PORTAL.md section 7c (open pull request 936))
- Every new feature has a kill switch with a defined off. Hard dependencies that run only inside our network on the management cluster have no kill switch (ADR 0047, PR #901). (docs/PR-WORKFLOW.md section 6; docs/FEATURE-SWITCHES.md in kog-2.0-server)
- Aggregated generated files (the document index, STATUS.md, the architecture map, the script inventory) are written on main by a bot: a pull request does not commit them. (docs/PR-WORKFLOW.md section 10)
- In infra-github `python3 -m kog tooling ci` passes locally before every push (commit first); in another repository run the commands under Build and test. Say in the pull request what ran and what could not. (docs/PR-WORKFLOW.md section 13)
- The quality bar of every change and every brief: best practice, idiomatic, modern, future-proof, secure; tests for behavior; American spelling, no contractions; a vanilla client path where players are touched. (docs/agent-brief-template.md)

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
14. **Identity and signing.** Commits are made as an identity listed in `org/identities.yaml` and signed with a key listed for it, never with a machine's global identity of someone else, and a commit message has no tool attribution line. Run `python3 scripts/kog_agent setup --as <handle>` in every clone before the first commit; the hooks and the CI identity check refuse otherwise.
15. **Coordinate through the work item.** Claim an item before you start (label `agent:working` and the record comment), one pull request per task, never push to another agent's branch, ask by comment before touching a path another claim holds, merge `main` into your own branch (never rebase or force-push), and write a handoff note when you stop. Never kill a process by name, and take ports, database names and containers from your own sandbox (`python3 scripts/kog_agent sandbox allocate <id>`).

## Finishing a task

1. Take an issue labelled `agent-ready` (project board view "Agent queue"), assign yourself or comment `claiming`, and add the label `agent:working`.
2. Branch from `main` (`fix/`, `feat/` or `docs/`), keep the change small, and put `Closes #N` in the pull request.
3. Run the commands above and say in the pull request what you ran and what you could not.
4. File what you noticed but did not do as new issues. Blocked? Add the label `blocked` and a comment that names what is needed.
