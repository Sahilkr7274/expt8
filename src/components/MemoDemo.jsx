import { useState, memo } from 'react';

const ExpensiveChild = memo(({ name }) => {
  console.log(`ExpensiveChild rendered: ${name}`);
  return (
    <div className="card">
      <p>Child: <strong>{name}</strong> (check console - only re-renders when name changes)</p>
    </div>
  );
});

export default function MemoDemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('Sahil');

  return (
    <div className="section">
      <h2>1. React.memo - Prevent Re-renders</h2>
      <p>Counter updates don't re-render the child below (open console to verify)</p>
      <div className="btn-row">
        <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>
        <button onClick={() => setName(n => n === 'Sahil' ? 'Kumar' : 'Sahil')}>
          Toggle Name
        </button>
      </div>
      <ExpensiveChild name={name} />
    </div>
  );
}