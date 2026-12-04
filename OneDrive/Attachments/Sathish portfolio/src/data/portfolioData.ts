/**
 * Centralized Portfolio Content Configuration
 * -------------------------------------------
 * Update this single file whenever you:
 * - Add new certifications or upload certificate PDFs/images into `public/certificates/`
 * - Complete or publish new projects and attach GitHub repository URLs
 * - Learn new technical skills or progress to Japanese N4 / N3
 * - Replace your profile photograph (`public/profile.jpg`) or resume (`public/resume/Sathesh_V_Resume.pdf`)
 */

export interface NavItem {
  id: string;
  label: string;
}

export type SkillCategory = 'All' | 'Programming & Tools' | 'Security & Data' | 'Core Strengths';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  stage: string;
  progressVisual: number; // Used purely as an illustrative relative focus bar (labeled honestly as focus/stage, not a fabricated score)
  description: string;
  tags: string[];
}

export interface JapaneseMilestone {
  phase: string;
  title: string;
  jpLabel: string;
  status: 'Completed' | 'Passed' | 'In Progress' | 'Future Goal';
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  category: 'Language' | 'Technical & Security' | 'Career & Communication' | 'Events & Mentoring';
  statusBadge: string;
  details: string;
  verificationNote: string;
  /** Place a file in `public/certificates/` and set its path here (e.g. '/certificates/mirai-n5.pdf'). Leave null if not uploaded yet. */
  documentUrl: string | null;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: 'Concept & Design' | 'Project Concept' | 'Ongoing Research Interest' | 'Collaborative Student Project';
  domain: string;
  summary: string;
  features: string[];
  technologies: string[];
  /** Add the exact GitHub repository URL only when a public repo exists. Leave null if not yet published. */
  repoUrl: string | null;
  repoPlaceholderNote: string;
}

export interface AcademicPerformance {
  /** Short heading, e.g. "Current Semester GPA". */
  label: string;
  /** Numeric score as displayed, e.g. "8.625". */
  score: string;
  /** Scale maximum, e.g. "10". */
  scale: string;
  /** Which term the score belongs to. */
  periodLabel: string;
  /** Program line shown under the score. */
  program: string;
  /** Portfolio-facing sentence, e.g. "Current Semester SGPA: 8.625". */
  display: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  affiliation: string;
  period: string;
  currentStatus: string;
  academicPerformance?: AcademicPerformance;
  highlights: string[];
}

export interface ResearchInterestItem {
  id: string;
  title: string;
  cluster: 'Technology & Security' | 'Weather, Climate & Space' | 'Language & Culture';
  summary: string;
  connectionNote: string;
}

export interface LearningActivityItem {
  title: string;
  focusArea: string;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'japanese-journey', label: 'Japanese Journey' },
  { id: 'projects', label: 'Projects' },
  { id: 'research-interests', label: 'Research Interests' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const PERSONAL_INFO = {
  name: 'Sathesh V',
  uppercaseName: 'SATHESH V',
  roleTitle: 'Cybersecurity Engineering Student',
  tagline: 'Exploring Technology. Building Solutions. Connecting Ideas.',
  headline:
    'Cybersecurity Engineering Student | Java Programmer | Data Analytics Enthusiast | Japanese Language Learner | Weather & Climate Research Enthusiast',
  location: 'Chennai, Tamil Nadu, India',
  email: 'vsathesh76@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sathish-vellu2007',
  github: 'https://github.com/vsathesh76-hue',
  /** Place your photo at `public/profile.jpg` (or update this path). A monogram fallback renders cleanly if missing. */
  profileImagePath: '/profile.jpg',
  /** Place your updated PDF resume at `public/resume/Sathesh_V_Resume.pdf`. */
  resumePdfPath: '/resume/Sathesh_V_Resume.pdf',
  resumeFileName: 'Sathesh_V_Resume.pdf',
  /** Optional: add a Formspree / Web3Forms endpoint if you want direct POST delivery without opening an email client. */
  contactFormEndpoint: '',
};

export const ABOUT_CONTENT = {
  intro:
    'I am a second-year Cybersecurity Engineering student at R.M.K. College of Engineering and Technology (affiliated with Anna University), interested in technology, programming, cybersecurity, data analytics, artificial intelligence, the Japanese language, and weather and climate research.',
  paragraphs: [
    'I continuously develop my technical foundation through structured programming practice, academic coursework, independent concept projects, recognized certifications, and dedicated language learning.',
    'My long-term ambition is to explore how cybersecurity, artificial intelligence, data analytics, and environmental research can work together to address real-world challenges—making critical systems both resilient and informative.',
    'Beyond core computing, I hold a strong research curiosity in weather forecasting, climate science, meteorological data, radar technology, and technology-driven environmental solutions tailored to local communities.',
  ],
  quickFacts: [
    { label: 'Degree Program', value: 'B.E. Cyber Security (2nd Year)' },
    { label: 'Institution', value: 'RMKCET, Anna University' },
    { label: 'Location', value: 'Chennai, Tamil Nadu, India' },
    { label: 'Japanese Level', value: 'NAT-TEST 5Q (N5) Passed • Studying N4' },
  ],
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    institution: 'R.M.K. College of Engineering and Technology (RMKCET)',
    degree: 'Bachelor of Engineering (B.E.) in Cyber Security',
    affiliation: 'Affiliated to Anna University, Chennai',
    period: 'September 2025 – June 2029',
    currentStatus: 'Currently pursuing 2nd year',
    academicPerformance: {
      label: 'Current Semester GPA',
      score: '8.625',
      scale: '10',
      periodLabel: 'Current Semester',
      program: 'B.E. Cyber Security – RMKCET',
      display: 'Current Semester SGPA: 8.625',
    },
    highlights: [
      'Core undergraduate focus on cybersecurity fundamentals, programming, databases, and analytical problem solving.',
      'Combining academic engineering studies with self-directed software practice, public speaking, and Japanese language study.',
      'Current Semester SGPA: 8.625 / 10.00.',
    ],
  },
];

