export default function HeavyPage() {
  return (
    <div className="card">
      <h3>Heavy Page Component</h3>
      <p>This component was lazy loaded via React.lazy() + Suspense.</p>
      <p>It was only downloaded when you clicked the button — not on initial load.</p>
    </div>
  );
}