import { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import { HiOutlineCheckCircle, HiOutlineArrowPath, HiOutlineLanguage } from 'react-icons/hi2';
import defaultData from '../../data/defaultData';

const SECTION_TABS = [
  { key: 'hero', label: 'Hero', icon: '🚀' },
  { key: 'about', label: 'About', icon: '👤' },
  { key: 'cv', label: 'CV', icon: '📄' },
  { key: 'skills', label: 'Skills', icon: '⚡' },
  { key: 'projects', label: 'Projects', icon: '📁' },
  { key: 'achievements', label: 'Achievements', icon: '🏆' },
  { key: 'contact', label: 'Contact', icon: '📬' },
  { key: 'footer', label: 'Footer', icon: '🔗' },
  { key: 'nav', label: 'Navigation', icon: '🧭' },
];

// Fields config per section
const FIELD_CONFIG = {
  hero: [
    { key: 'greeting', label: 'Greeting', type: 'input' },
    { key: 'name', label: 'Name', type: 'input' },
    { key: 'roles', label: 'Roles (comma separated)', type: 'array' },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'downloadCV', label: 'Download CV Button', type: 'input' },
    { key: 'viewProjects', label: 'View Projects Button', type: 'input' },
    { key: 'contactMe', label: 'Contact Me Button', type: 'input' },
  ],
  about: [
    { key: 'title', label: 'Section Title', type: 'input' },
    { key: 'subtitle', label: 'Section Subtitle', type: 'input' },
    { key: 'bio', label: 'Bio (First Paragraph)', type: 'textarea' },
    { key: 'bio2', label: 'Bio (Second Paragraph)', type: 'textarea' },
    { key: 'education', label: 'Education Card Title', type: 'input' },
    { key: 'university', label: 'University Name', type: 'input' },
    { key: 'faculty', label: 'Faculty', type: 'input' },
    { key: 'department', label: 'Department', type: 'input' },
    { key: 'career', label: 'Career Goals Title', type: 'input' },
    { key: 'careerText', label: 'Career Goals Text', type: 'textarea' },
    { key: 'learning', label: 'Currently Learning Title', type: 'input' },
    { key: 'learningText', label: 'Currently Learning Text', type: 'textarea' },
    { key: 'badges', label: 'Badges (comma separated)', type: 'array' },
  ],
  cv: [
    { key: 'title', label: 'Section Title', type: 'input' },
    { key: 'subtitle', label: 'Section Subtitle', type: 'input' },
    { key: 'education', label: 'Education Column Title', type: 'input' },
    { key: 'experience', label: 'Experience Column Title', type: 'input' },
    { key: 'languages', label: 'Languages Title', type: 'input' },
    { key: 'downloadCV', label: 'Download CV Button', type: 'input' },
    { key: 'arabic', label: 'Arabic Language Name', type: 'input' },
    { key: 'arabicLevel', label: 'Arabic Level', type: 'input' },
    { key: 'english', label: 'English Language Name', type: 'input' },
    { key: 'englishLevel', label: 'English Level', type: 'input' },
  ],
  skills: [
    { key: 'title', label: 'Section Title', type: 'input' },
    { key: 'subtitle', label: 'Section Subtitle', type: 'input' },
    { key: 'frontend', label: 'Frontend Category Title', type: 'input' },
    { key: 'learning', label: 'Learning Category Title', type: 'input' },
    { key: 'future', label: 'Future Category Title', type: 'input' },
  ],
  projects: [
    { key: 'title', label: 'Section Title', type: 'input' },
    { key: 'subtitle', label: 'Section Subtitle', type: 'input' },
    { key: 'all', label: '"All" Filter Label', type: 'input' },
    { key: 'search', label: 'Search Placeholder', type: 'input' },
    { key: 'github', label: 'GitHub Button', type: 'input' },
    { key: 'liveDemo', label: 'Live Demo Button', type: 'input' },
    { key: 'noResults', label: 'No Results Message', type: 'input' },
  ],
  achievements: [
    { key: 'title', label: 'Section Title', type: 'input' },
    { key: 'subtitle', label: 'Section Subtitle', type: 'input' },
    { key: 'tabAchievements', label: 'Achievements Tab', type: 'input' },
    { key: 'tabCertifications', label: 'Certifications Tab', type: 'input' },
    { key: 'verify', label: 'Verify Certificate Button', type: 'input' },
    { key: 'credentialId', label: 'Credential ID Label', type: 'input' },
  ],
  contact: [
    { key: 'title', label: 'Section Title', type: 'input' },
    { key: 'subtitle', label: 'Section Subtitle', type: 'input' },
    { key: 'namePlaceholder', label: 'Name Field', type: 'input' },
    { key: 'emailPlaceholder', label: 'Email Field', type: 'input' },
    { key: 'subject', label: 'Subject Field', type: 'input' },
    { key: 'message', label: 'Message Field', type: 'input' },
    { key: 'send', label: 'Send Button', type: 'input' },
    { key: 'sending', label: 'Sending State', type: 'input' },
    { key: 'success', label: 'Success Message', type: 'input' },
    { key: 'error', label: 'Error Message', type: 'input' },
    { key: 'phone', label: 'Phone Label', type: 'input' },
    { key: 'whatsapp', label: 'WhatsApp Label', type: 'input' },
    { key: 'location', label: 'Location Label', type: 'input' },
    { key: 'locationValue', label: 'Location Value', type: 'input' },
    { key: 'social', label: 'Social Title', type: 'input' },
  ],
  footer: [
    { key: 'brandName', label: 'Brand Name', type: 'input' },
    { key: 'rights', label: 'Rights Text', type: 'input' },
    { key: 'quickLinks', label: 'Quick Links Title', type: 'input' },
  ],
  nav: [
    { key: 'home', label: 'Home', type: 'input' },
    { key: 'about', label: 'About', type: 'input' },
    { key: 'cv', label: 'CV', type: 'input' },
    { key: 'projects', label: 'Projects', type: 'input' },
    { key: 'achievements', label: 'Achievements', type: 'input' },
    { key: 'contact', label: 'Contact', type: 'input' },
  ],
};

