import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';

export default function ManageContact() {
  const { t } = useLanguage();
  const { data, updateProfile } = useData();
  const [profile, setProfile] = useState({ ...data.profile });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setProfile({ ...data.profile });
  }, [data.profile]);

  const handleChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleLocationChange = (lang, value) => {
    setProfile(prev => ({ ...prev, location: { ...prev.location, [lang]: value } }));
  };

  const handleSocialChange = (field, value) => {
    setProfile(prev => ({ ...prev, social: { ...prev.social, [field]: value } }));
  };

  const handleSave = () => {
    updateProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <h2 style={{ marginBottom: 'var(--space-xl)' }}>{t('admin.manageContact')}</h2>

      <div className="admin-card">
        <h3>Contact Details</h3>
        <div className="admin-form-group">
          <label>Phone</label>
          <input className="admin-input" value={profile.phone || ''} onChange={(e) => handleChange('phone', e.target.value)} />
        </div>
        <div className="admin-form-group">
          <label>Email</label>
          <input className="admin-input" type="email" value={profile.email || ''} onChange={(e) => handleChange('email', e.target.value)} />
        </div>
        <div className="admin-form-group">
          <label>Location (English)</label>
          <input className="admin-input" value={profile.location?.en || ''} onChange={(e) => handleLocationChange('en', e.target.value)} />
        </div>
        <div className="admin-form-group">
          <label>Location (Arabic)</label>
          <input className="admin-input" value={profile.location?.ar || ''} onChange={(e) => handleLocationChange('ar', e.target.value)} />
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
