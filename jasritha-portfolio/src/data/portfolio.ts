/**
 * Every fact on this site comes from Jasritha's résumé (Jasritha_akuri__resume_.pdf), with her original portfolio filling gaps the résumé is silent on.
 * Edit here and the whole site follows. Don't add anything that portfolio doesn't support.
 * If a fact is missing, leave the field out — the UI hides empty sections instead of inventing content.
 */

export const profile = {
  name: 'Jasritha Akuri',
  first: 'Jasritha',
  email: 'jasrithaa151@gmail.com',
  resume: '/assets/Jasritha_Akuri_Resume.pdf',
  /** Set to true once hero-walk.webm / hero-walk.mov / hero-walk-start.webp / hero-walk-end.webp are in public/assets. */
  heroVideo: false,
  timezone: 'Asia/Kolkata',
  links: {
    linkedin: 'https://www.linkedin.com/in/jasritha-akuri-dg1519/',
    github: 'https://github.com/Jasritha-Akuri',
    leetcode: 'https://leetcode.com/u/jash_1519/',
  },
  githubHandle: '@Jasritha-Akuri',
  leetcodeHandle: 'jash_1519',
  /** Rotating hero designations — each one is backed by the original portfolio. */
  roles: ['Data engineering for AI', 'Full-stack developer', 'AI tools builder', 'Smart India Hackathon finalist'],
  availability: 'Open to internships',
  school: 'KL University',
};

export const stats = [
  { value: 8.9, decimals: 1, suffix: '', label: 'CGPA, B.Tech CSE' },
  { value: 2, decimals: 0, suffix: '', label: 'Internships' },
  { value: 5, decimals: 0, suffix: '', label: 'Projects, all with live demos' },
  { value: 40, decimals: 0, suffix: '/40', label: 'Refund Agent test scenarios passed' },
];

export type SkillCategory = { id: string; index: string; title: string; blurb: string; skills: string[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Languages',
    blurb: 'Python and SQL for data work, C and C++ for the fundamentals, JavaScript for the web.',
    skills: ['Python', 'SQL', 'C', 'C++', 'JavaScript'],
  },
  {
    id: 'ai',
    index: '02',
    title: 'AI & Machine Learning',
    blurb: 'Neural networks, object detection and AI agents with tool calling — built and shipped as working apps.',
    skills: ['Machine Learning', 'Neural Networks', 'Computer Vision', 'Object Detection (YOLOv5)', 'AI Agents and Tool Calling', 'LLM APIs (Ollama)', 'Forecasting', 'Feature Engineering', 'Model Evaluation', 'NLP'],
  },
  {
    id: 'web',
    index: '03',
    title: 'Web & Apps',
    blurb: 'Streamlit apps and React interfaces, deployed publicly.',
    skills: ['React', 'Vite', 'Streamlit', 'HTML', 'CSS', 'Responsive Web Design', 'Web App Deployment', 'REST APIs', 'Gemini API'],
  },
  {
    id: 'databases',
    index: '04',
    title: 'Databases',
    blurb: 'Relational and document stores.',
    skills: ['MySQL', 'SQLite', 'MongoDB', 'PL/SQL'],
  },
  {
    id: 'tools',
    index: '05',
    title: 'Tools & Cloud',
    blurb: 'Version control, data libraries and cloud tooling for day-to-day work.',
    skills: ['Git', 'GitHub', 'NumPy', 'Pandas', 'PyTorch', 'VS Code', 'MySQL Workbench', 'MATLAB', 'Power BI', 'AWS'],
  },
  {
    id: 'core',
    index: '06',
    title: 'Core concepts',
    blurb: 'The fundamentals underneath every project.',
    skills: ['Data Structures', 'Algorithms', 'Object-Oriented Programming', 'Debugging', 'Software Testing'],
  },
];

export type Metric = { value: string; label: string };
export type Shot = { src: string; caption: string };
export type Project = {
  id: string;
  index: string;
  title: string;
  year?: string;
  kind: string;
  summary: string;
  stack: string[];
  /** What the project does — taken from the original portfolio's description. */
  highlights: string[];
  features: string[];
  metrics?: Metric[];
  github?: string;
  live?: string;
  liveLabel?: string;
  note?: string;
  /** Real photo shown instead of the generated illustration on the card and case study. */
  cover?: string;
  gallery?: Shot[];
  motif: 'sahaj' | 'branch' | 'vision' | 'agent' | 'review' | 'craft' | 'santa';
};

