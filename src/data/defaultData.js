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
    email: 'mustafa.ekramy@email.com',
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
    { value: 4, label: { en: 'Core Projects', ar: 'مشاريع رئيسية' } },
    { value: 12, label: { en: 'Certifications', ar: 'شهادات معتمدة' } },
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

  projects: [
    {
      id: '1',
      title: { 
        en: 'Personal Portfolio Website', 
        ar: 'موقع معرض الأعمال الشخصي' 
      },
      description: { 
        en: 'Developed a responsive personal portfolio using React and modern frontend technologies. Implemented dark mode, animations, PWA functionality, SEO optimization, and bilingual content. Integrated Firebase for storing portfolio data and managing uploaded images. Added CV access and portfolio sections for projects, certificates, and professional information.', 
        ar: 'تطوير موقع معرض أعمال شخصي متجاوب باستخدام React وأحدث تقنيات الواجهات الأمامية. تم تطبيق الوضع الداكن، الرسوم المتحركة، PWA، تحسين محركات البحث SEO، والتعدد اللغوي. تكامل مع Firebase لتخزين البيانات وإدارة الصور، مع إتاحة السيرة الذاتية وأقسام المشاريع والشهادات.' 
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
        ar: 'تطبيق متجر الهدايا الإلكتروني' 
      },
      description: { 
        en: 'Built a full frontend e-commerce application using React. Integrated Firebase for authentication, database management, and image storage. Implemented product management, shopping cart functionality, image uploading, dark mode, and multilingual support. Deployed the application using Vercel.', 
        ar: 'بناء متجر إلكتروني متكامل للواجهات الأمامية باستخدام React. تكامل كامل مع Firebase للمصادقة وقواعد البيانات وتخزين الصور، مع إدارة المنتجات وسلة التسوق ودعم الوضع الداكن والتعدد اللغوي مع النشر عبر Vercel.' 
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
        ar: 'منصة Monsters Development Hub' 
      },
      description: { 
        en: 'Developed a bilingual web platform using HTML, CSS, and JavaScript. Created an administrative interface and structured the project for future content management. Deployed the project online using Vercel.', 
        ar: 'تطوير منصة ويب تفاعلية ثنائية اللغة باستخدام HTML و CSS و JavaScript مع تصميم واجهة إدارية وهيكلة متقدمة لإدارة المحتوى والنشر على Vercel.' 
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
        ar: 'سيارة روبوتية بالبلوتوث عبر Arduino' 
      },
      description: { 
        en: 'Developed a Bluetooth-controlled car using Arduino Uno and HC-05. Implemented wireless communication between the controller and the vehicle. Applied embedded programming concepts to control movement and motor operations.', 
        ar: 'تطوير سيارة يتم التحكم فيها لاسلكياً بالبلوتوث باستخدام Arduino Uno ووحدة HC-05. برمجة الاتصال اللاسلكي وتطبيق مفاهيم الأنظمة المدمجة للتحكم الدقيق في المحركات والاتجاهات.' 
      },
      category: 'Embedded / IoT',
      technologies: ['C++', 'Arduino Uno', 'HC-05 Bluetooth', 'Motor Drivers', 'Embedded Systems'],
      github: 'https://github.com/MostafaEkramy',
      liveDemo: '#',
      linkedin: '',
      image: '',
      featured: true,
    },
  ],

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

  certifications: [
    {
      id: '1',
      type: 'certification',
      title: { en: 'Fundamentals of Digital Marketing', ar: 'أساسيات التسويق الرقمي' },
      organization: { en: 'Google', ar: 'Google' },
      date: 'July 2022',
      description: { en: 'Accredited certificate covering key concepts of digital marketing, analytics, SEO, and online business strategy.', ar: 'شهادة معتمدة في أساسيات التسويق الرقمي والتحليلات و SEO واستراتيجيات الأعمال الرقمية.' },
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
      date: 'August 2026',
      description: { en: '36-hour intensive hands-on training in robotics engineering, microcontrollers, sensor integration, and automation.', ar: 'تدريب عملي مكثف لمدة 36 ساعة في هندسة الروبوتات، المتحكمات الدقيقة، تكامل الحساسات، والأتمتة.' },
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
      date: '2024',
      description: { en: 'Comprehensive training in modern React.js, component architecture, hooks, state management, and SPA development.', ar: 'تدريب شامل في تطوير الواجهات بـ React.js، بنية المكونات، الـ Hooks، وإدارة الحالة.' },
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
      date: '2024',
      description: { en: 'Core Python concepts, OOP, data structures, algorithms, and foundations for data science & machine learning.', ar: 'أساسيات لغة بايثون، البرمجة كائنية التوجه OOP، هياكل البيانات، وأساسيات علوم البيانات والذكاء الاصطناعي.' },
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
      date: '2023',
      description: { en: 'Mastery in C++, memory management, OOP principles, algorithms, and computational problem solving.', ar: 'إتقان لغة C++، إدارة الذاكرة، مبادئ OOP، الخوارزميات، وحل المشكلات البرمجية.' },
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
      date: '2023',
      description: { en: 'Fundamentals of network security, threat mitigation, encryption protocols, and cyber safety practices.', ar: 'أساسيات أمن الشبكات، مواجهة التهديدات، بروتوكولات التشفير، وممارسات الأمان السيبراني.' },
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
      date: '2023',
      description: { en: 'Certified training in emergency response, CPR techniques, and essential first aid procedures.', ar: 'شهادة تدريب معتمدة في الاستجابة للطوارئ وتقنيات CPR وإجراءات الإسعافات الأولية الأساسية.' },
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
      date: '2023',
      description: { en: 'Executive leadership skills, strategic decision making, public speaking, and team empowerment.', ar: 'مهارات القيادة التنفيذية، اتخاذ القرارات الاستراتيجية، الخطابة العامة، وتمكين فرق العمل.' },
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
      date: '2024',
      description: { en: 'Project lifecycle, agile methodologies, risk assessment, milestone planning, and resource management.', ar: 'دورة حياة المشروع، منهجيات Agile، تقييم المخاطر، وتخطيط الموارد والجداول الزمنية.' },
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
      date: '2023',
      description: { en: '30-hour intensive program in digital branding, content strategy, campaign optimization, and audience engagement.', ar: 'برنامج مكثف لمدة 30 ساعة في بناء الهوية الرقمية، استراتيجيات المحتوى، وتحسين الحملات الإعلانية.' },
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
      date: '2024',
      description: { en: 'Specialized satellite training covering space science fundamentals, telemetry, sensor payload design, and data transmission.', ar: 'تدريب متخصص في علوم الفضاء والأقمار الصناعية المصغرة، نقل البيانات عن بُعد، وتصميم الحمولات الحساسة.' },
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
      date: '2024',
      description: { en: 'Technical English proficiency focused on computing terms, network architectures, documentation, and technical reporting.', ar: 'إتقان المصطلحات الإنجليزية التقنية المتخصصة في الحوسبة وأمن الشبكات والتوثيق التقني.' },
      credentialId: '',
      verifyUrl: '',
      linkedinUrl: '',
      image: '',
      orientation: 'landscape',
    },
  ],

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
