import { useState, useEffect, useRef } from 'react';
import { useData } from '../../context/DataContext';
import { HiOutlineCloudArrowUp, HiOutlineCheckCircle, HiOutlineExclamationTriangle, HiOutlineWifi } from 'react-icons/hi2';
import './SyncStatus.css';

export default function SyncStatus() {
  const { isAuthenticated } = useData();
  const [syncStatus, setSyncStatus] = useState('idle'); // idle, syncing, synced, error, offline
  const [isVisible, setIsVisible] = useState(false);
  const hideTimerRef = useRef(null);

  // Listen for data changes and show sync status
  useEffect(() => {
    const scheduleHide = () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      hideTimerRef.current = setTimeout(() => {
        setIsVisible(false);
      }, 2500);
    };

    const handleStorageChange = () => {
      if (isAuthenticated) {
        if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
        setSyncStatus('syncing');
        setIsVisible(true);
      }
    };

    const handleSyncResult = (event) => {
      const detail = event.detail || {};
      setSyncStatus(detail.offline ? 'offline' : detail.success ? 'synced' : 'error');
      setIsVisible(true);
      scheduleHide();
    };

    window.addEventListener('portfolioDataChanged', handleStorageChange);
    window.addEventListener('portfolioDataSynced', handleSyncResult);
    
    return () => {
      window.removeEventListener('portfolioDataChanged', handleStorageChange);
      window.removeEventListener('portfolioDataSynced', handleSyncResult);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [isAuthenticated]);

  // Don't show for non-authenticated users
  if (!isAuthenticated) return null;

  return (
    <div className={`sync-status ${isVisible ? 'visible' : ''} ${syncStatus}`}>
      <div className="sync-content">
        {syncStatus === 'syncing' && (
          <>
            <HiOutlineCloudArrowUp className="sync-icon spinning" />
            <span>Saving...</span>
          </>
        )}
        {syncStatus === 'synced' && (
          <>
            <HiOutlineCheckCircle className="sync-icon" />
            <span>Saved to Cloud</span>
          </>
        )}
        {syncStatus === 'error' && (
          <>
            <HiOutlineExclamationTriangle className="sync-icon" />
            <span>Save Failed</span>
          </>
        )}
        {syncStatus === 'offline' && (
          <>
            <HiOutlineWifi className="sync-icon" />
            <span>Saved Locally</span>
          </>
        )}
      </div>
    </div>
  );
}
