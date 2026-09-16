import { useEffect, useState } from 'react';
import { Outlet, useNavigate, NavLink, Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { logout, onAuthChange } from '../../utils/storage';
import SyncStatus from '../../components/ui/SyncStatus';
import {
  HiOutlineHome, 
  HiOutlineSparkles, 
  HiOutlineDocumentText,
  HiOutlineFolder, 
  HiOutlineTrophy,
  HiOutlineArrowRightOnRectangle, 
  HiOutlineArrowLeft
} from 'react-icons/hi2';
import './AdminLayout.css';

export default function AdminLayout() {
  const { t } = useLanguage();
  const { data } = useData();
  const navigate = useNavigate();
  const [user, setUser] = useState(undefined); // undefined = loading

  useEffect(() => {
    const unsubscribe = onAuthChange((firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        navigate('/admin/login');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const menuItems = [
    { path: '/admin/dashboard', label: t('admin.dashboard') || 'Dashboard', icon: <HiOutlineHome /> },
    { path: '/admin/home', label: 'Home & About', icon: <HiOutlineSparkles /> },
    { path: '/admin/cv', label: 'CV & Resume', icon: <HiOutlineDocumentText />, count: data.cvTimeline?.length || null },
    { path: '/admin/projects', label: t('admin.manageProjects') || 'Projects', icon: <HiOutlineFolder />, count: data.projects?.length || null },
    { path: '/admin/achievements', label: t('admin.manageAchievements') || 'Achievements', icon: <HiOutlineTrophy />, count: data.certifications?.length || null },
  ];

  // Loading state while Firebase checks auth
  if (user === undefined) return null;

  // Not authenticated
  if (!user) return null;

  return (
    <div className="admin-layout">
      <SyncStatus />
      
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <span className="admin-logo">ME</span>
          <span className="admin-label">Admin Panel</span>
        </div>

        <nav className="admin-nav">
          {menuItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.count ? <span className="badge-count">{item.count}</span> : null}
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-nav-link back-link">
            <HiOutlineArrowLeft />
            <span>{t('admin.backToSite') || 'Back to Site'}</span>
          </Link>
          <button onClick={handleLogout} className="admin-nav-link logout-btn">
            <HiOutlineArrowRightOnRectangle />
            <span>{t('admin.logout') || 'Logout'}</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
