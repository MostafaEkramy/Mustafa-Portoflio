export const REAL_EMAIL = 'mostafaekramymohamed@gmail.com';
export const PLACEHOLDER_EMAIL = 'mustafa.ekramy@email.com';
export const REAL_PHONE = '+20 106 217 2618';

const MONTH_ABBR = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const MONTH_NUM_MAP = {
  jan: '01',
  january: '01',
  feb: '02',
  february: '02',
  mar: '03',
  march: '03',
  apr: '04',
  april: '04',
  may: '05',
  jun: '06',
  june: '06',
  jul: '07',
  july: '07',
  aug: '08',
  august: '08',
  sep: '09',
  sept: '09',
  september: '09',
  oct: '10',
  october: '10',
  nov: '11',
  november: '11',
  dec: '12',
  december: '12',
};

/**
 * Parses a single date string into a canonical ISO date string (YYYY-MM-DD).
 */
function parseSingleIsoDate(dateStr) {
  if (!dateStr) return '';
  const trimmed = String(dateStr).trim();

  // Already YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return trimmed;
  }

  // YYYY/MM/DD or YYYY-M-D or YYYY-MM
  const isoLike = trimmed.match(/^(\d{4})[-/](\d{1,2})(?:[-/](\d{1,2}))?$/);
  if (isoLike) {
    const mm = isoLike[2].padStart(2, '0');
    const dd = (isoLike[3] || '1').padStart(2, '0');
    return `${isoLike[1]}-${mm}-${dd}`;
  }

  // DD/MM/YYYY or D/M/YYYY or DD-MM-YYYY or D-M-YYYY
  const dmyMatch = trimmed.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (dmyMatch) {
    const dd = dmyMatch[1].padStart(2, '0');
    const mm = dmyMatch[2].padStart(2, '0');
    return `${dmyMatch[3]}-${mm}-${dd}`;
  }

  // Year-only "2024" -> "2024-01-01"
  if (/^\d{4}$/.test(trimmed)) {
    return `${trimmed}-01-01`;
  }

  // "19th August 2026", "2 Feb 2026", "7th November 2026"
  const dayMonthYear = trimmed.match(/^(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/i);
  if (dayMonthYear) {
    const mm = MONTH_NUM_MAP[dayMonthYear[2].toLowerCase()];
    if (mm) {
      return `${dayMonthYear[3]}-${mm}-${dayMonthYear[1].padStart(2, '0')}`;
    }
  }

  // "Sep 16, 2026", "January 17, 2026", "September 16th, 2026"
  const monthDayYear = trimmed.match(/^([A-Za-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})$/i);
  if (monthDayYear) {
    const mm = MONTH_NUM_MAP[monthDayYear[1].toLowerCase()];
    if (mm) {
      return `${monthDayYear[3]}-${mm}-${monthDayYear[2].padStart(2, '0')}`;
    }
  }

  // "July 2022" or "Jul 2022"
  const monthYear = trimmed.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (monthYear) {
    const mm = MONTH_NUM_MAP[monthYear[1].toLowerCase()];
    if (mm) {
      return `${monthYear[2]}-${mm}-01`;
    }
  }

  // "MM/YYYY"
  const slashMonthYear = trimmed.match(/^(\d{1,2})\/(\d{4})$/);
  if (slashMonthYear) {
    return `${slashMonthYear[2]}-${slashMonthYear[1].padStart(2, '0')}-01`;
  }

  return trimmed;
}

/**
 * Converts single dates or date ranges into canonical ISO string(s).
 * Ranges become "YYYY-MM-DD - YYYY-MM-DD".
 */
export function toIsoDateString(dateStr) {
  if (!dateStr) return '';
  const trimmed = String(dateStr).trim();

  // "From <start> to <end>"
  const fromToMatch = trimmed.match(/^from\s+(.+?)\s+to\s+(.+)$/i);
  if (fromToMatch) {
    const start = parseSingleIsoDate(fromToMatch[1]);
    const end = parseSingleIsoDate(fromToMatch[2]);
    return `${start} - ${end}`;
  }

  // "<start> - <end>" or "<start> — <end>" or "<start> to <end>"
  const rangeMatch = trimmed.match(/^(.+?)\s+(?:-|–|—|to)\s+(.+)$/i);
  if (rangeMatch) {
    const start = parseSingleIsoDate(rangeMatch[1]);
    const end = parseSingleIsoDate(rangeMatch[2]);
    return `${start} - ${end}`;
  }

  return parseSingleIsoDate(trimmed);
}

