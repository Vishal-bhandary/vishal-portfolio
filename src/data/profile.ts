import type { LucideIcon } from 'lucide-react';
import {
  Database, Workflow, ScanEye, BarChart3,
  Mic, PenLine, BookOpen, Library,
} from 'lucide-react';

/* ------------------------------------------------------------------ *
 * Everything on the site reads from this file. Edit facts here only.
 * Lines marked CONFIRM are inferred, so check them before deploying.
 *
 * House style: no em dashes anywhere in visible copy. Use a comma, a
 * colon, brackets, or a full stop instead.
 * ------------------------------------------------------------------ */

export const profile = {
  name: 'Vishal Aryav Bhandary',
  first: 'Vishal',
  role: 'Project Engineer',
  company: 'All Time Plastics',
  location: 'Wadala, Mumbai',
  email: 'vishalswasthi@gmail.com',
  phone: '+91 83107 90047',
  resume: '/Vishal Aryav Bhandary.pdf',
  links: {
    github: 'https://github.com/Vishal-bhandary',
    linkedin: 'https://www.linkedin.com/in/vishal-aryav-bhandary/',
    notion: '', // add your Notion URL and the writing links appear automatically
  },
};

/** The two-line thesis in the hero. Engineering voice, then writing voice. */
export const thesis = {
  built: 'I build systems that move data.',
  written: 'I write things that move people.',
  support:
    'Project Engineer at All Time Plastics, working across automation, data engineering and analysis. Engineering degree in AI and Machine Learning. Off the clock I write, and I host.',
};

export const stats: { value: string; label: string }[] = [
  { value: '8', label: 'Freelance projects delivered' },
  { value: '17', label: 'Public repositories' },
  { value: 'AI & ML', label: 'Engineering degree' },
];

/* ---------------------------------- work --------------------------- */

export type Capability = {
  icon: LucideIcon;
  title: string;
  body: string;
  tools: string[];
};

export const capabilities: Capability[] = [
  {
    icon: Database,
    title: 'Data engineering',
    body: 'ETL pipelines and layered warehouses (bronze, silver, gold) with star schemas and the data-quality checks that keep them honest.',
    tools: ['SQL Server', 'PostgreSQL', 'Python', 'SQLAlchemy', 'Pandas'],
  },
  {
    icon: Workflow,
    title: 'Automation & integration',
    body: 'Workflow logic and custom engines that remove the manual step. Most recently a custom IF/ELSE engine for monday.com boards.',
    tools: ['Python', 'REST APIs', 'Celery', 'monday.com', 'Django'],
  },
  {
    icon: ScanEye,
    title: 'Machine learning & vision',
    body: 'CNN classifiers pointed at real inspection problems: corrosion on metal parts, the health of a reef, hand gestures in motion.',
    tools: ['PyTorch', 'TensorFlow', 'OpenCV', 'scikit-learn'],
  },
  {
    icon: BarChart3,
    title: 'Analysis & reporting',
    body: 'SQL analysis and dashboards that answer the question that was actually asked: segmentation, trend, performance, part-to-whole.',
    tools: ['T-SQL', 'Power BI', 'Excel', 'Research'],
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'SQL / T-SQL', 'TypeScript', 'HTML & CSS'] },
  { group: 'Data & warehousing', items: ['SQL Server', 'PostgreSQL', 'MySQL', 'Spark', 'Hive', 'SQLAlchemy', 'ETL', 'Star schema'] },
  { group: 'ML & vision', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'OpenCV', 'CNN', 'Pandas', 'NumPy'] },
  { group: 'Analytics & BI', items: ['Power BI', 'Excel'] },
  { group: 'Web & backend', items: ['React', 'Node.js', 'Express', 'Sequelize', 'Django', 'REST APIs'] },
  { group: 'Build & ship', items: ['Git & GitHub', 'GitHub Actions', 'Celery', 'monday.com', 'Notion', 'Jira', 'Trello'] },
  { group: 'Ways of working', items: ['Research', 'Documentation', 'Requirement gathering', 'Agile & Waterfall', 'Stakeholder reporting'] },
];

export type Track = 'Data' | 'AI & Vision' | 'Automation' | 'Product';

export type Project = {
  title: string;
  track: Track;
  period: string;
  summary: string;
  highlights: string[];
  tech: string[];
  repo?: string;
  /** A deployed build anyone can open. Takes the card's click over `repo`. */
  live?: string;
  /** Set for client work that has no public repository. */
  privateWork?: boolean;
};

