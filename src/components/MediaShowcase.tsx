import {useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import requirements from '../../data/media-requirements.json';

export type MediaId = keyof typeof requirements;

export function MediaPlaceholder({mediaId, label}: {mediaId: MediaId; label?: string}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const media = requirements[mediaId];
  const zh = currentLocale === 'zh-Hans';
  return <div className="os-media-placeholder">
    <div className="os-placeholder-spec">
      <strong>{mediaId}</strong>
      <span>{label ?? media.type}</span>
      <small>{zh ? '桌面' : 'Desktop'} {media.desktop} · {zh ? '手机' : 'Mobile'} {media.mobile}</small>
      <small>{media.recommended} px</small>
    </div>
  </div>;
}

type ImageAsset = {
  src: string;
  alt: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  heroCrop?: boolean;
};

type VideoAsset = {src: string; poster?: string};

type ShowcaseProps = {
  mediaId: MediaId;
  label: string;
  ratio: 'hero' | 'wide' | 'video' | 'detail' | 'cad' | 'square';
  tone?: 'dark' | 'drawing';
  caption?: string;
  credit?: {url: string; label: string};
  license?: {url: string; label: string};
  image?: ImageAsset;
  video?: VideoAsset;
  captionOnAssetOnly?: boolean;
  figureClassName?: string;
};

export default function MediaShowcase({
  mediaId, label, ratio, tone = 'dark', caption, credit, license, image, video, captionOnAssetOnly = false, figureClassName,
}: ShowcaseProps) {
  const {siteConfig: {customFields}, i18n: {currentLocale}} = useDocusaurusContext();
  const zh = currentLocale === 'zh-Hans';
  const [failedAsset, setFailedAsset] = useState<string>();
  const designPreview = customFields?.designPreview === true;
  const src = image?.src ?? video?.src;

  if (!designPreview && !src) return null;
  const unavailable = !designPreview && failedAsset === src;

  return <figure className={figureClassName ? `os-media ${figureClassName}` : 'os-media'}>
    <div className={`os-media-frame os-media-${ratio} os-media-${tone}`}>
      {designPreview ? <MediaPlaceholder mediaId={mediaId} label={label} />
        : unavailable
          ? <div className="os-media-placeholder"><a href={credit?.url ?? src}>{zh ? '打开媒体文件' : 'Open media file'}</a></div>
        : image
          ? <img src={image.src} srcSet={image.srcSet} sizes={image.sizes}
              className={image.heroCrop ? 'os-media-hero-photo' : undefined}
              width={image.width} height={image.height} alt={image.alt}
              loading={image.priority ? 'eager' : 'lazy'} fetchPriority={image.priority ? 'high' : undefined}
              decoding={image.priority ? 'auto' : 'async'} onError={() => setFailedAsset(image.src)} />
          : video && <video src={video.src} controls muted playsInline preload="none" poster={video.poster}
              aria-label={caption ?? label} onError={() => setFailedAsset(video.src)}>
              <a href={credit?.url ?? video.src}>{zh ? '打开视频' : 'Open video'}</a>
            </video>}
    </div>
    {(!designPreview || !captionOnAssetOnly) && (caption || credit || license) && <figcaption>
      {caption && <span>{caption}</span>}
      {credit && <a href={credit.url}>{credit.label}</a>}
      {license && <a href={license.url}>{license.label}</a>}
    </figcaption>}
  </figure>;
}
