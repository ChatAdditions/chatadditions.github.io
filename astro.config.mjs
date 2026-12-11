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
          { label: 'Tutorials overview', translations: { ru: 'Все уроки' }, slug: 'tutorials' },
          { label: "Add your first gag menu preset", translations: { ru: "Первый шаблон для меню гагов" }, slug: 'tutorials/first-gag-menu-template' },
          { label: 'First chat restriction', translations: { ru: 'Первое ограничение чата' }, slug: 'tutorials/first-gag' },
          { label: 'Verify SQLite persistence', translations: { ru: 'Проверка сохранения в SQLite' }, slug: 'tutorials/verify-gag-persistence' },
          { label: 'Compare mute and gag', translations: { ru: 'Сравнение мута и гага' }, slug: 'tutorials/compare-mute-and-gag' },
        ] },
        { label: 'How-to guides', translations: { ru: 'Практические руководства' }, items: [
          { label: 'Guide overview', translations: { ru: 'Все руководства' }, slug: 'guides' },
          { label: "Require a rank or kill count for chat", translations: { ru: "Ограничение чата по рангу или числу убийств" }, slug: 'guides/configure-rank-restrictions' },
          { label: "Let gagged players request a review", translations: { ru: "Запрос на снятие гага" }, slug: 'guides/enable-ungag-requests' },
          { label: "Allow a chat command through CA Gag", translations: { ru: "Исключение для чат-команды при гаге" }, slug: 'guides/allow-a-chat-command-during-gag' },
          { label: "Give moderators only the gag permissions they need", translations: { ru: "Разделение прав модераторов CA Gag" }, slug: 'guides/separate-gag-moderator-access' },
          { label: "Configure ChatAdditions update notifications", translations: { ru: "Настройка уведомлений об обновлениях" }, slug: 'guides/configure-update-notifications' },
          { label: 'Install and update', translations: { ru: 'Установка и обновление' }, slug: 'install' },
          { label: 'Configuration overview', translations: { ru: 'Обзор настроек' }, slug: 'configuration' },
          { label: 'Module load order', translations: { ru: 'Порядок загрузки модулей' }, slug: 'configuration/modules' },
          { label: 'Core and logging', translations: { ru: 'Ядро и журналы' }, slug: 'configuration/core' },
          { label: 'Storage', translations: { ru: 'Хранилище' }, slug: 'configuration/storage' },
          { label: 'Configure and test DeathMute', translations: { ru: 'Настройка DeathMute' }, slug: 'guides/configure-deathmute' },
          { label: 'Diagnose gag storage', translations: { ru: 'Диагностика хранилища' }, slug: 'guides/diagnose-gag-storage' },
        ] },
        { label: 'Reference', translations: { ru: 'Справочник' }, items: [
          { label: 'Reference overview', translations: { ru: 'Весь справочник' }, slug: 'reference' },
          { label: "VoteGAG commands and thresholds", translations: { ru: "Команды и пороги VoteGAG" }, slug: 'reference/votegag' },
          { label: "Duration units in CA Gag", translations: { ru: "Единицы времени в CA Gag" }, slug: 'reference/gag-duration-syntax' },
          { label: "CA Mute command, menu, and settings", translations: { ru: "Команда, меню и настройки CA Mute" }, slug: 'reference/personal-mute-menu' },
          { label: 'CA Gag', translations: { ru: 'CA Gag' }, slug: 'reference/ca-gag' },
          { label: 'DeathMute settings', translations: { ru: 'Параметры DeathMute' }, slug: 'reference/deathmute' },
          { label: 'Gag storage', translations: { ru: 'Хранилища гагов' }, slug: 'reference/gag-storage' },
          { label: 'Core API', translations: { ru: 'API ядра' }, slug: 'reference/core-api' },
          { label: 'CA Gag API', translations: { ru: 'API CA Gag' }, slug: 'reference/ca-gag-api' },
          { label: 'Storage API', translations: { ru: 'API хранилища' }, slug: 'reference/storage-api' },
        ] },
        { label: 'Explanation', translations: { ru: 'Объяснения' }, items: [
          { label: 'Explanation overview', translations: { ru: 'Все объяснения' }, slug: 'concepts' },
          { label: "Client voice blocks are not server gags", translations: { ru: "Почему блокировка голоса в клиенте не равна серверному гагу" }, slug: 'concepts/voice-blocks-and-gags' },
          { label: 'How ChatAdditions fits together', translations: { ru: 'Из чего состоит ChatAdditions' }, slug: 'concepts/chatadditions-layers' },
          { label: 'How gag storage works', translations: { ru: 'Как работает хранилище гагов' }, slug: 'concepts/gag-storage' },
          { label: 'Why CA Gag storage queues requests at startup', translations: { ru: 'Зачем CA Gag очереди при запуске хранилища' }, slug: 'concepts/gag-storage-startup-queues' },
          { label: 'Chat policy timing and scope', translations: { ru: 'Порядок и область правил чата' }, slug: 'concepts/chat-policy' },
          { label: 'How personal mute preferences persist', translations: { ru: 'Как сохраняется личный мут' }, slug: 'concepts/personal-mute-persistence' },
        ] },
      ],
    }),
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', ru: 'ru' } },
    }),
  ],
});
