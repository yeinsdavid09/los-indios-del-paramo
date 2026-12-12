// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import { locales, defaultLocale } from './src/i18n/config.ts';

// https://astro.build/config
export default defineConfig({
  // Set per client to the production domain, e.g. 'https://marcaejemplo.com'.
  // Required for canonical URLs, hreflang links, og:image and the sitemap.
  // Temporary Cloudflare address: replace it when the group has its own domain.
  site: 'https://los-indios-del-paramo.yeinsdavid09.workers.dev',
  output: 'static',

  // Self-hosted at build time (D-016). Display: Anybody with its width axis; body: Literata.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Anybody',
      cssVariable: '--font-display',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      stretch: '50% 150%',
      // Without this the Google provider serves only the weight axis and wdth does nothing.
      options: { experimental: { variableAxis: { wdth: [['50', '150']] } } },
      fallbacks: ['Arial Narrow', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Literata',
      cssVariable: '--font-body',
      weights: ['400 700'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
  ],
  integrations: [
    react(),
    {
      name: 'warn-missing-site',
      hooks: {
        'astro:config:done': ({ config, logger }) => {
          if (!config.site) logger.warn('`site` is not set: no canonical, hreflang, og:image or sitemap. Set it before delivery.');
        },
      },
    },
    sitemap({
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(locales.map((locale) => [locale, locale])),
      },
    }),
  ],

  i18n: {
    locales: [...locales],
    defaultLocale,
    routing: { prefixDefaultLocale: false },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
