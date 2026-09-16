import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import SectionHeader from '../ui/SectionHeader';
import { HiOutlineAcademicCap, HiOutlineBriefcase, HiOutlineDocumentArrowDown, HiOutlineLanguage } from 'react-icons/hi2';
import { getCurrentCV } from '../../utils/cvManagement';
import './CVSection.css';

export default function CVSection() {
  const { t, localize } = useLanguage();
  const { data } = useData();
  const [cvMetadata, setCvMetadata] = useState(null);

  const education = data.cvTimeline.filter(i => i.type === 'education');
  const experience = data.cvTimeline.filter(i => i.type === 'experience');

  useEffect(() => {
    getCurrentCV().then((meta) => setCvMetadata(meta));
  }, []);

  return (
    <section id="cv" className="section cv-section" aria-label="CV">
      <div className="container">
        <SectionHeader title={t('cv.title')} subtitle={t('cv.subtitle')} />

        <div className="cv-grid">
          {/* Education Timeline */}
          <div className="cv-column">
            <h3 className="cv-column-title">
              <HiOutlineAcademicCap /> {t('cv.education')}
            </h3>
            <div className="timeline">
              {education.map((item, i) => (
                <motion.div
                  key={item.id}
                  className="timeline-item glass-card"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="timeline-dot" />
                  <span className="timeline-date">{localize(item.date)}</span>
                  <h4 className="timeline-title">{localize(item.title)}</h4>
                  <p className="timeline-org">{localize(item.organization)}</p>
                  <p className="timeline-desc">{localize(item.description)}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="cv-column">
            <h3 className="cv-column-title">
              <HiOutlineBriefcase /> {t('cv.experience')}
            </h3>
            <div className="timeline">
              {experience.map((item, i) => (
                <motion.div
                  key={item.id}
                  className="timeline-item glass-card"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="timeline-dot" />
                  <span className="timeline-date">{localize(item.date)}</span>
                  <h4 className="timeline-title">{localize(item.title)}</h4>
                  <p className="timeline-org">{localize(item.organization)}</p>
                  <p className="timeline-desc">{localize(item.description)}</p>
                </motion.div>
              ))}
            </div>

            {/* Languages */}
            <h3 className="cv-column-title" style={{ marginTop: 'var(--space-2xl)' }}>
              <HiOutlineLanguage /> {t('cv.languages')}
            </h3>
            <div className="languages-grid">
              <motion.div
                className="language-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <span className="lang-name">{t('cv.arabic')}</span>
                <span className="lang-level">{t('cv.arabicLevel')}</span>
                <div className="lang-bar"><div className="lang-fill" style={{ width: '100%' }} /></div>
              </motion.div>
              <motion.div
                className="language-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <span className="lang-name">{t('cv.english')}</span>
                <span className="lang-level">{t('cv.englishLevel')}</span>
                <div className="lang-bar"><div className="lang-fill" style={{ width: '85%' }} /></div>
              </motion.div>
              <motion.div
                className="language-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <span className="lang-name">{t('cv.german')}</span>
                <span className="lang-level">{t('cv.germanLevel')}</span>
                <div className="lang-bar"><div className="lang-fill" style={{ width: '60%' }} /></div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Download CV */}
        <motion.div
          className="cv-download"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <a href={cvMetadata?.url || '/cv'} download={cvMetadata?.url ? 'Mustafa_Ekramy_CV.pdf' : undefined} className="btn btn-primary btn-lg">
            <HiOutlineDocumentArrowDown />
            {t('cv.downloadCV')}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
