export const REAL_EMAIL = 'mostafaekramymohamed@gmail.com';
export const PLACEHOLDER_EMAIL = 'mustafa.ekramy@email.com';

const MONTH_ABBR = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const MONTH_NAME_MAP = {
  jan: 'Jan',
  january: 'Jan',
  feb: 'Feb',
  february: 'Feb',
  mar: 'Mar',
  march: 'Mar',
  apr: 'Apr',
  april: 'Apr',
  may: 'May',
  jun: 'Jun',
  june: 'Jun',
  jul: 'Jul',
  july: 'Jul',
  aug: 'Aug',
  august: 'Aug',
  sep: 'Sep',
  sept: 'Sep',
  september: 'Sep',
  oct: 'Oct',
  october: 'Oct',
  nov: 'Nov',
  november: 'Nov',
  dec: 'Dec',
  december: 'Dec',
};

/**
 * Formats certificate dates into a consistent "MMM YYYY" format (e.g. "Oct 2026").
 */
export function formatCertificateDate(dateStr) {
  if (!dateStr) return '';
  const trimmed = String(dateStr).trim();

  // Year-only, e.g. "2024" -> "Jan 2024"
  if (/^\d{4}$/.test(trimmed)) {
    return `Jan ${trimmed}`;
  }

  // "Month YYYY" or "Mon YYYY", e.g. "July 2022", "August 2026", "Oct 2026"
  const monthYearMatch = trimmed.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (monthYearMatch) {
    const abbr = MONTH_NAME_MAP[monthYearMatch[1].toLowerCase()];
    if (abbr) {
      return `${abbr} ${monthYearMatch[2]}`;
    }
  }

  // "YYYY-MM" or "YYYY-MM-DD"
  const isoMatch = trimmed.match(/^(\d{4})-(\d{1,2})(?:-\d{1,2})?$/);
  if (isoMatch) {
    const monthIdx = parseInt(isoMatch[2], 10) - 1;
    if (monthIdx >= 0 && monthIdx < 12) {
      return `${MONTH_ABBR[monthIdx]} ${isoMatch[1]}`;
    }
  }

  // "MM/YYYY"
  const slashMatch = trimmed.match(/^(\d{1,2})\/(\d{4})$/);
  if (slashMatch) {
    const monthIdx = parseInt(slashMatch[1], 10) - 1;
    if (monthIdx >= 0 && monthIdx < 12) {
      return `${MONTH_ABBR[monthIdx]} ${slashMatch[2]}`;
    }
  }

  return trimmed;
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
    date: 'Jul 2022',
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
    date: 'Aug 2026',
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
    date: 'Jan 2024',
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
    date: 'Jan 2024',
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
    date: 'Jan 2023',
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
    date: 'Jan 2023',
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
    date: 'Jan 2023',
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
    date: 'Jan 2023',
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
    date: 'Jan 2024',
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
    date: 'Jan 2023',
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
    date: 'Jan 2024',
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
    date: 'Jan 2024',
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
      date: formatCertificateDate(cert.date),
    }));

  const profile = portfolioData.profile
    ? {
        ...portfolioData.profile,
        email:
          !portfolioData.profile.email || portfolioData.profile.email === PLACEHOLDER_EMAIL
            ? REAL_EMAIL
            : portfolioData.profile.email,
      }
    : portfolioData.profile;

  const stats = Array.isArray(portfolioData.stats)
    ? portfolioData.stats.map((stat) => {
        const labelEn = stat?.label?.en;
        if (stat?.key === 'projects' || labelEn === 'Core Projects') {
          return { ...stat, key: 'projects', value: projects.length };
        }
        if (stat?.key === 'certifications' || labelEn === 'Certifications') {
          return { ...stat, key: 'certifications', value: certifications.length };
        }
        return stat;
      })
    : portfolioData.stats;

  return {
    ...portfolioData,
    profile,
    projects,
    certifications,
    stats,
  };
}
