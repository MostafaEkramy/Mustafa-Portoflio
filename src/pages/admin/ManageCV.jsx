import { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { useConfirm } from '../../components/ui/ConfirmDialog';
import { uploadCV, saveCVUrl, getCurrentCV, deleteCV, formatFileSize } from '../../utils/cvManagement';
import { 
  HiOutlineDocumentText, 
  HiOutlineCloudArrowUp, 
  HiOutlinePlusCircle, 
  HiOutlinePencilSquare, 
  HiOutlineTrash,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineEye,
  HiOutlineLink,
  HiOutlineAcademicCap,
  HiOutlineBriefcase
} from 'react-icons/hi2';

export default function ManageCV() {
  const { t, localize } = useLanguage();
  const { data, updateCVTimeline } = useData();
  const confirm = useConfirm();

  const [activeTab, setActiveTab] = useState('timeline'); // 'timeline' | 'upload'
  const [timeline, setTimeline] = useState(JSON.parse(JSON.stringify(data.cvTimeline || [])));
  const [editing, setEditing] = useState(null); // 'new' or id
  const [form, setForm] = useState(null);
  const [saved, setSaved] = useState(false);

  // Upload Tab States
  const [regularFile, setRegularFile] = useState(null);
  const [regularUrlInput, setRegularUrlInput] = useState('');
  const [regularUploading, setRegularUploading] = useState(false);
  const [regularProgress, setRegularProgress] = useState(0);
  const [regularMessage, setRegularMessage] = useState(null);

  const [atsFile, setAtsFile] = useState(null);
  const [atsUrlInput, setAtsUrlInput] = useState('');
  const [atsUploading, setAtsUploading] = useState(false);
  const [atsProgress, setAtsProgress] = useState(0);
  const [atsMessage, setAtsMessage] = useState(null);

  const [currentCV, setCurrentCV] = useState(null);
  const [loadingCV, setLoadingCV] = useState(true);

  useEffect(() => {
    if (editing === null) {
      setTimeline(JSON.parse(JSON.stringify(data.cvTimeline || [])));
    }
  }, [data.cvTimeline, editing]);

  useEffect(() => {
    loadCurrentCV();
  }, []);

  const loadCurrentCV = async () => {
    setLoadingCV(true);
    const cv = await getCurrentCV();
    setCurrentCV(cv);
    setLoadingCV(false);
  };

  const emptyItem = {
    type: 'education',
    title: { en: '', ar: '' },
    organization: { en: '', ar: '' },
    date: { en: '', ar: '' },
    description: { en: '', ar: '' },
  };

  const startEdit = (item) => {
    setEditing(item.id);
    setForm(JSON.parse(JSON.stringify(item)));
  };

  const startNew = () => {
    setEditing('new');
    setForm({ ...emptyItem, id: `cv-${Date.now()}` });
  };

  const handleSaveTimelineItem = () => {
    let updated;
    if (editing === 'new') {
      updated = [...timeline, form];
    } else {
      updated = timeline.map(t => t.id === editing ? form : t);
    }
    setTimeline(updated);
    updateCVTimeline(updated);
    setEditing(null);
    setForm(null);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleDeleteTimelineItem = async (id) => {
    const ok = await confirm('Are you sure you want to delete this CV entry? This action cannot be undone.', {
      title: 'Delete Timeline Entry',
      confirmText: 'Delete',
      type: 'danger',
    });
    if (ok) {
      const updated = timeline.filter(t => t.id !== id);
      setTimeline(updated);
      updateCVTimeline(updated);
    }
  };

  const updateField = (field, lang, value) => {
    setForm(prev => ({
      ...prev,
      [field]: { ...prev[field], [lang]: value }
    }));
  };

  // Upload handlers
  const handleRegularFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setRegularMessage({ type: 'error', text: 'Please select a PDF file' });
        return;
      }
      if (file.size > 15 * 1024 * 1024) {
        setRegularMessage({ type: 'error', text: 'File size must be less than 15MB' });
        return;
      }
      setRegularFile(file);
      setRegularMessage(null);
    }
  };

  const handleRegularUpload = async () => {
    if (!regularFile) return;
    setRegularUploading(true);
    setRegularProgress(0);
    setRegularMessage(null);

    const result = await uploadCV(regularFile, 'regular', (progress) => {
      setRegularProgress(progress);
    });

    setRegularUploading(false);
    if (result.success) {
      setRegularMessage({ type: 'success', text: 'Regular PDF CV uploaded successfully!' });
      setRegularFile(null);
      const input = document.getElementById('regular-cv-input');
      if (input) input.value = '';
      await loadCurrentCV();
    } else {
      setRegularMessage({ type: 'error', text: result.error || 'Upload failed. You can also paste a direct PDF URL below.' });
    }
  };

  const handleSaveRegularUrl = async () => {
    if (!regularUrlInput.trim()) return;
    const res = await saveCVUrl(regularUrlInput, 'regular');
    if (res.success) {
      setRegularMessage({ type: 'success', text: 'Regular CV link saved successfully!' });
      setRegularUrlInput('');
      await loadCurrentCV();
    } else {
      setRegularMessage({ type: 'error', text: res.error || 'Failed to save URL' });
    }
  };

  const handleRegularDelete = async () => {
    const ok = await confirm('Delete regular PDF CV file? The site will fallback to default PDF.', {
      title: 'Delete CV PDF',
      confirmText: 'Delete',
      type: 'danger'
    });
    if (ok) {
      const res = await deleteCV('regular');
      if (res.success) {
        setRegularMessage({ type: 'success', text: 'Regular CV deleted successfully.' });
        await loadCurrentCV();
      }
    }
  };

  // ATS handlers
  const handleAtsFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setAtsMessage({ type: 'error', text: 'Please select a PDF file' });
        return;
      }
      if (file.size > 15 * 1024 * 1024) {
        setAtsMessage({ type: 'error', text: 'File size must be less than 15MB' });
        return;
      }
      setAtsFile(file);
      setAtsMessage(null);
    }
  };

  const handleAtsUpload = async () => {
    if (!atsFile) return;
    setAtsUploading(true);
    setAtsProgress(0);
    setAtsMessage(null);

    const result = await uploadCV(atsFile, 'ats', (progress) => {
      setAtsProgress(progress);
    });

    setAtsUploading(false);
    if (result.success) {
      setAtsMessage({ type: 'success', text: 'ATS Resume uploaded successfully!' });
      setAtsFile(null);
      const input = document.getElementById('ats-cv-input');
      if (input) input.value = '';
      await loadCurrentCV();
    } else {
      setAtsMessage({ type: 'error', text: result.error || 'Upload failed. You can also paste a direct PDF URL below.' });
    }
  };

  const handleSaveAtsUrl = async () => {
    if (!atsUrlInput.trim()) return;
    const res = await saveCVUrl(atsUrlInput, 'ats');
    if (res.success) {
      setAtsMessage({ type: 'success', text: 'ATS Resume link saved successfully!' });
      setAtsUrlInput('');
      await loadCurrentCV();
    } else {
      setAtsMessage({ type: 'error', text: res.error || 'Failed to save URL' });
    }
  };

  const handleAtsDelete = async () => {
    const ok = await confirm('Delete ATS Resume file? The site will fallback to default.', {
      title: 'Delete ATS Resume',
      confirmText: 'Delete',
      type: 'danger'
    });
    if (ok) {
      const res = await deleteCV('ats');
      if (res.success) {
        setAtsMessage({ type: 'success', text: 'ATS Resume deleted successfully.' });
        await loadCurrentCV();
      }
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-breadcrumb">
            <a href="/admin/dashboard">Admin</a>
            <span>/</span>
            <span>CV & Resume</span>
          </div>
          <h2>CV & Resume Management</h2>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginTop: '4px' }}>
            Manage your timeline history (Education & Experience) and upload PDF / ATS Resume files
          </p>
        </div>
        {activeTab === 'timeline' && !editing && (
          <div className="admin-actions">
            <button className="btn-admin-save" onClick={startNew}>
              <HiOutlinePlusCircle />
              Add Timeline Entry
            </button>
          </div>
        )}
      </div>

      {saved && (
        <div className="admin-message success">
          <HiOutlineCheckCircle size={20} />
          CV changes saved successfully!
        </div>
      )}

      {/* Tabs */}
      <div style={{
        display: 'flex',
        gap: '8px',
        borderBottom: '1px solid rgba(26, 48, 44, 0.6)',
        marginBottom: 'var(--space-xl)',
        paddingBottom: '2px'
      }}>
        <button
          type="button"
          onClick={() => { setActiveTab('timeline'); setEditing(null); }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 18px',
            background: activeTab === 'timeline' ? 'rgba(0, 201, 167, 0.12)' : 'transparent',
            border: 'none',
            borderBottom: activeTab === 'timeline' ? '2px solid #00C9A7' : '2px solid transparent',
            color: activeTab === 'timeline' ? '#00C9A7' : 'var(--text-secondary)',
            fontWeight: activeTab === 'timeline' ? 600 : 500,
            fontSize: 'var(--fs-sm)',
            cursor: 'pointer',
            borderRadius: '6px 6px 0 0',
            transition: 'all 0.2s ease'
          }}
        >
          <HiOutlineDocumentText size={18} />
          <span>Timeline History ({timeline.length})</span>
        </button>

        <button
          type="button"
          onClick={() => { setActiveTab('upload'); setEditing(null); }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 18px',
            background: activeTab === 'upload' ? 'rgba(0, 201, 167, 0.12)' : 'transparent',
            border: 'none',
            borderBottom: activeTab === 'upload' ? '2px solid #00C9A7' : '2px solid transparent',
            color: activeTab === 'upload' ? '#00C9A7' : 'var(--text-secondary)',
            fontWeight: activeTab === 'upload' ? 600 : 500,
            fontSize: 'var(--fs-sm)',
            cursor: 'pointer',
            borderRadius: '6px 6px 0 0',
            transition: 'all 0.2s ease'
          }}
        >
          <HiOutlineCloudArrowUp size={18} />
          <span>Upload PDF / ATS Resume</span>
        </button>
      </div>

      {/* TAB 1: TIMELINE */}
      {activeTab === 'timeline' && (
        <div>
          {editing !== null && form ? (
            <div className="admin-card" style={{ maxWidth: '800px' }}>
              <h3>{editing === 'new' ? 'Add New Timeline Entry' : 'Edit Timeline Entry'}</h3>
              
              <div className="admin-form-group" style={{ marginTop: 'var(--space-md)' }}>
                <label>Entry Type</label>
                <select 
                  className="admin-select" 
                  value={form.type} 
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option value="education">🎓 Education</option>
                  <option value="experience">💼 Experience / Work</option>
                </select>
              </div>

              <div className="admin-two-col">
                <div className="admin-form-group">
                  <label>Title (English)</label>
                  <input
                    className="admin-input"
                    value={form.title?.en || ''}
                    onChange={(e) => updateField('title', 'en', e.target.value)}
                    placeholder="e.g. Computer Engineering Student"
                  />
                </div>
                <div className="admin-form-group">
                  <label>Title (Arabic)</label>
                  <input
                    className="admin-input"
                    value={form.title?.ar || ''}
                    onChange={(e) => updateField('title', 'ar', e.target.value)}
                    placeholder="طالب هندسة حاسبات"
                    dir="rtl"
                  />
                </div>
              </div>

              <div className="admin-two-col">
                <div className="admin-form-group">
                  <label>Organization / University (English)</label>
                  <input
                    className="admin-input"
                    value={form.organization?.en || ''}
                    onChange={(e) => updateField('organization', 'en', e.target.value)}
                    placeholder="e.g. Al-Azhar University"
                  />
                </div>
                <div className="admin-form-group">
                  <label>Organization / University (Arabic)</label>
                  <input
                    className="admin-input"
                    value={form.organization?.ar || ''}
                    onChange={(e) => updateField('organization', 'ar', e.target.value)}
                    placeholder="جامعة الأزهر"
                    dir="rtl"
                  />
                </div>
              </div>

              <div className="admin-two-col">
                <div className="admin-form-group">
                  <label>Date / Period (English)</label>
                  <input
                    className="admin-input"
                    value={form.date?.en || ''}
                    onChange={(e) => updateField('date', 'en', e.target.value)}
                    placeholder="2021 - Present"
                  />
                </div>
                <div className="admin-form-group">
                  <label>Date / Period (Arabic)</label>
                  <input
                    className="admin-input"
                    value={form.date?.ar || ''}
                    onChange={(e) => updateField('date', 'ar', e.target.value)}
                    placeholder="2021 - الآن"
                    dir="rtl"
                  />
                </div>
              </div>

              <div className="admin-two-col">
                <div className="admin-form-group">
                  <label>Description (English)</label>
                  <textarea
                    className="admin-textarea"
                    value={form.description?.en || ''}
                    onChange={(e) => updateField('description', 'en', e.target.value)}
                    rows={3}
                  />
                </div>
                <div className="admin-form-group">
                  <label>Description (Arabic)</label>
                  <textarea
                    className="admin-textarea"
                    value={form.description?.ar || ''}
                    onChange={(e) => updateField('description', 'ar', e.target.value)}
                    dir="rtl"
                    rows={3}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-lg)' }}>
                <button className="btn-admin-save" onClick={handleSaveTimelineItem}>
                  <HiOutlineCheckCircle />
                  Save Entry
                </button>
                <button className="btn-admin-reset" onClick={() => { setEditing(null); setForm(null); }}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
              {timeline.length === 0 ? (
                <div className="admin-card" style={{ textAlign: 'center', padding: 'var(--space-2xl)' }}>
                  <p style={{ color: 'var(--text-tertiary)' }}>No timeline entries yet. Click "Add Timeline Entry" to create one.</p>
                </div>
              ) : (
                timeline.map((item) => (
                  <div key={item.id} className="admin-card" style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: 'var(--space-lg)',
                    borderLeft: `4px solid ${item.type === 'education' ? '#00C9A7' : '#3B82F6'}`
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '8px',
                        background: item.type === 'education' ? 'rgba(0, 201, 167, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                        color: item.type === 'education' ? '#00C9A7' : '#3B82F6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem'
                      }}>
                        {item.type === 'education' ? <HiOutlineAcademicCap /> : <HiOutlineBriefcase />}
                      </div>
                      <div>
                        <h4 style={{ margin: 0, fontSize: 'var(--fs-base)', color: 'var(--text-primary)' }}>
                          {item.title?.en || item.title?.ar || 'Untitled'}
                        </h4>
                        <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginTop: '4px' }}>
                          <span>{item.organization?.en || item.organization?.ar}</span>
                          <span style={{ margin: '0 8px' }}>•</span>
                          <span>{item.date?.en || item.date?.ar}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        className="btn-admin-reset"
                        onClick={() => startEdit(item)}
                        style={{ padding: '8px 12px' }}
                      >
                        <HiOutlinePencilSquare /> Edit
                      </button>
                      <button
                        className="btn-admin-reset"
                        onClick={() => handleDeleteTimelineItem(item.id)}
                        style={{ padding: '8px 12px', color: '#ff6b6b' }}
                      >
                        <HiOutlineTrash /> Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: UPLOAD PDF & ATS */}
      {activeTab === 'upload' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--space-xl)' }}>
          {/* Regular CV Upload */}
          <div className="admin-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: 'var(--space-md)' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '8px',
                background: 'rgba(0, 201, 167, 0.1)', color: '#00C9A7',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <HiOutlineDocumentText size={20} />
              </div>
              <div>
                <h3 style={{ margin: 0 }}>Full PDF CV</h3>
                <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)' }}>Primary downloadable CV</span>
              </div>
            </div>

            {currentCV?.regular && (
              <div style={{
                padding: '12px',
                background: 'rgba(0, 201, 167, 0.05)',
                border: '1px solid rgba(0, 201, 167, 0.2)',
                borderRadius: '8px',
                marginBottom: 'var(--space-md)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {currentCV.regular.fileName}
                    </div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)' }}>
                      {formatFileSize(currentCV.regular.fileSize)}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <a
                      href={currentCV.regular.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-admin-reset"
                      style={{ padding: '6px 10px', fontSize: 'var(--fs-xs)' }}
                    >
                      <HiOutlineEye /> View
                    </a>
                    <button
                      onClick={handleRegularDelete}
                      className="btn-admin-reset"
                      style={{ padding: '6px 10px', fontSize: 'var(--fs-xs)', color: '#ff6b6b' }}
                    >
                      <HiOutlineTrash />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {regularMessage && (
              <div className={`admin-message ${regularMessage.type}`} style={{ marginBottom: 'var(--space-md)' }}>
                {regularMessage.text}
              </div>
            )}

            {/* Upload form */}
            <div className="admin-form-group">
              <label>Upload File (PDF)</label>
              <input
                id="regular-cv-input"
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleRegularFileSelect}
                className="admin-input"
              />
            </div>

            {regularFile && (
              <button
                className="btn-admin-save"
                onClick={handleRegularUpload}
                disabled={regularUploading}
                style={{ width: '100%', justifyContent: 'center', marginBottom: 'var(--space-md)' }}
              >
                <HiOutlineCloudArrowUp />
                {regularUploading ? `Uploading (${regularProgress}%)...` : 'Upload PDF'}
              </button>
            )}

            <div style={{ borderTop: '1px solid rgba(26, 48, 44, 0.4)', paddingTop: 'var(--space-md)', marginTop: 'var(--space-md)' }}>
              <label style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', display: 'block', marginBottom: '6px' }}>
                Or paste direct public link / Google Drive PDF link:
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  className="admin-input"
                  placeholder="https://..."
                  value={regularUrlInput}
                  onChange={(e) => setRegularUrlInput(e.target.value)}
                />
                <button className="btn-admin-reset" onClick={handleSaveRegularUrl}>
                  <HiOutlineLink /> Save
                </button>
              </div>
            </div>
          </div>

          {/* ATS CV Upload */}
          <div className="admin-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: 'var(--space-md)' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '8px',
                background: 'rgba(59, 130, 246, 0.1)', color: '#3B82F6',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <HiOutlineCloudArrowUp size={20} />
              </div>
              <div>
                <h3 style={{ margin: 0 }}>ATS-Friendly Resume</h3>
                <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)' }}>Optimized for applicant tracking systems</span>
              </div>
            </div>

            {currentCV?.ats && (
              <div style={{
                padding: '12px',
                background: 'rgba(59, 130, 246, 0.05)',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                borderRadius: '8px',
                marginBottom: 'var(--space-md)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {currentCV.ats.fileName}
                    </div>
                    <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)' }}>
                      {formatFileSize(currentCV.ats.fileSize)}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <a
                      href={currentCV.ats.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-admin-reset"
                      style={{ padding: '6px 10px', fontSize: 'var(--fs-xs)' }}
                    >
                      <HiOutlineEye /> View
                    </a>
                    <button
                      onClick={handleAtsDelete}
                      className="btn-admin-reset"
                      style={{ padding: '6px 10px', fontSize: 'var(--fs-xs)', color: '#ff6b6b' }}
                    >
                      <HiOutlineTrash />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {atsMessage && (
              <div className={`admin-message ${atsMessage.type}`} style={{ marginBottom: 'var(--space-md)' }}>
                {atsMessage.text}
              </div>
            )}

            {/* Upload form */}
            <div className="admin-form-group">
              <label>Upload File (PDF)</label>
              <input
                id="ats-cv-input"
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleAtsFileSelect}
                className="admin-input"
              />
            </div>

            {atsFile && (
              <button
                className="btn-admin-save"
                onClick={handleAtsUpload}
                disabled={atsUploading}
                style={{ width: '100%', justifyContent: 'center', marginBottom: 'var(--space-md)' }}
              >
                <HiOutlineCloudArrowUp />
                {atsUploading ? `Uploading (${atsProgress}%)...` : 'Upload ATS Resume'}
              </button>
            )}

            <div style={{ borderTop: '1px solid rgba(26, 48, 44, 0.4)', paddingTop: 'var(--space-md)', marginTop: 'var(--space-md)' }}>
              <label style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', display: 'block', marginBottom: '6px' }}>
                Or paste direct public link / Google Drive PDF link:
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  className="admin-input"
                  placeholder="https://..."
                  value={atsUrlInput}
                  onChange={(e) => setAtsUrlInput(e.target.value)}
                />
                <button className="btn-admin-reset" onClick={handleSaveAtsUrl}>
                  <HiOutlineLink /> Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
