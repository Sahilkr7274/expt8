import { useState, useEffect } from 'react';

export default function PWADemo() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [swStatus, setSwStatus] = useState('Checking...');

  useEffect(() => {
    // Online/offline detection
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    // Capture install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    });

    window.addEventListener('appinstalled', () => setInstalled(true));

    // Check service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then(regs => {
        setSwStatus(regs.length > 0 ? `Active (${regs.length} worker)` : 'Registered via Vite PWA');
      });
    } else {
      setSwStatus('Not supported');
    }

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') setInstalled(true);
    setInstallPrompt(null);
  };

  return (
    <div className="section">
      <h2>5. Progressive Web App (PWA)</h2>
      <div className="pwa-grid">
        <div className={`pwa-badge ${isOnline ? 'online' : 'offline'}`}>
          {isOnline ? '🟢 Online' : '🔴 Offline'}
        </div>
        <div className="pwa-badge">⚙️ SW: {swStatus}</div>
        <div className="pwa-badge">📦 Cached: Assets + API responses</div>
      </div>
      {installed ? (
        <p className="success">✅ App installed successfully!</p>
      ) : installPrompt ? (
        <button onClick={handleInstall}>📲 Install App</button>
      ) : (
        <p style={{ color: '#718096', marginTop: '10px' }}>
          Open in Chrome/Edge on mobile or desktop to see install prompt.
        </p>
      )}
    </div>
  );
}