export const SKILLS_DATA: SkillItem[] = [
  {
    name: 'Java Programming',
    category: 'Programming & Tools',
    stage: 'Actively Practicing',
    progressVisual: 72,
    description: 'Building object-oriented logic, core data structures, and structured problem-solving exercises in Java.',
    tags: ['OOP', 'Core Java', 'Problem Solving'],
  },
  {
    name: 'Cybersecurity Fundamentals',
    category: 'Security & Data',
    stage: 'Core Academic Focus',
    progressVisual: 70,
    description: 'Studying security principles, online privacy, threat awareness, and digital safety concepts.',
    tags: ['Digital Security', 'Privacy', 'Security Mindset'],
  },
  {
    name: 'Data Analytics',
    category: 'Security & Data',
    stage: 'Actively Exploring',
    progressVisual: 65,
    description: 'Exploring patterns, structured datasets, and environmental/rainfall data interpretation.',
    tags: ['Data Patterns', 'Insights', 'Climate Data'],
  },
  {
    name: 'SQL and Database Fundamentals',
    category: 'Security & Data',
    stage: 'Actively Practicing',
    progressVisual: 68,
    description: 'Practicing relational schema concepts, structured queries, filtering, and data organization.',
    tags: ['Relational DB', 'SQL Queries', 'Data Modeling'],
  },
  {
    name: 'Python Learning',
    category: 'Programming & Tools',
    stage: 'Currently Learning',
    progressVisual: 52,
    description: 'Developing foundational Python syntax for scripting, data exploration, and AI concepts.',
    tags: ['Python Basics', 'Scripting', 'Data Exploration'],
  },
  {
    name: 'Git and GitHub',
    category: 'Programming & Tools',
    stage: 'Actively Practicing',
    progressVisual: 66,
    description: 'Using version control workflows, repositories, commits, and collaborative code management.',
    tags: ['Version Control', 'Repositories', 'Collaboration'],
  },
  {
    name: 'Artificial Intelligence Fundamentals',
    category: 'Security & Data',
    stage: 'Currently Learning',
    progressVisual: 55,
    description: 'Exploring how AI-assisted reasoning and information systems can support disaster and security tools.',
    tags: ['AI Concepts', 'Applied Ideas', 'Information Design'],
  },
  {
    name: 'Problem Solving',
    category: 'Core Strengths',
    stage: 'Continuous Practice',
    progressVisual: 74,
    description: 'Breaking down technical, algorithmic, and real-world challenges into clear, testable steps.',
    tags: ['Logic', 'Debugging', 'Structured Thinking'],
  },
  {
    name: 'Analytical Thinking',
    category: 'Core Strengths',
    stage: 'Core Strength',
    progressVisual: 75,
    description: 'Evaluating evidence across code, security awareness, and meteorological observations.',
    tags: ['Research', 'Pattern Analysis', 'Clarity'],
  },
];

