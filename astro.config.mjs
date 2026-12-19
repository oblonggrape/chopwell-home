import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [starlight({
    title: 'Chopwell',
    description: 'Chop samples. Make beats. Keep it stupid simple, stupid. Chopwell is a native audio workstation for Mac, iPhone, and iPad, currently in TestFlight.',
    customCss: ['./src/styles/earth.css'],
    components: {
      Header: './src/components/Header.astro',
      MarkdownContent: './src/components/MarkdownContent.astro',
      Footer: './src/components/Footer.astro',
      PageTitle: './src/components/PageTitle.astro',
    },
    sidebar: [{ label: 'First steps', link: '/getting-started/' }],
    pagefind: false,
    head: [
      { tag: 'meta', attrs: { name: 'theme-color', content: '#1976D2' } },
      { tag: 'link', attrs: { rel: 'apple-touch-icon', href: `${(process.env.BASE_PATH || '').replace(/\/$/, '')}/apple-touch-icon.png` } },
    ],
    favicon: '/favicon.png',
  })],
});
