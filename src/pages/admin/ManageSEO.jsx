import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';

export default function ManageSEO() {
  const { t } = useLanguage();
  const { data, updateData } = useData();
  const [seo, setSeo] = useState(data.seo || {
    title: 'Mustafa Ekramy — Frontend Developer Portfolio',
    description: 'Premium portfolio of Mustafa Ekramy Mohamed — Frontend Developer & Computer Engineering Student.',
    keywords: 'Mustafa Ekramy, Frontend Developer, React, Portfolio',
    ogTitle: 'Mustafa Ekramy — Frontend Developer Portfolio',
    ogDescription: 'Premium portfolio of Mustafa Ekramy Mohamed.',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSeo(data.seo || {
      title: 'Mustafa Ekramy — Frontend Developer Portfolio',
      description: 'Premium portfolio of Mustafa Ekramy Mohamed — Frontend Developer & Computer Engineering Student.',
      keywords: 'Mustafa Ekramy, Frontend Developer, React, Portfolio',
      ogTitle: 'Mustafa Ekramy — Frontend Developer Portfolio',
      ogDescription: 'Premium portfolio of Mustafa Ekramy Mohamed.',
    });
  }, [data.seo]);

  const handleChange = (field, value) => {
    setSeo(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    updateData('seo', seo);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <h2 style={{ marginBottom: 'var(--space-xl)' }}>{t('admin.manageSEO')}</h2>

      <div className="admin-card">
        <h3>Meta Tags</h3>
        <div className="admin-form-group">
          <label>Page Title</label>
          <input className="admin-input" value={seo.title} onChange={(e) => handleChange('title', e.target.value)} />
        </div>
        <div className="admin-form-group">
          <label>Meta Description</label>
          <textarea className="admin-textarea" value={seo.description} onChange={(e) => handleChange('description', e.target.value)} />
        </div>
        <div className="admin-form-group">
          <label>Keywords (comma separated)</label>
          <input className="admin-input" value={seo.keywords} onChange={(e) => handleChange('keywords', e.target.value)} />
        </div>
      </div>

      <div className="admin-card">
        <h3>Open Graph</h3>
        <div className="admin-form-group">
          <label>OG Title</label>
          <input className="admin-input" value={seo.ogTitle} onChange={(e) => handleChange('ogTitle', e.target.value)} />
        </div>
        <div className="admin-form-group">
          <label>OG Description</label>
          <textarea className="admin-textarea" value={seo.ogDescription} onChange={(e) => handleChange('ogDescription', e.target.value)} />
        </div>
      </div>

      <button className="btn btn-primary" onClick={handleSave}>
        {saved ? '✓ ' + t('admin.saved') : t('admin.save')}
      </button>
    </div>
  );
}
