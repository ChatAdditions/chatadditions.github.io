import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://chatadditions.github.io',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'ChatAdditions',
      logo: { src: './src/assets/chat-brand.png' },
      favicon: '/favicon.png',
      description: 'Configure and use ChatAdditions to moderate voice and text chat on an AMX Mod X server.',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        ru: { label: 'Русский', lang: 'ru' },
      },
      social: [{ icon: 'github', label: 'ChatAdditions on GitHub', href: 'https://github.com/ChatAdditions/ChatAdditions_AMXX' }],
      customCss: ['./src/styles/chat.css'],
      components: { Head: './src/components/Head.astro', Footer: './src/components/Footer.astro' },
      sidebar: [
        { label: 'Overview', translations: { ru: 'Обзор' }, slug: '' },
        { label: 'Tutorials', translations: { ru: 'Уроки' }, items: [
          { label: 'First chat restriction', translations: { ru: 'Первое ограничение чата' }, slug: 'tutorials/first-gag' },
        ] },
        {
          label: 'How-to guides',
          translations: { ru: 'Практические руководства' },
          items: [
            { label: 'Install and update', translations: { ru: 'Установка и обновление' }, slug: 'install' },
            { label: 'Configuration overview', translations: { ru: 'Обзор настроек' }, slug: 'configuration' },
            { label: 'Module load order', translations: { ru: 'Порядок загрузки модулей' }, slug: 'configuration/modules' },
            { label: 'Core and logging', translations: { ru: 'Ядро и журналы' }, slug: 'configuration/core' },
            { label: 'Storage', translations: { ru: 'Хранилище' }, slug: 'configuration/storage' },
          ],
        },
        { label: 'Reference', translations: { ru: 'Справочник' }, items: [
          { label: 'CA Gag', slug: 'reference/ca-gag' },
        ] },
        { label: 'Explanation', translations: { ru: 'Объяснения' }, items: [
          { label: 'How ChatAdditions fits together', translations: { ru: 'Из чего состоит ChatAdditions' }, slug: 'concepts/chatadditions-layers' },
        ] },
      ],
    }),
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', ru: 'ru' } },
    }),
  ],
});