export const projects: Project[] = [
  {
    id: 'smart-branch-assistant',
    index: '01',
    title: 'Smart Branch Assistant',
    kind: 'Bank queue forecasting · Streamlit dashboard',
    summary:
      'A forecasting dashboard for bank branches: a neural network built from scratch in NumPy predicts customer footfall by desk and hour, with staffing recommendations and a queue simulation.',
    stack: ['Python', 'NumPy', 'Pandas', 'Streamlit', 'Ollama'],
    highlights: [
      'Built a neural network from scratch in NumPy that forecasts customer footfall by desk and hour; on 31 unseen days its average error was 5.2%, against 15.1% for a flat guess (synthetic data).',
      'Added staffing recommendations and a queue simulation that shows waiting time before and after changes.',
      'Built “Mani”, an AI agent served through an OpenAI-compatible REST API on a local Ollama model.',
    ],
    features: ['From-scratch neural network', 'Staffing recommendations', 'Queue simulation', '“Mani” AI agent'],
    metrics: [
      { value: '5.2%', label: 'Average error on 31 unseen days (synthetic data)' },
      { value: '15.1%', label: 'Error of a flat guess, for comparison' },
    ],
    live: 'https://smart-branch-assistant-5krltiwia3jcadc7afnkuc.streamlit.app/',
    liveLabel: 'Open live demo',
    github: 'https://github.com/Jasritha-Akuri/smart-branch-assistant',
    note: 'Streamlit apps sleep when idle, so the first open can take about 30 seconds.',
    motif: 'branch',
  },
  {
    id: 'sahaj',
    index: '02',
    title: 'SAHAJ: natural dye extraction system',
    kind: 'Hardware · Smart India Hackathon finalist',
    summary:
      'A hardware prototype that extracts natural dyes from petals, leaves, roots and bark — an eco-friendly alternative to synthetic dyes in textile production.',
    stack: ['Hardware prototype', 'Raspberry Pi', 'Touchscreen UI', 'Pumps', 'Extraction vessel'],
    highlights: [
      'Built a hardware prototype that extracts natural dyes from petals, leaves, roots and bark.',
      'Designed a multilingual touchscreen interface for choosing colour and shade, integrated with pumps and an extraction vessel.',
      'Reached the national finals of the Smart India Hackathon (hardware track).',
    ],
    features: ['Smart India Hackathon finalist', 'Multilingual touchscreen', 'Pumps and extraction vessel', 'Natural shades'],
    metrics: [
      { value: 'Finalist', label: 'Smart India Hackathon, hardware track' },
      { value: '8', label: 'Build photos in the gallery below' },
    ],
    live: 'https://sahaj-showcase-2.preview.emergentagent.com/',
    liveLabel: 'Open live demo',
    cover: '/assets/sahaj/sahaj-prototype.jpg',
    gallery: [
      { src: '/assets/sahaj/sahaj-prototype.jpg', caption: 'The finished SAHAJ prototype' },
      { src: '/assets/sahaj/sahaj-hardware.jpg', caption: 'Extraction vessel, pump, controller and power supply' },
      { src: '/assets/sahaj/sahaj-touchscreen.jpg', caption: 'Touchscreen: pick a colour and shade' },
      { src: '/assets/sahaj/sahaj-extraction.jpg', caption: 'Dye being extracted from flower petals' },
      { src: '/assets/sahaj/sahaj-leaves.jpg', caption: 'Leaf material in the extraction tray' },
      { src: '/assets/sahaj/sahaj-samples.jpg', caption: 'Swatches in natural shades' },
      { src: '/assets/sahaj/sahaj-at-hackathon.jpg', caption: 'SAHAJ at the Smart India Hackathon' },
      { src: '/assets/sahaj/sahaj-on-display.jpg', caption: 'On display next to the project poster' },
    ],
    motif: 'sahaj',
  },
  {
    id: 'helmet-detector',
    index: '03',
    title: 'Helmet Detector',
    kind: 'Computer vision · Safety web app',
    summary: 'An object detection app that classifies riders as “With Helmet” or “Without Helmet”, using a YOLOv5 model, deployed publicly on Streamlit Cloud.',
    stack: ['Python', 'YOLOv5', 'PyTorch', 'Streamlit'],
    highlights: [
      'Built an object detection app that classifies riders as “With Helmet” or “Without Helmet”.',
      'Trained a YOLOv5 model on a 629-image labelled dataset.',
      'Deployed it publicly on Streamlit Cloud.',
    ],
    features: ['Helmet / no-helmet classification', 'YOLOv5 model', 'Public deployment'],
    metrics: [
      { value: '629', label: 'Labelled training images' },
      { value: 'Live', label: 'Deployed on Streamlit Cloud' },
    ],
    live: 'https://helmet-detector-mhnyzb4uqujqfmh8wzpy8a.streamlit.app/',
    liveLabel: 'Open live demo',
    github: 'https://github.com/Jasritha-Akuri/helmet-detector',
    note: 'Streamlit apps sleep when idle, so the first open can take about 30 seconds.',
    motif: 'vision',
  },
  {
    id: 'refund-agent',
    index: '04',
    title: 'Refund Agent',
    kind: 'AI agent · Refund processing',
    summary:
      'An AI agent using Gemini tool calling that looks up orders, checks a written refund policy, auto-refunds up to Rs. 5,000 and sends larger cases to a human approval queue.',
    stack: ['Python', 'Gemini API', 'SQLite', 'Streamlit'],
    highlights: [
      'Looks up orders, checks a written refund policy, auto-refunds up to Rs. 5,000, and sends larger cases to a human approval queue.',
      'Enforced the rules in code and kept an audit log.',
      'Passed 40 of 40 test scenarios, including manipulation attempts, with 0 unsafe refunds.',
    ],
    features: ['Gemini tool calling', 'Human approval queue', 'Audit log', 'Rules enforced in code'],
    metrics: [
      { value: '40/40', label: 'Test scenarios passed, incl. manipulation attempts' },
      { value: '0', label: 'Unsafe refunds' },
      { value: 'Rs. 5,000', label: 'Auto-refund limit; larger cases go to a human' },
    ],
    live: 'https://refund-agent-2baevnwchhsjctapbetjhh.streamlit.app/',
    liveLabel: 'Open live demo',
    github: 'https://github.com/Jasritha-Akuri/refund-agent',
    note: 'Streamlit apps sleep when idle, so the first open can take about 30 seconds.',
    motif: 'agent',
  },
  {
    id: 'santa',
    index: '05',
    title: 'S.A.N.T.A AI Assistant',
    kind: 'AI assistant · Desktop and web',
    summary:
      'A Windows desktop assistant and public web chatbot powered by S.A.N.T.A Core, a retrieval AI that answers from its own knowledge base with no outside AI service or API key.',
    stack: ['TypeScript', 'Bun', 'JavaScript', 'PowerShell', 'Docker', 'Render'],
    highlights: [
      'Built S.A.N.T.A Core, a TF-IDF retrieval engine over about 36,000 facts, drawn from my own corpus and an open general-knowledge dataset (MIT licence).',
      'Added desktop control in the local app: opening apps and sites, typing, key presses, clicks and screenshots, with voice input and spoken replies.',
      'Deployed a chat-only public version with Docker on Render, with desktop routes blocked and requests rate limited.',
    ],
    features: ['No API key needed', 'Desktop control', 'Voice input and replies', 'Public web chat'],
    metrics: [
      { value: '36,000+', label: 'Facts in the knowledge base' },
      { value: '30/min', label: 'Question limit per visitor on the web version' },
    ],
    live: 'https://s-a-n-t-a.onrender.com/',
    liveLabel: 'Open live demo',
    note: 'The web version is chat only, and free hosting can sleep when idle, so the first answer may be slow.',
    motif: 'santa',
  },
];

