import { useEffect, useState } from 'react';
import { useData } from '../../context/DataContext';
import { HiOutlineCheckCircle, HiOutlineArrowPath } from 'react-icons/hi2';
import ImageUploader from '../../components/admin/ImageUploader';
import defaultData from '../../data/defaultData';

export default function ManageHero() {
  const { data, updateData, updateTexts } = useData();
  const [saved, setSaved] = useState(false);

  const heroTexts = data.texts?.hero || defaultData.texts.hero;
  const [imageUrl, setImageUrl] = useState(data.profile.image || '');
  const [greeting, setGreeting] = useState(JSON.parse(JSON.stringify(heroTexts.greeting || { en: "Hello, I'm", ar: 'مرحباً، أنا' })));
  const [description, setDescription] = useState(JSON.parse(JSON.stringify(heroTexts.description || { en: '', ar: '' })));
  const [quote, setQuote] = useState(JSON.parse(JSON.stringify(heroTexts.quote || { en: '', ar: '' })));
  const [rolesEn, setRolesEn] = useState((heroTexts.roles?.en || []).join('\n'));
  const [rolesAr, setRolesAr] = useState((heroTexts.roles?.ar || []).join('\n'));

  useEffect(() => {
    const nextHeroTexts = data.texts?.hero || defaultData.texts.hero;
    setImageUrl(data.profile.image || '');
    setGreeting(JSON.parse(JSON.stringify(nextHeroTexts.greeting || { en: "Hello, I'm", ar: 'مرحباً، أنا' })));
    setDescription(JSON.parse(JSON.stringify(nextHeroTexts.description || { en: '', ar: '' })));
    setQuote(JSON.parse(JSON.stringify(nextHeroTexts.quote || { en: '', ar: '' })));
    setRolesEn((nextHeroTexts.roles?.en || []).join('\n'));
    setRolesAr((nextHeroTexts.roles?.ar || []).join('\n'));
  }, [data.texts?.hero, data.profile.image]);

  const handleSave = () => {
    // Save profile image
    updateData('profile', { ...data.profile, image: imageUrl });

    // Save hero texts
    updateTexts('hero', {
      greeting,
      description,
      quote,
      name: heroTexts.name,
      roles: {
        en: rolesEn.split('\n').map(s => s.trim()).filter(Boolean),
        ar: rolesAr.split('\n').map(s => s.trim()).filter(Boolean),
      },
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    const defaults = defaultData.texts.hero;
    setGreeting(JSON.parse(JSON.stringify(defaults.greeting)));
    setDescription(JSON.parse(JSON.stringify(defaults.description)));
    setQuote(JSON.parse(JSON.stringify(defaults.quote)));
    setRolesEn((defaults.roles?.en || []).join('\n'));
    setRolesAr((defaults.roles?.ar || []).join('\n'));
    setImageUrl(data.profile.image || '');
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-breadcrumb">
            <a href="/admin/dashboard">Admin</a>
            <span>/</span>
            <span>Home</span>
          </div>
          <h2>Home</h2>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginTop: '4px' }}>
            Hero section & profile image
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

      {/* Profile Image */}
      <div className="admin-card">
        <h3>Profile Image</h3>
        <ImageUploader
          folder="profile"
          currentImage={data.profile.image}
          onUpload={(url) => {
            setImageUrl(url);
            updateData('profile', { ...data.profile, image: url });
          }}
          onDelete={() => {
            setImageUrl('');
            updateData('profile', { ...data.profile, image: '' });
          }}
          label="Profile Photo"
        />
      </div>

      {/* Greeting */}
      <div className="admin-card">
        <h3>Greeting</h3>
        <div className="admin-two-col">
          <div className="admin-form-group">
            <label>Greeting EN</label>
            <input
              className="admin-input"
              value={greeting.en || ''}
              onChange={(e) => setGreeting(prev => ({ ...prev, en: e.target.value }))}
              placeholder="Hello, I'm"
            />
          </div>
          <div className="admin-form-group">
            <label>Greeting AR</label>
            <input
              className="admin-input"
              value={greeting.ar || ''}
              onChange={(e) => setGreeting(prev => ({ ...prev, ar: e.target.value }))}
              placeholder="مرحباً، أنا"
              dir="rtl"
            />
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="admin-card">
        <h3>Description</h3>
        <div className="admin-two-col">
          <div className="admin-form-group">
            <label>Description EN</label>
            <textarea
              className="admin-textarea"
              value={description.en || ''}
              onChange={(e) => setDescription(prev => ({ ...prev, en: e.target.value }))}
              placeholder="Passionate about building innovative solutions..."
              rows={4}
            />
          </div>
          <div className="admin-form-group">
            <label>Description AR</label>
            <textarea
              className="admin-textarea"
              value={description.ar || ''}
              onChange={(e) => setDescription(prev => ({ ...prev, ar: e.target.value }))}
              placeholder="شغوف ببناء حلول مبتكرة..."
              dir="rtl"
              rows={4}
            />
          </div>
        </div>
      </div>

      {/* Quote */}
      <div className="admin-card">
        <h3>Quote</h3>
        <div className="admin-two-col">
          <div className="admin-form-group">
            <label>Quote EN</label>
            <input
              className="admin-input"
              value={quote.en || ''}
              onChange={(e) => setQuote(prev => ({ ...prev, en: e.target.value }))}
              placeholder="Building the future, one line of code at a time"
            />
          </div>
          <div className="admin-form-group">
            <label>Quote AR</label>
            <input
              className="admin-input"
              value={quote.ar || ''}
              onChange={(e) => setQuote(prev => ({ ...prev, ar: e.target.value }))}
              placeholder="أبني المستقبل، سطر برمجيات واحد في كل مرة"
              dir="rtl"
            />
          </div>
        </div>
      </div>

      {/* Roles */}
      <div className="admin-card">
        <h3>Roles</h3>
        <div className="admin-two-col">
          <div className="admin-form-group">
            <label>Roles EN (one per line)</label>
            <textarea
              className="admin-textarea"
              value={rolesEn}
              onChange={(e) => setRolesEn(e.target.value)}
              placeholder={'Frontend Developer\nComputer Engineering Student\nMachine Learning Learner'}
              rows={4}
            />
          </div>
          <div className="admin-form-group">
            <label>Roles AR (one per line)</label>
            <textarea
              className="admin-textarea"
              value={rolesAr}
              onChange={(e) => setRolesAr(e.target.value)}
              placeholder={'مطور واجهات أمامية\nطالب هندسة حاسبات\nمتعلم تعلم الآلة'}
              dir="rtl"
              rows={4}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
