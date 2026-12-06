// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Головний домен сайту. Від нього будуються canonical, sitemap і Open Graph.
const SITE_URL = 'https://ringic.com.ua';

export default defineConfig({
  site: SITE_URL,
  // Усі адреси закінчуються на «/»: /rings/, /product/kulon-smailyk/.
  // Одна форма адреси = немає дублікатів сторінок.
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
