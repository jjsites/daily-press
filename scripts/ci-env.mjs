// Prints BASE_PATH and SITE_URL for GitHub Actions ($GITHUB_ENV).
// Custom domain in site.config.json wins, otherwise the repo name is the base path.
import { config } from './site.mjs';

const repo = (process.env.GITHUB_REPOSITORY || '').split('/')[1] || '';
const base = config.customDomain ? '/' : `/${repo}/`;
console.log(`BASE_PATH=${base}`);
if (config.customDomain) console.log(`SITE_URL=https://${config.customDomain}`);
