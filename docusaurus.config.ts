import type {Config} from '@docusaurus/types';
import type {Options} from '@docusaurus/preset-classic';

const config: Config = {
  title: 'OpenSprite',
  tagline: 'An open-source humanoid robot platform',
  url: process.env.SITE_URL ?? 'https://tonyinvent.github.io',
  baseUrl: process.env.SITE_BASE_URL ?? '/open_sprite_docs/',
  organizationName: 'TonyInvent',
  projectName: 'open_sprite_docs',
  trailingSlash: true,
  customFields: {designPreview: process.env.SITE_MEDIA_MODE === 'placeholder'},
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {mermaid: true, hooks: {onBrokenMarkdownLinks: 'throw'}},
  i18n: {defaultLocale: 'en', locales: ['en', 'zh-Hans'], localeConfigs: {
    'zh-Hans': {label: '简体中文', htmlLang: 'zh-CN', path: 'zh-Hans'},
  }},
  presets: [['classic', {
    docs: {sidebarPath: './sidebars.ts', editUrl: process.env.DOCS_REPO, editLocalizedFiles: true},
    blog: {showReadingTime: true, blogTitle: 'Development Log'},
    theme: {customCss: './src/css/custom.css'},
  } satisfies Options]],
  themes: ['@docusaurus/theme-mermaid', ['@easyops-cn/docusaurus-search-local', {
    hashed: true, language: ['en', 'zh'], indexPages: true,
    explicitSearchResultPath: true, searchResultLimits: 8,
  }]],
  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      title: 'OpenSprite',
      items: [
        {to: '/robot/', position: 'left', label: 'Robot'},
        {to: '/open-hardware/', position: 'left', label: 'Open Hardware'},
        {type: 'docSidebar', sidebarId: 'technical', position: 'left', label: 'Docs'},
        {to: '/repositories/', label: 'GitHub', position: 'left'},
        {type: 'localeDropdown', position: 'right'},
      ],
    },
    footer: {style: 'dark', links: [
      {title: 'OpenSprite', items: [{label: 'GitHub', to: '/repositories/'}, {label: 'Community', to: '/docs/community'}, {label: 'Blog', to: '/blog'}, {label: 'Licenses', to: '/docs/downloads'}]},
    ]},
  },
};
export default config;
