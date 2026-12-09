import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://chatadditions.github.io',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'ChatAdditions',
      description: 'Configure and use ChatAdditions to moderate voice and text chat on an AMX Mod X server.',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        'ru-ru': { label: 'Русский', lang: 'ru' },
      },
      social: [{ icon: 'github', label: 'ChatAdditions on GitHub', href: 'https://github.com/ChatAdditions/ChatAdditions_AMXX' }],
      customCss: ['./src/styles/chat.css'],
      components: { Head: './src/components/Head.astro', Footer: './src/components/Footer.astro' },
      sidebar: [
        { label: 'Overview', translations: { ru: 'Обзор' }, slug: '' },
        { label: 'Install and update', translations: { ru: 'Установка и обновление' }, slug: 'install' },
        { label: 'Modules and configuration', translations: { ru: 'Модули и настройка' }, slug: 'configuration' },
      ],
    }),
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', 'ru-ru': 'ru' } },
    }),
  ],
});
