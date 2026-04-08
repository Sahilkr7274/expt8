import { useMemo, useState, useRef } from 'react';

const ROW_HEIGHT = 40;
const VISIBLE_COUNT = 8;

export default function VirtualList() {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef();

  const items = useMemo(() =>
    Array.from({ length: 10000 }, (_, i) => ({
      name: `Product ${i + 1}`,
      price: (Math.random() * 100).toFixed(2),
    })), []);

  const startIndex = Math.floor(scrollTop / ROW_HEIGHT);
  const visibleItems = items.slice(startIndex, startIndex + VISIBLE_COUNT + 2);

  return (
    <div className="section">
      <h2>3. Virtualization - 10,000 Row List</h2>
      <p>Only {VISIBLE_COUNT} rows rendered in DOM at a time (custom virtualization)</p>
      <div className="vrow vrow-header">
        <span>#</span><span>Name</span><span>Price</span>
      </div>
      <div
        ref={containerRef}
        style={{ height: ROW_HEIGHT * VISIBLE_COUNT, overflowY: 'auto', position: 'relative' }}
        onScroll={e => setScrollTop(e.target.scrollTop)}
      >
        <div style={{ height: items.length * ROW_HEIGHT, position: 'relative' }}>
          {visibleItems.map((item, i) => (
            <div
              key={startIndex + i}
              className={`vrow ${(startIndex + i) % 2 === 0 ? 'vrow-even' : ''}`}
              style={{ position: 'absolute', top: (startIndex + i) * ROW_HEIGHT, width: '100%', height: ROW_HEIGHT }}
            >
              <span>#{startIndex + i + 1}</span>
              <span>{item.name}</span>
              <span>${item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}