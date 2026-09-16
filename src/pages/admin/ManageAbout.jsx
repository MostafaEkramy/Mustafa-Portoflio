import { useEffect, useState } from 'react';
import { useData } from '../../context/DataContext';
import { HiOutlineCheckCircle, HiOutlineArrowPath, HiOutlinePlusCircle, HiOutlineTrash } from 'react-icons/hi2';
import defaultData from '../../data/defaultData';

export default function ManageAbout() {
  const { data, updateTexts, updateData } = useData();

  const aboutTexts = data.texts?.about || defaultData.texts.about;
  const [saved, setSaved] = useState(false);

  // About text (bio)
  const [bio, setBio] = useState(JSON.parse(JSON.stringify(aboutTexts.bio || { en: '', ar: '' })));

  // Personal info
  const [name, setName] = useState(JSON.parse(JSON.stringify(aboutTexts.name || { en: '', ar: '' })));
  const [university, setUniversity] = useState(JSON.parse(JSON.stringify(aboutTexts.university || { en: '', ar: '' })));
  const [faculty, setFaculty] = useState(JSON.parse(JSON.stringify(aboutTexts.faculty || { en: '', ar: '' })));
  const [location, setLocation] = useState(JSON.parse(JSON.stringify(aboutTexts.location || { en: '', ar: '' })));

  // Terminal card
  const [department, setDepartment] = useState(JSON.parse(JSON.stringify(aboutTexts.department || { en: '', ar: '' })));
  const [learning, setLearning] = useState(JSON.parse(JSON.stringify(aboutTexts.learning || { en: '', ar: '' })));
  const [status, setStatus] = useState(JSON.parse(JSON.stringify(aboutTexts.status || { en: '', ar: '' })));

  // Timeline (from cvTimeline data)
  const [timeline, setTimeline] = useState(
    JSON.parse(JSON.stringify(data.cvTimeline || []))
  );

  useEffect(() => {
    const nextAboutTexts = data.texts?.about || defaultData.texts.about;
    setBio(JSON.parse(JSON.stringify(nextAboutTexts.bio || { en: '', ar: '' })));
    setName(JSON.parse(JSON.stringify(nextAboutTexts.name || { en: '', ar: '' })));
    setUniversity(JSON.parse(JSON.stringify(nextAboutTexts.university || { en: '', ar: '' })));
    setFaculty(JSON.parse(JSON.stringify(nextAboutTexts.faculty || { en: '', ar: '' })));
    setLocation(JSON.parse(JSON.stringify(nextAboutTexts.location || { en: '', ar: '' })));
    setDepartment(JSON.parse(JSON.stringify(nextAboutTexts.department || { en: '', ar: '' })));
    setLearning(JSON.parse(JSON.stringify(nextAboutTexts.learning || { en: '', ar: '' })));
    setStatus(JSON.parse(JSON.stringify(nextAboutTexts.status || { en: '', ar: '' })));
    setTimeline(JSON.parse(JSON.stringify(data.cvTimeline || [])));
  }, [data.texts?.about, data.cvTimeline]);

  const handleSave = () => {
    // Save about texts
    updateTexts('about', {
      bio,
      name,
      university,
      faculty,
      location,
      department,
      learning,
      status,
    });

    // Save timeline
    updateData('cvTimeline', timeline);

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    const defaults = defaultData.texts.about;
    setBio(JSON.parse(JSON.stringify(defaults.bio)));
    setName(JSON.parse(JSON.stringify(defaults.name)));
    setUniversity(JSON.parse(JSON.stringify(defaults.university)));
    setFaculty(JSON.parse(JSON.stringify(defaults.faculty)));
    setLocation(JSON.parse(JSON.stringify(defaults.location)));
    setDepartment(JSON.parse(JSON.stringify(defaults.department)));
    setLearning(JSON.parse(JSON.stringify(defaults.learning)));
    setStatus(JSON.parse(JSON.stringify(defaults.status)));
    setTimeline(JSON.parse(JSON.stringify(data.cvTimeline || [])));
  };

  const addTimelineEntry = () => {
    setTimeline(prev => [...prev, {
      id: `timeline-${Date.now()}`,
      type: 'education',
      title: { en: '', ar: '' },
      organization: { en: '', ar: '' },
      date: { en: '', ar: '' },
      description: { en: '', ar: '' },
    }]);
  };

  const removeTimelineEntry = (index) => {
    setTimeline(prev => prev.filter((_, i) => i !== index));
  };

  const updateTimelineField = (index, field, lang, value) => {
    setTimeline(prev => {
      const newTimeline = [...prev];
      if (typeof newTimeline[index][field] === 'object') {
        newTimeline[index] = {
          ...newTimeline[index],
          [field]: { ...newTimeline[index][field], [lang]: value },
        };
      } else {
        newTimeline[index] = { ...newTimeline[index], [field]: value };
      }
      return newTimeline;
    });
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-breadcrumb">
            <a href="/admin/dashboard">Admin</a>
            <span>/</span>
            <span>About</span>
          </div>
          <h2>About</h2>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginTop: '4px' }}>
            About section & timeline
          </p>
        </div>
        <div className="admin-actions">
          <button className="btn-admin-reset" onClick={handleReset}>
            <HiOutlineArrowPath />
            Defaults
          </button>
          <button className="btn-admin-save" onClick={handleSave}>
            <HiOutlineCheckCircle />
            {saved ? 'Saved!' : 'Save'}
          </button>
        </div>
      </div>

      {saved && (
        <div className="admin-message success">
          <HiOutlineCheckCircle size={20} />
          Changes saved successfully!
        </div>
      )}

      {/* About Text */}
      <div className="admin-card">
        <h3>About Text</h3>
        <div className="admin-two-col">
          <div className="admin-form-group">
            <label>About Text EN</label>
            <textarea
              className="admin-textarea"
              value={bio.en || ''}
              onChange={(e) => setBio(prev => ({ ...prev, en: e.target.value }))}
              placeholder="I am a dedicated engineering student..."
              rows={6}
            />
          </div>
          <div className="admin-form-group">
            <label>About Text AR</label>
            <textarea
              className="admin-textarea"
              value={bio.ar || ''}
              onChange={(e) => setBio(prev => ({ ...prev, ar: e.target.value }))}
              placeholder="أنا طالب هندسة متفاني..."
              dir="rtl"
              rows={6}
            />
          </div>
        </div>
      </div>

      {/* Terminal Card (developer.config.js) */}
      <div className="admin-card">
        <h3>Terminal Card</h3>
        <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-md)' }}>
          The code-style card shown in the About section
        </p>
        <div className="admin-two-col">
          <div className="admin-form-group">
            <label>Department EN</label>
            <input
              className="admin-input"
              value={department.en || ''}
              onChange={(e) => setDepartment(prev => ({ ...prev, en: e.target.value }))}
              placeholder="Computer and Communications Engineering"
            />
          </div>
          <div className="admin-form-group">
            <label>Department AR</label>
            <input
              className="admin-input"
              value={department.ar || ''}
              onChange={(e) => setDepartment(prev => ({ ...prev, ar: e.target.value }))}
              dir="rtl"
              placeholder="هندسة الحاسبات والاتصالات"
            />
          </div>
        </div>
        <div className="admin-two-col">
          <div className="admin-form-group">
            <label>Learning EN</label>
            <input
              className="admin-input"
              value={learning.en || ''}
              onChange={(e) => setLearning(prev => ({ ...prev, en: e.target.value }))}
              placeholder="Machine Learning"
            />
          </div>
          <div className="admin-form-group">
            <label>Learning AR</label>
            <input
              className="admin-input"
              value={learning.ar || ''}
              onChange={(e) => setLearning(prev => ({ ...prev, ar: e.target.value }))}
              dir="rtl"
              placeholder="تعلم الآلة"
            />
          </div>
        </div>
        <div className="admin-two-col">
          <div className="admin-form-group">
            <label>Status EN</label>
            <input
              className="admin-input"
              value={status.en || ''}
              onChange={(e) => setStatus(prev => ({ ...prev, en: e.target.value }))}
              placeholder="Building Web Apps 🚀"
            />
          </div>
          <div className="admin-form-group">
            <label>Status AR</label>
            <input
              className="admin-input"
              value={status.ar || ''}
              onChange={(e) => setStatus(prev => ({ ...prev, ar: e.target.value }))}
              dir="rtl"
              placeholder="بناء تطبيقات الويب 🚀"
            />
          </div>
        </div>
      </div>

      {/* Personal Info */}
      <div className="admin-card">
        <h3>Personal Info</h3>
        <div className="admin-two-col">
          <div className="admin-form-group">
            <label>Name EN</label>
            <input
              className="admin-input"
              value={name.en || ''}
              onChange={(e) => setName(prev => ({ ...prev, en: e.target.value }))}
            />
          </div>
          <div className="admin-form-group">
            <label>Name AR</label>
            <input
              className="admin-input"
              value={name.ar || ''}
              onChange={(e) => setName(prev => ({ ...prev, ar: e.target.value }))}
              dir="rtl"
            />
          </div>
        </div>
        <div className="admin-two-col">
          <div className="admin-form-group">
            <label>University EN</label>
            <input
              className="admin-input"
              value={university.en || ''}
              onChange={(e) => setUniversity(prev => ({ ...prev, en: e.target.value }))}
            />
          </div>
          <div className="admin-form-group">
            <label>University AR</label>
            <input
              className="admin-input"
              value={university.ar || ''}
              onChange={(e) => setUniversity(prev => ({ ...prev, ar: e.target.value }))}
              dir="rtl"
            />
          </div>
        </div>
        <div className="admin-two-col">
          <div className="admin-form-group">
            <label>Faculty EN</label>
            <input
              className="admin-input"
              value={faculty.en || ''}
              onChange={(e) => setFaculty(prev => ({ ...prev, en: e.target.value }))}
            />
          </div>
          <div className="admin-form-group">
            <label>Faculty AR</label>
            <input
              className="admin-input"
              value={faculty.ar || ''}
              onChange={(e) => setFaculty(prev => ({ ...prev, ar: e.target.value }))}
              dir="rtl"
            />
          </div>
        </div>
        <div className="admin-two-col">
          <div className="admin-form-group">
            <label>Location EN</label>
            <input
              className="admin-input"
              value={location.en || ''}
              onChange={(e) => setLocation(prev => ({ ...prev, en: e.target.value }))}
            />
          </div>
          <div className="admin-form-group">
            <label>Location AR</label>
            <input
              className="admin-input"
              value={location.ar || ''}
              onChange={(e) => setLocation(prev => ({ ...prev, ar: e.target.value }))}
              dir="rtl"
            />
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="admin-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
          <h3 style={{ margin: 0 }}>Timeline</h3>
          <button
            onClick={addTimelineEntry}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              background: 'rgba(0, 201, 167, 0.1)',
              border: '1px solid rgba(0, 201, 167, 0.3)',
              borderRadius: 'var(--radius-md)',
              color: '#00C9A7',
              cursor: 'pointer',
              fontSize: 'var(--fs-sm)',
              fontWeight: 500,
            }}
          >
            <HiOutlinePlusCircle size={18} />
            Add Entry
          </button>
        </div>

        {timeline.map((entry, index) => (
          <div key={entry.id || index} style={{
            padding: 'var(--space-lg)',
            background: 'rgba(4, 10, 8, 0.5)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid rgba(26, 48, 44, 0.3)',
            marginBottom: 'var(--space-lg)',
          }}>
            <div className="admin-two-col">
              <div className="admin-form-group">
                <label>Title EN</label>
                <input
                  className="admin-input"
                  value={typeof entry.title === 'object' ? entry.title.en || '' : entry.title || ''}
                  onChange={(e) => updateTimelineField(index, 'title', 'en', e.target.value)}
                />
              </div>
              <div className="admin-form-group">
                <label>Title AR</label>
                <input
                  className="admin-input"
                  value={typeof entry.title === 'object' ? entry.title.ar || '' : ''}
                  onChange={(e) => updateTimelineField(index, 'title', 'ar', e.target.value)}
                  dir="rtl"
                />
              </div>
            </div>
            <div className="admin-two-col">
              <div className="admin-form-group">
                <label>Subtitle EN</label>
                <input
                  className="admin-input"
                  value={typeof entry.organization === 'object' ? entry.organization.en || '' : entry.organization || ''}
                  onChange={(e) => updateTimelineField(index, 'organization', 'en', e.target.value)}
                />
              </div>
              <div className="admin-form-group">
                <label>Subtitle AR</label>
                <input
                  className="admin-input"
                  value={typeof entry.organization === 'object' ? entry.organization.ar || '' : ''}
                  onChange={(e) => updateTimelineField(index, 'organization', 'ar', e.target.value)}
                  dir="rtl"
                />
              </div>
            </div>
            <div className="admin-two-col">
              <div className="admin-form-group">
                <label>Period EN</label>
                <input
                  className="admin-input"
                  value={typeof entry.date === 'object' ? entry.date.en || '' : entry.date || ''}
                  onChange={(e) => updateTimelineField(index, 'date', 'en', e.target.value)}
                />
              </div>
              <div className="admin-form-group">
                <label>Period AR</label>
                <input
                  className="admin-input"
                  value={typeof entry.date === 'object' ? entry.date.ar || '' : ''}
                  onChange={(e) => updateTimelineField(index, 'date', 'ar', e.target.value)}
                  dir="rtl"
                />
              </div>
            </div>
            <div className="admin-two-col">
              <div className="admin-form-group">
                <label>Description EN</label>
                <textarea
                  className="admin-textarea"
                  value={typeof entry.description === 'object' ? entry.description.en || '' : entry.description || ''}
                  onChange={(e) => updateTimelineField(index, 'description', 'en', e.target.value)}
                  rows={3}
                />
              </div>
              <div className="admin-form-group">
                <label>Description AR</label>
                <textarea
                  className="admin-textarea"
                  value={typeof entry.description === 'object' ? entry.description.ar || '' : ''}
                  onChange={(e) => updateTimelineField(index, 'description', 'ar', e.target.value)}
                  dir="rtl"
                  rows={3}
                />
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: 'var(--space-md)' }}>
              <button
                onClick={() => removeTimelineEntry(index)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 20px',
                  background: 'rgba(255, 107, 107, 0.08)',
                  border: '1px solid rgba(255, 107, 107, 0.3)',
                  borderRadius: 'var(--radius-md)',
                  color: '#ff6b6b',
                  cursor: 'pointer',
                  fontSize: 'var(--fs-sm)',
                  fontWeight: 500,
                }}
              >
                <HiOutlineTrash size={16} />
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
