import type {ComponentProps} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import MDXComponents from '@theme-original/MDXComponents';

function ScrollableTable(props: ComponentProps<'table'>) {
  const zh = useDocusaurusContext().i18n.currentLocale === 'zh-Hans';
  return <div className="sprite-doc-table" role="region" aria-label={zh ? '数据表格' : 'Data table'} tabIndex={0}>
    <table {...props} />
  </div>;
}

export default {...MDXComponents, table: ScrollableTable};
