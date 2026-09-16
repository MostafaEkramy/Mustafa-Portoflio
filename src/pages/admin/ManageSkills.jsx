import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';

export default function ManageSkills() {
  const { t } = useLanguage();
  const { data, updateSkills } = useData();
  const [skills, setSkills] = useState(JSON.parse(JSON.stringify(data.skills)));
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSkills(JSON.parse(JSON.stringify(data.skills)));
  }, [data.skills]);

  const handleSkillChange = (category, index, field, value) => {
    const updated = { ...skills };
    updated[category] = [...updated[category]];
    updated[category][index] = { ...updated[category][index], [field]: field === 'level' ? Number(value) : value };
    setSkills(updated);
  };

  const addSkill = (category) => {
    const updated = { ...skills };
    updated[category] = [...updated[category], { name: '', level: 0, icon: '' }];
    setSkills(updated);
  };

  const removeSkill = (category, index) => {
    const updated = { ...skills };
    updated[category] = updated[category].filter((_, i) => i !== index);
    setSkills(updated);
  };

  const handleSave = () => {
    updateSkills(skills);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const categories = [
    { key: 'frontend', label: t('skills.frontend') },
    { key: 'learning', label: t('skills.learning') },
    { key: 'future', label: t('skills.future') },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: 'var(--space-xl)' }}>{t('admin.manageSkills')}</h2>

      {categories.map(cat => (
        <div key={cat.key} className="admin-card">
          <h3>{cat.label}</h3>

          {(skills[cat.key] || []).map((skill, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 80px 100px auto', gap: 'var(--space-sm)', alignItems: 'end', marginBottom: 'var(--space-sm)' }}>
              <div className="admin-form-group" style={{ marginBottom: 0 }}>
                <label>Name</label>
                <input className="admin-input" value={skill.name} onChange={(e) => handleSkillChange(cat.key, i, 'name', e.target.value)} />
              </div>
              <div className="admin-form-group" style={{ marginBottom: 0 }}>
                <label>Level</label>
                <input className="admin-input" type="number" min="0" max="100" value={skill.level} onChange={(e) => handleSkillChange(cat.key, i, 'level', e.target.value)} />
              </div>
              <div className="admin-form-group" style={{ marginBottom: 0 }}>
                <label>Icon Key</label>
                <input className="admin-input" value={skill.icon} onChange={(e) => handleSkillChange(cat.key, i, 'icon', e.target.value)} />
              </div>
              <button className="btn btn-ghost btn-sm" style={{ color: 'var(--error)', marginBottom: '2px' }} onClick={() => removeSkill(cat.key, i)}>✕</button>
            </div>
          ))}

          <button className="btn btn-outline btn-sm" onClick={() => addSkill(cat.key)} style={{ marginTop: 'var(--space-sm)' }}>
            + {t('admin.add')}
          </button>
        </div>
      ))}

      <button className="btn btn-primary" onClick={handleSave}>
        {saved ? '✓ ' + t('admin.saved') : t('admin.save')}
      </button>
    </div>
  );
}
