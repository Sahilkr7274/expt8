import MemoDemo from './components/MemoDemo';
import UseMemoCallback from './components/UseMemoCallback';
import VirtualList from './components/VirtualList';
import LazyDemo from './components/LazyDemo';
import PWADemo from './components/PWADemo';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>React Performance Optimization</h1>
      <MemoDemo />
      <UseMemoCallback />
      <VirtualList />
      <LazyDemo />
      <PWADemo />
    </div>
  );
}

export default App;