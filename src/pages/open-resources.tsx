import LegacyRoute from '../components/LegacyRoute';
import {useProductText} from '../components/ProductSite';

export default function CompatibilityPage() {
  const t = useProductText();
  return <LegacyRoute target="/docs/downloads/#resource-inventory" label={t('Open resources', '开放资源')} />;
}
