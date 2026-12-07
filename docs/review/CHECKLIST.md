# Review checklist (delete the whole `docs/review/` folder before merging)

Run it: `bun install && bun run dev`, then open http://localhost:4321. Screenshots at 1440 and 390 px, light and dark, are in `docs/review/screens/`
(`<page>-<light|dark>-<1440|390>.png`).

Read these for correctness. Each is text that says something about people or the community that only you can confirm.

| # | File | What to check |
| --- | --- | --- |
| 1 | `src/content/docs/agreements/code-of-conduct.md` (and root `CODE_OF_CONDUCT.md`) | **Needs your read: it governs people.** Reports go to "the moderators", appeals through a ticket on Discord, changes are "a reviewed change to the community repository". Is that true? |
| 2 | `src/content/docs/community/about.md` | Whole page. The only claim about decisions is the agreed sentence. |
| 3 | `src/content/docs/community/decisions.md` | New sentence: "A decision is added by a pull request that a maintainer reviews and merges." |
| 4 | `src/content/docs/community/roadmap.md` | Every idea listed (from #68). Anything you do not want public? |
| 5 | `src/content/docs/information/roles.mdx` | Tester, Moderator, Developer: requirements, how to apply, the Discord channel links. Still current? |
| 6 | `src/content/docs/agreements/privacy.md` | Facts only: no cookies, no outside requests, GitHub and Cloudflare logs, link to kog.tw/privacy. |
| 7 | `src/content/docs/information/faq.mdx` | I removed the account, migration and login sections (they belong to the website). The rest is unchanged. |
| 8 | `src/content/docs/community/press-kit.md` | From #68: the permission wording. |

Decide:

1. Merge order: #68 first, then #69 (it is stacked on #68; GitHub retargets it to `main` when #68 merges).
2. Terms and Registration redirect to About for now. `/tos`, `/privacy` and `/auth/login` exist in the website's source, but returned 404 on the live
   kog.tw when I checked, so I did not point at them. Change the redirects in `astro.config.mjs` when they are live.
3. Publishing: today Cloudflare Pages serves the site (DNS `community.kog.tw` is a proxied CNAME to `community-anz.pages.dev`); GitHub Pages is set to "workflow" but had no workflow. This pull request adds the GitHub Pages deploy (main only, built once) and `public/CNAME`, but does not touch DNS. Switching is three steps in the infra repository, in order, listed in `docs/REWORK-PLAN.md` ("How it is published"). Do you want the switch?
4. Russian pages are kept with a "not maintained" banner. Turkish has no pages.
