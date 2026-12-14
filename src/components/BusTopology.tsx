import {useState} from 'react';
import Hardware from './Hardware';
import {useProductText} from './ProductSite';
import platforms from '../../data/motor-topology.json';

export default function BusTopology() {
  const t = useProductText();
  const [page, setPage] = useState(platforms[0].page);
  return <Hardware page={page} controls={
    <label className="sprite-topology-choice">
      {t('Computing platform', '计算平台')}
      <select value={page} onChange={event => setPage(event.currentTarget.value)}>
        {platforms.map(platform => <option key={platform.page} value={platform.page}>{platform.controller}</option>)}
      </select>
    </label>
  } />;
}
