import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { 
  HiOutlineFolder, 
  HiOutlineTrophy, 
  HiOutlineDocumentText, 
  HiOutlineChartBar,
  HiOutlineSparkles,
  HiOutlineArrowTopRightOnSquare
} from 'react-icons/hi2';

export default function Dashboard() {
  const { t } = useLanguage();
  const { data } = useData();

  const stats = [
    { 
      label: 'Total Projects', 
      value: data.projects?.length || 0, 
      icon: <HiOutlineFolder />, 
      color: '#00A98F',
      link: '/admin/projects'
    },
    { 
      label: 'Total Certificates', 
      value: data.certifications?.length || 0, 
      icon: <HiOutlineTrophy />, 
      color: '#00C9A7',
      link: '/admin/achievements'
    },
    { 
      label: 'CV Timeline Items', 
      value: data.cvTimeline?.length || 0, 
      icon: <HiOutlineDocumentText />, 
      color: '#55E4CE',
      link: '/admin/cv'
    },
  ];

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-breadcrumb">
            <span>Admin</span>
          </div>
          <h2><HiOutlineChartBar style={{ verticalAlign: 'middle', marginRight: '12px' }} />Dashboard</h2>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginTop: '4px' }}>
            Overview of your active portfolio content & quick access
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-lg)', marginBottom: 'var(--space-2xl)' }}>
        {stats.map((stat, i) => (
          <Link to={stat.link} key={i} style={{ textDecoration: 'none' }}>
            <motion.div
              className="admin-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              style={{ 
                textAlign: 'center', 
                padding: 'var(--space-2xl)',
                background: `linear-gradient(135deg, rgba(4, 10, 8, 0.9) 0%, rgba(7, 13, 13, 0.7) 100%)`,
                borderColor: `${stat.color}33`,
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer'
              }}
            >
              <div style={{
                position: 'absolute',
                top: -20,
                right: -20,
                fontSize: '5rem',
                color: `${stat.color}15`,
                opacity: 0.3
              }}>
                {stat.icon}
              </div>
              <div style={{ fontSize: '2.5rem', color: stat.color, marginBottom: 'var(--space-md)', position: 'relative', zIndex: 1 }}>
                {stat.icon}
              </div>
              <div style={{ fontSize: 'var(--fs-3xl)', fontWeight: 900, color: stat.color, marginBottom: '0.25rem', position: 'relative', zIndex: 1 }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', fontWeight: 500, position: 'relative', zIndex: 1 }}>
                {stat.label}
              </div>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="admin-card" style={{ marginBottom: 'var(--space-2xl)' }}>
        <h3>Quick Navigation</h3>
        <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-md)' }}>
          Direct access to the core sections of your portfolio
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-md)' }}>
          <Link to="/admin/home" className="btn-admin-reset" style={{ textDecoration: 'none', justifyContent: 'center', padding: '14px', fontSize: 'var(--fs-sm)' }}>
            <HiOutlineSparkles size={18} />
            Edit Home & About
          </Link>
          <Link to="/admin/cv" className="btn-admin-reset" style={{ textDecoration: 'none', justifyContent: 'center', padding: '14px', fontSize: 'var(--fs-sm)' }}>
            <HiOutlineDocumentText size={18} />
            CV & Resume Uploads
          </Link>
          <Link to="/admin/projects" className="btn-admin-reset" style={{ textDecoration: 'none', justifyContent: 'center', padding: '14px', fontSize: 'var(--fs-sm)' }}>
            <HiOutlineFolder size={18} />
            Manage Projects
          </Link>
          <Link to="/admin/achievements" className="btn-admin-reset" style={{ textDecoration: 'none', justifyContent: 'center', padding: '14px', fontSize: 'var(--fs-sm)' }}>
            <HiOutlineTrophy size={18} />
            Manage Achievements
          </Link>
        </div>
      </div>

      {/* System Information */}
      <div className="admin-card">
        <h3>Portfolio Identity Info</h3>
        <div style={{ display: 'grid', gap: 'var(--space-md)', fontSize: 'var(--fs-sm)', marginTop: 'var(--space-md)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-sm) 0', borderBottom: '1px solid rgba(26, 48, 44, 0.3)' }}>
            <span style={{ color: 'var(--text-tertiary)' }}>Name:</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{data.profile?.name?.en || 'Mustafa Ekramy'}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-sm) 0', borderBottom: '1px solid rgba(26, 48, 44, 0.3)' }}>
            <span style={{ color: 'var(--text-tertiary)' }}>Title:</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{data.profile?.title?.en || 'Frontend Developer'}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-sm) 0', borderBottom: '1px solid rgba(26, 48, 44, 0.3)' }}>
            <span style={{ color: 'var(--text-tertiary)' }}>Email:</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{data.profile?.email || 'mostafaekramy55@gmail.com'}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-sm) 0' }}>
            <span style={{ color: 'var(--text-tertiary)' }}>Live Site:</span>
            <Link to="/" style={{ color: '#00C9A7', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              Preview Portfolio <HiOutlineArrowTopRightOnSquare />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
