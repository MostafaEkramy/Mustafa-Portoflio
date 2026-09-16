import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './NotFound.css';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="notfound-page">
      <motion.div
        className="notfound-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h1
          className="notfound-code gradient-text"
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
        >
          404
        </motion.h1>
        <h2 className="notfound-title">{t('notfound.title')}</h2>
        <p className="notfound-desc">{t('notfound.description')}</p>
        <Link to="/" className="btn btn-primary">
          {t('notfound.goHome')}
        </Link>
      </motion.div>
    </div>
  );
}
