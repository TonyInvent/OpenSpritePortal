import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useAlternatePageUtils} from '@docusaurus/theme-common/internal';

const languages = [
  {locale: 'en', lang: 'en', label: 'EN', name: 'English'},
  {locale: 'zh-Hans', lang: 'zh-CN', label: '中文', name: '简体中文'},
];

export function Wordmark({className = '', active = false}: {className?: string; active?: boolean}) {
  return <Link to="/" className={`os-wordmark ${className}`.trim()} aria-label="OpenSprite" aria-current={active ? 'page' : undefined}>Open<span>Sprite</span></Link>;
}

export function LanguageSwitch() {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const {createUrl} = useAlternatePageUtils();
  return <nav className="os-language" aria-label={currentLocale === 'zh-Hans' ? '语言' : 'Language'}>
    {languages.map(({locale, lang, label, name}) => <a key={locale}
      href={createUrl({locale, fullyQualified: false})} hrefLang={lang} lang={lang}
      aria-current={locale === currentLocale ? 'true' : undefined} aria-label={name}>{label}</a>)}
  </nav>;
}