export default function ManageTexts() {
  const { data, updateTexts } = useData();
  const [activeTab, setActiveTab] = useState('hero');
  const [localTexts, setLocalTexts] = useState({});
  const [saved, setSaved] = useState(false);

  // Initialize local state from data.texts (deep clone)
  useEffect(() => {
    const textsSource = data.texts || defaultData.texts;
    setLocalTexts(JSON.parse(JSON.stringify(textsSource)));
  }, [data.texts]);

  const handleChange = (section, field, lang, value) => {
    setLocalTexts(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: {
          ...prev[section]?.[field],
          [lang]: value,
        },
      },
    }));
  };

  const handleArrayChange = (section, field, lang, value) => {
    const arr = value.split(',').map(s => s.trim()).filter(Boolean);
    setLocalTexts(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: {
          ...prev[section]?.[field],
          [lang]: arr,
        },
      },
    }));
  };

  const handleSave = () => {
    updateTexts(activeTab, localTexts[activeTab]);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    const sectionDefaults = defaultData.texts[activeTab];
    if (sectionDefaults) {
      setLocalTexts(prev => ({
        ...prev,
        [activeTab]: JSON.parse(JSON.stringify(sectionDefaults)),
      }));
    }
  };

  const handleSaveAll = () => {
    Object.keys(localTexts).forEach(section => {
      updateTexts(section, localTexts[section]);
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const fields = FIELD_CONFIG[activeTab] || [];
  const sectionData = localTexts[activeTab] || {};

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-breadcrumb">
            <a href="/admin/dashboard">Admin</a>
            <span>/</span>
            <span>Manage Texts</span>
          </div>
          <h2><HiOutlineLanguage style={{ verticalAlign: 'middle', marginRight: '12px' }} />Manage Texts</h2>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginTop: '4px' }}>
            Edit all website text content (English & Arabic)
          </p>
        </div>
        <div className="admin-actions">
          <button className="btn-admin-reset" onClick={handleReset}>
            <HiOutlineArrowPath />
            Reset Section
          </button>
          <button className="btn-admin-save" onClick={handleSave}>
            <HiOutlineCheckCircle />
            {saved ? 'Saved!' : 'Save Section'}
          </button>
        </div>
      </div>

      {saved && (
        <div className="admin-message success">
          <HiOutlineCheckCircle size={20} />
          Changes saved successfully!
        </div>
      )}

      {/* Section Tabs */}
      <div style={{
        display: 'flex',
        gap: '4px',
        marginBottom: 'var(--space-xl)',
        overflowX: 'auto',
        paddingBottom: '8px',
        flexWrap: 'wrap',
      }}>
        {SECTION_TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              padding: '10px 18px',
              borderRadius: 'var(--radius-md)',
              border: activeTab === tab.key ? '1px solid #00C9A7' : '1px solid rgba(26, 48, 44, 0.4)',
              background: activeTab === tab.key ? 'rgba(0, 201, 167, 0.12)' : 'rgba(4, 10, 8, 0.6)',
              color: activeTab === tab.key ? '#00C9A7' : 'var(--text-secondary)',
              cursor: 'pointer',
              fontSize: 'var(--fs-sm)',
              fontWeight: activeTab === tab.key ? 600 : 400,
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Fields */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
        {fields.map(field => {
          const value = sectionData[field.key] || {};
          const isArray = field.type === 'array';
          const enVal = isArray ? (Array.isArray(value.en) ? value.en.join(', ') : '') : (value.en || '');
          const arVal = isArray ? (Array.isArray(value.ar) ? value.ar.join(', ') : '') : (value.ar || '');

          return (
            <div key={field.key} className="admin-card" style={{ marginBottom: 0 }}>
              <h4 style={{
                fontSize: 'var(--fs-sm)',
                fontWeight: 600,
                color: '#00C9A7',
                marginBottom: 'var(--space-md)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}>
                {field.label}
                {isArray && (
                  <span style={{
                    fontSize: '0.65rem',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    background: 'rgba(0, 201, 167, 0.1)',
                    color: 'var(--text-tertiary)',
                    fontWeight: 400,
                  }}>
                    comma separated
                  </span>
                )}
              </h4>
              <div className="admin-two-col">
                <div className="admin-form-group">
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '22px',
                      height: '22px',
                      borderRadius: '4px',
                      background: 'rgba(59, 130, 246, 0.15)',
                      color: '#3B82F6',
                      fontSize: '0.6rem',
                      fontWeight: 700,
                    }}>EN</span>
                    English
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      className="admin-textarea"
                      value={enVal}
                      onChange={(e) => handleChange(activeTab, field.key, 'en', e.target.value)}
                      rows={3}
                    />
                  ) : (
                    <input
                      className="admin-input"
                      value={enVal}
                      onChange={(e) => isArray
                        ? handleArrayChange(activeTab, field.key, 'en', e.target.value)
                        : handleChange(activeTab, field.key, 'en', e.target.value)
                      }
                    />
                  )}
                </div>
                <div className="admin-form-group">
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '22px',
                      height: '22px',
                      borderRadius: '4px',
                      background: 'rgba(0, 201, 167, 0.15)',
                      color: '#00C9A7',
                      fontSize: '0.6rem',
                      fontWeight: 700,
                    }}>AR</span>
                    Arabic
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      className="admin-textarea"
                      value={arVal}
                      onChange={(e) => handleChange(activeTab, field.key, 'ar', e.target.value)}
                      dir="rtl"
                      rows={3}
                    />
                  ) : (
                    <input
                      className="admin-input"
                      value={arVal}
                      onChange={(e) => isArray
                        ? handleArrayChange(activeTab, field.key, 'ar', e.target.value)
                        : handleChange(activeTab, field.key, 'ar', e.target.value)
                      }
                      dir="rtl"
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom save bar */}
      <div style={{
        display: 'flex',
        gap: 'var(--space-md)',
        marginTop: 'var(--space-2xl)',
        justifyContent: 'flex-end',
        paddingTop: 'var(--space-lg)',
        borderTop: '1px solid rgba(26, 48, 44, 0.3)',
      }}>
        <button className="btn-admin-reset" onClick={handleSaveAll}>
          Save All Sections
        </button>
        <button className="btn-admin-save" onClick={handleSave}>
          <HiOutlineCheckCircle />
          {saved ? 'Saved!' : `Save ${SECTION_TABS.find(t => t.key === activeTab)?.label}`}
        </button>
      </div>
    </div>
  );
}