function formatSingleIsoDate(isoStr) {
  const match = String(isoStr).trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (match) {
    const year = match[1];
    const monthIdx = parseInt(match[2], 10) - 1;
    const day = parseInt(match[3], 10);
    if (monthIdx >= 0 && monthIdx < 12 && day >= 1 && day <= 31) {
      return `${day} ${MONTH_ABBR[monthIdx]} ${year}`;
    }
  }
  return String(isoStr).trim();
}

/**
 * Formats certificate dates into "D MMM YYYY" (e.g. "9 Aug 2026")
 * or "26 Sep 2026 - 16 Oct 2026" for ranges.
 */
export function formatCertificateDate(dateStr) {
  if (!dateStr) return '';
  const iso = toIsoDateString(dateStr);

  if (iso.includes(' - ')) {
    const [start, end] = iso.split(' - ');
    return `${formatSingleIsoDate(start)} - ${formatSingleIsoDate(end)}`;
  }

  return formatSingleIsoDate(iso);
}

export const projectsData = [
  {
    id: '1',
    title: {
      en: 'Personal Portfolio Website',
      ar: 'موقع معرض الأعمال الشخصي',
    },
    description: {
      en: 'Developed a responsive personal portfolio using React and modern frontend technologies. Implemented dark mode, animations, PWA functionality, SEO optimization, and bilingual content. Integrated Firebase for storing portfolio data and managing uploaded images. Added CV access and portfolio sections for projects, certificates, and professional information.',
      ar: 'تطوير موقع معرض أعمال شخصي متجاوب باستخدام React وأحدث تقنيات الواجهات الأمامية. تم تطبيق الوضع الداكن، الرسوم المتحركة، PWA، تحسين محركات البحث SEO، والتعدد اللغوي. تكامل مع Firebase لتخزين البيانات وإدارة الصور، مع إتاحة السيرة الذاتية وأقسام المشاريع والشهادات.',
    },
    category: 'React / Web',
    technologies: ['React', 'Vite', 'Firebase', 'Framer Motion', 'PWA', 'CSS3'],
    github: 'https://github.com/MostafaEkramy',
    liveDemo: '#',
    linkedin: '',
    image: '',
    featured: true,
  },
  {
    id: '2',
    title: {
      en: 'Gift Shop Web Application',
      ar: 'تطبيق متجر الهدايا الإلكتروني',
    },
    description: {
      en: 'Built a full frontend e-commerce application using React. Integrated Firebase for authentication, database management, and image storage. Implemented product management, shopping cart functionality, image uploading, dark mode, and multilingual support. Deployed the application using Vercel.',
      ar: 'بناء متجر إلكتروني متكامل للواجهات الأمامية باستخدام React. تكامل كامل مع Firebase للمصادقة وقواعد البيانات وتخزين الصور، مع إدارة المنتجات وسلة التسوق ودعم الوضع الداكن والتعدد اللغوي مع النشر عبر Vercel.',
    },
    category: 'E-Commerce / React',
    technologies: ['React', 'Firebase Auth', 'Firestore', 'Firebase Storage', 'Vercel'],
    github: 'https://github.com/MostafaEkramy',
    liveDemo: '#',
    linkedin: '',
    image: '',
    featured: true,
  },
  {
    id: '3',
    title: {
      en: 'Monsters Development Hub',
      ar: 'منصة Monsters Development Hub',
    },
    description: {
      en: 'Developed a bilingual web platform using HTML, CSS, and JavaScript. Created an administrative interface and structured the project for future content management. Deployed the project online using Vercel.',
      ar: 'تطوير منصة ويب تفاعلية ثنائية اللغة باستخدام HTML و CSS و JavaScript مع تصميم واجهة إدارية وهيكلة متقدمة لإدارة المحتوى والنشر على Vercel.',
    },
    category: 'Web Platform',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    github: 'https://github.com/MostafaEkramy',
    liveDemo: '#',
    linkedin: '',
    image: '',
    featured: true,
  },
  {
    id: '4',
    title: {
      en: 'Arduino Bluetooth-Controlled Car',
      ar: 'سيارة روبوتية بالبلوتوث عبر Arduino',
    },
    description: {
      en: 'Developed a Bluetooth-controlled car using Arduino Uno and HC-05. Implemented wireless communication between the controller and the vehicle. Applied embedded programming concepts to control movement and motor operations.',
      ar: 'تطوير سيارة يتم التحكم فيها لاسلكياً بالبلوتوث باستخدام Arduino Uno ووحدة HC-05. برمجة الاتصال اللاسلكي وتطبيق مفاهيم الأنظمة المدمجة للتحكم الدقيق في المحركات والاتجاهات.',
    },
    category: 'Embedded / IoT',
    technologies: ['C++', 'Arduino Uno', 'HC-05 Bluetooth', 'Motor Drivers', 'Embedded Systems'],
    github: 'https://github.com/MostafaEkramy',
    liveDemo: '#',
    linkedin: '',
    image: '',
    featured: true,
  },
];

