# Roadmap ideas: drafts for the owner's review

The roadmap page of kog.tw is being replaced by GitHub. Its 12 items become **ideas in Discussions**, not
issues and not plans. Nothing here is created until a file is moved from `draft/` to `approved/` in a pull
request; the workflow `import-ideas.yml` then creates one Discussion per approved file (category `Ideas`,
label `proposal`), once. Merging the drafts creates nothing.

| # | Original sentence on kog.tw | Draft | Changed or dropped, and why |
| --- | --- | --- | --- |
| 1 | Accounts and protection: sign in with Discord, no passwords to store, finishes tied to your account | `01-sign-in-and-protection` | "no passwords to store" dropped: implementation detail |
| 2 | Coins, levels and ranking: coins and XP, levels 1-50 then prestige, a background skill rating | `02-coins-and-levels` | exact level range and "background skill rating" dropped: internal |
| 3 | Medals, ranks and achievements | `03-medals-and-achievements` | unchanged in substance |
| 4 | Quests and shop: coins "never bought with real money" | `04-quests-and-shop` | the "never bought" sentence is a policy: left out until the owner states it |
| 5 | Clan system: roles, ranks, permissions, clan chat, shared bank and bonus rates | `05-clans` | "bank and rates" shortened to "shared bonuses" |
| 6 | Clan wars: head-to-head, optional prize pools | `06-clan-wars` | "prize pools" dropped: a promise |
| 7 | Seasons, tournaments and events: three-month seasons | `07-seasons-and-events` | "three-month" dropped: a date-like promise |
| 8 | Anticheat: zero tolerance, removes the team's finish, real penalties | `08-fair-play` | rewritten: "zero tolerance" and the penalties are policy, not an idea |
| 9 | Maps: faster HTTP downloads, tester onboarding, ratings and feedback | `09-maps` | "HTTP downloads" dropped: internal |
| 10 | Servers: accounted servers, more regions, clear server types | `10-more-regions` | "accounted servers" dropped: internal |
| 11 | Website: live status, rankings, account services, ticket system | none | dropped: describes the site as it is today |
| 12 | Transparency: how KoG is run, moderator figures, dated record of decisions | none | dropped: this is what the site and `decisions/` do now |

Review each draft as a public sentence: no host names, no staff names, no promises, nothing internal.
`.github/workflows/check-public.yml` rejects the obvious patterns.
