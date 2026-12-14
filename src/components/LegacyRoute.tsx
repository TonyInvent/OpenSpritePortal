import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useProductText} from './ProductSite';

export default function LegacyRoute({target, label}: {target: string; label: string}) {
  const href = useBaseUrl(target);
  const t = useProductText();
  return <>
    <Head>
      <title>{label} | OpenSprite</title>
      <meta name="robots" content="noindex" />
      <meta httpEquiv="refresh" content={`0; url=${href}`} />
    </Head>
    <main className="os-site os-section">
      <div className="os-wrap">
        <h1>{label}</h1>
        <Link className="os-text-link" to={target}>{t('Continue to the new location', '前往新位置')}</Link>
      </div>
    </main>
  </>;
}