export const JAPANESE_JOURNEY = {
  headingJp: '日本語の学習の歩み',
  mottoJp: '継続は力なり',
  mottoEn: 'Continuity is strength',
  summary:
    'Japanese language learning is an essential pillar of my personal and academic identity. Having passed the NAT-TEST 5Q (N5) level and completed the MIRAI Japanese N5 program, I am steadily building N4-level proficiency across vocabulary, grammar, kanji, reading, and listening.',
  practicePillars: [
    { label: 'Vocabulary (語彙)', detail: 'Daily N4-oriented word building and contextual usage' },
    { label: 'Grammar (文法)', detail: 'Transitioning from N5 foundations to N4 sentence structures' },
    { label: 'Kanji (漢字)', detail: 'Systematic recognition, readings, and compound vocabulary' },
    { label: 'Reading & Listening (読解・聴解)', detail: 'Comprehension exercises for natural Japanese fluency' },
  ],
  timeline: [
    {
      phase: 'Stage 01',
      title: 'N5 Learning',
      jpLabel: 'N5 基礎学習',
      status: 'Completed',
      summary: 'Built foundational fluency in hiragana, katakana, basic kanji, core grammar, and everyday expressions.',
      highlights: ['Kana & basic kanji mastery', 'MIRAI Japanese N5 Level curriculum'],
    },
    {
      phase: 'Stage 02',
      title: 'N5 Examination Passed',
      jpLabel: 'NAT-TEST 5Q 合格',
      status: 'Passed',
      summary: 'Passed the Japanese Language Proficiency NAT-TEST 5Q (N5) and earned the MIRAI Japanese N5 Level Certificate of Completion.',
      highlights: [
        'NAT-TEST 5Q (N5) – Passed',
        'MIRAI Japanese N5 Level – Certificate of Completion',
      ],
    },
    {
      phase: 'Stage 03',
      title: 'N4 Preparation',
      jpLabel: 'N4 対策・学習中',
      status: 'In Progress',
      summary: 'Currently progressing towards JLPT / NAT-TEST N4-level knowledge through structured daily study.',
      highlights: ['Expanding grammar patterns & kanji', 'Listening and reading comprehension practice'],
    },
    {
      phase: 'Stage 04',
      title: 'Future Advanced Japanese Learning',
      jpLabel: '今後の目標 (N3+)',
      status: 'Future Goal',
      summary: 'Long-term goal to reach intermediate-advanced Japanese for technical, research, and cross-cultural collaboration.',
      highlights: ['N3+ progression roadmap', 'Connecting technology & Japanese engineering culture'],
    },
  ] as JapaneseMilestone[],
};

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'nat-test-5q',
    title: 'Japanese Language NAT-TEST – 5Q (N5)',
    category: 'Language',
    statusBadge: 'Passed',
    details: 'Successfully passed the 5Q (N5-equivalent) Japanese Language NAT-TEST examination.',
    verificationNote: 'Certificate attached.',
    documentUrl: '/certificates/nat-test-n5.pdf',
  },
  {
    id: 'mirai-n5',
    title: 'MIRAI Japanese N5 Level – Certificate of Completion',
    category: 'Language',
    statusBadge: 'Certificate of Completion',
    details:
      'Completed structured beginner Japanese language training at RMKCET (CSBS), covering N5 vocabulary, grammar, and reading.',
    verificationNote: 'Certificate attached.',
    documentUrl: '/certificates/mirai-n5.pdf',
  },
  {
    id: 'public-speaking',
    title: 'PlanetSpark Certified Champion – Level 1 Public Speaking',
    category: 'Career & Communication',
    statusBadge: 'Level 1 Champion',
    details:
      'Completed Level 1 of the Public Speaking Session with Muthumeena V. PlanetSpark recognized this as a start toward confident public speaking.',
    verificationNote: 'Certificate attached.',
    documentUrl: '/certificates/planetspark-public-speaking-level-1.pdf',
  },
  {
    id: 'nptel-privacy-security',
    title: 'NPTEL – Privacy and Security in Online Social Media',
    category: 'Technical & Security',
    statusBadge: 'Completed',
    details:
      'Completed the 12-week NPTEL course (Jul–Oct 2026) on digital privacy, social-platform threats, and responsible online security. Roll No. NPTEL26CS141S1068004558.',
    verificationNote: 'Certificate attached.',
    documentUrl: '/certificates/nptel-privacy-security-osm.pdf',
  },
  {
    id: 'techx-nano-mentoring',
    title: 'TechX Madras 26 – Nano Mentoring Certificate',
    category: 'Events & Mentoring',
    statusBadge: 'Mentoring',
    details:
      'Nano Mentoring certificate from IEEE CS SYP TechX Madras 2026, presented to Sathesh V.',
    verificationNote: 'Certificate attached.',
    documentUrl: '/certificates/techx-madras-26-nano-mentoring.pdf',
  },
  {
    id: 'techx-participation',
    title: 'IEEE CS SYP TechX Madras 2026 – Certificate of Participation',
    category: 'Events & Mentoring',
    statusBadge: 'Participant',
    details:
      'Active participation in IEEE CS SYP TechX Madras 2026, organized by the IEEE Computer Society Student Branch Chapter of Sri Sai Ram Institute of Technology, Chennai, on 13–14 October 2026.',
    verificationNote: 'Certificate attached.',
    documentUrl: '/certificates/ieee-techx-madras-2026-participation.jpeg',
  },
  {
    id: 'magic-bus',
    title: 'Magic Bus Skill Impact Bond Program',
    category: 'Career & Communication',
    statusBadge: 'Program Certification',
    details: 'Completed skill development and readiness training under the Magic Bus Skill Impact Bond initiative.',
    verificationNote: 'Certificate file not added yet. Preview an image or PDF locally when it is ready.',
    documentUrl: null,
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'disastereye-ai',
    title: 'DisasterEye AI',
    subtitle: 'AI-Based Disaster Awareness & Chennai Rainfall Platform',
    status: 'Concept & Design',
    domain: 'AI • Weather Awareness • Public Communication',
    summary:
      'An AI-assisted disaster awareness and information platform concept focused on Chennai rainfall patterns and accessible disaster preparedness.',
    features: [
      'Weather and localized rainfall awareness focused on Chennai',
      'Actionable disaster preparedness and safety guidance',
      'Bilingual communication support in Tamil and English',
      'AI-assisted clear presentation of complex weather updates',
    ],
    technologies: ['AI Concepts', 'Weather Data Design', 'Bilingual UX (Tamil & English)', 'Web Interface'],
    repoUrl: null,
    repoPlaceholderNote: 'Concept stage — add GitHub repository URL once code is published.',
  },
  {
    id: 'cryptotrace-ai',
    title: 'CryptoTrace AI',
    subtitle: 'Cryptocurrency Analysis & Digital Security Awareness Concept',
    status: 'Project Concept',
    domain: 'Cybersecurity • Fraud Awareness • Analytics',
    summary:
      'A cybersecurity-oriented project concept exploring cryptocurrency-related transaction analysis and digital security awareness.',
    features: [
      'Conceptual framework for spotting suspicious digital asset patterns',
      'Focus on cybersecurity awareness and digital safety education',
      'Structured analytical workflow for investigative insights',
    ],
    technologies: ['Cybersecurity Concepts', 'Data Analytics', 'Java / Python Exploration'],
    repoUrl: null,
    repoPlaceholderNote: 'Concept exploration — add GitHub repository URL when ready.',
  },
  {
    id: 'weather-climate-research',
    title: 'Weather and Climate Research',
    subtitle: 'Chennai Rainfall, El Niño & Community Environmental Awareness',
    status: 'Ongoing Research Interest',
    domain: 'Meteorology • Climate Analytics • Environmental Impact',
    summary:
      'An ongoing independent research interest studying Chennai weather dynamics, rainfall variability, global climate drivers, and practical awareness for farmers and fishermen.',
    features: [
      'Chennai weather patterns and seasonal rainfall analysis',
      'Exploring El Niño and large-scale climate pattern influences',
      'Climate data analytics and weather forecasting concepts',
      'Translating meteorological awareness for farmers and fishermen',
    ],
    technologies: ['Climate Data Analytics', 'Meteorology Concepts', 'Radar & Forecasting Study'],
    repoUrl: null,
    repoPlaceholderNote: 'Research notes & data notebooks — link repository when published.',
  },
  {
    id: 'understand-me',
    title: 'Understand Me',
    subtitle: 'Collaborative Student Communication & Feedback Project',
    status: 'Collaborative Student Project',
    domain: 'Teamwork • Student Collaboration • Product Thinking',
    summary:
      'A collaborative student project centered around teamwork, structured communication, and iterative peer feedback.',
    features: [
      'Built through active student teamwork and shared problem solving',
      'Focus on clear communication workflows and user feedback loops',
      'Hands-on collaboration using modern developer practices',
    ],
    technologies: ['Team Collaboration', 'Communication Design', 'Git & GitHub'],
    repoUrl: null,
    repoPlaceholderNote: 'Student collaboration — add GitHub repository link if made public.',
  },
];

