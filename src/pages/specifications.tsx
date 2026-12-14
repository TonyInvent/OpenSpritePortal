import LegacyRoute from '../components/LegacyRoute';
import {useProductText} from '../components/ProductSite';

export default function CompatibilityPage() {
  const t = useProductText();
  return <LegacyRoute target="/robot/#specifications" label={t('Specifications', '技术规格')} />;
}
