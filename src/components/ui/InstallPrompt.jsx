import { useState, useEffect } from 'react';
import { HiOutlineArrowDownTray } from 'react-icons/hi2';
import './InstallPrompt.css';

export default function InstallPrompt({ className = '' }) {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    if (!import.meta.env.PROD) return undefined;

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowBtn(true);
    };

    const handleAppInstalled = () => {
      setShowBtn(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowBtn(false);
      }
    } catch (error) {
      console.warn('PWA install prompt failed:', error);
    } finally {
      setDeferredPrompt(null);
    }
  };

  if (!showBtn) return null;

  return (
    <button
      className={`install-pwa-btn ${className}`}
      onClick={handleInstallClick}
      aria-label="Install App"
      title="Install Portfolio App"
    >
      <HiOutlineArrowDownTray className="install-icon" />
      <span>Install App</span>
    </button>
  );
}
