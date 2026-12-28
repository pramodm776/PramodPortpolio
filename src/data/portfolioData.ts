export interface SkillNode {
  name: string;
  icon: string;
  ring: 1 | 2;
  angle: number;
}

export interface SkillSystem {
  id: string;
  num: string;
  label: string;
  title: string;
  meta: string;
  color: string;
  coreIcon: string;
  count: number;
  isLearning?: boolean;
  skills: SkillNode[];
}

export interface ProjectItem {
  id: string;
  num: string;
  fileName: string;
  category: 'rag' | 'agentic' | 'ml' | 'wip';
  kicker: string;
  showcaseKicker: string;
  badgeText?: string;
  badgeTone?: 'purple' | 'magenta' | 'cyan';
  mediaBadge: string;
  mediaFooterLeft: string;
  mediaFooterRight: string;
  title: string;
  showcaseTitle: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  compactFeatures: string[];
  tech: string[];
  image?: string;
  imageAlt?: string;
  accent: 'purple' | 'magenta' | 'cyan';
  pipelineTitle?: string;
  pipelineSteps?: string[];
  liveDemoHref?: string;
  githubHref?: string;
}

export interface EduLevel {
  level: string;
  shortLabel: string;
  title: string;
  subLabel: string;
  era: string;
  badge: string;
  desc: string;
  stars?: number;
  isActive?: boolean;
  isLocked?: boolean;
  orbClass: string;
  icon: string;
  accentText: string;
  borderClass: string;
}

export interface JourneyStage {
  id: number;
  stageLabel: string;
  shortStatus: string;
  status: string;
  statusTone: 'success' | 'cyan' | 'purple';
  title: string;
  shortTitle: string;
  summary: string;
  desc: string;
  project?: string;
  projectBadge?: string;
  tech: string[];
  icon: string;
  orbClass: string;
  textColor?: string;
  borderClass: string;
  offset?: boolean;
  isDefaultActive?: boolean;
}

export interface CertificationItem {
  num: string;
  issuer: string;
  title: string;
  category: string;
  tone: 'cyan' | 'magenta' | 'purple';
}

export interface ExperienceMilestone {
  num: string;
  logFile: string;
  badge: string;
  date: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
  tone: 'purple' | 'magenta' | 'cyan';
}

