import { useState, lazy, Suspense } from 'react';

const HeavyPage = lazy(() => import('../pages/HeavyPage'));

export default function LazyDemo() {
  const [show, setShow] = useState(false);

  return (
    <div className="section">
      <h2>4. Code Splitting & Lazy Loading</h2>
      <p>HeavyPage is loaded only when needed using React.lazy + Suspense</p>
      <button onClick={() => setShow(s => !s)}>
        {show ? 'Hide' : 'Load'} Heavy Component
      </button>
      {show && (
        <Suspense fallback={<div className="loader">Loading chunk...</div>}>
          <HeavyPage />
        </Suspense>
      )}
    </div>
  );
}