export const projects: Project[] = [
  {
    title: 'Mentor — AI exam prep product',
    track: 'Product',
    period: '2026',
    summary:
      'A working UPSC Civil Services prep product: ten screens, a daily plan sized to the hours you actually have, spaced revision, and Mains answers marked against a published rubric. The mentor retrieves from a written knowledge base rather than generating, so it cites its sources and refuses what it does not know.',
    highlights: [
      'Retrieval mentor over 20 written-up topics: eight intents, sources on every reply, and a refusal path instead of a confident guess',
      'SM-2 spaced repetition and a plan that shrinks rather than accumulating a backlog',
      'Typed analytics contract of 34 events, with the PostHog SDK kept out of the first-paint path',
      'Three gated test suites in CI — data consistency, mentor routing, scorer calibration — any of which fails the build',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'PostHog', 'GitHub Actions'],
    repo: 'https://github.com/Vishal-bhandary/ai-exam-mentor',
    live: 'https://vishal-bhandary.github.io/ai-exam-mentor/',
  },
  {
    title: 'Mentor analytics — funnel and experiment teardown',
    track: 'Data',
    period: '2026',
    summary:
      'Where learners fall out of that product and what happened when I tried to fix it. 168,347 simulated events through DuckDB and HogQL. The biggest leak was not onboarding — it was the first Mains answer, at a 26.7% drop.',
    highlights: [
      'Found the real leak: first-answer completion ranges from 38.7% to 71.9% on the same mechanic, a 33-point spread',
      'Ran the fix as an experiment and decided not to ship: +7.0pp observed against a 25.1pp minimum detectable effect',
      'Stopping condition written before the data came in, so the readout could not be rationalised after the fact',
      'Byte-identical regeneration from a fixed seed, asserted in CI — results can never come from a generator no longer in the repo',
    ],
    tech: ['Python', 'DuckDB', 'SQL', 'HogQL', 'PostHog'],
    repo: 'https://github.com/Vishal-bhandary/mentor-analytics',
    live: 'https://vishal-bhandary.github.io/mentor-analytics/',
  },
  {
    title: 'Can an LLM mark an exam answer?',
    track: 'AI & Vision',
    period: '2026',
    summary:
      'A measurement study behind that product\u2019s scoring engine. 40 constructed answers, 8 Mains questions, 4 engines. The finding: a language model with a naive prompt marks worse than 200 lines of string matching, and the gap is bought by the prompt rather than the model.',
    highlights: [
      'Naive prompt scores MAE 2.54 against the lexical baseline\u2019s 2.26 — worse, and more expensive',
      'It ranks keyword-stuffed answers above substantively good ones on 8 of 8 questions',
      'One prompt rule moves that band from +2.81 to \u22121.19 marks; MAE falls 77% with the model held constant',
      'Reference scores derived from each answer\u2019s construction spec rather than rated, which sidesteps the single-rater objection',
    ],
    tech: ['Python', 'Claude API', 'Pydantic', 'Statistics', 'QWK'],
    repo: 'https://github.com/Vishal-bhandary/llm-answer-eval',
    live: 'https://vishal-bhandary.github.io/llm-answer-eval/',
  },
  {
    title: 'SQL Data Warehouse',
    track: 'Data',
    period: '2025',
    summary:
      'End-to-end warehouse on a layered bronze, silver and gold architecture, with automated ETL and a star schema built for analytics that scale.',
    highlights: [
      'Three-layer medallion architecture, raw through reporting-ready',
      'Automated ETL between layers with dimensional modelling',
      'Star schema designed for BI tools to query directly',
    ],
    tech: ['T-SQL', 'SQL Server', 'ETL', 'Star schema'],
    repo: 'https://github.com/Vishal-bhandary/sql-data-warehouse-project',
  },
  {
    title: 'Freelance client work',
    track: 'Product',
    period: '2024 to present',
    summary:
      'Eight projects delivered independently: web builds, ongoing development support, and the documentation that has to come with them. Currently building a portfolio site for a dance choreographer.',
    highlights: [
      'Web development and long-run support for private clients',
      'System documentation and handover material written to be used',
      'Scoping, delivery and client communication handled solo',
    ],
    tech: ['React', 'Python', 'Django', 'PostgreSQL', 'Documentation'],
    privateWork: true,
  },
  {
    title: 'E-commerce analytics pipeline',
    track: 'Data',
    period: '2025',
    summary:
      'A full data-engineering pipeline for e-commerce: staging, transformation, quality checks, and a dashboard layer at the end of it.',
    highlights: [
      'Staging and transformation layers with explicit data-quality gates',
      'Star-schema model feeding the reporting layer',
      'Python and SQLAlchemy orchestration over MySQL',
    ],
    tech: ['Python', 'MySQL', 'SQLAlchemy', 'Pandas', 'Power BI'],
    repo: 'https://github.com/Vishal-bhandary/data-engineering-ecommerce-analytics',
  },
  {
    title: 'monday.com IF/ELSE engine',
    track: 'Automation',
    period: '2026',
    summary:
      'A custom conditional-logic engine for monday.com workflows, so branching rules live in one place instead of being rebuilt board by board.',
    highlights: [
      'Conditional branching that native automations could not express',
      'Reusable across boards rather than configured one at a time',
    ],
    tech: ['monday.com', 'REST APIs', 'Workflow logic'],
    repo: 'https://github.com/Vishal-bhandary/monday-if-else-engine',
  },
  {
    title: 'Corrosion detection model',
    track: 'AI & Vision',
    period: 'Internship at Iris, 2023',
    summary:
      'A deep-learning model that detects rust on industrial components from photographs, built during an internship and shipped behind a Streamlit interface.',
    highlights: [
      'CNN image classifier with augmentation and noise reduction',
      'Prepared and validated the training set, then tuned inference',
      'Streamlit front end so inspectors could use it without code',
    ],
    tech: ['PyTorch', 'TensorFlow', 'OpenCV', 'CNN', 'Streamlit'],
    repo: 'https://github.com/Vishal-bhandary/corrosion-detection-model',
  },
  {
    title: 'Coral health assessment',
    track: 'AI & Vision',
    period: 'Jun to Sep 2024',
    summary:
      'A VGG19 classifier that grades the health of coral from reef imagery, built for environmental monitoring rather than for the notebook.',
    highlights: [
      'Transfer learning on VGG19 for a small, imbalanced dataset',
      'Reported metrics and proposed improvements from the error analysis',
    ],
    tech: ['TensorFlow', 'VGG19', 'CNN', 'Jupyter'],
    repo: 'https://github.com/Vishal-bhandary/Automated-Coral-Health-Assessment-System-for-Reef',
  },
  {
    title: 'Jaidev inventory management system',
    track: 'Product',
    period: 'Oct 2024 to Mar 2025',
    summary:
      'A full-stack inventory system for a hydraulics business, owned from requirements through deployment: stock, transfers, users and roles.',
    highlights: [
      'React front end on Node and Express, Sequelize onto MySQL',
      'Stock tracking, product transfers, authentication and role-based access control',
      'Deployed to cPanel through GitHub Actions, with staging and production',
    ],
    tech: ['React', 'Node.js', 'Express', 'Sequelize', 'MySQL', 'GitHub Actions'],
    privateWork: true,
  },
  {
    title: 'RoboServe scheduling bot',
    track: 'AI & Vision',
    period: 'Aug to Dec 2024',
    summary:
      'A bot that handles scheduling and attendance through real-time facial recognition, delivered against a roadmap with stakeholder demos.',
    highlights: [
      'Real-time face detection driving attendance records',
      'Roadmap aligned to delivery deadlines and demo checkpoints',
    ],
    tech: ['Python', 'OpenCV', 'Face recognition'],
  },
  {
    title: 'Newsletter curator',
    track: 'Automation',
    period: '2025',
    summary:
      'A Django newsletter platform: subscription management, scheduled delivery, open analytics and a public archive.',
    highlights: [
      'Scheduled sending via Celery and django-crontab',
      'Web-scraped source material curated into each issue',
    ],
    tech: ['Django', 'Celery', 'PostgreSQL', 'SMTP', 'Pandas'],
    repo: 'https://github.com/Vishal-bhandary/newsletter_curator',
  },
];

