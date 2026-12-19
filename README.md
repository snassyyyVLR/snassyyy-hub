# Snassyyy Hub

Snassyyy's cozy corner of the internet: a static [Astro](https://astro.build) portfolio for game dev, software dev and website dev.
Pastel pink, warm white and light brown, a wall of post-it projects, a cat you can pet, and a "cocoa evening" dark theme.

## Features

- **Hero** with a hand-drawn cat you can pet — click it and it wiggles and pops a little heart.
- **Post-it project wall**: every project is a tilted sticky note, with **All / Public / Private** filter buttons and a live count of what is shown.
- **About** section, **social** cards (X, YouTube, Twitch, Instagram) plus community pills.
- **Support / Ko-fi** section with a direct link to Ko-fi and the floating overlay button.
- **Light and dark theme** following your OS setting through `prefers-color-scheme` (no manual toggle): soft pastel by day, cocoa evening mode by night.
- **Reduced-motion support** for visitors who ask their system to tone animation down.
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
public/           static files served as-is (favicons, og-image, robots.txt)
src/
  components/     Header, Footer, PostIt card, Cat and Icon inline SVG components
  data/site.ts    every fact on the page: profile, socials, communities, projects
  layouts/        Base.astro — <head> meta, fonts, global CSS, skip link
  pages/          index.astro — the single page plus its inline filter and cat scripts
  styles/         global.css — design tokens, light + dark themes, all styling
astro.config.mjs  site URL, static output, sitemap integration
```

## Editing content

- **Text, links and projects** live in `src/data/site.ts`: the `site` object (name, title, description, URL, locale), the `socials` and `communities` lists, the `projects` list (each card's title, blurb, stack, status, links, colour tone, tilt and doodle) and the post-it filter list.
- **Colours and design tokens** live at the top of `src/styles/global.css`: the `:root` block is the light theme and the `@media (prefers-color-scheme: dark)` block right below it is the cocoa evening theme. Change those custom properties and the whole site follows.

## Deploying

The site is fully static, so any static host works.

- **Vercel (recommended):** import the repository, pick the **Astro** framework preset, build command `npm run build`, output directory `dist`, Node.js 22.
- **Cloudflare Pages / Netlify:** the same build command (`npm run build`) and the same output directory (`dist`); select Node 22 in the project settings.
- **Custom domain:** the production URL is written in three places and all three must change together: `site` in `astro.config.mjs`, `site.url` in `src/data/site.ts`, and the `Sitemap:` line in `public/robots.txt`.
- The sitemap is generated at `/sitemap-index.xml` by `@astrojs/sitemap`.

## Accessibility & motion

- Visible focus outline on keyboard-focused elements (`:focus-visible`).
- A "Skip to content" link as the first focusable element, jumping to `<main>`.
- Main body and heading text and post-it text meet WCAG AA contrast in both themes; interactive elements carry text labels, never colour alone.
- With `prefers-reduced-motion: reduce`, smooth scrolling is turned off, animations and transitions are reduced to a near-instant duration, the pop heart fades instead of floating, the cat stops wiggling, and the floating hero labels stop bobbing.
- The filter buttons expose `aria-pressed`, and the wall counter is an `aria-live="polite"` region.

## Sources

Every external link shown on the site, as recorded in `src/data/site.ts`:

| What it is | URL |
| --- | --- |
| X / Twitter profile | https://x.com/snassyyyVLR |
| YouTube channel | https://www.youtube.com/@Snassyyy |
| Twitch channel | https://www.twitch.tv/snassyyy |
| Instagram profile | https://www.instagram.com/snassyyy |
| VortexStrike Discord (community pill and beta invite) | https://discord.gg/jeMjK5V6E2 |
| Divia Widget — APK download (v1.8.0) | https://github.com/snassyyyVLR/divia-widget/releases/download/release-1.8.0/DiviaWidget-release-1.8.0.apk |
| Divia Widget — source code | https://github.com/snassyyyVLR/divia-widget |
| LLCER Revise — live site | https://llcer-revise.vercel.app |
| LLCER Revise — source code | https://github.com/snassyyyVLR/llcer-revise |
| Snassyyy's Place — live site | https://snassyyys-place.vercel.app |

## Credits

- **Fonts:** Caveat, Fredoka and Nunito, self-hosted through the `@fontsource-variable/*` packages and licensed under the SIL Open Font License 1.1.
- **Icons and illustrations:** all cat drawings and icons are custom inline SVG in `src/components` (`Cat.astro`, `Icon.astro`) — no third-party icon set.
- **Ko-fi overlay widget:** the floating "Support me" button is the script at https://storage.ko-fi.com/cdn/scripts/overlay-widget.js, embedded in `src/pages/index.astro`.

## License

Personal project — all rights reserved unless otherwise stated.
