import { projectsData, certificationsData, REAL_EMAIL } from './portfolioItems';

const defaultData = {
  profile: {
    name: { 
      en: 'Mustafa Ekramy Mohamed Abdel-Latif', 
      ar: 'مصطفى إكرامي محمد عبد اللطيف' 
    },
    title: { 
      en: 'Computer & Communications Engineering Student | AI & Machine Learning', 
      ar: 'طالب هندسة الحاسبات والاتصالات | الذكاء الاصطناعي وتعلم الآلة' 
    },
    image: '/profile.jpg',
    age: 20,
    phone: '01062172618',
    email: REAL_EMAIL,
    location: { en: 'Damietta, Egypt', ar: 'دمياط، مصر' },
    university: { en: 'Mansoura National University', ar: 'جامعة المنصورة الأهلية' },
    faculty: { en: 'Faculty of Engineering', ar: 'كلية الهندسة' },
    department: { en: 'Computer & Communications Engineering', ar: 'هندسة الحاسبات والاتصالات' },
    gpa: '3.8 / 4.0',
    social: {
      github: 'https://github.com/MostafaEkramy',
      linkedin: 'https://www.linkedin.com/in/mustafa-ekramy-47885537a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      facebook: 'https://www.facebook.com/share/19ENrL1j6D/',
      instagram: 'https://www.instagram.com/mustafa_ekramy1?igsh=OWJrbTc2ZjY1NnY4',
      whatsapp: 'https://wa.me/2001062172618',
    },
  },

  seo: {
    title: 'Mustafa Ekramy — Computer & Communications Engineering | AI & Machine Learning',
    description: 'Portfolio of Mustafa Ekramy Mohamed Abdel-Latif — Computer & Communications Engineering Student specializing in AI, Machine Learning & Web Development.',
    keywords: 'Mustafa Ekramy, Computer Engineering, Machine Learning, AI, React, Deep Learning, Mansoura National University, Portfolio',
    ogTitle: 'Mustafa Ekramy — Computer & Communications Engineering | AI & Machine Learning',
    ogDescription: 'Portfolio of Mustafa Ekramy Mohamed Abdel-Latif — Computer & Communications Engineering Student specializing in AI, Machine Learning & Web Development.',
  },

  stats: [
    { key: 'projects', value: projectsData.length, label: { en: 'Core Projects', ar: 'مشاريع رئيسية' } },
    { key: 'certifications', value: certificationsData.length, label: { en: 'Certifications', ar: 'شهادات معتمدة' } },
    { value: 25, label: { en: 'Technical Skills', ar: 'مهارات تقنية' } },
    { value: 3.8, label: { en: 'Academic GPA', ar: 'المعدل التراكمي GPA' } },
  ],

  skills: {
    frontend: [
      { name: 'HTML5', level: 95, icon: 'html5' },
      { name: 'CSS3 / Tailwind', level: 90, icon: 'css3' },
      { name: 'JavaScript / TypeScript', level: 88, icon: 'javascript' },
      { name: 'React.js / Next.js', level: 88, icon: 'react' },
      { name: 'Python', level: 90, icon: 'ml' },
      { name: 'C / C++', level: 85, icon: 'git' },
      { name: 'Firebase', level: 85, icon: 'responsive' },
      { name: 'Git & GitHub', level: 88, icon: 'git' },
    ],
    learning: [
      { name: 'Machine Learning & Deep Learning', level: 80, icon: 'ml' },
      { name: 'Data Preprocessing (NumPy / Pandas)', level: 85, icon: 'ml' },
      { name: 'SQL Databases', level: 80, icon: 'responsive' },
      { name: 'Supervised & Unsupervised Learning', level: 78, icon: 'ml' },
    ],
    future: [
      { name: 'Generative AI & LLMs', level: 40, icon: 'ai' },
      { name: 'Production-Ready AI Solutions', level: 35, icon: 'dl' },
    ],
    detailed: {
      programmingLanguages: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript', 'Dart'],
      webDevelopment: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap'],
      aiAndMl: ['Machine Learning', 'Deep Learning', 'Data Preprocessing', 'Supervised Learning', 'Unsupervised Learning', 'Clustering', 'Model Evaluation'],
      dataAndDatabases: ['Python', 'NumPy', 'Pandas', 'SQL'],
      toolsAndTech: ['Git', 'GitHub', 'VS Code', 'Firebase', 'Vercel', 'Kaggle'],
      softSkills: {
        en: ['Leadership', 'Teamwork', 'Problem Solving', 'Communication', 'Time Management', 'Adaptability', 'Creativity', 'Project Management'],
        ar: ['القيادة', 'العمل الجماعي', 'حل المشكلات', 'التواصل الفعال', 'إدارة الوقت', 'المرونة والتكيف', 'الإبداع والابتكار', 'إدارة المشاريع']
      },
      languages: [
        { name: { en: 'Arabic', ar: 'العربية' }, level: { en: 'Native', ar: 'اللغة الأم' }, proficiency: 100 },
        { name: { en: 'English', ar: 'الإنجليزية' }, level: { en: 'C1', ar: 'مستوى C1' }, proficiency: 85 },
        { name: { en: 'German', ar: 'الألمانية' }, level: { en: 'B1', ar: 'مستوى B1' }, proficiency: 60 }
      ]
    }
  },

  cvTimeline: [
    {
      id: '1',
      type: 'education',
      title: { 
        en: 'B.Sc. in Computer & Communications Engineering', 
        ar: 'بكالوريوس هندسة الحاسبات والاتصالات' 
      },
      organization: { 
        en: 'Mansoura National University — Faculty of Engineering', 
        ar: 'جامعة المنصورة الأهلية — كلية الهندسة' 
      },
      date: { 
        en: 'Jan 2024 — Jan 2029', 
        ar: 'يناير 2024 — يناير 2029' 
      },
      description: { 
        en: 'B.Sc. in Computer & Communications Engineering (GPA: 3.8 / 4.0). Strong academic foundation in algorithms, software engineering, AI & machine learning workflows, data structures, and communications.', 
        ar: 'دراسة بكالوريوس هندسة الحاسبات والاتصالات بمعدل تراكمي (GPA: 3.8 / 4.0). أساس أكاديمي قوي في الخوارزميات وتطوير البرمجيات ومسارات الذكاء الاصطناعي وتعلم الآلة وهياكل البيانات وهندسة الاتصالات.' 
      },
    },
    {
      id: '2',
      type: 'experience',
      title: { 
        en: 'Logistics Leader — Monsters Team', 
        ar: 'قائد اللوجستيات — فريق Monsters' 
      },
      organization: { 
        en: 'Mansoura National University', 
        ar: 'جامعة المنصورة الأهلية' 
      },
      date: { 
        en: '2024 — Present', 
        ar: '2024 — الحاضر' 
      },
      description: { 
        en: 'Coordinated logistics and supported the organization of university activities and events. Worked with team members to plan and execute activities efficiently. Contributed to organizing student events and competitions.', 
        ar: 'تنسيق اللوجستيات ودعم تنظيم الأنشطة والفعاليات والمسابقات الطلابية في الجامعة. العمل مع أعضاء الفريق للتخطيط والتنفيذ بكفاءة عالية والمساهمة في نجاح الفعاليات الأكاديمية والطلابية.' 
      },
    },
    {
      id: '3',
      type: 'experience',
      title: { 
        en: 'University Activities & Competitions Organizer', 
        ar: 'منظم ومشارك في الأنشطة والمسابقات الجامعية' 
      },
      organization: { 
        en: 'Mansoura National University', 
        ar: 'جامعة المنصورة الأهلية' 
      },
      date: { 
        en: '2024 — 2026', 
        ar: '2024 — 2026' 
      },
      description: { 
        en: 'Active participant and organizer in Monster League Cultural Competition, Art Gallery, Orientation Day, and 2026 Book Fair Visit.', 
        ar: 'مشارك نشط ومنظم في دوري مسابقة Monster League الثقافية، معرض الفنون، يوم استقبال الطلاب الجدد (Orientation Day)، وزيارة معرض الكتاب 2026.' 
      },
    },
  ],

  projects: projectsData,

  achievements: [
    {
      id: '1',
      type: 'achievement',
      title: { 
        en: '1st Place — El Abakera Competition', 
        ar: 'المركز الأول — مسابقة العباقرة' 
      },
      organization: { 
        en: 'Faculty of Engineering — Mansoura National University', 
        ar: 'كلية الهندسة — جامعة المنصورة الأهلية' 
      },
      date: '2024',
      description: { 
        en: 'Awarded 1st place in the college-level El Abakera Competition, demonstrating superior problem-solving capabilities, quick thinking, and broad knowledge.', 
        ar: 'الفوز بالمركز الأول في مسابقة العباقرة على مستوى الكلية، تقديراً للتفوق في حل المشكلات، سرعة البديهة، والثقافة العامة الواسعة.' 
      },
    },
  ],

  certifications: certificationsData,

  texts: {
    hero: {
      greeting: { en: "Hello, I'm", ar: 'مرحباً، أنا' },
      name: { en: 'Mustafa Ekramy', ar: 'مصطفى إكرامي' },
      roles: {
        en: [
          'Computer & Communications Engineering Student',
          'AI & Machine Learning Learner',
          'Frontend & Web Developer',
        ],
        ar: [
          'طالب هندسة الحاسبات والاتصالات',
          'باحث ومتعلم الذكاء الاصطناعي وتعلم الآلة',
          'مطور ويب وواجهات أمامية',
        ],
      },
      description: {
        en: 'Computer and Communications Engineering student at Mansoura National University with a strong foundation in programming, web development, Machine Learning, Deep Learning, SQL, and Python. Experienced in building web applications using modern frontend technologies and Firebase, with hands-on practice in data analysis and machine learning workflows. Interested in Artificial Intelligence, Machine Learning Engineering, Generative AI, and LLMs, with a goal of developing production-ready AI solutions.',
        ar: 'طالب هندسة الحاسبات والاتصالات بجامعة المنصورة الأهلية، أمتلك أساساً قوياً في البرمجة وتطوير الويب وتعلم الآلة والتعلم العميق و SQL و Python. من ذوي الخبرة في بناء تطبيقات الويب باستخدام تقنيات الواجهات الأمامية الحديثة و Firebase، مع ممارسة عملية في تحليل البيانات ومسارات تعلم الآلة. مهتم بالذكاء الاصطناعي وهندسة تعلم الآلة والذكاء الاصطناعي التوليدي والنماذج اللغوية الكبيرة (LLMs)، بهدف تطوير حلول ذكاء اصطناعي جاهزة للإنتاج.',
      },
      quote: {
        en: 'Building intelligent solutions & robust web architectures',
        ar: 'بناء حلول ذكية وبنية برمجية فائقة التميز',
      },
    },
    about: {
      bio: {
        en: 'Computer and Communications Engineering student at Mansoura National University with a strong foundation in programming, web development, Machine Learning, Deep Learning, SQL, and Python. Experienced in building web applications using modern frontend technologies and Firebase, with hands-on practice in data analysis and machine learning workflows. Interested in Artificial Intelligence, Machine Learning Engineering, Generative AI, and LLMs, with a goal of developing production-ready AI solutions.',
        ar: 'طالب هندسة الحاسبات والاتصالات بجامعة المنصورة الأهلية، أمتلك أساساً قوياً في البرمجة وتطوير الويب وتعلم الآلة والتعلم العميق و SQL و Python. من ذوي الخبرة في بناء تطبيقات الويب باستخدام تقنيات الواجهات الأمامية الحديثة و Firebase، مع ممارسة عملية في تحليل البيانات ومسارات تعلم الآلة. مهتم بالذكاء الاصطناعي وهندسة تعلم الآلة والذكاء الاصطناعي التوليدي والنماذج اللغوية الكبيرة (LLMs)، بهدف تطوير حلول ذكاء اصطناعي جاهزة للإنتاج.',
      },
      name: { en: 'Mustafa Ekramy Mohamed Abdel-Latif', ar: 'مصطفى إكرامي محمد عبد اللطيف' },
      university: { en: 'Mansoura National University', ar: 'جامعة المنصورة الأهلية' },
      faculty: { en: 'Faculty of Engineering', ar: 'كلية الهندسة' },
      location: { en: 'Damietta, Egypt', ar: 'دمياط، مصر' },
      department: { en: 'Computer and Communications Engineering', ar: 'هندسة الحاسبات والاتصالات' },
      learning: { en: 'AI, Machine Learning & LLMs', ar: 'الذكاء الاصطناعي وتعلم الآلة والنماذج اللغوية' },
      status: { en: 'Engineering Student & AI Explorer 🚀', ar: 'طالب هندسة وباحث في الذكاء الاصطناعي 🚀' },
    },
  },

  sections: [
    { id: 'hero', visible: true, order: 0 },
    { id: 'about', visible: true, order: 1 },
    { id: 'cv', visible: true, order: 2 },
    { id: 'skills', visible: true, order: 3 },
    { id: 'projects', visible: true, order: 4 },
    { id: 'achievements', visible: true, order: 5 },
    { id: 'contact', visible: true, order: 6 },
  ],
};

export default defaultData;
