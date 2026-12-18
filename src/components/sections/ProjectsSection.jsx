import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import SectionHeader from '../ui/SectionHeader';
import { FaGithub, FaExternalLinkAlt, FaLinkedin } from 'react-icons/fa';
import {
  HiOutlineMagnifyingGlass,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineXMark,
  HiOutlinePhoto
} from 'react-icons/hi2';
import './ProjectsSection.css';

function ProjectCard({ project, onOpenGallery }) {
  const { t, localize } = useLanguage();

  const imageList = useMemo(() => {
    if (project.images && Array.isArray(project.images) && project.images.length > 0) {
      return project.images.filter(Boolean);
    }
    if (project.image && typeof project.image === 'string') {
      return [project.image];
    }
    return [];
  }, [project.images, project.image]);

  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const nextImg = (e) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev + 1) % imageList.length);
  };

  const prevImg = (e) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev - 1 + imageList.length) % imageList.length);
  };

  return (
    <motion.article
      className="project-card glass-card"
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -8 }}
    >
      {/* Project Image / Slider / Placeholder */}
      <div className="project-image">
        {imageList.length > 0 ? (
          <div className="project-img-slider" onClick={() => onOpenGallery(project, currentImgIndex)}>
            <img
              src={imageList[currentImgIndex]}
              alt={`${localize(project.title)} screenshot ${currentImgIndex + 1}`}
              className="project-img-display"
              loading="lazy"
            />

            {/* Slider Controls if multiple images */}
            {imageList.length > 1 && (
              <>
                <button
                  type="button"
                  className="project-slider-nav prev"
                  onClick={prevImg}
                  aria-label="Previous image"
                >
                  <HiOutlineChevronLeft />
                </button>
                <button
                  type="button"
                  className="project-slider-nav next"
                  onClick={nextImg}
                  aria-label="Next image"
                >
                  <HiOutlineChevronRight />
                </button>

                {/* Dot Indicators */}
                <div className="project-slider-dots">
                  {imageList.map((_, idx) => (
                    <span
                      key={idx}
                      className={`project-slider-dot ${idx === currentImgIndex ? 'active' : ''}`}
                      onClick={(e) => { e.stopPropagation(); setCurrentImgIndex(idx); }}
                    />
                  ))}
                </div>

                {/* Count Badge */}
                <div className="project-img-badge" dir="ltr">
                  <HiOutlinePhoto />
                  <span>{currentImgIndex + 1} / {imageList.length}</span>
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="project-image-placeholder">
            <span className="project-image-icon">{localize(project.title).charAt(0)}</span>
          </div>
        )}

        {/* Hover Overlay */}
        <div className="project-overlay">
          <div className="project-links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link" aria-label="GitHub">
                <FaGithub />
              </a>
            )}
            {project.liveDemo && project.liveDemo !== '#' && (
              <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="project-link" aria-label="Live Demo">
                <FaExternalLinkAlt />
              </a>
            )}
            {project.linkedin && (
              <a href={project.linkedin} target="_blank" rel="noopener noreferrer" className="project-link" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="project-info">
        <span className="project-category">{project.category}</span>
        <h3 className="project-title">{localize(project.title)}</h3>
        <p className="project-desc">{localize(project.description)}</p>

        <div className="project-techs">
          {project.technologies.map(tech => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>

        <div className="project-actions">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
              <FaGithub /> {t('projects.github')}
            </a>
          )}
          {project.liveDemo && project.liveDemo !== '#' && (
            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              <FaExternalLinkAlt /> {t('projects.liveDemo')}
            </a>
          )}
          {project.linkedin && (
            <a href={project.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm project-btn-linkedin">
              <FaLinkedin /> {t('projects.linkedin')}
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const { t, localize } = useLanguage();
  const { data } = useData();
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxData, setLightboxData] = useState(null); // { project, index }

  const categories = useMemo(() => {
    const cats = new Set(data.projects.map(p => p.category));
    return ['All', ...Array.from(cats)];
  }, [data.projects]);

  const filteredProjects = useMemo(() => {
    let filtered = data.projects;
    if (activeFilter !== 'All') {
      filtered = filtered.filter(p => p.category === activeFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(p =>
        localize(p.title).toLowerCase().includes(q) ||
        localize(p.description).toLowerCase().includes(q) ||
        p.technologies.some(tech => tech.toLowerCase().includes(q))
      );
    }
    return filtered;
  }, [data.projects, activeFilter, searchQuery, localize]);

  const handleOpenGallery = (project, startIndex = 0) => {
    const images = project.images?.length ? project.images : (project.image ? [project.image] : []);
    if (images.length > 0) {
      setLightboxData({ project, images, index: startIndex });
    }
  };

  const handleNextLightbox = () => {
    if (!lightboxData) return;
    setLightboxData(prev => ({
      ...prev,
      index: (prev.index + 1) % prev.images.length
    }));
  };

  const handlePrevLightbox = () => {
    if (!lightboxData) return;
    setLightboxData(prev => ({
      ...prev,
      index: (prev.index - 1 + prev.images.length) % prev.images.length
    }));
  };

  return (
    <section id="projects" className="section projects-section" aria-label="Projects">
      <div className="container">
        <SectionHeader title={t('projects.title')} subtitle={t('projects.subtitle')} />

        {/* Filter & Search */}
        <div className="projects-toolbar">
          <div className="filter-buttons">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat === 'All' ? t('projects.all') : cat}
              </button>
            ))}
          </div>
          <div className="search-box">
            <HiOutlineMagnifyingGlass className="search-icon" />
            <input
              type="text"
              placeholder={t('projects.search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
              aria-label={t('projects.search')}
            />
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenGallery={handleOpenGallery}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.p
            className="no-results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {t('projects.noResults')}
          </motion.p>
        )}
      </div>

      {/* Lightbox Gallery Modal for Projects */}
      <AnimatePresence>
        {lightboxData && (
          <motion.div
            className="project-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxData(null)}
          >
            <motion.div
              className="project-lightbox-container"
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="project-lightbox-close"
                onClick={() => setLightboxData(null)}
                aria-label="Close gallery"
              >
                <HiOutlineXMark />
              </button>

              <div className="project-lightbox-stage">
                {lightboxData.images.length > 1 && (
                  <button className="project-lightbox-nav prev" onClick={handlePrevLightbox} aria-label="Previous image">
                    <HiOutlineChevronLeft />
                  </button>
                )}

                <img
                  src={lightboxData.images[lightboxData.index]}
                  alt={`${localize(lightboxData.project.title)} - ${lightboxData.index + 1}`}
                  className="project-lightbox-img"
                />

                {lightboxData.images.length > 1 && (
                  <button className="project-lightbox-nav next" onClick={handleNextLightbox} aria-label="Next image">
                    <HiOutlineChevronRight />
                  </button>
                )}
              </div>

              <div className="project-lightbox-footer">
                <h4>{localize(lightboxData.project.title)}</h4>
                {lightboxData.images.length > 1 && (
                  <span className="project-lightbox-counter" dir="ltr">
                    {lightboxData.index + 1} of {lightboxData.images.length}
                  </span>
                )}
              </div>

              {/* Thumbnail Strip */}
              {lightboxData.images.length > 1 && (
                <div className="project-lightbox-thumbs">
                  {lightboxData.images.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`Thumb ${i + 1}`}
                      className={`project-lightbox-thumb ${i === lightboxData.index ? 'active' : ''}`}
                      onClick={() => setLightboxData(prev => ({ ...prev, index: i }))}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
