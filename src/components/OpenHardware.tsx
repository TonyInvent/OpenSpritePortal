import useBaseUrl from '@docusaurus/useBaseUrl';
import {useProductText} from './ProductSite';
import {cadFile} from '../../data/links';
import MediaShowcase from './MediaShowcase';

export function AssemblyImage({priority = false}: {priority?: boolean}) {
  const t = useProductText();
  const src = useBaseUrl('/media/sprite-freecad-full-assembly.webp');
  return <MediaShowcase mediaId="CAD-02" label={t('FreeCAD full assembly', 'FreeCAD 整机总装')} ratio="cad" tone="drawing"
    caption={t('OpenSprite full assembly · Exterior covers hidden', 'OpenSprite 整机总装 · 隐藏外罩')}
    credit={{url: cadFile('00-SPRITE.FCStd'), label: '00-SPRITE.FCStd'}}
    license={{url: cadFile('LICENSE'), label: 'CERN-OHL-S-2.0'}}
    image={{src, alt: t('Full-length CAD view of the OpenSprite assembly, from the head to both feet', 'OpenSprite 的 FreeCAD 整机总装，从头部到双脚的完整视图'),
      width: 1400, height: 1120, priority}} />;
}

