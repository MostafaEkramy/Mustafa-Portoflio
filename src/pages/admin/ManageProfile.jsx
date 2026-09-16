import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';

export default function ManageProfile() {
  const { t } = useLanguage();
  const { data, updateProfile } = useData();
  const [profile, setProfile] = useState(data.profile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setProfile(data.profile);
  }, [data.profile]);

  const handleChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleNestedChange = (field, lang, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: { ...prev[field], [lang]: value },
    }));
  };

  const handleSocialChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      social: { ...prev.social, [field]: value },
    }));
  };

  const handleSave = () => {
    updateProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <h2 style={{ marginBottom: 'var(--space-xl)' }}>{t('admin.manageProfile')}</h2>

      <div className="admin-card">
        <h3>Name</h3>
        <div className="admin-form-group">
          <label>English</label>
          <input className="admin-input" value={profile.name?.en || ''} onChange={(e) => handleNestedChange('name', 'en', e.target.value)} />
        </div>
        <div className="admin-form-group">
          <label>Arabic</label>
          <input className="admin-input" value={profile.name?.ar || ''} onChange={(e) => handleNestedChange('name', 'ar', e.target.value)} />
        </div>
      </div>

      <div className="admin-card">
        <h3>Title</h3>
        <div className="admin-form-group">
          <label>English</label>
          <input className="admin-input" value={profile.title?.en || ''} onChange={(e) => handleNestedChange('title', 'en', e.target.value)} />
        </div>
        <div className="admin-form-group">
          <label>Arabic</label>
          <input className="admin-input" value={profile.title?.ar || ''} onChange={(e) => handleNestedChange('title', 'ar', e.target.value)} />
        </div>
      </div>

      <div className="admin-card">
        <h3>Contact Info</h3>
        <div className="admin-form-group">
          <label>Phone</label>
          <input className="admin-input" value={profile.phone || ''} onChange={(e) => handleChange('phone', e.target.value)} />
        </div>
        <div className="admin-form-group">
          <label>Email</label>
          <input className="admin-input" type="email" value={profile.email || ''} onChange={(e) => handleChange('email', e.target.value)} />
        </div>
      </div>

      <div className="admin-card">
        <h3>Social Links</h3>
        {['github', 'linkedin', 'facebook', 'instagram', 'whatsapp'].map(social => (
          <div className="admin-form-group" key={social}>
            <label style={{ textTransform: 'capitalize' }}>{social}</label>
            <input className="admin-input" value={profile.social?.[social] || ''} onChange={(e) => handleSocialChange(social, e.target.value)} />
          </div>
        ))}
      </div>

      <button className="btn btn-primary" onClick={handleSave}>
        {saved ? '✓ ' + t('admin.saved') : t('admin.save')}
      </button>
    </div>
  );
}
