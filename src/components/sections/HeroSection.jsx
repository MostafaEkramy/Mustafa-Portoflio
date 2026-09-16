import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { getCurrentCV } from '../../utils/cvManagement';
import TypewriterText from '../ui/TypewriterText';
import { HiOutlineDocumentArrowDown, HiOutlineEye, HiOutlineChatBubbleLeftRight } from 'react-icons/hi2';
import './HeroSection.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function HeroSection() {
  const { t, localize } = useLanguage();
  const { data } = useData();
  const profile = data?.profile || {};
  const texts = data?.texts?.hero || {};
  const roles = localize(texts.roles) || t('hero.roles');
  const [cvMeta, setCvMeta] = useState(null);

  useEffect(() => {
    getCurrentCV().then((meta) => setCvMeta(meta));
  }, []);

  return (
    <section id="hero" className="hero-section" aria-label="Hero">
      <div className="hero-gradient-bg" aria-hidden="true" />

      <div className="container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Text Content */}
          <motion.div className="hero-text" variants={itemVariants}>
            <motion.div className="code-tag-badge" variants={itemVariants} style={{ marginBottom: '12px' }}>
              <span style={{ color: 'var(--blue-400)', fontWeight: 700 }}>&lt;/&gt;</span>
              <span>const developer = &quot;Frontend &amp; Engineering&quot;;</span>
            </motion.div>

            <motion.p className="hero-greeting" variants={itemVariants}>
              {localize(texts.greeting) || t('hero.greeting')}
            </motion.p>

            <motion.h1 className="hero-name" variants={itemVariants}>
              <span className="gradient-text">{localize(texts.name) || t('hero.name')}</span>
            </motion.h1>

            <motion.div className="hero-role" variants={itemVariants}>
              <TypewriterText texts={Array.isArray(roles) ? roles : [roles]} speed={70} deleteSpeed={35} pauseTime={2500} />
            </motion.div>

            <motion.p className="hero-description" variants={itemVariants}>
              {localize(texts.description) || t('hero.description')}
            </motion.p>

            <motion.div className="hero-buttons" variants={itemVariants}>
              {cvMeta?.url || cvMeta?.atsUrl ? (
                <a
                  href={cvMeta?.url || cvMeta?.atsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Mustafa_Ekramy_CV.pdf"
                  className="btn btn-primary"
                >
                  <HiOutlineDocumentArrowDown />
                  {localize(texts.downloadCV) || t('hero.downloadCV')}
                </a>
              ) : (
                <Link to="/cv" className="btn btn-primary">
                  <HiOutlineDocumentArrowDown />
                  {localize(texts.downloadCV) || t('hero.downloadCV')}
                </Link>
              )}
              <Link to="/projects" className="btn btn-outline">
                <HiOutlineEye />
                {localize(texts.viewProjects) || t('hero.viewProjects')}
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                <HiOutlineChatBubbleLeftRight />
                {localize(texts.contactMe) || t('hero.contactMe')}
              </Link>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div className="hero-image-wrapper" variants={itemVariants}>
            <div className="hero-image-container">
              <div className="hero-image-glow" />
              <div className="hero-image-ring" />
              <div className="hero-image">
                <img
                  src={profile.image || "/profile.jpg"}
                  alt={localize(profile.name)}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <span className="hero-image-initials" style={{ display: 'none' }}>ME</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
