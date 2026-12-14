import LegacyRoute from '../components/LegacyRoute';
import {useProductText} from '../components/ProductSite';

export default function CompatibilityPage() {
  const t = useProductText();
  return <LegacyRoute target="/#macmimic" label={t('Technology', '技术')} />;
}
