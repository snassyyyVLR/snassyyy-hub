// Every fact on the page lives here. Edit this file to update the site.
// Sources for each link are recorded in README.md ("Sources").

export type Social = {
  label: string;
  href: string;
  handle: string;
  /** short blurb shown under the handle */
  note: string;
  /** icon id, rendered by <CatIcon /> */
  icon: 'x' | 'youtube' | 'twitch' | 'instagram' | 'discord' | 'github';
  /** cat-themed hover colour */
  tint: string;
};

export type Project = {
  id: string;
  title: string;
  /** one-liner that fits on a post-it */
  blurb: string;
  /** 0 = completely private (no repo link), 1 = repo only, 2 = live/link */
  visibility: 'public' | 'private';
  /** language/tech shown as a pen note */
  stack: string;
  /** status line, e.g. "In beta" */
  status: string;
  links: { label: string; href: string; primary?: boolean }[];
  /** post-it colour key */
  tone: 'pink' | 'peach' | 'butter' | 'mint' | 'lilac';
  /** slight rotation in degrees for the post-it wall */
  tilt: number;
  /** emoji-free cat doodle id */
  doodle: 'cat-loaf' | 'cat-paw' | 'cat-cup' | 'cat-yarn' | 'cat-wink';
  /** repo name on GitHub, if any (used for the link) */
  repo?: string;
};

export const site = {
  name: 'Snassyyy',
  title: 'Snassyyy — game dev, software dev, websites',
  tagline: 'Game dev, software dev, and website dev — with a cat on the keyboard.',
  description:
    'Snassyyy builds games, small software tools and websites. A cozy corner of the internet with pastel pinks, warm whites and post-it notes.',
  url: 'https://snassyyy-hub.vercel.app',
  locale: 'en',
  author: 'Snassyyy',
  location: 'France',
};

export const socials: Social[] = [
  {
    label: 'X / Twitter',
    href: 'https://x.com/snassyyyVLR',
    handle: '@snassyyyVLR',
    note: 'Devlogs, VALORANT clips, whatever I am building.',
    icon: 'x',
    tint: 'var(--pink-deep)',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@Snassyyy',
    handle: '@Snassyyy',
    note: 'VortexStrike devlogs and gameplay videos.',
    icon: 'youtube',
    tint: 'var(--peach)',
  },
  {
    label: 'Twitch',
    href: 'https://www.twitch.tv/snassyyy',
    handle: 'snassyyy',
    note: 'VALORANT streams and ranked suffering, comfort edition.',
    icon: 'twitch',
    tint: 'var(--lilac)',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/snassyyy',
    handle: '@snassyyy',
    note: 'Photos and little moments between projects.',
    icon: 'instagram',
    tint: 'var(--butter)',
  },
];

/** Extra communities, shown as small pills under the socials. */
export const communities = [
  {
    label: 'VortexStrike Discord',
    href: 'https://discord.gg/jeMjK5V6E2',
    note: 'Private beta keys and dev chatter',
  },
];

export const projects: Project[] = [
  {
    id: 'divia-widget',
    title: 'Divia Widget',
    blurb:
      'Live bus & tram departures for Dijon, right on your home screen. A zero-dependency Android widget that talks straight to the official open-data feed.',
    visibility: 'public',
    stack: 'Java · Android',
    status: 'v1.8.0 — shipping',
    tone: 'peach',
    tilt: -2.4,
    doodle: 'cat-loaf',
    repo: 'divia-widget',
    links: [
      {
        label: 'Download APK',
        href: 'https://github.com/snassyyyVLR/divia-widget/releases/download/release-1.8.0/DiviaWidget-release-1.8.0.apk',
        primary: true,
      },
      { label: 'Source', href: 'https://github.com/snassyyyVLR/divia-widget' },
    ],
  },
  {
    id: 'llcer-revise',
    title: 'LLCER Revise',
    blurb:
      'A private revision-and-discussion platform for a class: students share markdown lessons, chat almost in real time, and generate revision sheets with a free AI quota or their own key.',
    visibility: 'public',
    stack: 'Next.js 14 · TypeScript · Firebase',
    status: 'Live',
    tone: 'butter',
    tilt: 1.8,
    doodle: 'cat-paw',
    repo: 'llcer-revise',
    links: [
      { label: 'Open site', href: 'https://llcer-revise.vercel.app', primary: true },
      { label: 'Source', href: 'https://github.com/snassyyyVLR/llcer-revise' },
    ],
  },
  {
    id: 'snassyyys-place',
    title: "Snassyyy's Place",
    blurb:
      'Free Valorant coaching for players who are genuinely hardstuck — slot booking, reviews and a dashboard, with a dark-and-gold Valorant-flavoured design system.',
    visibility: 'private',
    stack: 'Next.js 16 · TypeScript · Firebase · PWA',
    status: 'Live — 10 € Express Coaching',
    tone: 'pink',
    tilt: 2.6,
    doodle: 'cat-cup',
    links: [{ label: 'Snassyyy\'s Place', href: 'https://snassyyys-place.vercel.app', primary: true }],
  },
  {
    id: 'vortexstrike',
    title: 'VortexStrike',
    blurb:
      'A Unity arena shooter in private beta. Testers get a beta key, the launcher exchanges it for a machine-bound session, pulls the newest build and launches the game.',
    visibility: 'private',
    stack: 'Unity 6000.6 · C# · WPF launcher',
    status: 'Private beta',
    tone: 'lilac',
    tilt: -1.6,
    doodle: 'cat-wink',
    links: [{ label: 'Join the beta on Discord', href: 'https://discord.gg/jeMjK5V6E2', primary: true }],
  },
  {
    id: 'dsh-config-bridge',
    title: 'DSH Config Bridge',
    blurb:
      'A small tool that carries one computer\'s DeepSeek Harness setup to another, so both machines run the same profile, plugins and skills.',
    visibility: 'private',
    stack: 'PowerShell · Node.js · git',
    status: 'Private — personal tooling',
    tone: 'mint',
    tilt: 1.2,
    doodle: 'cat-yarn',
    links: [{ label: 'Ask me about it', href: 'https://x.com/snassyyyVLR', primary: true }],
  },
];

// Used by the post-it wall filter. Kept as a separate list so the button order
// is stable and readable.
export const filters = [
  { id: 'all', label: 'All post-its' },
  { id: 'public', label: 'Public' },
  { id: 'private', label: 'Private' },
] as const;
