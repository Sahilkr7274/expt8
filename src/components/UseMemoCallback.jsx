import { useState, useMemo, useCallback, memo } from 'react';

const FilteredList = memo(({ items, onRemove }) => {
  console.log('FilteredList rendered');
  return (
    <ul>
      {items.map((item, i) => (
        <li key={i} className="list-item">
          {item} <button className="btn-sm btn-delete" onClick={() => onRemove(item)}>✕</button>
        </li>
      ))}
    </ul>
  );
});

export default function UseMemoCallback() {
  const [query, setQuery] = useState('');
  const [count, setCount] = useState(0);
  const [items, setItems] = useState(['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']);

  // useMemo - only recomputes when items or query changes
  const filtered = useMemo(() => {
    console.log('useMemo: filtering list');
    return items.filter(i => i.toLowerCase().includes(query.toLowerCase()));
  }, [items, query]);

  // useCallback - stable reference, won't cause FilteredList re-render
  const handleRemove = useCallback((item) => {
    setItems(prev => prev.filter(i => i !== item));
  }, []);

  return (
    <div className="section">
      <h2>2. useMemo & useCallback</h2>
      <p>Counter re-renders parent but filtered list stays stable (check console)</p>
      <div className="btn-row">
        <button onClick={() => setCount(c => c + 1)}>Re-render Parent: {count}</button>
        <input
          placeholder="Filter fruits..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>
      <FilteredList items={filtered} onRemove={handleRemove} />
    </div>
  );
}