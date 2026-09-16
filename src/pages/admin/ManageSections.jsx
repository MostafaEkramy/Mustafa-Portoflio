import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { HiOutlineArrowUp, HiOutlineArrowDown, HiOutlineEye, HiOutlineEyeSlash } from 'react-icons/hi2';

export default function ManageSections() {
  const { t } = useLanguage();
  const { data, updateSections } = useData();
  const [sections, setSections] = useState([...data.sections].sort((a, b) => a.order - b.order));
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSections([...data.sections].sort((a, b) => a.order - b.order));
  }, [data.sections]);

  const sectionNames = {
    hero: 'Hero',
    about: 'About',
    cv: 'CV',
    skills: 'Skills',
    projects: 'Projects',
    achievements: 'Achievements',
    contact: 'Contact',
  };

  const toggleVisibility = (id) => {
    setSections(prev => prev.map(s => s.id === id ? { ...s, visible: !s.visible } : s));
  };

  const moveUp = (index) => {
    if (index === 0) return;
    const updated = [...sections];
    [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
    updated.forEach((s, i) => s.order = i);
    setSections(updated);
  };

  const moveDown = (index) => {
    if (index === sections.length - 1) return;
    const updated = [...sections];
    [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
    updated.forEach((s, i) => s.order = i);
    setSections(updated);
  };

  const handleSave = () => {
    updateSections(sections);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <h2 style={{ marginBottom: 'var(--space-xl)' }}>{t('admin.manageSections')}</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
        {sections.map((section, i) => (
          <div
            key={section.id}
            className="admin-card"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 0,
              opacity: section.visible ? 1 : 0.5,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
              <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', minWidth: '20px' }}>{i + 1}</span>
              <span style={{ fontWeight: 600 }}>{sectionNames[section.id] || section.id}</span>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
              <button className="btn btn-ghost btn-sm" onClick={() => moveUp(i)} disabled={i === 0}><HiOutlineArrowUp /></button>
              <button className="btn btn-ghost btn-sm" onClick={() => moveDown(i)} disabled={i === sections.length - 1}><HiOutlineArrowDown /></button>
              <button className="btn btn-ghost btn-sm" onClick={() => toggleVisibility(section.id)}>
                {section.visible ? <HiOutlineEye /> : <HiOutlineEyeSlash />}
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="btn btn-primary" style={{ marginTop: 'var(--space-xl)' }} onClick={handleSave}>
        {saved ? '✓ ' + t('admin.saved') : t('admin.save')}
      </button>
    </div>
  );
}
