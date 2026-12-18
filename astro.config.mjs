// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// 部署到 https://<用户名>.github.io 时 base 保持 '/'
// 若仓库不叫 <用户名>.github.io（例如叫 blog），把 base 改成 '/blog'
export default defineConfig({
  site: 'https://kellyjqw.github.io',
  base: '/',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: { light: 'vitesse-light', dark: 'vitesse-dark' },
      wrap: true,
    },
  },
});
