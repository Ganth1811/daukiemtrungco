import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Đổi "site" thành domain thật của bạn trước khi deploy (giúp sitemap.xml đúng URL)
export default defineConfig({
  site: 'https://ganth1811.github.io',
  base: '/daukiemtrungco',
  integrations: [mdx(), sitemap()],
});
