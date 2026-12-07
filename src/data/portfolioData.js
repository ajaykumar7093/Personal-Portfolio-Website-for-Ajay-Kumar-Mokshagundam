export const PERSONAL_INFO = {
  fullName: 'Ajay Kumar Mokshagundam',
  shortName: 'Ajay Kumar',
  logo: 'AK',
  roleSummary: 'Java Developer | Software Engineer | B.Tech CSE Student',
  heroHeadline: "Hi, I'm Ajay Kumar",
  heroTagline: 'Java Developer | Building Scalable & Efficient Applications',
  heroDescription:
    "I'm a Computer Science Engineering student passionate about Java development, backend engineering, and problem-solving. I enjoy building practical applications and continuously improving my technical skills.",
  typingRoles: ['Java Developer', 'Backend Developer', 'Software Engineer'],
  college: 'Mohan Babu University, Tirupati',
  degree: 'B.Tech in Computer Science and Engineering',
  graduationYear: '2027',
  cgpa: '9.0/10',
  location: 'Tirupati, Andhra Pradesh, India',
  githubUrl: 'https://github.com/ajaykumar7093',
  githubHandle: 'ajaykumar7093',
  email: {
    address: 'ajaykumar.placeholder@example.com',
    isPlaceholder: true,
    note: 'Replace with your professional email address in src/data/portfolioData.js.',
  },
  linkedin: {
    url: '',
    displayLabel: 'LinkedIn (Placeholder)',
    isPlaceholder: true,
    note: 'Add your LinkedIn profile URL in src/data/portfolioData.js.',
  },
};

export const RESUME_CONFIG = {
  isPlaceholder: true,
  url: `${import.meta.env.BASE_URL}Ajay_Kumar_Resume_Placeholder.txt`,
  fileName: 'Ajay_Kumar_Resume_Placeholder.txt',
  instructions:
    'Place your PDF resume in the public/ directory (for example: public/Ajay_Kumar_Mokshagundam_Resume.pdf) and update RESUME_CONFIG in src/data/portfolioData.js using `${import.meta.env.BASE_URL}Ajay_Kumar_Mokshagundam_Resume.pdf` with isPlaceholder: false.',
};

export const CONTACT_CONFIG = {
  // Configure either VITE_CONTACT_ENDPOINT (e.g. Formspree) or VITE_WEB3FORMS_KEY in .env
  endpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_STATS = [
  {
    id: 'cgpa',
    value: '9.0 / 10',
    label: 'CGPA',
    sublabel: 'Mohan Babu University',
  },
  {
    id: 'grad',
    value: '2027',
    label: 'B.Tech CSE',
    sublabel: 'Computer Science & Engineering',
  },
  {
    id: 'projects',
    value: 'Multiple',
    label: 'Development Projects',
    sublabel: 'Full-stack & database-driven apps',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    filterGroup: 'Backend',
    items: [
      { name: 'Core Java', iconKey: 'java' },
      { name: 'Advanced Java', iconKey: 'java' },
      { name: 'JavaScript', iconKey: 'javascript' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    filterGroup: 'Backend',
    items: [
      { name: 'JDBC', iconKey: 'jdbc' },
      { name: 'Servlets', iconKey: 'servlets' },
      { name: 'Hibernate', iconKey: 'hibernate' },
      { name: 'Spring Boot', iconKey: 'springboot' },
      { name: 'REST APIs', iconKey: 'rest' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    filterGroup: 'Frontend',
    items: [
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'React.js', iconKey: 'react' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    filterGroup: 'Databases',
    items: [
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'PostgreSQL', iconKey: 'postgresql' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    filterGroup: 'Tools & CS Core',
    items: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'Eclipse IDE', iconKey: 'eclipse' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Maven', iconKey: 'maven' },
      { name: 'Apache Tomcat', iconKey: 'tomcat' },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    filterGroup: 'Tools & CS Core',
    items: [
      { name: 'OOP', iconKey: 'oop' },
      { name: 'DSA', iconKey: 'dsa' },
      { name: 'DBMS', iconKey: 'dbms' },
      { name: 'SQL', iconKey: 'sql' },
      { name: 'Operating Systems', iconKey: 'os' },
      { name: 'Computer Networks', iconKey: 'network' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'smartpay',
    title: 'SmartPay – Digital Wallet',
    category: 'Java Backend & FinTech',
    description:
      'A digital wallet application designed to manage transactions and digital payments with secure user account management and database integration.',
    technologies: ['Java', 'MySQL', 'JDBC', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/ajaykumar7093/smartpay-digital-wallet',
    liveDemoUrl: '',
    illustrationType: 'smartpay',
  },
  {
    id: 'emergency-transport',
    title: 'Emergency Transportation Management Platform',
    category: 'Real-Time Web Platform',
    description:
      'A web-based emergency transportation platform designed to coordinate ambulance requests, transportation management, and real-time updates.',
    technologies: [
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'PostgreSQL',
      'WebSockets',
      'JavaScript',
      'Leaflet',
    ],
    githubUrl: '',
    liveDemoUrl: '',
    illustrationType: 'emergency',
  },
  {
    id: 'student-management',
    title: 'Student Management System',
    category: 'Java ORM & CRUD',
    description:
      'A Java-based application that manages student information with CRUD operations and persistent database storage.',
    technologies: ['Java', 'Hibernate', 'JDBC', 'MySQL'],
    githubUrl: '',
    liveDemoUrl: '',
    illustrationType: 'student',
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'Mohan Babu University, Tirupati',
    period: '2023–2027',
    score: 'CGPA: 9.0/10',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate – MPC',
    institution: 'Narayana Junior College, Vijayawada',
    period: '2021–2023',
    score: 'Percentage: 90%',
  },
  {
    id: 'ssc',
    degree: 'SSC',
    institution: 'Anush High School, Giddalur',
    period: '2021',
    score: 'Percentage: 100%',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'java-naresh-it',
    title: 'Java Certification – Naresh IT',
    issuer: 'Naresh IT',
    credentialUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    credentialUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'salesforce-dev',
    title: 'Salesforce Platform Developer Preparation',
    issuer: 'Salesforce',
    credentialUrl: '',
    isPlaceholder: true,
  },
  {
    id: '21-days-challenge',
    title: '21 Days Challenge Appreciation Certificate',
    issuer: '21 Days Challenge',
    credentialUrl: '',
    isPlaceholder: true,
  },
];
