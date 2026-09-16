import { useEffect, useState } from 'react';
import { useData } from '../../context/DataContext';
import { 
  HiOutlineCheckCircle, 
  HiOutlineArrowPath, 
  HiOutlineSparkles, 
  HiOutlineUser, 
  HiOutlineCommandLine,
  HiOutlineAcademicCap,
  HiOutlineRocketLaunch,
  HiOutlineBookOpen,
  HiOutlineTag,
  HiOutlineCodeBracket
} from 'react-icons/hi2';
import ImageUploader from '../../components/admin/ImageUploader';
import defaultData from '../../data/defaultData';

export default function ManageHome() {
  const { data, updateData, updateTexts } = useData();
  const [activeTab, setActiveTab] = useState('terminal'); // Default to terminal card or hero
  const [saved, setSaved] = useState(false);

  // Profile
  const [imageUrl, setImageUrl] = useState(data.profile?.image || '');
  const [nameEn, setNameEn] = useState(data.profile?.name?.en || '');
  const [nameAr, setNameAr] = useState(data.profile?.name?.ar || '');
  const [titleEn, setTitleEn] = useState(data.profile?.title?.en || '');
  const [titleAr, setTitleAr] = useState(data.profile?.title?.ar || '');

  // Hero texts
  const heroTexts = data.texts?.hero || defaultData.texts.hero;
  const [greeting, setGreeting] = useState(JSON.parse(JSON.stringify(heroTexts.greeting || { en: "Hello, I'm", ar: 'مرحباً، أنا' })));
  const [heroDesc, setHeroDesc] = useState(JSON.parse(JSON.stringify(heroTexts.description || { en: '', ar: '' })));
  const [heroQuote, setHeroQuote] = useState(JSON.parse(JSON.stringify(heroTexts.quote || { en: '', ar: '' })));
  const [rolesEn, setRolesEn] = useState((heroTexts.roles?.en || []).join('\n'));
  const [rolesAr, setRolesAr] = useState((heroTexts.roles?.ar || []).join('\n'));

  // About Section Header
  const aboutTexts = data.texts?.about || defaultData.texts.about;
  const [aboutTitle, setAboutTitle] = useState(JSON.parse(JSON.stringify(aboutTexts.title || { en: 'About Me', ar: 'عني' })));
  const [aboutSubtitle, setAboutSubtitle] = useState(JSON.parse(JSON.stringify(aboutTexts.subtitle || { en: 'Get to know me better', ar: 'تعرف علي أكثر' })));

  // About Bio Paragraphs & Badges
  const [bio, setBio] = useState(JSON.parse(JSON.stringify(aboutTexts.bio || { en: '', ar: '' })));
  const [bio2, setBio2] = useState(JSON.parse(JSON.stringify(aboutTexts.bio2 || { en: '', ar: '' })));
  
  const defaultBadgesEn = ['🎓 Engineering Student', '💻 Frontend Developer', '🤖 Machine Learning'];
  const defaultBadgesAr = ['🎓 طالب هندسة', '💻 مطور واجهات أمامية', '🤖 تعلم الآلة'];
  
  const [badgesEn, setBadgesEn] = useState(
    Array.isArray(aboutTexts.badges?.en) 
      ? aboutTexts.badges.en.join('\n') 
      : (Array.isArray(aboutTexts.badges) ? aboutTexts.badges.join('\n') : defaultBadgesEn.join('\n'))
  );
  const [badgesAr, setBadgesAr] = useState(
    Array.isArray(aboutTexts.badges?.ar) 
      ? aboutTexts.badges.ar.join('\n') 
      : defaultBadgesAr.join('\n')
  );

  // Bottom Info Card 1: Education
  const [educationCardTitle, setEducationCardTitle] = useState(JSON.parse(JSON.stringify(aboutTexts.education || { en: 'Education', ar: 'التعليم' })));
  const [university, setUniversity] = useState(JSON.parse(JSON.stringify(aboutTexts.university || { en: '', ar: '' })));
  const [faculty, setFaculty] = useState(JSON.parse(JSON.stringify(aboutTexts.faculty || { en: '', ar: '' })));
  const [location, setLocation] = useState(JSON.parse(JSON.stringify(aboutTexts.location || { en: '', ar: '' })));

  // Bottom Info Card 2: Career Goals
  const [careerCardTitle, setCareerCardTitle] = useState(JSON.parse(JSON.stringify(aboutTexts.career || { en: 'Career Goals', ar: 'الأهداف المهنية' })));
  const [careerText, setCareerText] = useState(JSON.parse(JSON.stringify(aboutTexts.careerText || { en: '', ar: '' })));

  // Bottom Info Card 3: Learning / Track
  const [learningCardTitle, setLearningCardTitle] = useState(JSON.parse(JSON.stringify(aboutTexts.learningTitle || { en: 'Machine Learning', ar: 'تعلم الآلة' })));
  const [learningText, setLearningText] = useState(JSON.parse(JSON.stringify(aboutTexts.learningText || { en: '', ar: '' })));

  // Terminal Card (developer.config.js) Full Control
  const [terminalFileName, setTerminalFileName] = useState(aboutTexts.terminalFileName || { en: 'developer.config.js', ar: 'developer.config.js' });
  const [terminalTag, setTerminalTag] = useState(aboutTexts.terminalTag || { en: 'JS / React', ar: 'JS / React' });
  const [codeComment, setCodeComment] = useState(aboutTexts.codeComment || { en: 'Mustafa Ekramy Profile', ar: 'ملف مصطفى إكرامي' });
  const [codeConstName, setCodeConstName] = useState(aboutTexts.codeConstName || { en: 'developer', ar: 'developer' });
  const [codeName, setCodeName] = useState(aboutTexts.codeName || { en: 'Mustafa Ekramy', ar: 'مصطفى إكرامي' });
  const [codeRole, setCodeRole] = useState(aboutTexts.codeRole || { en: 'Frontend Developer', ar: 'مطور واجهات أمامية' });
  const [codeDept, setCodeDept] = useState(aboutTexts.codeDept || aboutTexts.department || { en: 'Computer & Communications', ar: 'هندسة الحاسبات والاتصالات' });
  const [codeLearning, setCodeLearning] = useState(aboutTexts.codeLearning || aboutTexts.learning || { en: 'Machine Learning', ar: 'تعلم الآلة' });
  const [codeStatus, setCodeStatus] = useState(aboutTexts.codeStatus || aboutTexts.status || { en: 'Building & Learning 🚀', ar: 'بناء وتعلم 🚀' });

  // Custom Raw Code Option
  const [useCustomRawCode, setUseCustomRawCode] = useState(Boolean(aboutTexts.customCode && (aboutTexts.customCode.en || typeof aboutTexts.customCode === 'string')));
  const [customCodeEn, setCustomCodeEn] = useState(typeof aboutTexts.customCode === 'string' ? aboutTexts.customCode : (aboutTexts.customCode?.en || ''));
  const [customCodeAr, setCustomCodeAr] = useState(typeof aboutTexts.customCode === 'string' ? '' : (aboutTexts.customCode?.ar || ''));

  useEffect(() => {
    setImageUrl(data.profile?.image || '');
    setNameEn(data.profile?.name?.en || '');
    setNameAr(data.profile?.name?.ar || '');
    setTitleEn(data.profile?.title?.en || '');
    setTitleAr(data.profile?.title?.ar || '');

    const nextHero = data.texts?.hero || defaultData.texts.hero;
    setGreeting(JSON.parse(JSON.stringify(nextHero.greeting || { en: "Hello, I'm", ar: 'مرحباً، أنا' })));
    setHeroDesc(JSON.parse(JSON.stringify(nextHero.description || { en: '', ar: '' })));
    setHeroQuote(JSON.parse(JSON.stringify(nextHero.quote || { en: '', ar: '' })));
    setRolesEn((nextHero.roles?.en || []).join('\n'));
    setRolesAr((nextHero.roles?.ar || []).join('\n'));

    const nextAbout = data.texts?.about || defaultData.texts.about;
    setAboutTitle(JSON.parse(JSON.stringify(nextAbout.title || { en: 'About Me', ar: 'عني' })));
    setAboutSubtitle(JSON.parse(JSON.stringify(nextAbout.subtitle || { en: 'Get to know me better', ar: 'تعرف علي أكثر' })));
    setBio(JSON.parse(JSON.stringify(nextAbout.bio || { en: '', ar: '' })));
    setBio2(JSON.parse(JSON.stringify(nextAbout.bio2 || { en: '', ar: '' })));
    
    setBadgesEn(
      Array.isArray(nextAbout.badges?.en)
        ? nextAbout.badges.en.join('\n')
        : (Array.isArray(nextAbout.badges) ? nextAbout.badges.join('\n') : defaultBadgesEn.join('\n'))
    );
    setBadgesAr(
      Array.isArray(nextAbout.badges?.ar)
        ? nextAbout.badges.ar.join('\n')
        : defaultBadgesAr.join('\n')
    );

    setEducationCardTitle(JSON.parse(JSON.stringify(nextAbout.education || { en: 'Education', ar: 'التعليم' })));
    setUniversity(JSON.parse(JSON.stringify(nextAbout.university || { en: '', ar: '' })));
    setFaculty(JSON.parse(JSON.stringify(nextAbout.faculty || { en: '', ar: '' })));
    setLocation(JSON.parse(JSON.stringify(nextAbout.location || { en: '', ar: '' })));

    setCareerCardTitle(JSON.parse(JSON.stringify(nextAbout.career || { en: 'Career Goals', ar: 'الأهداف المهنية' })));
    setCareerText(JSON.parse(JSON.stringify(nextAbout.careerText || { en: '', ar: '' })));

    setLearningCardTitle(JSON.parse(JSON.stringify(nextAbout.learningTitle || { en: 'Machine Learning', ar: 'تعلم الآلة' })));
    setLearningText(JSON.parse(JSON.stringify(nextAbout.learningText || { en: '', ar: '' })));

    setTerminalFileName(JSON.parse(JSON.stringify(nextAbout.terminalFileName || { en: 'developer.config.js', ar: 'developer.config.js' })));
    setTerminalTag(JSON.parse(JSON.stringify(nextAbout.terminalTag || { en: 'JS / React', ar: 'JS / React' })));
    setCodeComment(JSON.parse(JSON.stringify(nextAbout.codeComment || { en: 'Mustafa Ekramy Profile', ar: 'ملف مصطفى إكرامي' })));
    setCodeConstName(JSON.parse(JSON.stringify(nextAbout.codeConstName || { en: 'developer', ar: 'developer' })));
    setCodeName(JSON.parse(JSON.stringify(nextAbout.codeName || { en: data.profile?.name?.en || 'Mustafa Ekramy', ar: data.profile?.name?.ar || 'مصطفى إكرامي' })));
    setCodeRole(JSON.parse(JSON.stringify(nextAbout.codeRole || { en: data.profile?.title?.en || 'Frontend Developer', ar: data.profile?.title?.ar || 'مطور واجهات أمامية' })));
    setCodeDept(JSON.parse(JSON.stringify(nextAbout.codeDept || nextAbout.department || { en: 'Computer & Communications', ar: 'هندسة الحاسبات والاتصالات' })));
    setCodeLearning(JSON.parse(JSON.stringify(nextAbout.codeLearning || nextAbout.learning || { en: 'Machine Learning', ar: 'تعلم الآلة' })));
    setCodeStatus(JSON.parse(JSON.stringify(nextAbout.codeStatus || nextAbout.status || { en: 'Building & Learning 🚀', ar: 'بناء وتعلم 🚀' })));

    if (nextAbout.customCode) {
      setUseCustomRawCode(true);
      setCustomCodeEn(typeof nextAbout.customCode === 'string' ? nextAbout.customCode : (nextAbout.customCode.en || ''));
      setCustomCodeAr(typeof nextAbout.customCode === 'string' ? '' : (nextAbout.customCode.ar || ''));
    }
  }, [data.texts, data.profile]);

  const handleSave = () => {
    // 1. Save Profile
    updateData('profile', {
      ...data.profile,
      image: imageUrl,
      name: { en: nameEn, ar: nameAr },
      title: { en: titleEn, ar: titleAr },
    });

    // 2. Save Hero Texts
    updateTexts('hero', {
      greeting,
      description: heroDesc,
      quote: heroQuote,
      name: { en: nameEn, ar: nameAr },
      roles: {
        en: rolesEn.split('\n').map(s => s.trim()).filter(Boolean),
        ar: rolesAr.split('\n').map(s => s.trim()).filter(Boolean),
      },
    });

    // 3. Save About Texts (Complete & Comprehensive)
    updateTexts('about', {
      title: aboutTitle,
      subtitle: aboutSubtitle,
      bio,
      bio2,
      badges: {
        en: badgesEn.split('\n').map(s => s.trim()).filter(Boolean),
        ar: badgesAr.split('\n').map(s => s.trim()).filter(Boolean),
      },
      name: { en: nameEn, ar: nameAr },
      education: educationCardTitle,
      university,
      faculty,
      location,
      career: careerCardTitle,
      careerText,
      learningTitle: learningCardTitle,
      learningText,
      // Terminal Card Keys
      terminalFileName,
      terminalTag,
      codeComment,
      codeConstName,
      codeName,
      codeRole,
      codeDept,
      department: codeDept, // keep synced
      codeLearning,
      learning: codeLearning, // keep synced
      codeStatus,
      status: codeStatus, // keep synced
      customCode: useCustomRawCode ? { en: customCodeEn, ar: customCodeAr } : null,
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    const heroDefaults = defaultData.texts.hero;
    setGreeting(JSON.parse(JSON.stringify(heroDefaults.greeting)));
    setHeroDesc(JSON.parse(JSON.stringify(heroDefaults.description)));
    setHeroQuote(JSON.parse(JSON.stringify(heroDefaults.quote)));
    setRolesEn((heroDefaults.roles?.en || []).join('\n'));
    setRolesAr((heroDefaults.roles?.ar || []).join('\n'));

    const aboutDefaults = defaultData.texts.about;
    setAboutTitle({ en: 'About Me', ar: 'عني' });
    setAboutSubtitle({ en: 'Get to know me better', ar: 'تعرف علي أكثر' });
    setBio(JSON.parse(JSON.stringify(aboutDefaults.bio)));
    setBio2({ en: '', ar: '' });
    setBadgesEn(defaultBadgesEn.join('\n'));
    setBadgesAr(defaultBadgesAr.join('\n'));
    setEducationCardTitle({ en: 'Education', ar: 'التعليم' });
    setUniversity(JSON.parse(JSON.stringify(aboutDefaults.university)));
    setFaculty(JSON.parse(JSON.stringify(aboutDefaults.faculty)));
    setLocation(JSON.parse(JSON.stringify(aboutDefaults.location)));
    setCareerCardTitle({ en: 'Career Goals', ar: 'الأهداف المهنية' });
    setCareerText({ en: '', ar: '' });
    setLearningCardTitle({ en: 'Machine Learning', ar: 'تعلم الآلة' });
    setLearningText({ en: '', ar: '' });

    setTerminalFileName({ en: 'developer.config.js', ar: 'developer.config.js' });
    setTerminalTag({ en: 'JS / React', ar: 'JS / React' });
    setCodeComment({ en: 'Mustafa Ekramy Profile', ar: 'ملف مصطفى إكرامي' });
    setCodeConstName({ en: 'developer', ar: 'developer' });
    setCodeName({ en: 'Mustafa Ekramy', ar: 'مصطفى إكرامي' });
    setCodeRole({ en: 'Frontend Developer', ar: 'مطور واجهات أمامية' });
    setCodeDept({ en: 'Computer & Communications', ar: 'هندسة الحاسبات والاتصالات' });
    setCodeLearning({ en: 'Machine Learning', ar: 'تعلم الآلة' });
    setCodeStatus({ en: 'Building & Learning 🚀', ar: 'بناء وتعلم 🚀' });
    setUseCustomRawCode(false);
    setCustomCodeEn('');
    setCustomCodeAr('');
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-breadcrumb">
            <a href="/admin/dashboard">Admin</a>
            <span>/</span>
            <span>Home Page</span>
          </div>
          <h2>Home & About Management</h2>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginTop: '4px' }}>
            Full control over your Hero Section, Profile Photo, Bio & Badges, Info Cards, and Code Terminal
          </p>
        </div>
        <div className="admin-actions">
          <button className="btn-admin-reset" onClick={handleReset}>
            <HiOutlineArrowPath />
            Reset Defaults
          </button>
          <button className="btn-admin-save" onClick={handleSave}>
            <HiOutlineCheckCircle />
            {saved ? 'Saved!' : 'Save All Changes'}
          </button>
        </div>
      </div>

      {saved && (
        <div className="admin-message success">
          <HiOutlineCheckCircle size={20} />
          All changes have been successfully saved to your portfolio!
        </div>
      )}

      {/* Tabs Navigation */}
      <div style={{
        display: 'flex',
        gap: '8px',
        borderBottom: '1px solid rgba(26, 48, 44, 0.6)',
        marginBottom: 'var(--space-xl)',
        paddingBottom: '2px'
      }}>
        <button
          type="button"
          onClick={() => setActiveTab('terminal')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 18px',
            background: activeTab === 'terminal' ? 'rgba(0, 201, 167, 0.12)' : 'transparent',
            border: 'none',
            borderBottom: activeTab === 'terminal' ? '2px solid #00C9A7' : '2px solid transparent',
            color: activeTab === 'terminal' ? '#00C9A7' : 'var(--text-secondary)',
            fontWeight: activeTab === 'terminal' ? 600 : 500,
            fontSize: 'var(--fs-sm)',
            cursor: 'pointer',
            borderRadius: '6px 6px 0 0',
            transition: 'all 0.2s ease'
          }}
        >
          <HiOutlineCommandLine size={18} />
          <span>Terminal Code Studio 💻</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('about')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 18px',
            background: activeTab === 'about' ? 'rgba(0, 201, 167, 0.12)' : 'transparent',
            border: 'none',
            borderBottom: activeTab === 'about' ? '2px solid #00C9A7' : '2px solid transparent',
            color: activeTab === 'about' ? '#00C9A7' : 'var(--text-secondary)',
            fontWeight: activeTab === 'about' ? 600 : 500,
            fontSize: 'var(--fs-sm)',
            cursor: 'pointer',
            borderRadius: '6px 6px 0 0',
            transition: 'all 0.2s ease'
          }}
        >
          <HiOutlineUser size={18} />
          <span>About Me & 3 Cards</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('hero')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 18px',
            background: activeTab === 'hero' ? 'rgba(0, 201, 167, 0.12)' : 'transparent',
            border: 'none',
            borderBottom: activeTab === 'hero' ? '2px solid #00C9A7' : '2px solid transparent',
            color: activeTab === 'hero' ? '#00C9A7' : 'var(--text-secondary)',
            fontWeight: activeTab === 'hero' ? 600 : 500,
            fontSize: 'var(--fs-sm)',
            cursor: 'pointer',
            borderRadius: '6px 6px 0 0',
            transition: 'all 0.2s ease'
          }}
        >
          <HiOutlineSparkles size={18} />
          <span>Hero & Profile</span>
        </button>
      </div>

      {/* TAB 1: TERMINAL CODE STUDIO (Full Control over the code block) */}
      {activeTab === 'terminal' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--space-xl)', alignItems: 'start' }}>
          {/* Left Form: Edit Fields */}
          <div style={{ display: 'grid', gap: 'var(--space-lg)' }}>
            <div className="admin-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <HiOutlineCommandLine size={22} color="#00C9A7" />
                  <h3 style={{ margin: 0 }}>Terminal Code Customizer</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setUseCustomRawCode(!useCustomRawCode)}
                  className="btn-admin-reset"
                  style={{ fontSize: 'var(--fs-xs)', padding: '6px 10px' }}
                >
                  <HiOutlineCodeBracket />
                  {useCustomRawCode ? 'Switch to Form Fields' : 'Switch to Raw Code'}
                </button>
              </div>
              <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-md)' }}>
                Modify every single line, key, value, and comment in your developer card
              </p>

              {useCustomRawCode ? (
                /* Raw Code Mode */
                <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
                  <div className="admin-form-group">
                    <label>Raw Code (English Version)</label>
                    <textarea
                      className="admin-textarea"
                      value={customCodeEn}
                      onChange={(e) => setCustomCodeEn(e.target.value)}
                      rows={10}
                      style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.85rem' }}
                      placeholder={`// Mustafa Ekramy Profile\nconst developer = {\n  name: "Mustafa Ekramy",\n  role: "Frontend Developer",\n  department: "Computer & Communications",\n  learning: "Machine Learning",\n  status: "Building & Learning"\n};`}
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Raw Code (Arabic Version - Optional)</label>
                    <textarea
                      className="admin-textarea"
                      value={customCodeAr}
                      onChange={(e) => setCustomCodeAr(e.target.value)}
                      rows={10}
                      dir="rtl"
                      style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.85rem' }}
                      placeholder={`// ملف مصطفى إكرامي\nconst developer = {\n  name: "مصطفى إكرامي",\n  role: "مطور واجهات أمامية",\n  department: "هندسة الحاسبات والاتصالات",\n  learning: "تعلم الآلة",\n  status: "بناء وتعلم 🚀"\n};`}
                    />
                  </div>
                </div>
              ) : (
                /* Structured Lines Form */
                <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
                  {/* File Name & Tag */}
                  <div className="admin-two-col">
                    <div className="admin-form-group">
                      <label>Window Title (Header)</label>
                      <input
                        className="admin-input"
                        value={terminalFileName.en || ''}
                        onChange={(e) => setTerminalFileName(prev => ({ ...prev, en: e.target.value }))}
                        placeholder="developer.config.js"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>Badge Tag (Header)</label>
                      <input
                        className="admin-input"
                        value={terminalTag.en || ''}
                        onChange={(e) => setTerminalTag(prev => ({ ...prev, en: e.target.value }))}
                        placeholder="JS / React"
                      />
                    </div>
                  </div>

                  {/* Comment & Const name */}
                  <div className="admin-two-col">
                    <div className="admin-form-group">
                      <label>Top Comment Line (//)</label>
                      <input
                        className="admin-input"
                        value={codeComment.en || ''}
                        onChange={(e) => setCodeComment(prev => ({ ...prev, en: e.target.value }))}
                        placeholder="Mustafa Ekramy Profile"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>Object Variable Name (const)</label>
                      <input
                        className="admin-input"
                        value={codeConstName.en || ''}
                        onChange={(e) => setCodeConstName(prev => ({ ...prev, en: e.target.value }))}
                        placeholder="developer"
                      />
                    </div>
                  </div>

                  {/* name */}
                  <div className="admin-two-col">
                    <div className="admin-form-group">
                      <label>name: (English)</label>
                      <input
                        className="admin-input"
                        value={codeName.en || ''}
                        onChange={(e) => setCodeName(prev => ({ ...prev, en: e.target.value }))}
                        placeholder="Mustafa Ekramy"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>name: (Arabic)</label>
                      <input
                        className="admin-input"
                        value={codeName.ar || ''}
                        onChange={(e) => setCodeName(prev => ({ ...prev, ar: e.target.value }))}
                        placeholder="مصطفى إكرامي"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  {/* role */}
                  <div className="admin-two-col">
                    <div className="admin-form-group">
                      <label>role: (English)</label>
                      <input
                        className="admin-input"
                        value={codeRole.en || ''}
                        onChange={(e) => setCodeRole(prev => ({ ...prev, en: e.target.value }))}
                        placeholder="Frontend Developer"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>role: (Arabic)</label>
                      <input
                        className="admin-input"
                        value={codeRole.ar || ''}
                        onChange={(e) => setCodeRole(prev => ({ ...prev, ar: e.target.value }))}
                        placeholder="مطور واجهات أمامية"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  {/* department */}
                  <div className="admin-two-col">
                    <div className="admin-form-group">
                      <label>department / dept: (English)</label>
                      <input
                        className="admin-input"
                        value={codeDept.en || ''}
                        onChange={(e) => setCodeDept(prev => ({ ...prev, en: e.target.value }))}
                        placeholder="Computer & Communications"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>department / dept: (Arabic)</label>
                      <input
                        className="admin-input"
                        value={codeDept.ar || ''}
                        onChange={(e) => setCodeDept(prev => ({ ...prev, ar: e.target.value }))}
                        placeholder="هندسة الحاسبات والاتصالات"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  {/* learning */}
                  <div className="admin-two-col">
                    <div className="admin-form-group">
                      <label>learning: (English)</label>
                      <input
                        className="admin-input"
                        value={codeLearning.en || ''}
                        onChange={(e) => setCodeLearning(prev => ({ ...prev, en: e.target.value }))}
                        placeholder="Machine Learning"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>learning: (Arabic)</label>
                      <input
                        className="admin-input"
                        value={codeLearning.ar || ''}
                        onChange={(e) => setCodeLearning(prev => ({ ...prev, ar: e.target.value }))}
                        placeholder="تعلم الآلة"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  {/* status */}
                  <div className="admin-two-col">
                    <div className="admin-form-group">
                      <label>status: (English)</label>
                      <input
                        className="admin-input"
                        value={codeStatus.en || ''}
                        onChange={(e) => setCodeStatus(prev => ({ ...prev, en: e.target.value }))}
                        placeholder="Building & Learning 🚀"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>status: (Arabic)</label>
                      <input
                        className="admin-input"
                        value={codeStatus.ar || ''}
                        onChange={(e) => setCodeStatus(prev => ({ ...prev, ar: e.target.value }))}
                        placeholder="بناء وتعلم 🚀"
                        dir="rtl"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Box: Live Real-time Code Card Preview */}
          <div style={{ position: 'sticky', top: '20px' }}>
            <div className="admin-card" style={{ padding: '0', overflow: 'hidden', background: '#020908', borderColor: 'rgba(0, 201, 167, 0.3)' }}>
              <div style={{
                padding: '12px 16px',
                borderBottom: '1px solid rgba(26, 48, 44, 0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'rgba(4, 15, 12, 0.8)'
              }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56', display: 'inline-block' }} />
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e', display: 'inline-block' }} />
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f', display: 'inline-block' }} />
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono, monospace)', fontWeight: 600 }}>
                  {terminalFileName.en || 'developer.config.js'}
                </span>
                <span style={{ fontSize: '0.65rem', padding: '2px 8px', background: 'rgba(0, 201, 167, 0.1)', color: '#00C9A7', borderRadius: '4px', border: '1px solid rgba(0, 201, 167, 0.2)' }}>
                  {terminalTag.en || 'JS / React'}
                </span>
              </div>

              <div style={{ padding: '20px', fontFamily: 'Consolas, Monaco, "Courier New", monospace', fontSize: '0.9rem', lineHeight: '1.7', color: '#e2e8f0' }}>
                <div style={{ color: '#64748b', fontStyle: 'italic', marginBottom: '8px' }}>
                  // {codeComment.en || 'Mustafa Ekramy Profile'}
                </div>
                <div style={{ color: '#00C9A7', fontWeight: 600 }}>
                  <span style={{ color: '#00e5bf' }}>const</span> <span style={{ color: '#5eead4' }}>{codeConstName.en || 'developer'}</span> <span style={{ color: '#e2e8f0' }}>= &#123;</span>
                </div>
                <div style={{ paddingLeft: '24px' }}>
                  <div>
                    <span style={{ color: '#38bdf8' }}>name</span>: <span style={{ color: '#a7f3d0' }}>&quot;{codeName.en || 'Mustafa Ekramy'}&quot;</span>,
                  </div>
                  <div>
                    <span style={{ color: '#38bdf8' }}>role</span>: <span style={{ color: '#a7f3d0' }}>&quot;{codeRole.en || 'Frontend Developer'}&quot;</span>,
                  </div>
                  <div>
                    <span style={{ color: '#38bdf8' }}>department</span>: <span style={{ color: '#a7f3d0' }}>&quot;{codeDept.en || 'Computer & Communications'}&quot;</span>,
                  </div>
                  <div>
                    <span style={{ color: '#38bdf8' }}>learning</span>: <span style={{ color: '#a7f3d0' }}>&quot;{codeLearning.en || 'Machine Learning'}&quot;</span>,
                  </div>
                  <div>
                    <span style={{ color: '#38bdf8' }}>status</span>: <span style={{ color: '#a7f3d0' }}>&quot;{codeStatus.en || 'Building & Learning 🚀'}&quot;</span>
                  </div>
                </div>
                <div style={{ color: '#e2e8f0' }}>&#125;;</div>
              </div>

              <div style={{
                padding: '10px 16px',
                borderTop: '1px solid rgba(26, 48, 44, 0.4)',
                background: 'rgba(0, 0, 0, 0.4)',
                fontSize: '0.75rem',
                color: '#00C9A7',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <HiOutlineSparkles /> Real-time Live Code Preview
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ABOUT ME & 3 CARDS */}
      {activeTab === 'about' && (
        <div style={{ display: 'grid', gap: 'var(--space-lg)' }}>
          {/* Section Titles */}
          <div className="admin-card">
            <h3>About Section Title & Subtitle</h3>
            <div className="admin-two-col">
              <div className="admin-form-group">
                <label>Section Title EN</label>
                <input
                  className="admin-input"
                  value={aboutTitle.en || ''}
                  onChange={(e) => setAboutTitle(prev => ({ ...prev, en: e.target.value }))}
                  placeholder="About Me"
                />
              </div>
              <div className="admin-form-group">
                <label>Section Title AR</label>
                <input
                  className="admin-input"
                  value={aboutTitle.ar || ''}
                  onChange={(e) => setAboutTitle(prev => ({ ...prev, ar: e.target.value }))}
                  placeholder="عني"
                  dir="rtl"
                />
              </div>
            </div>
            <div className="admin-two-col" style={{ marginTop: 'var(--space-md)' }}>
              <div className="admin-form-group">
                <label>Section Subtitle EN</label>
                <input
                  className="admin-input"
                  value={aboutSubtitle.en || ''}
                  onChange={(e) => setAboutSubtitle(prev => ({ ...prev, en: e.target.value }))}
                  placeholder="Get to know me better"
                />
              </div>
              <div className="admin-form-group">
                <label>Section Subtitle AR</label>
                <input
                  className="admin-input"
                  value={aboutSubtitle.ar || ''}
                  onChange={(e) => setAboutSubtitle(prev => ({ ...prev, ar: e.target.value }))}
                  placeholder="تعرف علي أكثر"
                  dir="rtl"
                />
              </div>
            </div>
          </div>

          {/* Main About Bio Card */}
          <div className="admin-card">
            <h3>Left Card &lt;bio&gt; - Paragraphs & Badges</h3>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-md)' }}>
              The bio paragraphs and pill badges displayed on the left card
            </p>

            <div className="admin-two-col">
              <div className="admin-form-group">
                <label>Bio Paragraph 1 (EN)</label>
                <textarea
                  className="admin-textarea"
                  value={bio.en || ''}
                  onChange={(e) => setBio(prev => ({ ...prev, en: e.target.value }))}
                  rows={4}
                  placeholder="I'm Mustafa Ekramy Mohamed, a Frontend Developer..."
                />
              </div>
              <div className="admin-form-group">
                <label>Bio Paragraph 1 (AR)</label>
                <textarea
                  className="admin-textarea"
                  value={bio.ar || ''}
                  onChange={(e) => setBio(prev => ({ ...prev, ar: e.target.value }))}
                  dir="rtl"
                  rows={4}
                  placeholder="أنا مصطفى إكرامي محمد، مطور واجهات أمامية..."
                />
              </div>
            </div>

            <div className="admin-two-col" style={{ marginTop: 'var(--space-md)' }}>
              <div className="admin-form-group">
                <label>Bio Paragraph 2 (EN)</label>
                <textarea
                  className="admin-textarea"
                  value={bio2.en || ''}
                  onChange={(e) => setBio2(prev => ({ ...prev, en: e.target.value }))}
                  rows={4}
                  placeholder="My passion lies in creating stunning, responsive, and user-friendly web applications..."
                />
              </div>
              <div className="admin-form-group">
                <label>Bio Paragraph 2 (AR)</label>
                <textarea
                  className="admin-textarea"
                  value={bio2.ar || ''}
                  onChange={(e) => setBio2(prev => ({ ...prev, ar: e.target.value }))}
                  dir="rtl"
                  rows={4}
                  placeholder="شغفي يكمن في إنشاء تطبيقات ويب مذهلة ومتجاوبة..."
                />
              </div>
            </div>

            {/* Badges / Chips */}
            <div className="admin-two-col" style={{ marginTop: 'var(--space-md)' }}>
              <div className="admin-form-group">
                <label><HiOutlineTag style={{ verticalAlign: 'middle', marginRight: '4px' }} />Badges EN (one per line)</label>
                <textarea
                  className="admin-textarea"
                  value={badgesEn}
                  onChange={(e) => setBadgesEn(e.target.value)}
                  rows={3}
                  placeholder={"🎓 Engineering Student\n💻 Frontend Developer\n🤖 Machine Learning"}
                />
              </div>
              <div className="admin-form-group">
                <label><HiOutlineTag style={{ verticalAlign: 'middle', marginRight: '4px' }} />Badges AR (one per line)</label>
                <textarea
                  className="admin-textarea"
                  value={badgesAr}
                  onChange={(e) => setBadgesAr(e.target.value)}
                  dir="rtl"
                  rows={3}
                  placeholder={"🎓 طالب هندسة\n💻 مطور واجهات أمامية\n🤖 تعلم الآلة"}
                />
              </div>
            </div>
          </div>

          {/* Bottom Card 1: Education */}
          <div className="admin-card" style={{ borderLeft: '4px solid #00C9A7' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--space-sm)' }}>
              <HiOutlineAcademicCap size={22} color="#00C9A7" />
              <h3 style={{ margin: 0 }}>Bottom Card 1: Education Details</h3>
            </div>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-md)' }}>
              The education information card shown at the bottom
            </p>

            <div className="admin-two-col">
              <div className="admin-form-group">
                <label>Card Title EN</label>
                <input
                  className="admin-input"
                  value={educationCardTitle.en || ''}
                  onChange={(e) => setEducationCardTitle(prev => ({ ...prev, en: e.target.value }))}
                  placeholder="Education"
                />
              </div>
              <div className="admin-form-group">
                <label>Card Title AR</label>
                <input
                  className="admin-input"
                  value={educationCardTitle.ar || ''}
                  onChange={(e) => setEducationCardTitle(prev => ({ ...prev, ar: e.target.value }))}
                  placeholder="التعليم"
                  dir="rtl"
                />
              </div>
            </div>

            <div className="admin-two-col" style={{ marginTop: 'var(--space-md)' }}>
              <div className="admin-form-group">
                <label>University / School EN</label>
                <input
                  className="admin-input"
                  value={university.en || ''}
                  onChange={(e) => setUniversity(prev => ({ ...prev, en: e.target.value }))}
                  placeholder="Mansoura National University"
                />
              </div>
              <div className="admin-form-group">
                <label>University / School AR</label>
                <input
                  className="admin-input"
                  value={university.ar || ''}
                  onChange={(e) => setUniversity(prev => ({ ...prev, ar: e.target.value }))}
                  placeholder="جامعة المنصورة الأهلية"
                  dir="rtl"
                />
              </div>
            </div>

            <div className="admin-two-col" style={{ marginTop: 'var(--space-md)' }}>
              <div className="admin-form-group">
                <label>Faculty EN</label>
                <input
                  className="admin-input"
                  value={faculty.en || ''}
                  onChange={(e) => setFaculty(prev => ({ ...prev, en: e.target.value }))}
                  placeholder="Faculty of Engineering"
                />
              </div>
              <div className="admin-form-group">
                <label>Faculty AR</label>
                <input
                  className="admin-input"
                  value={faculty.ar || ''}
                  onChange={(e) => setFaculty(prev => ({ ...prev, ar: e.target.value }))}
                  placeholder="كلية الهندسة"
                  dir="rtl"
                />
              </div>
            </div>

            <div className="admin-two-col" style={{ marginTop: 'var(--space-md)' }}>
              <div className="admin-form-group">
                <label>Department / Specialization EN</label>
                <input
                  className="admin-input"
                  value={codeDept.en || ''}
                  onChange={(e) => setCodeDept(prev => ({ ...prev, en: e.target.value }))}
                  placeholder="Computer and Communications Engineering"
                />
              </div>
              <div className="admin-form-group">
                <label>Department / Specialization AR</label>
                <input
                  className="admin-input"
                  value={codeDept.ar || ''}
                  onChange={(e) => setCodeDept(prev => ({ ...prev, ar: e.target.value }))}
                  placeholder="هندسة الحاسبات والاتصالات"
                  dir="rtl"
                />
              </div>
            </div>
          </div>

          {/* Bottom Card 2: Career Goals */}
          <div className="admin-card" style={{ borderLeft: '4px solid #3B82F6' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--space-sm)' }}>
              <HiOutlineRocketLaunch size={22} color="#3B82F6" />
              <h3 style={{ margin: 0 }}>Bottom Card 2: Career Goals</h3>
            </div>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-md)' }}>
              The career goals and vision card
            </p>

            <div className="admin-two-col">
              <div className="admin-form-group">
                <label>Card Title EN</label>
                <input
                  className="admin-input"
                  value={careerCardTitle.en || ''}
                  onChange={(e) => setCareerCardTitle(prev => ({ ...prev, en: e.target.value }))}
                  placeholder="Career Goals"
                />
              </div>
              <div className="admin-form-group">
                <label>Card Title AR</label>
                <input
                  className="admin-input"
                  value={careerCardTitle.ar || ''}
                  onChange={(e) => setCareerCardTitle(prev => ({ ...prev, ar: e.target.value }))}
                  placeholder="الأهداف المهنية"
                  dir="rtl"
                />
              </div>
            </div>

            <div className="admin-two-col" style={{ marginTop: 'var(--space-md)' }}>
              <div className="admin-form-group">
                <label>Career Goals Text EN</label>
                <textarea
                  className="admin-textarea"
                  value={careerText.en || ''}
                  onChange={(e) => setCareerText(prev => ({ ...prev, en: e.target.value }))}
                  rows={4}
                  placeholder="My goal is to become a Full-Stack Developer with expertise in AI..."
                />
              </div>
              <div className="admin-form-group">
                <label>Career Goals Text AR</label>
                <textarea
                  className="admin-textarea"
                  value={careerText.ar || ''}
                  onChange={(e) => setCareerText(prev => ({ ...prev, ar: e.target.value }))}
                  dir="rtl"
                  rows={4}
                  placeholder="هدفي أن أصبح مطور Full-Stack مع خبرة في الذكاء الاصطناعي..."
                />
              </div>
            </div>
          </div>

          {/* Bottom Card 3: Learning / Track */}
          <div className="admin-card" style={{ borderLeft: '4px solid #A855F7' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--space-sm)' }}>
              <HiOutlineBookOpen size={22} color="#A855F7" />
              <h3 style={{ margin: 0 }}>Bottom Card 3: Machine Learning / Current Focus</h3>
            </div>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-md)' }}>
              The specialization or current learning focus card
            </p>

            <div className="admin-two-col">
              <div className="admin-form-group">
                <label>Card Title EN</label>
                <input
                  className="admin-input"
                  value={learningCardTitle.en || ''}
                  onChange={(e) => setLearningCardTitle(prev => ({ ...prev, en: e.target.value }))}
                  placeholder="Machine Learning"
                />
              </div>
              <div className="admin-form-group">
                <label>Card Title AR</label>
                <input
                  className="admin-input"
                  value={learningCardTitle.ar || ''}
                  onChange={(e) => setLearningCardTitle(prev => ({ ...prev, ar: e.target.value }))}
                  placeholder="تعلم الآلة"
                  dir="rtl"
                />
              </div>
            </div>

            <div className="admin-two-col" style={{ marginTop: 'var(--space-md)' }}>
              <div className="admin-form-group">
                <label>Learning Track Description EN</label>
                <textarea
                  className="admin-textarea"
                  value={learningText.en || ''}
                  onChange={(e) => setLearningText(prev => ({ ...prev, en: e.target.value }))}
                  rows={4}
                  placeholder="Completed Frontend Development Track. Currently studying Machine Learning..."
                />
              </div>
              <div className="admin-form-group">
                <label>Learning Track Description AR</label>
                <textarea
                  className="admin-textarea"
                  value={learningText.ar || ''}
                  onChange={(e) => setLearningText(prev => ({ ...prev, ar: e.target.value }))}
                  dir="rtl"
                  rows={4}
                  placeholder="أكملت مسار تطوير الواجهات الأمامية، وأدرس حالياً تعلم الآلة..."
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: HERO & PROFILE */}
      {activeTab === 'hero' && (
        <div style={{ display: 'grid', gap: 'var(--space-lg)' }}>
          {/* Profile Photo */}
          <div className="admin-card">
            <h3>Profile Photo</h3>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-md)' }}>
              Displayed on the Home Hero section and across the website
            </p>
            <ImageUploader
              folder="profile"
              currentImage={imageUrl}
              onUpload={(url) => {
                setImageUrl(url);
                updateData('profile', { ...data.profile, image: url });
              }}
              onDelete={() => {
                setImageUrl('');
                updateData('profile', { ...data.profile, image: '' });
              }}
              label="Upload Profile Photo"
            />
          </div>

          {/* Name & Title */}
          <div className="admin-card">
            <h3>Name & Main Title</h3>
            <div className="admin-two-col">
              <div className="admin-form-group">
                <label>Name (English)</label>
                <input
                  className="admin-input"
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                  placeholder="Mustafa Ekramy"
                />
              </div>
              <div className="admin-form-group">
                <label>Name (Arabic)</label>
                <input
                  className="admin-input"
                  value={nameAr}
                  onChange={(e) => setNameAr(e.target.value)}
                  placeholder="مصطفى اكرامي"
                  dir="rtl"
                />
              </div>
            </div>
            <div className="admin-two-col" style={{ marginTop: 'var(--space-md)' }}>
              <div className="admin-form-group">
                <label>Title (English)</label>
                <input
                  className="admin-input"
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  placeholder="Frontend Developer & Computer Engineering Student"
                />
              </div>
              <div className="admin-form-group">
                <label>Title (Arabic)</label>
                <input
                  className="admin-input"
                  value={titleAr}
                  onChange={(e) => setTitleAr(e.target.value)}
                  placeholder="مطور واجهات أمامية وطالب هندسة حاسبات"
                  dir="rtl"
                />
              </div>
            </div>
          </div>

          {/* Greeting */}
          <div className="admin-card">
            <h3>Hero Greeting</h3>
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

          {/* Animated Roles */}
          <div className="admin-card">
            <h3>Animated Rotating Roles (Typewriter)</h3>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-md)' }}>
              Enter each role on a new line
            </p>
            <div className="admin-two-col">
              <div className="admin-form-group">
                <label>Roles EN (one per line)</label>
                <textarea
                  className="admin-textarea"
                  value={rolesEn}
                  onChange={(e) => setRolesEn(e.target.value)}
                  rows={4}
                  placeholder={"Frontend Developer\nComputer Engineering Student\nMachine Learning Learner"}
                />
              </div>
              <div className="admin-form-group">
                <label>Roles AR (one per line)</label>
                <textarea
                  className="admin-textarea"
                  value={rolesAr}
                  onChange={(e) => setRolesAr(e.target.value)}
                  dir="rtl"
                  rows={4}
                  placeholder={"مطور واجهات أمامية\nطالب هندسة حاسبات\nمتعلم تعلم الآلة"}
                />
              </div>
            </div>
          </div>

          {/* Short Hero Description */}
          <div className="admin-card">
            <h3>Hero Short Description</h3>
            <div className="admin-two-col">
              <div className="admin-form-group">
                <label>Description EN</label>
                <textarea
                  className="admin-textarea"
                  value={heroDesc.en || ''}
                  onChange={(e) => setHeroDesc(prev => ({ ...prev, en: e.target.value }))}
                  rows={3}
                />
              </div>
              <div className="admin-form-group">
                <label>Description AR</label>
                <textarea
                  className="admin-textarea"
                  value={heroDesc.ar || ''}
                  onChange={(e) => setHeroDesc(prev => ({ ...prev, ar: e.target.value }))}
                  dir="rtl"
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Hero Quote */}
          <div className="admin-card">
            <h3>Hero Motivational Quote</h3>
            <div className="admin-two-col">
              <div className="admin-form-group">
                <label>Quote EN</label>
                <input
                  className="admin-input"
                  value={heroQuote.en || ''}
                  onChange={(e) => setHeroQuote(prev => ({ ...prev, en: e.target.value }))}
                />
              </div>
              <div className="admin-form-group">
                <label>Quote AR</label>
                <input
                  className="admin-input"
                  value={heroQuote.ar || ''}
                  onChange={(e) => setHeroQuote(prev => ({ ...prev, ar: e.target.value }))}
                  dir="rtl"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div style={{ marginTop: 'var(--space-xl)', display: 'flex', justifyContent: 'flex-end' }}>
        <button className="btn-admin-save" onClick={handleSave} style={{ minWidth: '160px' }}>
          <HiOutlineCheckCircle />
          {saved ? 'Saved!' : 'Save All Changes'}
        </button>
      </div>
    </div>
  );
}