export const certificationsData = [
  {
    id: '1',
    type: 'certification',
    title: { en: 'Fundamentals of Digital Marketing', ar: 'أساسيات التسويق الرقمي' },
    organization: { en: 'Google', ar: 'Google' },
    date: '2022-07-01',
    description: {
      en: 'Accredited certificate covering key concepts of digital marketing, analytics, SEO, and online business strategy.',
      ar: 'شهادة معتمدة في أساسيات التسويق الرقمي والتحليلات و SEO واستراتيجيات الأعمال الرقمية.',
    },
    credentialId: '',
    verifyUrl: '',
    linkedinUrl: '',
    image: '',
    orientation: 'landscape',
  },
  {
    id: '2',
    type: 'certification',
    title: { en: 'Robotics — 36-Hour Intensive Training', ar: 'تدريب مكثف في الروبوتات (36 ساعة)' },
    organization: { en: 'Tech Wave', ar: 'Tech Wave' },
    date: '2026-08-09',
    description: {
      en: '36-hour intensive hands-on training in robotics engineering, microcontrollers, sensor integration, and automation.',
      ar: 'تدريب عملي مكثف لمدة 36 ساعة في هندسة الروبوتات، المتحكمات الدقيقة، تكامل الحساسات، والأتمتة.',
    },
    credentialId: '',
    verifyUrl: '',
    linkedinUrl: '',
    image: '',
    orientation: 'landscape',
  },
  {
    id: '3',
    type: 'certification',
    title: { en: 'React Development', ar: 'تطوير تطبيقات React' },
    organization: { en: 'MaharaTech', ar: 'مهارة تك (MaharaTech)' },
    date: '2024-01-01',
    description: {
      en: 'Comprehensive training in modern React.js, component architecture, hooks, state management, and SPA development.',
      ar: 'تدريب شامل في تطوير الواجهات بـ React.js، بنية المكونات، الـ Hooks، وإدارة الحالة.',
    },
    credentialId: '',
    verifyUrl: '',
    linkedinUrl: '',
    image: '',
    orientation: 'landscape',
  },
  {
    id: '4',
    type: 'certification',
    title: { en: 'Python Programming', ar: 'البرمجة بلغة Python' },
    organization: { en: 'MaharaTech', ar: 'مهارة تك (MaharaTech)' },
    date: '2024-01-01',
    description: {
      en: 'Core Python concepts, OOP, data structures, algorithms, and foundations for data science & machine learning.',
      ar: 'أساسيات لغة بايثون، البرمجة كائنية التوجه OOP، هياكل البيانات، وأساسيات علوم البيانات والذكاء الاصطناعي.',
    },
    credentialId: '',
    verifyUrl: '',
    linkedinUrl: '',
    image: '',
    orientation: 'landscape',
  },
  {
    id: '5',
    type: 'certification',
    title: { en: 'C++ Programming', ar: 'البرمجة بلغة C++' },
    organization: { en: 'MaharaTech', ar: 'مهارة تك (MaharaTech)' },
    date: '2023-01-01',
    description: {
      en: 'Mastery in C++, memory management, OOP principles, algorithms, and computational problem solving.',
      ar: 'إتقان لغة C++، إدارة الذاكرة، مبادئ OOP، الخوارزميات، وحل المشكلات البرمجية.',
    },
    credentialId: '',
    verifyUrl: '',
    linkedinUrl: '',
    image: '',
    orientation: 'landscape',
  },
  {
    id: '6',
    type: 'certification',
    title: { en: 'Cybersecurity', ar: 'الأمن السيبراني' },
    organization: { en: 'The British University in Egypt', ar: 'الجامعة البريطانية في مصر' },
    date: '2023-01-01',
    description: {
      en: 'Fundamentals of network security, threat mitigation, encryption protocols, and cyber safety practices.',
      ar: 'أساسيات أمن الشبكات، مواجهة التهديدات، بروتوكولات التشفير، وممارسات الأمان السيبراني.',
    },
    credentialId: '',
    verifyUrl: '',
    linkedinUrl: '',
    image: '',
    orientation: 'landscape',
  },
  {
    id: '7',
    type: 'certification',
    title: { en: 'First Aid & CPR', ar: 'الإسعافات الأولية والإنعاش القلبي الرئوي' },
    organization: { en: 'American Board', ar: 'البورد الأمريكي (American Board)' },
    date: '2023-01-01',
    description: {
      en: 'Certified training in emergency response, CPR techniques, and essential first aid procedures.',
      ar: 'شهادة تدريب معتمدة في الاستجابة للطوارئ وتقنيات CPR وإجراءات الإسعافات الأولية الأساسية.',
    },
    credentialId: '',
    verifyUrl: '',
    linkedinUrl: '',
    image: '',
    orientation: 'landscape',
  },
  {
    id: '8',
    type: 'certification',
    title: { en: 'Leadership Diplomas', ar: 'دبلومات القيادة وإدارة الفرق' },
    organization: { en: 'Entlaka', ar: 'انطلاقة (Entlaka)' },
    date: '2023-01-01',
    description: {
      en: 'Executive leadership skills, strategic decision making, public speaking, and team empowerment.',
      ar: 'مهارات القيادة التنفيذية، اتخاذ القرارات الاستراتيجية، الخطابة العامة، وتمكين فرق العمل.',
    },
    credentialId: '',
    verifyUrl: '',
    linkedinUrl: '',
    image: '',
    orientation: 'landscape',
  },
  {
    id: '9',
    type: 'certification',
    title: { en: 'Project Management', ar: 'إدارة المشاريع' },
    organization: { en: 'PMI', ar: 'معهد إدارة المشاريع (PMI)' },
    date: '2024-01-01',
    description: {
      en: 'Project lifecycle, agile methodologies, risk assessment, milestone planning, and resource management.',
      ar: 'دورة حياة المشروع، منهجيات Agile، تقييم المخاطر، وتخطيط الموارد والجداول الزمنية.',
    },
    credentialId: '',
    verifyUrl: '',
    linkedinUrl: '',
    image: '',
    orientation: 'landscape',
  },
  {
    id: '10',
    type: 'certification',
    title: { en: 'Social Media Marketing — 30 Hours', ar: 'التسويق عبر وسائل التواصل الاجتماعي (30 ساعة)' },
    organization: { en: 'ITI', ar: 'معهد تكنولوجيا المعلومات (ITI)' },
    date: '2023-01-01',
    description: {
      en: '30-hour intensive program in digital branding, content strategy, campaign optimization, and audience engagement.',
      ar: 'برنامج مكثف لمدة 30 ساعة في بناء الهوية الرقمية، استراتيجيات المحتوى، وتحسين الحملات الإعلانية.',
    },
    credentialId: '',
    verifyUrl: '',
    linkedinUrl: '',
    image: '',
    orientation: 'landscape',
  },
  {
    id: '11',
    type: 'certification',
    title: { en: 'CanSat Training', ar: 'تدريب الأقمار الصناعية المصغرة CanSat' },
    organization: { en: 'NARSS', ar: 'الهيئة القومية للاستشعار من البعد وعلوم الفضاء (NARSS)' },
    date: '2024-01-01',
    description: {
      en: 'Specialized satellite training covering space science fundamentals, telemetry, sensor payload design, and data transmission.',
      ar: 'تدريب متخصص في علوم الفضاء والأقمار الصناعية المصغرة، نقل البيانات عن بُعد، وتصميم الحمولات الحساسة.',
    },
    credentialId: '',
    verifyUrl: '',
    linkedinUrl: '',
    image: '',
    orientation: 'landscape',
  },
  {
    id: '12',
    type: 'certification',
    title: { en: 'English for IT & Network Security', ar: 'اللغة الإنجليزية لتقنية المعلومات وأمن الشبكات' },
    organization: { en: 'Specialized Training', ar: 'تدريب متخصص' },
    date: '2024-01-01',
    description: {
      en: 'Technical English proficiency focused on computing terms, network architectures, documentation, and technical reporting.',
      ar: 'إتقان المصطلحات الإنجليزية التقنية المتخصصة في الحوسبة وأمن الشبكات والتوثيق التقني.',
    },
    credentialId: '',
    verifyUrl: '',
    linkedinUrl: '',
    image: '',
    orientation: 'landscape',
  },
];

