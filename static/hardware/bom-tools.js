(() => {
  const table = document.querySelector('#bom');
  const search = document.querySelector('#search');
  const toolbar = search?.parentElement;
  if (!table || !toolbar) return;

  const rows = Array.from(table.querySelectorAll('tbody tr:not(.subtotal)'));
  const categoryOf = row => {
    const item = row.cells[0].querySelector('strong')?.textContent ?? '';
    if (item === 'Motor') return 'Actuation';
    if (item.startsWith('CNC')) return 'Structure';
    if (/Battery|converter|breaker/.test(item)) return 'Power';
    if (/IMU/.test(item)) return 'Sensing';
    return 'Compute & wiring';
  };
  function addSelect(label, options) {
    const field = document.createElement('label');
    field.textContent = label + ' ';
    const select = document.createElement('select');
    for (const [value, text] of options) select.add(new Option(text, value));
    field.append(select);
    toolbar.append(field);
    return select;
  }
  const category = addSelect('Category', [['all', 'All'], ...Array.from(new Set(rows.map(categoryOf))).map(name => [name, name])]);
  const platform = addSelect('Platform', [['all', 'Compare both'], ['a', 'SpacemiT K3'], ['b', 'NVIDIA Jetson']]);
  const style = document.createElement('style');
  style.textContent = '#bom[data-platform="a"] .b, #bom[data-platform="b"] .a {display:none} #bom tr[hidden]{display:none}';
  document.head.append(style);

  function refresh() {
    table.dataset.platform = platform.value;
    const query = search.value.trim().toLowerCase();
    for (const row of rows) {
      const available = platform.value === 'all' || Number(row.querySelector('.' + platform.value)?.textContent.trim()) > 0;
      const matchesCategory = category.value === 'all' || categoryOf(row) === category.value;
      row.hidden = !available || !matchesCategory || !row.textContent.toLowerCase().includes(query);
    }
    document.querySelector('#status').textContent = rows.filter(row => !row.hidden).length + ' of ' + rows.length + ' items shown';
  }
  category.addEventListener('change', refresh);
  platform.addEventListener('change', refresh);
  search.addEventListener('input', refresh);
  document.querySelector('#clear').addEventListener('click', () => {
    category.value = 'all';
    platform.value = 'all';
    refresh();
  });

  const exportButton = document.createElement('button');
  exportButton.textContent = 'Export visible rows as CSV';
  exportButton.addEventListener('click', () => {
    const headers = ['Item / allocation', 'Model / specification', 'Unit price (USD)', 'SpacemiT qty', 'SpacemiT cost (USD)', 'Jetson qty', 'Jetson cost (USD)', 'Product URL'];
    const indices = headers.map((_, index) => index).filter(index =>
      (platform.value !== 'a' || (index !== 5 && index !== 6)) &&
      (platform.value !== 'b' || (index !== 3 && index !== 4)));
    const quote = value => '"' + value.replaceAll('"', '""') + '"';
    const data = rows.filter(row => !row.hidden).map(row => [
      ...Array.from(row.cells).map(cell => Array.from(cell.children).length > 1
        ? Array.from(cell.children).map(child => child.textContent.trim()).join(' — ')
        : cell.textContent.trim()),
      row.querySelector('a')?.href ?? '',
    ]);
    const csv = [headers, ...data].map(row => indices.map(index => quote(row[index] ?? '')).join(',')).join('\r\n');
    const href = URL.createObjectURL(new Blob(['\uFEFF', csv], {type: 'text/csv;charset=utf-8'}));
    const download = document.createElement('a');
    download.href = href;
    download.download = 'opensprite-bom.csv';
    download.click();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  });
  toolbar.append(exportButton);
  refresh();
})();
