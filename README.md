# KoG Community

The source of [community.kog.tw](https://community.kog.tw): everything about the King of Gores community, the project and its
history, in the open on GitHub. The game and the leaderboards are on [kog.tw](https://kog.tw).

It is an [Astro](https://astro.build) site built with [Starlight](https://starlight.astro.build). Pages are Markdown or MDX files in
`src/content/docs/`. English is the main language; Russian has some translated pages, and every other page falls back to English
with a notice.

## What is here

| Path | Content |
| --- | --- |
| `src/content/docs/` | The pages: rules, roles, guides, changelog, roadmap, press kit, blog, legal text |
| `decisions/` | Decisions that affect players, one short dated file each (see `decisions/README.md`) |
| `roadmap-import/` | Idea drafts for the roadmap |
| `public/` | Fonts, logos, the social image, `robots.txt` |
| `src/styles/` | The theme: KoG orange, Saira and Saira Condensed, dark and light |
| `docs/REWORK-PLAN.md` | The audit and plan behind the 2026 rework |

## Run it locally

You need [Bun](https://bun.sh).

```sh
bun install
bun run dev      # http://localhost:4321
bun run build    # type check, build, and link check; the site is in dist/
bun run preview  # serve dist/
.github/scripts/check-public.sh decisions roadmap-import docs
```

The same checks run on every pull request: public-file check, build with internal link check, and an accessibility check
(`bunx pa11y-ci`, needs Chrome, against `bun run preview`).

## Change a page

1. Open an [issue](https://github.com/KoG-teeworlds/community/issues/new/choose) or go straight to a pull request. Every page has an "Edit page" link.
2. Branch from `main`, change the file, run `bun run build`.
3. Open a pull request. Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) (see [CONTRIBUTING.md](CONTRIBUTING.md)).

## Add a decision

Decisions that affect players are written down as short dated entries in the `decisions/` folder, added by a reviewed change.
Copy `decisions/_template.md` to `decisions/NNNN-short-title.md` and open a pull request. Do not put internal host names, addresses
or tokens in it: `check-public.sh` rejects them.

## Privacy

The site sets no cookies, has no analytics and loads nothing from other websites. Fonts are served from `public/fonts/`.

## Other

- Found a bug on the game, the servers or a map? [Open a bug report](https://github.com/KoG-teeworlds/community/issues/new?template=bug_report.yml).
- Security problems: see [SECURITY.md](SECURITY.md), not an issue.
- Bans and account problems are handled privately through a ticket on kog.tw.
- Questions: [discord.kog.tw](https://discord.kog.tw)

## License

[MIT](LICENSE). Contributions fall under [LEGAL.md](LEGAL.md). The Saira fonts are under the SIL Open Font License (`public/fonts/LICENSE-saira.txt`).
The King of Gores name and logo are not covered by the MIT license; see the [press kit](https://community.kog.tw/community/press-kit/).
