// Every fact on the page lives here. Edit this file to update the site.
// Sources for each link are recorded in README.md ("Sources").

export type Social = {
  label: string;
  href: string;
  handle: string;
  /** one short line shown under the handle */
  note: string;
  /** icon id, rendered by <Icon /> */
  icon: 'x' | 'youtube' | 'twitch' | 'instagram' | 'discord' | 'github';
};

export type Project = {
  id: string;
  title: string;
  /** short label above the title, e.g. "Android widget" */
  kind: string;
  /** one-liner that fits on a post-it */
  blurb: string;
  visibility: 'public' | 'private';
  /** language/tech shown as a pen note */
  stack: string;
  /** status line, e.g. "Live" */
  status: string;
  links: { label: string; href: string; primary?: boolean }[];
  /** post-it colour key */
  tone: 'pink' | 'peach' | 'butter' | 'mint' | 'lilac';
  /** slight rotation in degrees for the post-it wall */
  tilt: number;
  /** cat doodle id */
  doodle: 'cat-loaf' | 'cat-paw' | 'cat-cup' | 'cat-yarn' | 'cat-wink';
  /** repo name on GitHub, if any (used for the link and for de-duplicating the live fetch) */
  repo?: string;
};

export const site = {
  name: 'Snassyyy',
  title: 'Snassyyy · game dev, software dev, websites',
  description:
    "Snassyyy makes games, small tools and websites. What I've built, where to find me and how to support the projects.",
  url: 'https://snassyyy.eu',
  locale: 'en',
  author: 'Snassyyy',
  location: 'France',
};

/** The GitHub account the post-it wall pulls repositories from. */
export const github = {
  user: 'snassyyyVLR',
  /** repos (public, private or forks) only show up on the wall when they carry this topic */
  topic: 'portfolio',
};

export const socials: Social[] = [
  {
    label: 'X / Twitter',
    href: 'https://x.com/snassyyyVLR',
    handle: '@snassyyyVLR',
    note: "Devlogs, Valorant clips and whatever I'm working on.",
    icon: 'x',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@Snassyyy',
    handle: '@Snassyyy',
    note: 'VortexStrike devlogs and gameplay.',
    icon: 'youtube',
  },
  {
    label: 'Twitch',
    href: 'https://www.twitch.tv/snassyyy',
    handle: 'snassyyy',
    note: 'Valorant streams, mostly ranked.',
    icon: 'twitch',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/snassyyy',
    handle: '@snassyyy',
    note: 'Photos and random bits between projects.',
    icon: 'instagram',
  },
];

/** Extra links, shown as small pills under the socials. */
export const communities = [
  {
    label: 'VortexStrike Discord',
    href: 'https://discord.gg/jeMjK5V6E2',
    note: 'beta keys and dev chat',
  },
];

/**
 * Pinned projects. These are always on the wall (private ones included);
 * public GitHub repos tagged with `github.topic` are added on top at runtime.
 */
export const projects: Project[] = [
  {
    id: 'divia-widget',
    title: 'Divia Widget',
    kind: 'Android widget',
    blurb:
      "Bus and tram times for Dijon on your home screen. The widget reads the city's open data feed directly.",
    visibility: 'public',
    stack: 'Java · Android',
    status: 'v1.8.0',
    tone: 'peach',
    tilt: -1.4,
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
    kind: 'Class project',
    blurb:
      'A revision site for my class. Students share markdown lessons, chat in near real time and generate revision sheets with a free AI quota or their own key.',
    visibility: 'public',
    stack: 'Next.js 14 · TypeScript · Firebase',
    status: 'Live',
    tone: 'butter',
    tilt: 1.1,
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
    kind: 'Coaching site',
    blurb:
      'Valorant coaching for players stuck in their rank. Session booking, VOD reviews and a dashboard, in dark and gold.',
    visibility: 'private',
    stack: 'Next.js 16 · TypeScript · Firebase · PWA',
    status: 'Express Coaching, 10 €',
    tone: 'pink',
    tilt: 1.5,
    doodle: 'cat-cup',
    repo: 'snassyyys-place',
    links: [
      { label: "Snassyyy's Place", href: 'https://snassyyys-place.vercel.app', primary: true },
    ],
  },
  {
    id: 'vortexstrike',
    title: 'VortexStrike',
    kind: 'Unity game',
    blurb:
      'A Unity arena shooter in private beta. Testers get a key, the launcher trades it for a machine-bound session, downloads the latest build and starts the game.',
    visibility: 'private',
    stack: 'Unity 6000.6 · C# · WPF launcher',
    status: 'Private beta',
    tone: 'lilac',
    tilt: -1,
    doodle: 'cat-wink',
    repo: 'vortexstrike',
    links: [
      { label: 'Join the beta on Discord', href: 'https://discord.gg/jeMjK5V6E2', primary: true },
    ],
  },
  {
    id: 'dsh-config-bridge',
    title: 'DSH Config Bridge',
    kind: 'Personal tool',
    blurb:
      'Copies my DeepSeek Harness setup from one computer to another so both machines run the same profile, plugins and skills.',
    visibility: 'private',
    stack: 'PowerShell · Node.js · git',
    status: 'Private',
    tone: 'mint',
    tilt: 0.8,
    doodle: 'cat-yarn',
    repo: 'dsh-config-bridge',
    links: [{ label: 'Ask me about it', href: 'https://x.com/snassyyyVLR', primary: true }],
  },
];

// Used by the post-it wall filter. Kept as a separate list so the button order
// is stable and readable.
export const filters = [
  { id: 'all', label: 'All' },
  { id: 'public', label: 'Public' },
  { id: 'private', label: 'Private' },
] as const;