export const RESEARCH_INTERESTS: ResearchInterestItem[] = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    cluster: 'Technology & Security',
    summary: 'Protecting digital infrastructure, online privacy, and critical information systems against emerging threats.',
    connectionNote: 'Ensures environmental and public-safety data platforms remain trustworthy and tamper-resistant.',
  },
  {
    id: 'java-dev',
    title: 'Java Development',
    cluster: 'Technology & Security',
    summary: 'Building reliable, object-oriented software foundations and practicing algorithmic problem-solving.',
    connectionNote: 'Provides the disciplined software engineering backbone for scalable analytical tools.',
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    cluster: 'Technology & Security',
    summary: 'Studying how intelligent systems synthesize complex data into accessible, human-centered insights.',
    connectionNote: 'Powers bilingual (Tamil & English) weather and disaster awareness concepts like DisasterEye AI.',
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    cluster: 'Technology & Security',
    summary: 'Extracting meaningful signals from raw datasets using SQL, Python exploration, and structured thinking.',
    connectionNote: 'Bridges computing and meteorology by turning rainfall and climate records into clear trends.',
  },
  {
    id: 'weather-forecasting',
    title: 'Weather Forecasting',
    cluster: 'Weather, Climate & Space',
    summary: 'Understanding short- and medium-range prediction concepts, especially for coastal events around Chennai.',
    connectionNote: 'Directly informs community preparedness for heavy rainfall, farmers, and coastal fishermen.',
  },
  {
    id: 'meteorology',
    title: 'Meteorology',
    cluster: 'Weather, Climate & Space',
    summary: 'Studying atmospheric behavior, monsoon dynamics, and regional weather phenomena.',
    connectionNote: 'Pairs scientific domain literacy with modern data and software engineering.',
  },
  {
    id: 'climate-science',
    title: 'Climate Science',
    cluster: 'Weather, Climate & Space',
    summary: 'Exploring long-term climate variability including El Niño and shifting regional rainfall patterns.',
    connectionNote: 'Guides long-term data analytics aimed at climate resilience.',
  },
  {
    id: 'radar-systems',
    title: 'Radar Systems',
    cluster: 'Weather, Climate & Space',
    summary: 'Interest in Doppler and meteorological radar sensing for tracking precipitation and severe weather.',
    connectionNote: 'Connects sensor technology, signal data pipelines, and real-time public warnings.',
  },
  {
    id: 'space-science',
    title: 'Space Science',
    cluster: 'Weather, Climate & Space',
    summary: 'Curiosity about Earth observation, satellite meteorology, and space-enabled environmental monitoring.',
    connectionNote: 'Complements ground radar and climate analytics with orbital observation perspectives.',
  },
  {
    id: 'japanese-culture',
    title: 'Japanese Language & Culture',
    cluster: 'Language & Culture',
    summary: 'Pursuing JLPT/NAT-TEST fluency alongside appreciation for Japanese engineering discipline and disaster preparedness culture.',
    connectionNote: 'Connects global communication skills with a nation renowned for meteorology and disaster resilience.',
  },
];

