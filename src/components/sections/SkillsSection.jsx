import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import SectionHeader from '../ui/SectionHeader';
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaGitAlt } from 'react-icons/fa';
import { SiVite } from 'react-icons/si';
import { HiOutlineDevicePhoneMobile, HiOutlineCpuChip, HiOutlineSparkles, HiOutlineRocketLaunch } from 'react-icons/hi2';
import './SkillsSection.css';

const skillIcons = {
  html5: <FaHtml5 />,
  css3: <FaCss3Alt />,
  javascript: <FaJsSquare />,
  react: <FaReact />,
  vite: <SiVite />,
  responsive: <HiOutlineDevicePhoneMobile />,
  git: <FaGitAlt />,
  ml: <HiOutlineCpuChip />,
  dl: <HiOutlineSparkles />,
  ai: <HiOutlineRocketLaunch />,
};

function SkillBar({ name, level, icon, delay = 0 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      className="skill-item glass-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="skill-header">
        <div className="skill-icon">{skillIcons[icon] || <HiOutlineCpuChip />}</div>
        <span className="skill-name">{name}</span>
        {level > 0 && <span className="skill-percent">{level}%</span>}
      </div>
      {level > 0 && (
        <div className="skill-bar-track">
          <motion.div
            className="skill-bar-fill"
            initial={{ width: 0 }}
            animate={inView ? { width: `${level}%` } : { width: 0 }}
            transition={{ duration: 1.2, delay: delay + 0.3, ease: 'easeOut' }}
          />
        </div>
      )}
      {level === 0 && <span className="skill-badge">Coming Soon</span>}
    </motion.div>
  );
}

export default function SkillsSection() {
  const { t } = useLanguage();
  const { data } = useData();

  const categories = [
    { key: 'frontend', title: t('skills.frontend'), skills: data.skills.frontend },
    { key: 'learning', title: t('skills.learning'), skills: data.skills.learning },
    { key: 'future', title: t('skills.future'), skills: data.skills.future },
  ];

  return (
    <section id="skills" className="section skills-section" aria-label="Skills">
      <div className="container">
        <SectionHeader title={t('skills.title')} subtitle={t('skills.subtitle')} />

        <div className="skills-categories">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.key}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.15 }}
            >
              <h3 className="category-title">{cat.title}</h3>
              <div className="skills-list">
                {cat.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    icon={skill.icon}
                    delay={si * 0.05}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
