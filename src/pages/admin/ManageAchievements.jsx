import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { useConfirm } from '../../components/ui/ConfirmDialog';
import ImageUploader from '../../components/admin/ImageUploader';

export default function ManageAchievements() {
  const { t, localize } = useLanguage();
  const { data, addAchievement, updateAchievement, deleteAchievement, addCertification, updateCertification, deleteCertification } = useData();
  const [tab, setTab] = useState('achievements');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(null);
  const confirm = useConfirm();

  const items = tab === 'achievements' ? data.achievements : data.certifications;
  const addFn = tab === 'achievements' ? addAchievement : addCertification;
  const updateFn = tab === 'achievements' ? updateAchievement : updateCertification;
  const deleteFn = tab === 'achievements' ? deleteAchievement : deleteCertification;

  const emptyItem = {
    type: tab === 'achievements' ? 'achievement' : 'certification',
    title: { en: '', ar: '' },
    organization: { en: '', ar: '' },
    date: '',
    description: { en: '', ar: '' },
    credentialId: '',
    verifyUrl: '',
    linkedinUrl: '',
    image: '',
    orientation: 'landscape',
  };

  const startEdit = (item) => { setEditing(item.id); setForm({ ...item }); };
  const startNew = () => { setEditing('new'); setForm({ ...emptyItem }); };

  const handleSave = () => {
    if (editing === 'new') addFn(form);
    else updateFn(editing, form);
    setEditing(null); setForm(null);
  };

  const handleDelete = async (id) => {
    const ok = await confirm('Are you sure you want to delete this item? This action cannot be undone.', {
      title: 'Delete Item',
      confirmText: 'Delete',
      type: 'danger',
    });
    if (ok) deleteFn(id);
  };

  const updateField = (field, lang, value) => {
    if (lang) setForm(prev => ({ ...prev, [field]: { ...prev[field], [lang]: value } }));
    else setForm(prev => ({ ...prev, [field]: value }));
  };

  if (editing !== null && form) {
    return (
      <div>
        <h2 style={{ marginBottom: 'var(--space-xl)' }}>{editing === 'new' ? t('admin.add') : t('admin.edit')}</h2>
        <div className="admin-card">
          <h3>Title</h3>
          <div className="admin-form-group"><label>English</label><input className="admin-input" value={form.title?.en || ''} onChange={(e) => updateField('title', 'en', e.target.value)} /></div>
          <div className="admin-form-group"><label>Arabic</label><input className="admin-input" value={form.title?.ar || ''} onChange={(e) => updateField('title', 'ar', e.target.value)} /></div>
        </div>
        <div className="admin-card">
          <h3>Organization</h3>
          <div className="admin-form-group"><label>English</label><input className="admin-input" value={form.organization?.en || ''} onChange={(e) => updateField('organization', 'en', e.target.value)} /></div>
          <div className="admin-form-group"><label>Arabic</label><input className="admin-input" value={form.organization?.ar || ''} onChange={(e) => updateField('organization', 'ar', e.target.value)} /></div>
        </div>
        <div className="admin-card">
          <h3>Details</h3>
          <div className="admin-form-group"><label>Date</label><input className="admin-input" value={form.date || ''} onChange={(e) => updateField('date', null, e.target.value)} /></div>
          <div className="admin-form-group"><label>Description (EN)</label><textarea className="admin-textarea" value={form.description?.en || ''} onChange={(e) => updateField('description', 'en', e.target.value)} /></div>
          <div className="admin-form-group"><label>Description (AR)</label><textarea className="admin-textarea" value={form.description?.ar || ''} onChange={(e) => updateField('description', 'ar', e.target.value)} /></div>
          {tab === 'certifications' && (
            <>
              <div className="admin-form-group"><label>Credential ID</label><input className="admin-input" value={form.credentialId || ''} onChange={(e) => updateField('credentialId', null, e.target.value)} /></div>
              <div className="admin-form-group"><label>LinkedIn URL</label><input className="admin-input" value={form.linkedinUrl || ''} onChange={(e) => updateField('linkedinUrl', null, e.target.value)} placeholder="https://www.linkedin.com/..." /></div>
              <ImageUploader
                folder="certifications"
                currentImage={form.image || ''}
                onUpload={(url) => updateField('image', null, url)}
                onDelete={() => updateField('image', null, '')}
                label="Certificate Image"
              />
              <div className="admin-form-group">
                <label>Image Orientation</label>
                <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: form.orientation === 'landscape' ? 'var(--accent)' : 'var(--text-tertiary)' }}>
                    <input type="radio" name="orientation" value="landscape" checked={form.orientation === 'landscape'} onChange={(e) => updateField('orientation', null, e.target.value)} />
                    Landscape (بالعرض)
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: form.orientation === 'portrait' ? 'var(--accent)' : 'var(--text-tertiary)' }}>
                    <input type="radio" name="orientation" value="portrait" checked={form.orientation === 'portrait'} onChange={(e) => updateField('orientation', null, e.target.value)} />
                    Portrait (بالطول)
                  </label>
                </div>
              </div>
            </>
          )}
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
          <button className="btn btn-primary" onClick={handleSave}>{t('admin.save')}</button>
          <button className="btn btn-ghost" onClick={() => { setEditing(null); setForm(null); }}>{t('admin.cancel')}</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ marginBottom: 'var(--space-xl)' }}>{t('admin.manageAchievements')}</h2>
      <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
        <button className={`btn ${tab === 'achievements' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setTab('achievements')}>{t('achievements.tab.achievements')}</button>
        <button className={`btn ${tab === 'certifications' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setTab('certifications')}>{t('achievements.tab.certifications')}</button>
        <button className="btn btn-outline" style={{ marginLeft: 'auto' }} onClick={startNew}>{t('admin.add')}</button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        {items.map(item => (
          <div key={item.id} className="admin-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4 style={{ marginBottom: '4px' }}>{localize(item.title)}</h4>
              <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)' }}>{localize(item.organization)} • {item.date}</p>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-sm)', flexShrink: 0 }}>
              <button className="btn btn-ghost btn-sm" onClick={() => startEdit(item)}>{t('admin.edit')}</button>
              <button className="btn btn-ghost btn-sm" style={{ color: 'var(--error)' }} onClick={() => handleDelete(item.id)}>{t('admin.delete')}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