export const tracks: Track[] = ['Data', 'AI & Vision', 'Automation', 'Product'];

/* -------------------------------- journey -------------------------- */

export type Milestone = {
  kind: 'work' | 'study';
  title: string;
  org: string;
  period: string;
  detail: string;
  meta?: string;
};

export const journey: Milestone[] = [
  {
    kind: 'work',
    title: 'Project Engineer',
    org: 'All Time Plastics Limited · Wadala, Mumbai',
    period: 'Feb 2026 to Present',
    detail:
      'Designing and improving digital systems and operational processes across departments, with monday.com Enterprise at the centre of it. Process mapping, workflow automation, data accuracy, and the reporting that hangs off all three.',
  },
  {
    kind: 'work',
    title: 'Documentation & Web Systems Support',
    org: 'Swizosoft · Freelance, remote',
    period: 'Jun 2025 to Jan 2026',
    detail:
      'Technical documentation for a software development and training company: user guides, API references, process workflows and training material. Plus the web development work that put the documentation in front of people.',
  },
  {
    kind: 'work',
    title: 'Software Design Intern',
    org: 'Jaidev Hydraulics',
    period: 'Oct 2024 to Mar 2025',
    detail:
      'Full-stack inventory management system: React front end, Node and Express behind it, Sequelize onto MySQL. Stock tracking, product transfers, authentication and role-based access, deployed to cPanel through GitHub Actions.',
  },
  {
    kind: 'study',
    title: 'BE, Artificial Intelligence & Machine Learning',
    org: 'Srinivas Institute of Technology, Mangalore · VTU',
    period: 'Dec 2021 to May 2025',
    detail:
      'Student Council President leading a 48-member team, and Chair of the IEEE Student Branch.',
    meta: 'Grade 8.33',
  },
  {
    kind: 'work',
    title: 'Machine Learning Intern',
    org: 'Iris · Mangalore',
    period: 'Oct 2023 to Dec 2023',
    detail:
      'Deep-learning model in TensorFlow and OpenCV to detect rust in industrial components. CNN image classification with augmentation and noise reduction, then inference optimisation.',
  },
  {
    kind: 'study',
    title: 'Pre-University, Computer Science',
    org: 'St. Aloysius College (Autonomous), Mangalore',
    period: '2020 to 2021',
    detail: 'Student Council member, and a Model United Nations delegate.',
    meta: '85%',
  },
];