export const PROFILE = {
  brand: 'PRAMOD.M',
  fullName: 'Pramod Madabhavi',
  email: 'pramodmadabhavi1418@gmail.com',
  githubUrl: 'https://github.com/pramodm776',
  githubHandle: 'github.com/pramodm776',
  linkedinUrl: 'https://linkedin.com/in/pramodmadabhavi',
  institution: 'DY Patil Institute of Technology, Pune',
  shortInstitution: 'DYPIT, Pune',
  degree: 'B.E. Computer Science and Engineering',
  cohort: '2024–2028',
  cgpa: '8.7/10',
  dsaSolved: '150+',
  amazonRank: 'Top 3,000',
  resumeUrl:
    'https://drive.google.com/file/d/1F6FIJFi27v28UkMmN-yourImSzTpmD2H/view?usp=sharing',
  resumePreviewUrl:
    'https://drive.google.com/file/d/1F6FIJFi27v28UkMmN-yourImSzTpmD2H/preview',
  resumeDownloadUrl:
    'https://drive.google.com/uc?export=download&id=1F6FIJFi27v28UkMmN-yourImSzTpmD2H',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;

export const SKILL_SYSTEMS: Record<string, SkillSystem> = {
  programming: {
    id: 'programming',
    num: '01',
    label: '01 · Programming',
    title: 'Programming',
    meta: '6 Orbiting Nodes · Core Stack',
    color: '#FF3D8B',
    coreIcon: 'terminal',
    count: 6,
    skills: [
      { name: 'Python', icon: 'code', ring: 1, angle: 0.2 },
      { name: 'Java', icon: 'coffee', ring: 1, angle: 2.3 },
      { name: 'C', icon: 'memory', ring: 1, angle: 4.4 },
      { name: 'C++', icon: 'developer_board', ring: 2, angle: 1.0 },
      { name: 'JavaScript', icon: 'javascript', ring: 2, angle: 3.1 },
      { name: 'SQL', icon: 'table_view', ring: 2, angle: 5.2 },
    ],
  },
  ml: {
    id: 'ml',
    num: '02',
    label: '02 · Machine Learning',
    title: 'Machine Learning',
    meta: '5 Orbiting Nodes · Core Stack',
    color: '#B84DFF',
    coreIcon: 'neurology',
    count: 5,
    skills: [
      { name: 'Scikit-learn', icon: 'scatter_plot', ring: 1, angle: 0.5 },
      { name: 'Pandas', icon: 'grid_on', ring: 1, angle: 2.6 },
      { name: 'NumPy', icon: 'calculate', ring: 1, angle: 4.7 },
      { name: 'Machine Learning', icon: 'model_training', ring: 2, angle: 1.5 },
      { name: 'NLP Fundamentals', icon: 'translate', ring: 2, angle: 4.6 },
    ],
  },
  llms: {
    id: 'llms',
    num: '03',
    label: '03 · LLMs & Retrieval',
    title: 'LLMs & Retrieval',
    meta: '7 Orbiting Nodes · Core Stack',
    color: '#D4FF00',
    coreIcon: 'psychology',
    count: 7,
    skills: [
      { name: 'RAG', icon: 'manage_search', ring: 1, angle: 0.1 },
      { name: 'Embeddings', icon: 'hub', ring: 1, angle: 2.2 },
      { name: 'Vector Search', icon: 'travel_explore', ring: 1, angle: 4.3 },
      { name: 'FAISS', icon: 'bolt', ring: 2, angle: 0.8 },
      { name: 'Sentence Transformers', icon: 'auto_awesome', ring: 2, angle: 2.4 },
      { name: 'Gemini API', icon: 'flare', ring: 2, angle: 4.0 },
      { name: 'Prompt Engineering', icon: 'edit_note', ring: 2, angle: 5.6 },
    ],
  },
  backend: {
    id: 'backend',
    num: '04',
    label: '04 · Backend & Cloud',
    title: 'Backend & Deployment',
    meta: '7 Orbiting Nodes · Core Stack',
    color: '#FF3D8B',
    coreIcon: 'dns',
    count: 7,
    skills: [
      { name: 'FastAPI', icon: 'speed', ring: 1, angle: 0.3 },
      { name: 'Flask', icon: 'science', ring: 1, angle: 2.4 },
      { name: 'REST APIs', icon: 'api', ring: 1, angle: 4.5 },
      { name: 'Docker', icon: 'deployed_code', ring: 2, angle: 0.9 },
      { name: 'AWS', icon: 'cloud', ring: 2, angle: 2.5 },
      { name: 'Git', icon: 'commit', ring: 2, angle: 4.1 },
      { name: 'GitHub', icon: 'code_blocks', ring: 2, angle: 5.7 },
    ],
  },
  databases: {
    id: 'databases',
    num: '05',
    label: '05 · Databases',
    title: 'Databases',
    meta: '3 Orbiting Nodes · Core Stack',
    color: '#B84DFF',
    coreIcon: 'database',
    count: 3,
    skills: [
      { name: 'PostgreSQL', icon: 'storage', ring: 1, angle: 0.4 },
      { name: 'MongoDB', icon: 'eco', ring: 1, angle: 2.5 },
      { name: 'SQLite', icon: 'sd_storage', ring: 2, angle: 4.6 },
    ],
  },
  web: {
    id: 'web',
    num: '06',
    label: '06 · Web Development',
    title: 'Web Development',
    meta: '6 Orbiting Nodes · Core Stack',
    color: '#FF3D8B',
    coreIcon: 'web',
    count: 6,
    skills: [
      { name: 'HTML', icon: 'html', ring: 1, angle: 0.2 },
      { name: 'CSS', icon: 'css', ring: 1, angle: 2.3 },
      { name: 'React.js', icon: 'blur_circular', ring: 1, angle: 4.4 },
      { name: 'Next.js', icon: 'layers', ring: 2, angle: 1.0 },
      { name: 'Node.js', icon: 'hexagon', ring: 2, angle: 3.1 },
      { name: 'Express.js', icon: 'route', ring: 2, angle: 5.2 },
    ],
  },
  learning: {
    id: 'learning',
    num: '07',
    label: '07 · Currently Learning',
    title: 'Currently Learning',
    meta: '5 Orbiting Nodes · Active Exploration — Not Production Expertise',
    color: '#D4FF00',
    coreIcon: 'explore',
    count: 5,
    isLearning: true,
    skills: [
      { name: 'LangChain', icon: 'link', ring: 1, angle: 0.4 },
      { name: 'Agentic AI', icon: 'smart_toy', ring: 1, angle: 2.5 },
      { name: 'AI Agents', icon: 'support_agent', ring: 1, angle: 4.6 },
      { name: 'Tool Calling', icon: 'build', ring: 2, angle: 1.6 },
      { name: 'Multi-step AI Workflows', icon: 'account_tree', ring: 2, angle: 4.7 },
    ],
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'earningsiq',
    num: '01',
    fileName: 'earningsiq_rag.py',
    category: 'rag',
    kicker: 'PROJECT 01 // RAG | LLMs | AI Application',
    showcaseKicker: 'PROJECT 01 // RAG | LLMs | AI Application',
    badgeText: '96.67% Hit Rate@5 · 0.86 MRR@5',
    badgeTone: 'purple',
    mediaBadge: 'BUILD 01 // RAG 3D',
    mediaFooterLeft: 'FAISS Vector Index · Page-Grounded',
    mediaFooterRight: 'Gemini API',
    title: 'EarningsIQ — AI-Powered Earnings Call Analyzer',
    showcaseTitle: 'EarningsIQ — AI-Powered Earnings Call Analyzer',
    shortDescription:
      'An end-to-end Retrieval-Augmented Generation application that allows users to ask questions about financial earnings call PDFs and receive context-grounded answers with company, quarter, and page-level citations.',
    fullDescription:
      'An end-to-end Retrieval-Augmented Generation application that allows users to ask questions about financial earnings call PDFs and receive context-grounded answers with company, quarter, and page-level citations.',
    compactFeatures: [
      'PDF ingestion & preprocessing',
      'Page-aware text chunking',
      'Sentence Transformers embeddings',
      'FAISS vector search',
      'Company & quarter filtering',
      'Gemini API & source-grounded answers',
      'SHA-256 duplicate detection',
      'Exponential-backoff API retries',
    ],
    features: [
      'PDF ingestion and preprocessing',
      'Page-aware text chunking',
      'Sentence Transformers embeddings',
      'FAISS vector search',
      'Company and quarter filtering',
      'Gemini API integration',
      'Source-grounded answers',
      'SHA-256 duplicate detection',
      'Exponential-backoff API retries',
    ],
    tech: ['Python', 'FastAPI', 'FAISS', 'Sentence Transformers', 'Gemini API', 'AWS'],
    image: '/src/assets/images/earningsiq_preview_1798477749494.jpg',
    imageAlt: 'EarningsIQ RAG financial analyzer interface preview',
    accent: 'purple',
    pipelineTitle: 'Retrieval Pipeline Architecture',
    pipelineSteps: [
      'PDF Ingestion',
      'Page-Aware Chunking',
      'FAISS Vector Search',
      'Gemini Grounded Citations',
    ],
    liveDemoHref: 'http://13.233.120.218/',
    githubHref: 'https://github.com/pramodm776/Earning_call_RAG',
  },
  {
    id: 'skillpath',
    num: '02',
    fileName: 'skillpath_agent.py',
    category: 'agentic',
    kicker: 'PROJECT 02 // Agentic AI | LLM Applications',
    showcaseKicker: 'PROJECT 02 // Agentic AI | LLM Applications | Career Technology',
    badgeText: 'Runner-Up — Kurukshetra Hackathon',
    badgeTone: 'magenta',
    mediaBadge: 'BUILD 02 // AGENTIC 3D',
    mediaFooterLeft: 'GitHub Evidence Graph',
    mediaFooterRight: 'LLM Agent',
    title: 'SkillPath AI — Evidence-Based Skill Gap Analyzer',
    showcaseTitle: 'SkillPath AI — Evidence-Based Skill Gap Analyzer',
    shortDescription:
      'A platform that compares job descriptions with evidence from GitHub repositories to identify missing technical skills and recommend personalized learning priorities.',
    fullDescription:
      'A platform that compares job descriptions with evidence from GitHub repositories to identify missing technical skills and recommend personalized learning priorities.',
    compactFeatures: [
      'JD skill extraction',
      'GitHub REST API integration',
      'Repo & commit analysis',
      'Evidence-based gap detection',
      'SQLite assessment tracking',
      'Reassessment after commits',
    ],
    features: [
      'Job description skill extraction',
      'GitHub REST API integration',
      'Repository and commit analysis',
      'Evidence-based skill gap identification',
      'SQLite assessment tracking',
      'Reassessment after new commits',
    ],
    tech: ['Python', 'FastAPI', 'SQLite', 'LLM APIs', 'GitHub REST API'],
    image: '/src/assets/images/skillpath_preview_1798477749806.jpg',
    imageAlt: 'SkillPath AI GitHub repository skill gap graph preview',
    accent: 'magenta',
    pipelineTitle: 'Evidence Verification Flow',
    pipelineSteps: [
      'JD Skill Extraction',
      'GitHub REST API',
      'Commit Analysis',
      'SQLite Reassessment',
    ],
    githubHref: 'https://github.com/pramodm776/Skill_Path',
  },
  {
    id: 'forestfire',
    num: '03',
    fileName: 'forest_fire_ml.py',
    category: 'ml',
    kicker: 'PROJECT 03 // Machine Learning | Predictive Analytics',
    showcaseKicker: 'PROJECT 03 // Machine Learning | Predictive Analytics',
    badgeText: 'Ridge Regression · 9 Features',
    badgeTone: 'cyan',
    mediaBadge: 'BUILD 03 // ML 3D',
    mediaFooterLeft: 'Environmental Telemetry',
    mediaFooterRight: 'Flask Web App',
    title: 'Forest Fire Risk Predictor',
    showcaseTitle: 'Forest Fire Risk Predictor',
    shortDescription:
      'A machine learning web application that predicts forest fire risk using environmental parameters and a trained Ridge Regression model.',
    fullDescription:
      'A machine learning web application that predicts forest fire risk using environmental parameters and a trained Ridge Regression model.',
    compactFeatures: [
      'Exploratory data analysis',
      'Feature engineering',
      'Ridge Regression model',
      'StandardScaler preprocessing',
      'Nine environmental inputs',
      'Flask prediction interface',
    ],
    features: [
      'Exploratory data analysis',
      'Feature engineering',
      'Ridge Regression',
      'StandardScaler preprocessing',
      'Nine environmental input parameters',
      'Flask-based prediction interface',
    ],
    tech: ['Python', 'Flask', 'Scikit-learn', 'Pandas'],
    image: '/src/assets/images/forestfire_preview_1798477750880.jpg',
    imageAlt: 'Forest Fire Risk Predictor topographic telemetry visualization',
    accent: 'cyan',
    pipelineTitle: 'Predictive Modeling Pipeline',
    pipelineSteps: [
      '9 Env. Features',
      'StandardScaler',
      'Ridge Regression',
      'Flask Risk Score',
    ],
    liveDemoHref: 'https://tetsforestfire-2.onrender.com/',
    githubHref: 'https://github.com/pramodm776/Tetsforestfire',
  },
  {
    id: 'gourmet',
    num: '04',
    fileName: 'gourmet_blueprint.py',
    category: 'wip',
    kicker: 'PROJECT 04 // Currently in Development',
    showcaseKicker: 'PROJECT 04 // Currently in Development',
    badgeText: 'Currently in Development',
    badgeTone: 'cyan',
    mediaBadge: 'BLUEPRINT // WIP',
    mediaFooterLeft: '',
    mediaFooterRight: '',
    title: 'Gourmet — AI-Powered Food & Dining Platform',
    showcaseTitle: 'Gourmet — AI-Powered Food & Dining Platform',
    shortDescription:
      'Developing Gourmet, a modern food and dining platform focused on delivering an intuitive digital experience. Currently working on the application architecture, core functionality, and implementation.',
    fullDescription:
      'Developing Gourmet, a modern food and dining platform focused on delivering an intuitive digital experience. Currently working on the application architecture, core functionality, and implementation.',
    compactFeatures: [],
    features: [],
    tech: ['Application Architecture', 'Core Functionality', 'AI-Powered Dining'],
    accent: 'cyan',
  },
];

export const EXPERIENCE_MILESTONES: ExperienceMilestone[] = [
  {
    num: '01',
    logFile: 'milestone_01 // hackathon.log',
    badge: 'National Runner-Up',
    date: 'OCTOBER 2026',
    title: 'Runner-Up — Kurukshetra National-Level Hackathon',
    description:
      'Project: SkillPath AI. Worked with a team to develop backend components using Python, FastAPI, LLM APIs, GitHub REST API, and SQLite during a 24-hour hackathon.',
    tags: ['24-Hour Build', 'Python & FastAPI', 'LLM APIs', 'GitHub REST API'],
    icon: 'emoji_events',
    tone: 'purple',
  },
  {
    num: '02',
    logFile: 'milestone_02 // ml_challenge.log',
    badge: 'Top 3,000 Nationwide',
    date: '2026',
    title: 'Amazon ML Challenge 2026',
    description: 'Ranked among the Top 3,000 participants nationwide.',
    tags: ['National ML Competition', 'Predictive Modeling'],
    icon: 'leaderboard',
    tone: 'magenta',
  },
  {
    num: '03',
    logFile: 'milestone_03 // community.log',
    badge: 'Active Member',
    date: 'FEBRUARY 2026 – PRESENT',
    title: 'Member — ACES Technical Club, DY Patil Institute of Technology',
    description:
      'Contributed to hackathon organization, coordination, planning, and technical initiatives.',
    tags: ['Hackathon Ops', 'Technical Initiatives', 'Team Coordination'],
    icon: 'groups',
    tone: 'cyan',
  },
];

export const EDU_LEVELS: EduLevel[] = [
  {
    level: '1',
    shortLabel: 'LVL 01',
    title: 'SSC · 81.20%',
    subLabel: 'Cleared',
    era: 'STAGE 01 // 2022',
    badge: 'Completed · 3/3 Stars',
    desc: 'Cleared with 81.20% — built strong foundations in mathematics and logic.',
    stars: 3,
    orbClass: 'candy-orb-cyan',
    icon: 'school',
    accentText: 'text-cyan',
    borderClass: 'border-cyan/40',
  },
  {
    level: '2',
    shortLabel: 'LVL 02',
    title: 'HSC · 70.67%',
    subLabel: 'Cleared',
    era: 'STAGE 02 // 2024',
    badge: 'Completed · 3/3 Stars',
    desc: 'Cleared with 70.67% — focused on physics, chemistry, and mathematics.',
    stars: 3,
    orbClass: 'candy-orb-magenta',
    icon: 'menu_book',
    accentText: 'text-electric-blue',
    borderClass: 'border-electric-blue/40',
  },
  {
    level: '3',
    shortLabel: 'LVL 03',
    title: 'B.E. CSE · Year 3',
    subLabel: 'CGPA 8.7/10',
    era: 'STAGE 03 // 2024 – 2028',
    badge: 'Third Year · Active',
    desc: 'Bachelor of Engineering (B.E.) — Computer Science and Engineering (CGPA 8.7/10)',
    isActive: true,
    orbClass: 'candy-orb-purple candy-float',
    icon: 'memory',
    accentText: 'text-on-accent-purple-container',
    borderClass: 'border-accent-purple/60',
  },
  {
    level: '4',
    shortLabel: 'LVL 04',
    title: '2028 Horizon',
    subLabel: 'AI Engineer',
    era: 'STAGE 04 // 2028 HORIZON',
    badge: 'Upcoming Milestone',
    desc: 'Targeting production-scale AI systems, RAG architectures, and agentic workflows.',
    isLocked: true,
    orbClass: 'candy-orb-locked',
    icon: 'flag',
    accentText: 'text-on-surface-variant',
    borderClass: 'border-outline',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    num: '01',
    issuer: 'Unacademy',
    title: 'Complete AI & Machine Learning Course',
    category: '01 // ML & AI',
    tone: 'cyan',
  },
  {
    num: '02',
    issuer: 'Microsoft',
    title: 'Generative AI Course',
    category: '02 // GEN AI',
    tone: 'magenta',
  },
  {
    num: '03',
    issuer: 'Anthropic',
    title: 'Claude 101',
    category: '03 // LLMs',
    tone: 'purple',
  },
  {
    num: '04',
    issuer: 'NPTEL',
    title: 'Programming in Java',
    category: '04 // CORE CS',
    tone: 'cyan',
  },
  {
    num: '05',
    issuer: 'Apna College',
    title: 'DSA & Software Development',
    category: '05 // ALGORITHMS',
    tone: 'magenta',
  },
  {
    num: '06',
    issuer: 'BE10X',
    title: 'AI Tools & Data Analysis Training',
    category: '06 // DATA & AI',
    tone: 'purple',
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 1,
    stageLabel: 'STAGE 01',
    shortStatus: 'Stage 01 · Experienced',
    status: 'EXISTING EXPERIENCE',
    statusTone: 'success',
    title: 'Programming Foundations',
    shortTitle: 'Programming Foundations',
    summary: 'C, C++, Java, Python, OOP',
    desc: 'Building core algorithmic thinking, memory awareness, and object-oriented software design from my first lines of code.',
    tech: ['C', 'C++', 'Java', 'Python', 'OOP', 'Programming Fundamentals', 'Problem Solving'],
    icon: 'terminal',
    orbClass: 'journey-orb-green text-success',
    borderClass: 'border-success/40',
  },
  {
    id: 2,
    stageLabel: 'STAGE 02',
    shortStatus: 'Stage 02 · Experienced',
    status: 'EXISTING EXPERIENCE',
    statusTone: 'success',
    title: 'Data Structures & Algorithms',
    shortTitle: 'Data Structures & Algorithms',
    summary: 'Trees, Graphs, LeetCode',
    desc: 'Mastering time-space complexity, linear & hierarchical structures, graph traversal, and structured problem solving.',
    tech: [
      'Arrays',
      'Strings',
      'Linked Lists',
      'Stack',
      'Queue',
      'Trees',
      'Graphs',
      'Searching',
      'Sorting',
      'LeetCode',
    ],
    icon: 'account_tree',
    orbClass: 'journey-orb-blue',
    textColor: '#38BDF8',
    borderClass: 'border-outline',
    offset: true,
  },
  {
    id: 3,
    stageLabel: 'STAGE 03',
    shortStatus: 'Stage 03 · Experienced',
    status: 'EXISTING EXPERIENCE',
    statusTone: 'success',
    title: 'Web Development',
    shortTitle: 'Web Development',
    summary: 'React, Next.js, Node, REST',
    desc: 'Shipping full-stack responsive interfaces, modern React/Next.js component architectures, and RESTful web services.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'Next.js', 'REST APIs'],
    icon: 'web',
    orbClass: 'journey-orb-cyan text-cyan',
    borderClass: 'border-cyan/40',
  },
  {
    id: 4,
    stageLabel: 'STAGE 04',
    shortStatus: 'Stage 04 · Experienced',
    status: 'EXISTING EXPERIENCE',
    statusTone: 'success',
    title: 'Backend & Database Engineering',
    shortTitle: 'Backend & Databases',
    summary: 'FastAPI, PostgreSQL, Docker, AWS',
    desc: 'Designing high-performance Python backends, relational and NoSQL schemas, containerized deployments, and cloud workflows.',
    tech: [
      'Python Backend',
      'FastAPI',
      'Flask',
      'SQL',
      'PostgreSQL',
      'MongoDB',
      'SQLite',
      'Git',
      'GitHub',
      'Docker',
      'AWS',
    ],
    icon: 'dns',
    orbClass: 'journey-orb-purple text-on-accent-purple-container',
    borderClass: 'border-accent-purple/40',
    offset: true,
  },
  {
    id: 5,
    stageLabel: 'STAGE 05',
    shortStatus: 'Stage 05 · Experienced',
    status: 'EXISTING EXPERIENCE',
    statusTone: 'success',
    title: 'Data Science & Machine Learning',
    shortTitle: 'Data Science & ML',
    summary: 'Pandas, EDA, Scikit-learn',
    desc: 'Turning raw datasets into predictive models through exploratory data analysis, feature engineering, and classical ML.',
    project: 'Project: Forest Fire Risk Predictor (Machine Learning)',
    projectBadge: 'Forest Fire Risk Predictor',
    tech: [
      'NumPy',
      'Pandas',
      'Data Analysis',
      'EDA',
      'Feature Engineering',
      'Regression',
      'Classification',
      'Scikit-learn',
    ],
    icon: 'analytics',
    orbClass: 'journey-orb-green text-success',
    borderClass: 'border-success/40',
  },
  {
    id: 6,
    stageLabel: 'STAGE 06',
    shortStatus: 'Stage 06 · Experienced',
    status: 'EXISTING EXPERIENCE',
    statusTone: 'success',
    title: 'Deep Learning & NLP Fundamentals',
    shortTitle: 'Deep Learning & NLP',
    summary: 'Neural Nets, Tokenization, NLP',
    desc: 'Understanding neural network fundamentals and linguistic preprocessing pipelines for unstructured text data.',
    tech: [
      'Neural Network Fundamentals',
      'NLP',
      'Text Preprocessing',
      'Tokenization',
      'Bag of Words',
      'Stemming',
      'Lemmatization',
    ],
    icon: 'neurology',
    orbClass: 'journey-orb-blue',
    textColor: '#60A5FA',
    borderClass: 'border-outline',
  },
  {
    id: 7,
    stageLabel: 'STAGE 07',
    shortStatus: 'Stage 07 · Experienced',
    status: 'EXISTING EXPERIENCE',
    statusTone: 'success',
    title: 'Generative AI & Large Language Models',
    shortTitle: 'Generative AI & LLMs',
    summary: 'Gemini API, Embeddings, Search',
    desc: 'Engineering semantic retrieval, vector similarity, and structured LLM-powered user experiences with real APIs.',
    project: 'Project: SkillPath AI (LLM Applications & GitHub API Integration)',
    projectBadge: 'SkillPath AI',
    tech: [
      'LLM Fundamentals',
      'Prompt Engineering',
      'Gemini API',
      'Embeddings',
      'Semantic Search',
      'Vector Search',
    ],
    icon: 'auto_awesome',
    orbClass: 'journey-orb-magenta text-electric-blue',
    borderClass: 'border-electric-blue/40',
    offset: true,
  },
  {
    id: 8,
    stageLabel: 'STAGE 08',
    shortStatus: 'Stage 08 · Experienced',
    status: 'EXISTING EXPERIENCE',
    statusTone: 'success',
    title: 'Retrieval-Augmented Generation (RAG)',
    shortTitle: 'RAG Systems',
    summary: 'FAISS, Hybrid Search, RRF',
    desc: 'Architecting hybrid vector + lexical retrieval with Reciprocal Rank Fusion, FAISS indexing, and grounded citations.',
    project: 'Featured Project: EarningsIQ — My RAG-Based Earnings Call Analyzer',
    projectBadge: 'EarningsIQ',
    tech: [
      'Document Ingestion',
      'Text Chunking',
      'Embeddings',
      'FAISS',
      'Retrieval Strategies',
      'Hybrid Search',
      'RRF',
      'Context-Grounded Generation',
      'RAG Evaluation',
    ],
    icon: 'saved_search',
    orbClass: 'journey-orb-green text-success',
    borderClass: 'border-success/40',
  },
  {
    id: 9,
    stageLabel: 'STAGE 09',
    shortStatus: 'Stage 09 · Current Learning',
    status: 'CURRENT LEARNING',
    statusTone: 'cyan',
    title: 'LangChain & Agentic AI',
    shortTitle: 'LangChain & Agentic AI',
    summary: 'Agents, Tool Calling, HITL',
    desc: 'Building autonomous tool-calling agents with structured state management, agent middleware, human-in-the-loop checkpoints, and multi-agent workflows.',
    project: 'Project: Gourmet — AI-Powered Food & Dining Platform (Currently in Development)',
    projectBadge: 'Gourmet · In Dev',
    tech: [
      'LangChain',
      'AI Agents',
      'Tool Calling',
      'Agent Middleware',
      'Agent State Management',
      'Human-in-the-Loop',
      'Multi-Agent Workflows',
    ],
    icon: 'smart_toy',
    orbClass: 'journey-orb-cyan text-cyan',
    borderClass: 'border-cyan/70',
    offset: true,
    isDefaultActive: true,
  },
  {
    id: 10,
    stageLabel: 'STAGE 10',
    shortStatus: 'Stage 10 · Future Learning',
    status: 'FUTURE LEARNING',
    statusTone: 'purple',
    title: 'Advanced AI Engineering',
    shortTitle: 'Advanced AI Engineering',
    summary: 'LangGraph, Evals, Tracing',
    desc: 'Scaling multi-agent orchestration with deterministic evaluation, observability, tracing, and production-grade AI reliability.',
    tech: [
      'LangGraph',
      'Agent Orchestration',
      'AI Evaluation',
      'Observability',
      'Tracing',
      'Production AI Systems',
      'Scalable AI Applications',
    ],
    icon: 'hub',
    orbClass: 'journey-orb-purple text-on-accent-purple-container',
    borderClass: 'border-accent-purple/50',
  },
];

export const JOURNEY_MILESTONES = [
  {
    kicker: 'Stage 05 Milestone',
    title: 'Forest Fire Risk Predictor',
    sub: 'Machine Learning',
    tone: 'success' as const,
  },
  {
    kicker: 'Stage 07 Milestone',
    title: 'SkillPath AI',
    sub: 'LLM Applications & GitHub API Integration',
    tone: 'magenta' as const,
  },
  {
    kicker: 'Stage 08 Featured',
    title: 'EarningsIQ',
    sub: 'My RAG-Based Earnings Call Analyzer',
    tone: 'success' as const,
  },
  {
    kicker: 'Stage 09 Active Build',
    title: 'Gourmet',
    sub: 'Currently in Development',
    tone: 'cyan' as const,
  },
];