export type TimelineItem = { period?: string; title: string; org: string; place?: string; kind: string; points: string[] };

export const timeline: TimelineItem[] = [
  {
    period: 'May 2026 — Jun 2026',
    title: 'Artificial Intelligence and Machine Learning Intern',
    org: 'INNOVATE by HEXAIND',
    place: 'Online',
    kind: 'Work',
    points: [
      'Machine learning: applied Python to data preprocessing, feature engineering, classification, clustering and model evaluation.',
      'Computer vision: completed hands-on modules in NLP, computer vision, time series forecasting and reinforcement learning.',
      'Project: built and submitted “Pedestrian Detection using HOGs in Python.”',
    ],
  },
  {
    period: '4 weeks',
    title: 'Tech Team Intern',
    org: 'Axibator',
    place: 'Online',
    kind: 'Work',
    points: [
      'Frontend development: built and improved responsive web interfaces using React, JavaScript, HTML, CSS and Vite.',
      'Debugging and quality: fixed bugs, integrated components and improved application usability.',
      'Collaboration: used Git and GitHub for branching, pull requests and code integration in a team workflow.',
    ],
  },
  {
    period: 'Jul 2024 — May 2028 (expected)',
    title: 'B.Tech, Computer Science and Engineering',
    org: 'KL University',
    place: 'AP, India',
    kind: 'Education',
    points: ['CGPA 8.9.'],
  },
  {
    period: 'Aug 2022 — Apr 2024',
    title: 'Intermediate',
    org: 'Unacademy',
    place: 'AP, India',
    kind: 'Education',
    points: ['81%.'],
  },
  {
    period: '2014 — 2022',
    title: 'ICSE',
    org: 'St. Francis English Medium High School',
    kind: 'Education',
    points: ['Grade A.'],
  },
];

export type Recognition = { title: string; org: string; detail: string; kind: string; link?: string };

export const recognitions: Recognition[] = [
  {
    title: 'Smart India Hackathon finalist',
    org: 'SAHAJ',
    kind: 'Hackathon',
    detail: 'Reached the finals with SAHAJ, a natural dye extraction system (hardware).',
    link: 'https://sahaj-showcase-2.preview.emergentagent.com/',
  },
  {
    title: 'Drafting and Logistics Lead',
    org: 'KL CIIE',
    kind: 'Leadership',
    detail: 'Handled technical communication, outreach and logistics for innovation-focused events.',
  },
];

export type Certification = { issuer: string; name: string; link: string };

/** The original portfolio lists no certifications, so the section stays hidden until you add some here. */
export const certifications: Certification[] = [];

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

/** Which projects use a given skill — used by the Expertise section. */
export function projectsUsing(skill: string): string[] {
  const s = skill.toLowerCase();
  return projects.filter((p) => p.stack.some((t) => t.toLowerCase() === s)).map((p) => p.title);
}
