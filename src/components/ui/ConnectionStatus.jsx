import { useState, useEffect, useRef } from 'react';
import { HiOutlineWifi, HiOutlineExclamationCircle } from 'react-icons/hi2';
import './ConnectionStatus.css';

export default function ConnectionStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showBackOnline, setShowBackOnline] = useState(false);
  const hideTimerRef = useRef(null);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowBackOnline(true);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      hideTimerRef.current = setTimeout(() => setShowBackOnline(false), 3500);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowBackOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  if (isOnline && !showBackOnline) return null;

  return (
    <div
      className={`connection-status ${!isOnline ? 'offline' : 'online'}`}
      role="status"
      aria-live="polite"
    >
      <div className="status-indicator-content">
        {!isOnline ? (
          <>
            <HiOutlineExclamationCircle className="status-icon" />
            <span>You're currently offline — portfolio is available offline</span>
          </>
        ) : (
          <>
            <HiOutlineWifi className="status-icon" />
            <span>Back online</span>
          </>
        )}
      </div>
    </div>
  );
}