/* ------------------------------ beyond code ------------------------ */

export type CreativeStrand = {
  icon: LucideIcon;
  title: string;
  body: string;
  /** Add real entries and the list renders. Leave empty for the quiet state. */
  items: string[];
};

export const creative: CreativeStrand[] = [
  {
    icon: Mic,
    title: 'Anchoring',
    body: 'I host events. It is the live version of the same skill as everything else here: know the material, read the room, land the point, keep the evening moving.',
    items: [], // add event names, e.g. 'Annual Day, Srinivas Institute of Technology'
  },
  {
    icon: PenLine,
    title: 'Poetry',
    body: 'Poems, mostly written for the sound of them. Precision matters as much here as it does in a schema. There is just less room to hide.',
    items: [], // add poem titles
  },
  {
    icon: BookOpen,
    title: 'Books & long-form',
    body: 'A finished book that is not published yet, alongside content writing. The engineering habit transfers: outline it, draft it badly, then cut.',
    items: [], // add titles or working titles
  },
  {
    icon: Library,
    title: 'Reading',
    body: 'A steady reading habit is where most of the writing comes from, and a fair amount of the thinking.',
    items: [], // add a few current or favourite books
  },
];

/** Featured piece of writing. Fill title + lines and the section renders it large. */
export const featuredWriting: { title: string; lines: string[]; note: string } = {
  title: '',
  lines: [],
  note: '',
};

/* ------------------------------ recognition ------------------------ */

export const awards: string[] = [
  'Student Council President, led a 48-member team at Srinivas Institute of Technology',
  'Chair, IEEE Student Branch',
  'Public speaker and event anchor',
  '1st place, Strategic IT Manager Competition, inter-college fest',
  '1st place, ASPIRE case-study competition, MBA intra-college event',
  'Delegate, Model United Nations, St Aloysius College',
];

// Only what LinkedIn or Vishal's own announcements evidence. LinkedIn lists 25
// in total; these are the ones worth a recruiter's attention.
export const certifications: string[] = [
  'McKinsey.org Forward Program, McKinsey & Company (Dec 2025)',
  'Negotiation Foundations, LinkedIn (Sep 2025)',
  'Career Essentials in Project Management, Microsoft and LinkedIn (Aug 2025)',
  'Project Management Foundations: Risk, and Managing Project Stakeholders, LinkedIn (Aug 2025)',
  'Microsoft 365: Managing Projects, Collaborating, Optimizing Your Work, LinkedIn (Aug 2025)',
  'Getting Started with Databricks for Data Engineering, Databricks (Jul 2025)',
  'Power BI Job Simulation, PwC Switzerland via Forage (2024)',
  'Celonis Foundations and Academic Process Mining Fundamentals, Celonis (2024)',
  'Prompt Design in Vertex AI, Google Cloud (2024)',
  'Python for Data Science, IBM (Jul 2023)',
  'Python Programming, Ethnotech Academy (Jan 2023)',
  'Communication Foundations, LinkedIn (2023)',
];

/** Shown under the certifications list. LinkedIn holds the full set. */
export const certificationsNote = '25 certifications in total, listed on LinkedIn';

export const languages = ['English', 'Hindi', 'Kannada'];

/* -------------------------------- nav ------------------------------ */

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'journey', label: 'Journey' },
  { id: 'beyond', label: 'Beyond' },
  { id: 'contact', label: 'Contact' },
] as const;