export const EXPERIENCE_LEARNING_DATA: LearningActivityItem[] = [
  {
    title: 'Programming Practice',
    focusArea: 'Java & Python Foundations',
    description:
      'Consistent hands-on coding exercises to strengthen syntax fluency, clean structure, and foundational algorithmic thinking.',
  },
  {
    title: 'Java and SQL Problem-Solving',
    focusArea: 'Logic & Relational Queries',
    description:
      'Solving structured Java programming challenges alongside SQL queries to connect application logic with database fundamentals.',
  },
  {
    title: 'GitHub Development',
    focusArea: 'Version Control & Sharing',
    description:
      'Maintaining repositories, organizing project concepts, and practicing standard Git workflows as a student developer.',
  },
  {
    title: 'Japanese Language Learning',
    focusArea: 'NAT-TEST 5Q Passed → N4 Prep',
    description:
      'Dedicated study of vocabulary, grammar, kanji, reading, and listening following NAT-TEST 5Q (N5) success and MIRAI N5 completion.',
  },
  {
    title: 'Collaborative Project Experience',
    focusArea: 'Teamwork & Communication',
    description:
      'Working alongside peers on student initiatives like "Understand Me", practicing active listening, teamwork, and feedback iteration.',
  },
  {
    title: 'Technology & Research Exploration',
    focusArea: 'Security, AI & Climate Science',
    description:
      'Exploring how cybersecurity, AI, and data analytics intersect with Chennai weather patterns, radar systems, and climate awareness.',
  },
];
