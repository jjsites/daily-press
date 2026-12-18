// Shared helpers for build scripts. Everything reads from site.config.json.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const config = JSON.parse(readFileSync(resolve(root, 'site.config.json'), 'utf8'));

/** Base path, e.g. "/<repo>/" on GitHub Pages or "/" on a custom domain. */
export const basePath = process.env.BASE_PATH || '/';

/** Absolute site origin + base, no trailing slash. One place decides this. */
export function siteUrl() {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '');
  if (config.customDomain) return `https://${config.customDomain}`;
  const repo = process.env.GITHUB_REPOSITORY;
  if (repo) {
    const [owner, name] = repo.split('/');
    return `https://${owner.toLowerCase()}.github.io/${name}`;
  }
  return `http://localhost:4173${basePath}`.replace(/\/$/, '');
}
