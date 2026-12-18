import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { formatCertificateDate } from '../data/portfolioItems';
import { getCurrentCV } from '../utils/cvManagement';
import {
  HiOutlineArrowLeft,
  HiOutlinePrinter,
  HiOutlineDocumentText,
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineMapPin,
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
  HiOutlineCodeBracket,
  HiOutlineSparkles,
  HiOutlineTrophy,
  HiOutlineLanguage,
  HiOutlineUserGroup
} from 'react-icons/hi2';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import './CVPage.css';

export default function CVPage() {
  const { t, localize, language } = useLanguage();
  const { data } = useData();
  const profile = data.profile;
  const [cvMetadata, setCvMetadata] = useState(null);

  useEffect(() => {
    getCurrentCV().then((meta) => setCvMetadata(meta));
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const detailedSkills = data.skills?.detailed || {
    programmingLanguages: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript', 'Dart'],
    webDevelopment: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap'],
    aiAndMl: ['Machine Learning', 'Deep Learning', 'Data Preprocessing', 'Supervised Learning', 'Unsupervised Learning', 'Clustering', 'Model Evaluation'],
    dataAndDatabases: ['Python', 'NumPy', 'Pandas', 'SQL'],
    toolsAndTech: ['Git', 'GitHub', 'VS Code', 'Firebase', 'Vercel', 'Kaggle'],
    softSkills: {
      en: ['Leadership', 'Teamwork', 'Problem Solving', 'Communication', 'Time Management', 'Adaptability', 'Creativity', 'Project Management'],
      ar: ['القيادة', 'العمل الجماعي', 'حل المشكلات', 'التواصل الفعال', 'إدارة الوقت', 'المرونة والتكيف', 'الإبداع', 'إدارة المشاريع']
    },
    languages: [
      { name: { en: 'Arabic', ar: 'العربية' }, level: { en: 'Native', ar: 'اللغة الأم' } },
      { name: { en: 'English', ar: 'الإنجليزية' }, level: { en: 'C1', ar: 'مستوى C1' } },
      { name: { en: 'German', ar: 'الألمانية' }, level: { en: 'B1', ar: 'مستوى B1' } }
    ]
  };

  const softSkillsList = language === 'ar' ? (detailedSkills.softSkills?.ar || detailedSkills.softSkills?.en) : detailedSkills.softSkills?.en;

  return (
    <main className="cv-page-wrapper">
      <div className="container">
        {/* Top Action Bar */}
        <motion.div
          className="cv-top-actions"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link to="/" className="btn btn-outline cv-back-btn">
            <HiOutlineArrowLeft />
            <span>{language === 'ar' ? 'العودة للموقع' : 'Back to Portfolio'}</span>
          </Link>

          <div className="cv-right-actions">
            <a
              href={cvMetadata?.url || cvMetadata?.atsUrl || '/cv.pdf'}
              target="_blank"
              rel="noopener noreferrer"
              download="Mustafa_Ekramy_CV.pdf"
              className="btn btn-primary ats-cv-btn"
              title="Download CV PDF"
            >
              <HiOutlineDocumentText />
              <span>{language === 'ar' ? 'تحميل PDF' : 'Download PDF'}</span>
            </a>

            <button onClick={handlePrint} className="btn btn-outline cv-print-btn">
              <HiOutlinePrinter />
              <span>{language === 'ar' ? 'طباعة' : 'Print'}</span>
            </button>
          </div>
        </motion.div>

        {/* Main Resume Document Card */}
        <motion.article
          className="cv-document-card glass-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Header */}
          <header className="cv-doc-header">
            <div className="cv-header-left">
              <h1 className="cv-name">{localize(profile.name)}</h1>
              <p className="cv-subtitle">
                {localize(profile.title)}
              </p>
              <p className="cv-org-subtitle">
                {localize(profile.faculty)} — {localize(profile.university)}
                {profile.gpa && (
                  <span
                    className="cv-gpa-badge"
                    dir="ltr"
                    style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
                  >
                    GPA: {profile.gpa}
                  </span>
                )}
              </p>
            </div>

            <div className="cv-header-right">
              {profile.email && (
                <div className="cv-contact-item">
                  <HiOutlineEnvelope className="cv-contact-icon" />
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
              )}
              {profile.phone && (
                <div className="cv-contact-item">
                  <HiOutlinePhone className="cv-contact-icon" />
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    dir="ltr"
                    style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
                  >
                    {profile.phone}
                  </a>
                </div>
              )}
              <div className="cv-contact-item">
                <HiOutlineMapPin className="cv-contact-icon" />
                <span>{localize(profile.location)}</span>
              </div>
              {profile.social?.linkedin && (
                <div className="cv-contact-item">
                  <FaLinkedinIn className="cv-contact-icon" />
                  <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn Profile
                  </a>
                </div>
              )}
              {profile.social?.github && (
                <div className="cv-contact-item">
                  <FaGithub className="cv-contact-icon" />
                  <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
                    GitHub Profile
                  </a>
                </div>
              )}
            </div>
          </header>

          <hr className="cv-divider" />

          {/* Two-Column Body */}
          <div className="cv-doc-body">
            {/* Left Column */}
            <div className="cv-column">
              {/* Professional Summary */}
              <section className="cv-section-block">
                <h3 className="cv-block-title">
                  <span>{language === 'ar' ? 'الملخص المهني' : 'PROFESSIONAL SUMMARY'}</span>
                </h3>
                <p className="cv-summary-text">
                  {localize(data?.texts?.hero?.description) || t('hero.description')}
                </p>
              </section>

              {/* Education */}
              <section className="cv-section-block">
                <h3 className="cv-block-title">
                  <HiOutlineAcademicCap className="cv-title-icon" />
                  <span>{t('about.education')}</span>
                </h3>
                <div className="cv-entry-list">
                  {data.cvTimeline
                    .filter(item => item.type === 'education')
                    .map(item => (
                      <div key={item.id} className="cv-entry-item">
                        <div className="cv-entry-header">
                          <h4 className="cv-entry-title">{localize(item.title)}</h4>
                          <span className="cv-badge" dir="ltr">{localize(item.date)}</span>
                        </div>
                        <p className="cv-entry-org">{localize(item.organization)}</p>
                        <p className="cv-entry-desc">{localize(item.description)}</p>
                      </div>
                    ))}
                </div>
              </section>

              {/* Experience & Activities */}
              <section className="cv-section-block">
                <h3 className="cv-block-title">
                  <HiOutlineBriefcase className="cv-title-icon" />
                  <span>{t('cv.experience')}</span>
                </h3>
                <div className="cv-entry-list">
                  {data.cvTimeline
                    .filter(item => item.type === 'experience')
                    .map(item => (
                      <div key={item.id} className="cv-entry-item">
                        <div className="cv-entry-header">
                          <h4 className="cv-entry-title">{localize(item.title)}</h4>
                          <span className="cv-badge" dir="ltr">{localize(item.date)}</span>
                        </div>
                        <p className="cv-entry-org">{localize(item.organization)}</p>
                        <p className="cv-entry-desc">{localize(item.description)}</p>
                      </div>
                    ))}
                </div>
              </section>

              {/* Technical Skills */}
              <section className="cv-section-block">
                <h3 className="cv-block-title">
                  <HiOutlineCodeBracket className="cv-title-icon" />
                  <span>{t('cv.skills')}</span>
                </h3>

                {/* Programming Languages */}
                <div className="cv-skills-group">
                  <h5 className="cv-skills-cat">{t('cv.programmingLanguages')}</h5>
                  <div className="cv-tags-wrap">
                    {detailedSkills.programmingLanguages.map(skill => (
                      <span key={skill} className="cv-skill-tag highlight">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Web Development */}
                <div className="cv-skills-group">
                  <h5 className="cv-skills-cat">{t('cv.webDevelopment')}</h5>
                  <div className="cv-tags-wrap">
                    {detailedSkills.webDevelopment.map(skill => (
                      <span key={skill} className="cv-skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* AI & Machine Learning */}
                <div className="cv-skills-group">
                  <h5 className="cv-skills-cat">{t('cv.aiMl')}</h5>
                  <div className="cv-tags-wrap">
                    {detailedSkills.aiAndMl.map(skill => (
                      <span key={skill} className="cv-skill-tag highlight">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Data & Databases */}
                <div className="cv-skills-group">
                  <h5 className="cv-skills-cat">{t('cv.dataDb')}</h5>
                  <div className="cv-tags-wrap">
                    {detailedSkills.dataAndDatabases.map(skill => (
                      <span key={skill} className="cv-skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tools & Technologies */}
                <div className="cv-skills-group">
                  <h5 className="cv-skills-cat">{t('cv.toolsTech')}</h5>
                  <div className="cv-tags-wrap">
                    {detailedSkills.toolsAndTech.map(skill => (
                      <span key={skill} className="cv-skill-tag outline">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </section>

              {/* Soft Skills */}
              <section className="cv-section-block">
                <h3 className="cv-block-title">
                  <HiOutlineUserGroup className="cv-title-icon" />
                  <span>{t('cv.softSkills')}</span>
                </h3>
                <div className="cv-tags-wrap">
                  {softSkillsList.map(skill => (
                    <span key={skill} className="cv-skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              {/* Languages */}
              <section className="cv-section-block">
                <h3 className="cv-block-title">
                  <HiOutlineLanguage className="cv-title-icon" />
                  <span>{t('cv.languages')}</span>
                </h3>
                <div className="cv-tags-wrap">
                  {detailedSkills.languages.map(lang => (
                    <span key={lang.name.en} className="cv-skill-tag highlight">
                      {localize(lang.name)}: <strong>{localize(lang.level)}</strong>
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div className="cv-column">
              {/* Key Projects */}
              <section className="cv-section-block">
                <h3 className="cv-block-title">
                  <HiOutlineSparkles className="cv-title-icon" />
                  <span>{language === 'ar' ? 'المشاريع الرئيسية' : 'PROJECTS'}</span>
                </h3>
                <div className="cv-entry-list">
                  {data.projects.map(project => (
                    <div key={project.id} className="cv-entry-item cv-project-entry">
                      <div className="cv-entry-header">
                        <h4 className="cv-entry-title">{localize(project.title)}</h4>
                      </div>
                      <div className="cv-tech-mini-tags">
                        {project.technologies.join(' • ')}
                      </div>
                      <p className="cv-entry-desc">{localize(project.description)}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Achievements */}
              <section className="cv-section-block">
                <h3 className="cv-block-title">
                  <HiOutlineTrophy className="cv-title-icon" />
                  <span>{t('achievements.tab.achievements')}</span>
                </h3>
                <div className="cv-entry-list">
                  {data.achievements.map(ach => (
                    <div key={ach.id} className="cv-entry-item">
                      <div className="cv-entry-header">
                        <h4 className="cv-entry-title">{localize(ach.title)}</h4>
                        <span className="cv-badge" dir="ltr">{ach.date}</span>
                      </div>
                      <p className="cv-entry-org">{localize(ach.organization)}</p>
                      <p className="cv-entry-desc">{localize(ach.description)}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Certifications */}
              <section className="cv-section-block">
                <h3 className="cv-block-title">
                  <HiOutlineAcademicCap className="cv-title-icon" />
                  <span>{t('achievements.tab.certifications')}</span>
                </h3>
                <div className="cv-entry-list">
                  {data.certifications.map(cert => (
                    <div key={cert.id} className="cv-entry-item">
                      <div className="cv-entry-header">
                        <h4 className="cv-entry-title">{localize(cert.title)}</h4>
                        <span className="cv-badge" dir="ltr">{formatCertificateDate(cert.date)}</span>
                      </div>
                      <p className="cv-entry-org">{localize(cert.organization)}</p>
                      {cert.description && (
                        <p className="cv-entry-desc" style={{ fontSize: 'var(--fs-xs)' }}>
                          {localize(cert.description)}
                        </p>
                      )}
                      {cert.credentialId && (
                        <p className="cv-cred-id">ID: {cert.credentialId}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </motion.article>
      </div>
    </main>
  );
}