/**
 * Normalizes portfolio data so email, stats counts, and certificate dates
 * stay consistent even if older data is loaded from localStorage or Firestore.
 */
export function normalizePortfolioData(portfolioData) {
  if (!portfolioData || typeof portfolioData !== 'object') return portfolioData;

  const projects = Array.isArray(portfolioData.projects) ? portfolioData.projects : projectsData;
  const certifications = (Array.isArray(portfolioData.certifications) ? portfolioData.certifications : certificationsData)
    .map((cert) => ({
      ...cert,
      date: toIsoDateString(cert.date),
    }));

  const rawPhone = portfolioData.profile?.phone;
  const normalizedPhone = !rawPhone || rawPhone === '01062172618' ? REAL_PHONE : rawPhone;

  const profile = portfolioData.profile
    ? {
        ...portfolioData.profile,
        phone: normalizedPhone,
        email:
          !portfolioData.profile.email || portfolioData.profile.email === PLACEHOLDER_EMAIL
            ? REAL_EMAIL
            : portfolioData.profile.email,
      }
    : portfolioData.profile;

  // Strip Deep Learning from skills lists so it is only stated as upcoming study
  const rawSkills = portfolioData.skills || {};
  const cleanedLearning = Array.isArray(rawSkills.learning)
    ? rawSkills.learning.filter((s) => !(s?.name || '').toLowerCase().includes('deep learning'))
    : rawSkills.learning;
  const cleanedAiAndMl = Array.isArray(rawSkills.detailed?.aiAndMl)
    ? rawSkills.detailed.aiAndMl.filter((s) => !String(s).toLowerCase().includes('deep learning'))
    : rawSkills.detailed?.aiAndMl;
  const skills = portfolioData.skills
    ? {
        ...rawSkills,
        learning: cleanedLearning,
        detailed: rawSkills.detailed
          ? {
              ...rawSkills.detailed,
              aiAndMl: cleanedAiAndMl,
            }
          : rawSkills.detailed,
      }
    : portfolioData.skills;

  const languagesCount = skills?.detailed?.languages?.length ?? 3;

  let stats = Array.isArray(portfolioData.stats)
    ? portfolioData.stats
        .filter((stat) => {
          const labelEn = (stat?.label?.en || '').toLowerCase();
          const labelAr = stat?.label?.ar || '';
          return (
            !labelEn.includes('experience') &&
            !labelAr.includes('الخبرة') &&
            !labelEn.includes('gpa') &&
            !labelAr.includes('المعدل')
          );
        })
        .map((stat) => {
          const labelEn = (stat?.label?.en || '').toLowerCase();
          if (stat?.key === 'projects' || labelEn.includes('project')) {
            return { ...stat, key: 'projects', value: projects.length };
          }
          if (stat?.key === 'certifications' || labelEn.includes('certif')) {
            return { ...stat, key: 'certifications', value: certifications.length };
          }
          if (stat?.key === 'languages' || labelEn.includes('language')) {
            return { ...stat, key: 'languages', value: languagesCount };
          }
          return stat;
        })
    : portfolioData.stats;

  if (Array.isArray(stats) && !stats.some((s) => s?.key === 'languages' || (s?.label?.en || '').toLowerCase().includes('language'))) {
    stats = [
      ...stats,
      { key: 'languages', value: languagesCount, label: { en: 'Languages', ar: 'لغات' } },
    ];
  }

  return {
    ...portfolioData,
    profile,
    skills,
    projects,
    certifications,
    stats,
  };
}
