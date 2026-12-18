import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { FaGithub, FaLinkedinIn, FaFacebookF, FaInstagram, FaHeart } from 'react-icons/fa';
import { HiOutlineLockClosed } from 'react-icons/hi2';
import InstallPrompt from '../ui/InstallPrompt';
import './Footer.css';

export default function Footer() {
  const { t } = useLanguage();
  const { data } = useData();
  const social = data.profile.social;
  const year = new Date().getFullYear();

  const handleLinkClick = (path, e) => {
    if (path.startsWith('/#')) {
      e.preventDefault();
      const targetId = path.replace('/#', '');
      if (window.location.pathname === '/') {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = path;
      }
    }
  };

  const quickLinks = [
    { label: t('nav.home'), path: '/' },
    { label: t('nav.about'), path: '/#about' },
    { label: t('nav.cv'), path: '/cv' },
    { label: t('nav.projects'), path: '/projects' },
    { label: t('nav.achievements'), path: '/achievements' },
    { label: t('nav.contact'), path: '/contact' },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-logo gradient-text">Mustafa Ekramy</span>
            <p className="footer-tagline">
              {t('hero.description').slice(0, 115).replace(/\s+\S*$/, '')}...
            </p>
          </div>

          <div className="footer-links-section">
            <h4 className="footer-heading">{t('footer.quickLinks')}</h4>
            <ul className="footer-nav">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  {link.path.startsWith('/#') ? (
                    <a href={link.path} onClick={(e) => handleLinkClick(link.path, e)}>
                      {link.label}
                    </a>
                  ) : (
                    <Link to={link.path} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-social-section">
            <h4 className="footer-heading">{t('contact.social')}</h4>
            <div className="footer-social">
              {social.github && (
                <a href={social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <FaGithub />
                </a>
              )}
              {social.linkedin && (
                <a href={social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FaLinkedinIn />
                </a>
              )}
              {social.facebook && (
                <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FaFacebookF />
                </a>
              )}
              {social.instagram && (
                <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <FaInstagram />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} Mustafa Ekramy. {t('footer.rights')}
          </p>
          <div className="footer-bottom-actions">
            <InstallPrompt className="footer-install-btn" />
            <Link to="/admin/login" className="footer-admin-link">
              <HiOutlineLockClosed />
              <span>{t('admin.login')}</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
