import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import './SectionHeader.css';

export default function SectionHeader({ title, subtitle }) {
  const { language } = useLanguage();

  return (
    <motion.div
      className="section-header"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="section-title">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </motion.div>
  );
}
