import type {ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Hardware({page = 'index', controls}: {page?: string; controls?: ReactNode}) {
  const url = useBaseUrl(`/hardware/${page}.html?view=interactive`, {forcePrependBaseUrl: true});
  const zh = useDocusaurusContext().i18n.currentLocale === 'zh-Hans';
  return <>
    <div className="sprite-topology-toolbar">
      {controls}
      <a className="sprite-topology-open" href={url}>{zh ? '在独立页面打开交互文档（英文）' : 'Open the interactive document in a full-width page'} <span aria-hidden="true">↗</span></a>
    </div>
    <iframe className="sprite-hardware-frame" src={url} loading="lazy" title={zh ? 'OpenSprite 交互式硬件文档' : 'OpenSprite interactive hardware documentation'} />
  </>;
}
