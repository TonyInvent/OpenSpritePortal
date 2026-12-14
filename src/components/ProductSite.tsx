import type {ReactNode} from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import project from '../../data/project.json';
import platforms from '../../data/motor-topology.json';
import {LanguageSwitch, Wordmark} from './SiteBrand';
import MediaShowcase, {MediaPlaceholder, type MediaId} from './MediaShowcase';

export function useProductText() {
  const zh = useDocusaurusContext().i18n.currentLocale === 'zh-Hans';
  return (en: string, cn: string) => zh ? cn : en;
}

export function ProductSite({title, route, children}: {title: string; route: string; children: ReactNode}) {
  const t = useProductText();
  const nav = [
    ['/robot/', t('Robot', '机器人'), 'robot'],
    ['/open-hardware/', t('Open Hardware', '开放硬件'), 'open-hardware'],
    ['/docs/overview/', t('Docs', '文档'), 'docs'],
    ['/repositories/', 'GitHub', 'repositories'],
  ];

  const links = (dismiss = false) => nav.map(([to, label, key]) => <Link key={key} to={to} aria-current={route === key ? 'page' : undefined}
    onClick={dismiss ? event => event.currentTarget.closest('details')?.removeAttribute('open') : undefined}>{label}</Link>);

  return <>
    <PageMetadata title={title}
      description={t('An open humanoid robotics platform you can build, modify, and extend.', '一个可以自主构建、修改和拓展的开源人形机器人平台。')} />
    <div className="os-site" lang={t('en', 'zh-CN')}>
      <a className="os-skip" href="#product-main">{t('Skip to content', '跳到内容')}</a>
      <header className="os-header">
        <div className="os-header-inner">
          <Wordmark active={route === ''} />
          <nav className="os-main-nav" aria-label={t('Main navigation', '主导航')}>{links()}</nav>
          <LanguageSwitch />
          <details className="os-mobile-nav" onKeyDown={event => {
            if (event.key === 'Escape' && event.currentTarget.open) {
              event.currentTarget.open = false;
              event.currentTarget.querySelector('summary')?.focus();
            }
          }}>
            <summary>{t('Menu', '菜单')}</summary>
            <nav aria-label={t('Mobile navigation', '移动端导航')}>{links(true)}</nav>
          </details>
        </div>
      </header>
      <main id="product-main">{children}</main>
      <footer className="os-footer">
        <div className="os-wrap os-footer-inner">
          <div><Wordmark />
            <p>{t('An open-source humanoid robot project.', '开源人形机器人项目。')}</p></div>
          <nav aria-label={t('Footer', '页脚')}>
            <Link to="/repositories/">GitHub</Link>
            <Link to="/docs/community/">{t('Community', '社区')}</Link>
            <Link to="/blog/">{t('Blog', '项目动态')}</Link>
            <Link to="/docs/downloads/">{t('Licenses', '许可证')}</Link>
          </nav>
        </div>
      </footer>
    </div>
  </>;
}

export function BuildBanner({id, title, children}: {id: string; title: string; children: ReactNode}) {
  const {siteConfig: {customFields}} = useDocusaurusContext();
  const t = useProductText();
  const photo = useBaseUrl('/media/sprite-photo-hip-detail-1440.jpg');
  useBrokenLinks().collectAnchor(id);

  return <section id={id} className="os-section os-band os-build-banner">
    {customFields?.designPreview === true ? <div className="os-build-banner-preview">
      <MediaPlaceholder mediaId="BRAND-01" label={t('Robot detail background photo', '真机局部背景照片')} />
    </div> : <div className="os-build-banner-photo" aria-hidden="true">
      <img src={photo} alt="" loading="lazy" decoding="async" />
    </div>}
    <div className="os-wrap os-build-banner-content">
      <h2>{title}</h2>
      {children}
    </div>
  </section>;
}

const images = {
  front: ['front-wide', 1440, 960],
  profile: ['angle-wide', 1440, 960],
  mechanics: ['legs', 1120, 1677],
  assembly: ['assembly', 1440, 962],
  pelvis: ['pelvis', 1120, 748],
  neck: ['neck', 1120, 748],
  electronics: ['electronics', 1120, 748],
} as const;

export function RobotPhoto({mediaId, view, alt, label, caption, ratio = 'detail', priority = false}: {
  mediaId: MediaId;
  view: keyof typeof images;
  alt: string;
  label: string;
  caption?: string;
  ratio?: 'hero' | 'wide' | 'detail';
  priority?: boolean;
}) {
  const t = useProductText();
  const [name, width, height] = images[view];
  const base = useBaseUrl('/media/sprite-photo-' + name);
  const original = useBaseUrl(view === 'front' ? '/media/sprite-photo-front-1440.webp' : '/media/sprite-photo-angle-1440.webp');
  const edited = view === 'front' || view === 'profile';
  return <MediaShowcase mediaId={mediaId} label={label} ratio={ratio} captionOnAssetOnly={edited}
    caption={caption ?? (edited ? t('AI-assisted photo edit', 'AI 辅助修图') : undefined)}
    credit={edited ? {url: original, label: t('View original photo', '查看原照')} : undefined}
    image={{src: base + '-720.webp', srcSet: `${base}-720.webp 720w, ${base}-${width}.webp ${width}w`,
      sizes: ratio === 'wide' ? '(max-width: 1440px) 94vw, 1360px' : '(max-width: 600px) 92vw, (max-width: 1440px) 46vw, 620px',
      width, height, alt, priority, heroCrop: view === 'front'}} />;
}

export function Specs() {
  const t = useProductText();
  return <dl className="os-metrics">
    <div><dt>{t('Height', '机身高度')}</dt><dd>{project.height}</dd></div>
    <div><dt>{t('Actuated joints', '驱动关节')}</dt><dd>{project.actuators}</dd></div>
    <div><dt>{t('Motor communication', '电机通信总线')}</dt><dd>{platforms[0].buses} × CAN FD</dd></div>
  </dl>;
}

export function MotionMedia({mediaId, src, source, label, poster, placeholder}: {mediaId: MediaId; src?: string; source?: string; label: string; poster?: string; placeholder: string}) {
  const t = useProductText();
  return <MediaShowcase mediaId={mediaId} label={placeholder} ratio="video" caption={label}
    credit={source ? {url: source, label: t('Source video', '视频来源')} : undefined}
    video={src ? {src, poster} : undefined} />;
}
