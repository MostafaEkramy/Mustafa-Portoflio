import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import SectionHeader from '../ui/SectionHeader';
import {
  HiOutlineTrophy,
  HiOutlineAcademicCap,
  HiOutlineCheckBadge,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineXMark,
  HiOutlineEye
} from 'react-icons/hi2';
import { FaLinkedinIn } from 'react-icons/fa';
import { formatCertificateDate } from '../../data/portfolioItems';
import './AchievementsSection.css';

export default function AchievementsSection() {
  const { t, localize } = useLanguage();
  const { data } = useData();
  const [activeTab, setActiveTab] = useState('achievements');
  const [selectedImage, setSelectedImage] = useState(null);

  const items = activeTab === 'achievements' ? data.achievements : data.certifications;

  return (
    <section id="achievements" className="section achievements-section" aria-label="Achievements">
      <div className="container">
        <SectionHeader title={t('achievements.title')} subtitle={t('achievements.subtitle')} />

        {/* Tabs */}
        <div className="ach-tabs">
          <button
            className={`ach-tab ${activeTab === 'achievements' ? 'active' : ''}`}
            onClick={() => setActiveTab('achievements')}
          >
            <HiOutlineTrophy />
            {t('achievements.tab.achievements')}
          </button>
          <button
            className={`ach-tab ${activeTab === 'certifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('certifications')}
          >
            <HiOutlineAcademicCap />
            {t('achievements.tab.certifications')}
          </button>
        </div>

        {/* Achievements Timeline Path OR Certifications Grid */}
        <AnimatePresence mode="wait">
          {activeTab === 'achievements' ? (
            <motion.div
              key="achievements-timeline"
              className="timeline-container"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="timeline-line" />
              {data.achievements.map((item, i) => (
                <motion.div
                  key={item.id}
                  className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <div className="timeline-dot">
                    <div className="timeline-dot-pulse" />
                    <div className="timeline-dot-ring" />
                    <div className="timeline-dot-inner">
                      <HiOutlineTrophy />
                    </div>
                  </div>

                  <div className="timeline-card glass-card">
                    {item.image && (
                      <div
                        className={`ach-cert-image ${item.orientation === 'portrait' ? 'portrait' : 'landscape'}`}
                        onClick={() => setSelectedImage({ url: item.image, title: localize(item.title) })}
                        title="Click to view full image"
                      >
                        <img src={item.image} alt={localize(item.title)} loading="lazy" />
                        <div className="ach-image-overlay">
                          <HiOutlineEye />
                          <span>View Certificate</span>
                        </div>
                      </div>
                    )}

                    <div className="timeline-content">
                      <span className="timeline-date-badge" dir="ltr">{item.date}</span>
                      <h4 className="ach-title">{localize(item.title)}</h4>
                      <p className="ach-org">{localize(item.organization)}</p>
                      <p className="ach-desc">{localize(item.description)}</p>

                      <div className="ach-actions">
                        {item.linkedinUrl && (
                          <a
                            href={item.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline btn-sm ach-linkedin"
                          >
                            <FaLinkedinIn />
                            LinkedIn
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="certifications-grid"
              className="ach-grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {data.certifications.map((item, i) => (
                <motion.div
                  key={item.id}
                  className="ach-card glass-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <div className="ach-card-header">
                    <div className="ach-icon-wrap">
                      <HiOutlineCheckBadge />
                    </div>
                    <span className="ach-date" dir="ltr">{formatCertificateDate(item.date)}</span>
                  </div>

                  {item.image && (
                    <div
                      className={`ach-cert-image ${item.orientation === 'portrait' ? 'portrait' : 'landscape'}`}
                      onClick={() => setSelectedImage({ url: item.image, title: localize(item.title) })}
                      title="Click to view full image"
                    >
                      <img src={item.image} alt={localize(item.title)} loading="lazy" />
                      <div className="ach-image-overlay">
                        <HiOutlineEye />
                        <span>View Certificate</span>
                      </div>
                    </div>
                  )}

                  <div className="ach-content">
                    <h4 className="ach-title">{localize(item.title)}</h4>
                    <p className="ach-org">{localize(item.organization)}</p>
                    <p className="ach-desc">{localize(item.description)}</p>

                    {item.credentialId && (
                      <p className="ach-credential">
                        <span>{t('achievements.credentialId')}:</span> {item.credentialId}
                      </p>
                    )}

                    <div className="ach-actions">
                      {item.linkedinUrl && (
                        <a
                          href={item.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-outline btn-sm ach-linkedin"
                        >
                          <FaLinkedinIn />
                          LinkedIn
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="cert-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="cert-lightbox-container"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="cert-lightbox-close"
                onClick={() => setSelectedImage(null)}
                aria-label="Close image"
              >
                <HiOutlineXMark />
              </button>
              <img src={selectedImage.url} alt={selectedImage.title} className="cert-lightbox-img" />
              <p className="cert-lightbox-caption">{selectedImage.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
