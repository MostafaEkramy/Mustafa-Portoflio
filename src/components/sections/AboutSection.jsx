import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import SectionHeader from '../ui/SectionHeader';
import { HiOutlineAcademicCap, HiOutlineRocketLaunch, HiOutlineBookOpen } from 'react-icons/hi2';
import { useState, useEffect } from 'react';
import './AboutSection.css';

function AnimatedCounter({ value, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (!inView) return;
    if (value <= 0) {
      setCount(0);
      return;
    }
    let start = 0;
    const step = Math.max(1, Math.floor(duration / value));
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= value) clearInterval(timer);
    }, step);
    return () => clearInterval(timer);
  }, [inView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function AboutSection() {
  const { t, localize, language } = useLanguage();
  const { data } = useData();
  const tx = data?.texts?.about || {};

  // Helper: get text from data.texts with fallback to translations, never returning raw keys
  const getText = (key) => {
    const fromData = localize(tx[key]);
    if (fromData) return fromData;
    const fullKey = `about.${key}`;
    const translated = t(fullKey);
    return translated === fullKey ? '' : translated;
  };

  const rawBadges = tx.badges;
  let badges = [
    '🎓 Engineering Student',
    '💻 Frontend Developer',
    '🤖 Machine Learning',
  ];
  if (rawBadges) {
    const loc = localize(rawBadges);
    if (Array.isArray(loc) && loc.length > 0) {
      badges = loc;
    } else if (Array.isArray(rawBadges) && rawBadges.length > 0) {
      badges = rawBadges;
    }
  }

  return (
    <section id="about" className="section about-section" aria-label="About">
      <div className="container">
        <SectionHeader title={getText('title')} subtitle={getText('subtitle')} />

        {/* Top Row: Bio + Terminal side by side */}
        <div className="about-top-grid">
          {/* Bio Card */}
          <motion.div
            className="about-bio glass-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bio-header">
              <span className="code-tag-badge" dir="ltr">&lt;bio&gt;</span>
            </div>
            <p className="about-text">{getText('bio')}</p>
            <p className="about-text">{getText('bio2')}</p>

            <div className="bio-badges">
              {(Array.isArray(badges) ? badges : [badges]).map((badge, i) => (
                <span key={i} className="bio-chip">{badge}</span>
              ))}
            </div>
          </motion.div>

          {/* Developer IDE Terminal */}
          <motion.div
            className="terminal-window"
            dir="ltr"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="terminal-header" dir="ltr">
              <div className="terminal-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <span className="terminal-title">{localize(tx.terminalFileName) || 'developer.config.js'}</span>
              <span className="code-tag-badge" dir="ltr" style={{ fontSize: '0.65rem', padding: '2px 8px' }}>
                {localize(tx.terminalTag) || 'JS / React'}
              </span>
            </div>
            <div className="terminal-body" dir="ltr">
              {tx.customCode && (typeof tx.customCode === 'string' ? tx.customCode.trim() : localize(tx.customCode)?.trim()) ? (
                <pre dir="ltr" style={{ margin: 0, width: '100%' }}>
                  <code dir="ltr">{typeof tx.customCode === 'string' ? tx.customCode : localize(tx.customCode)}</code>
                </pre>
              ) : (
                <pre dir="ltr">
                  <code dir="ltr">
<span className="token-comment">// {localize(tx.codeComment) || `${localize(tx.codeName) || localize(data?.profile?.name) || 'Mustafa Ekramy'} Profile`}</span>{'\n'}
<span className="token-keyword">const</span> <span className="token-const">{localize(tx.codeConstName) || 'developer'}</span> = <span className="token-bracket">&#123;</span>{'\n'}
{'    '}<span className="token-key">name</span>: <span className="token-string">&quot;{localize(tx.codeName) || localize(data?.profile?.name) || 'Mustafa Ekramy'}&quot;</span>,{'\n'}
{'    '}<span className="token-key">role</span>: <span className="token-string">&quot;{localize(tx.codeRole) || localize(data?.profile?.title) || 'Frontend Developer'}&quot;</span>,{'\n'}
{'    '}<span className="token-key">department</span>: <span className="token-string">&quot;{localize(tx.codeDept) || getText('department') || 'Computer & Communications'}&quot;</span>,{'\n'}
{'    '}<span className="token-key">learning</span>: <span className="token-string">&quot;{localize(tx.codeLearning) || getText('learning') || 'Machine Learning'}&quot;</span>,{'\n'}
{'    '}<span className="token-key">status</span>: <span className="token-string">&quot;{localize(tx.codeStatus) || getText('status') || 'Building & Learning'}&quot;</span>{'\n'}
<span className="token-bracket">&#125;</span>;
                  </code>
                </pre>
              )}
            </div>
          </motion.div>
        </div>

        {/* Middle Row: 3 Info Cards in 3-column grid */}
        <div className="about-cards-grid">
          <motion.div
            className="info-card glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="info-icon"><HiOutlineAcademicCap /></div>
            <h4>{getText('education')}</h4>
            <p className="info-detail">{getText('university')}</p>
            <p className="info-sub">{getText('faculty')}</p>
            <p className="info-sub">{getText('department')}</p>
          </motion.div>

          <motion.div
            className="info-card glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="info-icon"><HiOutlineRocketLaunch /></div>
            <h4>{getText('career')}</h4>
            <p className="info-sub">{getText('careerText')}</p>
          </motion.div>

          <motion.div
            className="info-card glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="info-icon"><HiOutlineBookOpen /></div>
            <h4>{getText('learningTitle') || getText('learning')}</h4>
            <p className="info-sub">{getText('learningText')}</p>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="about-stats">
          {(() => {
            const languagesCount = data.skills?.detailed?.languages?.length ?? 0;
            const filtered = (data.stats || []).filter((stat) => {
              const labelEn = (stat?.label?.en || '').toLowerCase();
              const labelAr = stat?.label?.ar || '';
              return (
                !labelEn.includes('experience') &&
                !labelAr.includes('الخبرة') &&
                !labelEn.includes('gpa') &&
                !labelAr.includes('المعدل')
              );
            });
            const hasLanguages = filtered.some(
              (s) => s?.key === 'languages' || (s?.label?.en || '').toLowerCase().includes('language')
            );
            const statsToRender = hasLanguages
              ? filtered
              : [...filtered, { key: 'languages', value: languagesCount, label: { en: 'Languages', ar: 'لغات' } }];

            return statsToRender.map((stat, i) => {
              const labelEn = (stat?.label?.en || '').toLowerCase();
              const isLanguages = stat?.key === 'languages' || labelEn.includes('language');
              const resolvedValue =
                stat?.key === 'projects' || labelEn.includes('project')
                  ? (data.projects?.length ?? 0)
                  : stat?.key === 'certifications' || labelEn.includes('certif')
                    ? (data.certifications?.length ?? 0)
                    : isLanguages
                      ? languagesCount
                      : stat.value;

              return (
                <motion.div
                  key={stat?.key || i}
                  className="stat-card glass-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="stat-value gradient-text">
                    <AnimatedCounter value={resolvedValue} />{isLanguages ? '' : '+'}
                  </span>
                  <span className="stat-label">{localize(stat.label)}</span>
                </motion.div>
              );
            });
          })()}
        </div>
      </div>
    </section>
  );
}
