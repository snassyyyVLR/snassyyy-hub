# Snassyyy Hub

Personal portfolio for Snassyyy: game dev, software dev and websites.
A static [Astro](https://astro.build) site with a dark-first look, a wall of post-it projects, a small cat peeking over the hero terminal, and the Ko-fi overlay widget.

## Features

- **Hero** with a short intro, a fake terminal card and a cat sitting on it. Click the cat and it wiggles and pops a little heart.
- **Post-it project wall**: every project is a sticky note. **All / Public / Private** filter buttons update the wall and a live count.
- **Live GitHub projects**: on load, the wall merges repos from two places into extra post-its: `public/projects.json` (rebuilt by the **Sync projects** GitHub Action, which can see private repositories and forks) and the public GitHub API for `snassyyyVLR` (so a freshly tagged public repo appears without waiting for the sync). Only repos carrying the topic `portfolio` are added; pinned projects from `src/data/site.ts` stay in place and are never duplicated. If the requests fail or JavaScript is off, the pinned cards are still there.
- **About** section, **social** cards (X, YouTube, Twitch, Instagram) plus community pills (VortexStrike Discord, GitHub).
- **Support / Ko-fi** section with a direct link to Ko-fi and the floating overlay button.
- **Dark and light theme** following the OS setting through `prefers-color-scheme` (no manual toggle): dark is the default design, light is the same layout on an off-white canvas.
- **Reduced-motion support**: with `prefers-reduced-motion: reduce`, smooth scrolling is off, transitions and the wiggle are near-instant, and the heart pops without floating.
- **SEO / sharing**: title, description, canonical URL, Open Graph and Twitter card meta, `robots.txt`, `/sitemap-index.xml` from `@astrojs/sitemap`, and JSON-LD `Person` data.

## Getting started

Requires **Node.js 22 or newer** and npm.

```bash
npm install      # install dependencies
npm run dev      # start the local dev server
npm run build    # build the static site into dist/
npm run preview  # preview the built site locally
npm run check    # run astro check (Astro / TypeScript diagnostics)
```

## Project structure

```text
.github/workflows/  sync-projects.yml: rebuilds public/projects.json on a schedule / on demand
public/             static files served as-is (favicons, og-image, robots.txt, projects.json)
scripts/            sync-projects.mjs: lists the repos tagged `portfolio` (private ones included)
src/
  components/       Header, Footer, PostIt card, Cat and Icon inline SVG components
  data/site.ts      every fact on the page: profile, GitHub settings, socials, communities, pinned projects
  layouts/          Base.astro: <head> meta, Inter font, global CSS, skip link
  pages/            index.astro: the single page, the post-it card template and the inline scripts
  styles/           global.css: design tokens, dark + light themes, all styling
astro.config.mjs    site URL, static output, sitemap integration
```

## Editing content

- **Text, links and projects** live in `src/data/site.ts`: the `site` object (name, title, description, URL, locale), the `github` object (`user` and the `topic` that opts a public repo into the wall), the `socials` and `communities` lists, the `projects` list (each card's title, kind, blurb, stack, status, links, colour tone, tilt and doodle) and the filter list.
- **Adding a project** has two routes:
  1. Pin it: add an entry to `projects` in `src/data/site.ts`. Use this for private or invite-only work, or when you want a custom blurb, colour and link labels.
  2. Let GitHub do it: set the topic `portfolio` on a repository (`github.topic`). Public repos, private repos and forks all work. The post-it takes the repo name, description, language, last push date and links to the repo and its homepage; private repos only get a link when they have a homepage, so the site never points at a 404. If a pinned entry has the same `repo` name, the pinned card wins and the repo is skipped.

## Private repos and forks: the sync Action

The public GitHub API never lists private repositories, so private repos are read by [`.github/workflows/sync-projects.yml`](.github/workflows/sync-projects.yml) and written to `public/projects.json`. It runs on a schedule (every 6 hours), when the script or workflow changes, and on demand from the Actions tab.

One-time setup so the sync can read private repos:

1. Create a token that can read your repositories: a fine-grained token with **Metadata: Read-only** (plus **Contents: Read-only** to be safe) and access to **All repositories**, or a classic token with the `repo` scope.
2. In the repository: **Settings → Secrets and variables → Actions → New repository secret**, name `PROJECTS_TOKEN`, paste the token.
3. Run **Sync projects** from the Actions tab (or wait for the schedule). Without the secret the workflow skips the sync with a warning and the site falls back to public repos only.

To refresh the wall right after tagging a repo, run the workflow manually (Actions → Sync projects → Run workflow). The local run is `PROJECTS_TOKEN=<token> node scripts/sync-projects.mjs`.
- **Colours and design tokens** live at the top of `src/styles/global.css`: the `:root` block is the dark theme, and the `@media (prefers-color-scheme: light)` block right below it overrides the same variables for light. Post-it paper colours are the `--note-*` variables on `.postit` and `.tone-*`.

## Deploying

The site is fully static, so any static host works.

- **Vercel (recommended):** import the repository, pick the **Astro** framework preset, build command `npm run build`, output directory `dist`, Node.js 22. Add `snassyyy.eu` as the project domain.
- **Cloudflare Pages / Netlify:** the same build command (`npm run build`) and the same output directory (`dist`); select Node 22 in the project settings.
- **Custom domain:** the production URL is written in three places and all three must change together: `site` in `astro.config.mjs`, `site.url` in `src/data/site.ts` (currently `https://snassyyy.eu`), and the `Sitemap:` line in `public/robots.txt`.
- The sitemap is generated at `/sitemap-index.xml` by `@astrojs/sitemap`.

## Accessibility & motion

- Visible focus outline on keyboard-focused elements (`:focus-visible`).
- A "Skip to content" link as the first focusable element, jumping to `<main>`.
- Text on the page (headings, body, buttons, filter buttons, social cards, post-it text, ink on every post-it tone) meets WCAG 2.1 AA contrast in both themes; the accent is used for decoration and for text only where it clears 4.5:1. Interactive elements carry text labels, never colour alone.
- With `prefers-reduced-motion: reduce`, smooth scrolling is turned off, animations and transitions are reduced to a near-instant duration, and the cat stops wiggling.
- The filter buttons expose `aria-pressed`, and the wall counter is an `aria-live="polite"` region.
- Live GitHub data is written into the page as text only (never `innerHTML`) and only `http(s)` links are accepted from repo metadata.

## Sources

Every external link shown on the site, as recorded in `src/data/site.ts`:

| What it is | URL |
| --- | --- |
| X / Twitter profile | https://x.com/snassyyyVLR |
| YouTube channel | https://www.youtube.com/@Snassyyy |
| Twitch channel | https://www.twitch.tv/snassyyy |
| Instagram profile | https://www.instagram.com/snassyyy |
| VortexStrike Discord (community pill and beta invite) | https://discord.gg/jeMjK5V6E2 |
| Divia Widget APK download (v1.8.0) | https://github.com/snassyyyVLR/divia-widget/releases/download/release-1.8.0/DiviaWidget-release-1.8.0.apk |
| Divia Widget source code | https://github.com/snassyyyVLR/divia-widget |
| LLCER Revise live site | https://llcer-revise.vercel.app |
| LLCER Revise source code | https://github.com/snassyyyVLR/llcer-revise |
| Snassyyy's Place live site | https://snassyyys-place.vercel.app |

## Credits

- **Font:** Inter Variable, self-hosted through `@fontsource-variable/inter` and licensed under the SIL Open Font License 1.1. Monospace text uses the system mono stack.
- **Icons and illustrations:** all cat drawings and icons are custom inline SVG in `src/components` (`Cat.astro`, `Icon.astro`). No third-party icon set.
- **Ko-fi overlay widget:** the floating "Support me" button is the script at https://storage.ko-fi.com/cdn/scripts/overlay-widget.js, embedded verbatim in `src/pages/index.astro`.

## License

Personal project, all rights reserved unless otherwise stated.
