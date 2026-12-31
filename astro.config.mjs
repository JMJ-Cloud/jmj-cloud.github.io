// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Sitemap dates come from frontmatter: `updated` when set, otherwise `date`
const COLLECTIONS = { blog: 'blog', projects: 'projects', services: 'ai-for-oracle' };

/** @type {Map<string, string>} */
const lastModified = new Map();
for (const [collection, path] of Object.entries(COLLECTIONS)) {
  const folder = new URL(`./src/content/${collection}/`, import.meta.url);
  for (const file of readdirSync(folder).filter((name) => name.endsWith('.md'))) {
    const frontmatter = readFileSync(new URL(file, folder), 'utf8').split(/^---$/m)[1] ?? '';
    const date =
      frontmatter.match(/^updated: *(\S+)/m)?.[1] ?? frontmatter.match(/^date: *(\S+)/m)?.[1];
    if (date) lastModified.set(`/${path}/${file.replace(/\.md$/, '')}/`, date);
  }
}

// https://astro.build/config
export default defineConfig({
  site: 'https://jmjcloud.com',
  integrations: [
    sitemap({
      serialize(item) {
        const date = lastModified.get(new URL(item.url).pathname);
        return date ? { ...item, lastmod: new Date(date).toISOString() } : item;
      },
    }),
  ],
  redirects: {
    '/projects/digital-galvanizing-system': '/projects/galvanizing-operations-platform/',
  },
});
