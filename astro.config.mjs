import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` to the final domain before deploying (also update src/data/site.ts and public/robots.txt)
const SITE = 'https://alina-portfolio.netlify.app';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const path = new URL(item.url).pathname;
        item.lastmod = new Date().toISOString();
        if (path === '/') { item.priority = 1.0; item.changefreq = 'weekly'; }
        else if (path.startsWith('/services/')) { item.priority = 0.9; item.changefreq = 'monthly'; }
        else { item.priority = 0.7; item.changefreq = 'monthly'; }
        return item;
      },
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto', format: 'directory' },
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
});
