// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import { defaultLocale, locales } from './src/i18n/locales.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://junkawasaki.com',
  output: 'static',
  i18n: {
    defaultLocale,
    locales,
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  integrations: [mdx(), react()],
  markdown: {
    shikiConfig: {
      // ライトモードとダークモードの両方のテーマを設定
      themes: {
        light: 'github-light',
        dark: 'github-dark'
      }
    }
  },
  vite: {
    plugins: [tailwindcss()],
    css: {
      postcss: {
        plugins: []
      }
    }
  }
});