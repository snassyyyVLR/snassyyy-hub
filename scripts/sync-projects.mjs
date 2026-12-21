#!/usr/bin/env node
// Builds public/projects.json from the repositories that carry the `portfolio` topic.
//
// Run by .github/workflows/sync-projects.yml with the PROJECTS_TOKEN secret, because
// the public GitHub API never lists private repositories. Can also be run locally:
//
//   PROJECTS_TOKEN=<token with repo read> node scripts/sync-projects.mjs
//
// Only a small, public-safe subset of each repository is written out: name, description,
// language, homepage, last push date and the public/private flag. Private repositories get
// no html_url so the site never links to a page visitors cannot open.

import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OWNER = (process.env.PROJECTS_OWNER || 'snassyyyVLR').trim();
const TOPIC = (process.env.PROJECTS_TOPIC || 'portfolio').trim().toLowerCase();
const TOKEN = (process.env.PROJECTS_TOKEN || process.env.GH_TOKEN || '').trim();
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'projects.json');

if (!TOKEN) {
  console.error('sync-projects: PROJECTS_TOKEN is not set. Add it as a repository secret so private repos can be listed.');
  process.exit(1);
}

const headers = {
  Accept: 'application/vnd.github+json',
  Authorization: `Bearer ${TOKEN}`,
  'User-Agent': `${OWNER}-project-sync`,
};

async function listRepos() {
  const repos = [];
  for (let page = 1; page <= 10; page++) {
    const url = `https://api.github.com/user/repos?affiliation=owner&visibility=all&per_page=100&sort=pushed&page=${page}`;
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error(`GitHub API ${res.status}: ${(await res.text()).slice(0, 200)}`);
    const batch = await res.json();
    if (!Array.isArray(batch)) throw new Error('Unexpected GitHub response');
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos;
}

/** Normalises the em/en dashes people write in repo descriptions into plain hyphens. */
function clean(value) {
  return String(value || '')
    .replace(/\s*[\u2014\u2013]\s*/g, ' - ')
    .replace(/\s+/g, ' ')
    .trim();
}

const repos = await listRepos();
const projects = repos
  .filter((r) => Array.isArray(r.topics) && r.topics.map((t) => String(t).toLowerCase()).includes(TOPIC))
  .map((r) => {
    const isPrivate = r.visibility === 'private' || r.private === true;
    return {
      name: r.name,
      description: clean(r.description),
      language: r.language || '',
      homepage: clean(r.homepage),
      html_url: isPrivate ? '' : r.html_url,
      pushed_at: r.pushed_at || '',
      visibility: isPrivate ? 'private' : 'public',
      fork: Boolean(r.fork),
    };
  })
  .sort((a, b) => String(b.pushed_at).localeCompare(String(a.pushed_at)));

const payload = {
  generatedAt: new Date().toISOString(),
  owner: OWNER,
  topic: TOPIC,
  projects,
};

// Keep the old timestamp when nothing else changed, so the workflow only commits real updates.
let previous = null;
try {
  previous = JSON.parse(await readFile(OUT, 'utf8'));
} catch {
  /* first run, nothing to compare against */
}
const unchanged =
  previous &&
  previous.owner === payload.owner &&
  previous.topic === payload.topic &&
  JSON.stringify(previous.projects) === JSON.stringify(payload.projects);
if (unchanged && previous.generatedAt) payload.generatedAt = previous.generatedAt;

await writeFile(OUT, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
console.log(
  `projects.json ${unchanged ? 'unchanged' : 'written'}: ${projects.length} repo(s) tagged "${TOPIC}" ` +
    `(${projects.filter((p) => p.visibility === 'private').length} private, ${projects.filter((p) => p.fork).length} fork(s))`
);
