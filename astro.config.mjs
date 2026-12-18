// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Головний домен сайту. Від нього будуються canonical, sitemap і Open Graph.
const SITE_URL = 'https://ringic.com.ua';

// Зовнішні посилання в статтях і описах (markdown) відкриваються в новій вкладці,
// як і решта зовнішніх посилань на сайті.
function rehypeExternalLinks() {
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a') {
      const href = String(node.properties?.href ?? '');
      if (/^https?:\/\//.test(href) && !href.startsWith(SITE_URL)) {
        node.properties.target = '_blank';
        node.properties.rel = ['noopener'];
      }
    }
    (node.children ?? []).forEach(walk);
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site: SITE_URL,
  // Усі адреси закінчуються на «/»: /rings/, /product/kulon-smailyk/.
  // Одна форма адреси = немає дублікатів сторінок.
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { rehypePlugins: [rehypeExternalLinks] },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
