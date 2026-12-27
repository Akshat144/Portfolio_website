// TEMPORARY: Replace these preview imports (or set image to '/assets/your-shot.webp')
// with your real project screenshots when ready.
import previewTelecomRag from '../assets/images/proj_telecom_rag_1798364122247.jpg';
import previewEduAgent from '../assets/images/proj_eduagent_1798364122756.jpg';
import previewBolKirana from '../assets/images/proj_bolkirana_1798364122478.jpg';
import previewInAmigos from '../assets/images/proj_inamigos_1798364123427.jpg';
import previewBinanceBot from '../assets/images/proj_binance_bot_1798364123237.jpg';
import previewJobApplyer from '../assets/images/proj_job_applyer_1798364123721.jpg';

export const PROFILE = {
  name: 'Akshat Agrawal',
  shortName: 'Akshat',
  email: 'aakshat4444@gmail.com',
  github: 'https://github.com/Akshat144',
  linkedin: 'https://www.linkedin.com/in/akshat-agrawal-b62b8b344/',
  linktree: 'https://linktr.ee/Akshat144',
  resume: './ResumeAkshat.pdf',
  location: 'Indore, India',
  degree: 'B.Tech CSE (AI) · Medicaps University (2024–2028) · CGPA 7.9/10'
};

export const MARQUEE_ITEMS = [
  'PRODUCTION RAG',
  'MULTI-AGENT SYSTEMS',
  'FULL-STACK AI',
  'PYTHON & TYPESCRIPT',
  'LANGCHAIN & GEMINI API',
  'INDORE, INDIA'
];

export const PRINCIPLES = [
  {
    num: '01',
    title: 'Retrieval that holds up',
    body:
      'Prompting alone fails on messy real-world logs. I engineer chunking, vector indexing, and grounded citations before touching the UI.'
  },
  {
    num: '02',
    title: 'Validation before execution',
    body:
      'From Binance Futures testnets to multi-agent pipelines, every external call passes strict client-side guardrails so bad states never ship.'
  },
  {
    num: '03',
    title: 'Interfaces people finish',
    body:
      'Software only counts when real users complete the flow—whether an elderly shopper ordering in Hindi or an engineer diagnosing an alarm log.'
  }
];

export const PROJECTS = [
  {
    id: '01',
    code: 'RAG',
    title: 'Telecom Support RAG Assistant',
    year: '2026',
    metric: '+35%',
    metricLabel: 'Retrieval accuracy vs baseline LLM',
    shortSummary:
      'LangChain + Qwen3-32B RAG agent across 3 knowledge sources; cuts alarm-log mapping by 50%.',
    summary:
      'Production RAG agent powered by Qwen3-32B via Groq and LangChain across 3 structured knowledge sources. Cuts manual alarm-log mapping time by 50% for billing and connectivity diagnostics.',
    stack: ['Python', 'LangChain', 'Qwen3-32B', 'Groq', 'Vector DB', 'Streamlit'],
    liveUrl: 'https://telecom-support-rag-assistant-jshmssimurx7uv77s3ct3p.streamlit.app/',
    repoUrl: 'https://github.com/Akshat144/Telecom-Support-RAG-Assistant',
    image: previewTelecomRag, // TEMPORARY dark-mode UI preview
    tone: 'dark'
  },
  {
    id: '02',
    code: 'AGENTS',
    title: 'EduAgent',
    year: '2026',
    metric: '50+',
    metricLabel: 'Custom ATS resumes generated',
    shortSummary:
      'Multi-agent Gemini platform running HR and technical mock interviews; cuts prep time by 40%.',
    summary:
      'Multi-agent AI interview prep platform orchestrating realistic HR and technical rounds with adaptive feedback via Gemini API. Cut interview prep time by 40%.',
    stack: ['Python', 'Gemini API', 'Multi-Agent', 'Streamlit'],
    liveUrl: 'https://ai-projects-c6nshazm99p5xquumf8mks.streamlit.app/',
    repoUrl: 'https://github.com/Akshat144/Edu-Agent',
    image: previewEduAgent, // TEMPORARY dark-mode UI preview
    tone: 'red'
  },
  {
    id: '03',
    code: 'VOICE AI',
    title: 'BolKirana',
    year: '2026',
    metric: 'HI / EN',
    metricLabel: 'Voice-first local ordering',
    shortSummary:
      'Hindi/English voice ordering for kirana shops with mid-sentence edits and an offline counter ledger.',
    summary:
      'Neighbourhood kirana ordering designed for elderly and less tech-savvy users in Hindi or English—handling mid-sentence corrections, offline-ready shopkeeper counter dashboard, and voice Khata ledger.',
    stack: ['JavaScript', 'Voice AI', 'Docker', 'Vercel'],
    liveUrl: 'https://bolkirana.vercel.app',
    repoUrl: 'https://github.com/Akshat144/BolKirana',
    image: previewBolKirana, // TEMPORARY dark-mode UI preview
    tone: 'dark'
  },
  {
    id: '04',
    code: 'WEB',
    title: 'InAmigos Foundation',
    year: '2026',
    metric: '15+',
    metricLabel: 'Interactive story modules',
    shortSummary:
      'Interactive side-scrolling nonprofit story site with touch controls, shipped in a 2-week sprint.',
    summary:
      'Side-scrolling storytelling website turning a nonprofit’s initiatives into a guided journey—shipped in a 2-week remote sprint with responsive keyboard and touch controls.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://in-amigos-website-sigma.vercel.app/',
    repoUrl: 'https://github.com/Akshat144/InAmigos-Website',
    image: previewInAmigos, // TEMPORARY dark-mode UI preview
    tone: 'green'
  },
  {
    id: '05',
    code: 'TRADING CLI',
    title: 'Binance Futures Trading Bot',
    year: '2026',
    metric: '100%',
    metricLabel: 'Pre-transmission order validation',
    shortSummary:
      'Modular Python CLI with pre-flight validation on USDT-M Futures; cuts API overhead by 25%.',
    summary:
      'Modular Python CLI placing Market and Limit orders on Binance USDT-M Futures Testnet. Client-side validation catches every invalid parameter before hitting the exchange, cutting API overhead by 25%.',
    stack: ['Python', 'python-binance', 'Typer', 'Rich', 'REST APIs'],
    liveUrl: null,
    repoUrl: 'https://github.com/Akshat144/AI-TRADING-BOT',
    image: previewBinanceBot, // TEMPORARY dark-mode UI preview
    tone: 'dark'
  },
  {
    id: '06',
    code: 'AUTOMATION',
    title: 'Job Applyer',
    year: '2026',
    metric: 'AUTO',
    metricLabel: 'End-to-end tracking pipeline',
    shortSummary:
      'Automated job tracker uniting a Vite/Express UI, Firestore state, Python scraper, and Gmail alerts.',
    summary:
      'Full-stack job discovery and application tracker pairing a TypeScript/Vite interface, Express server, Firebase/Firestore state, Python scraper, and Gmail Apps Script status updates.',
    stack: ['TypeScript', 'Vite', 'Express', 'Firebase', 'Python'],
    liveUrl: null,
    repoUrl: 'https://github.com/Akshat144/job_applyer',
    image: previewJobApplyer, // TEMPORARY dark-mode UI preview
    tone: 'dark'
  }
];

export const EXPERIENCE = [
  {
    period: 'Jul – Aug 2026',
    role: 'Python Developer Intern',
    org: 'Sysslan IT Solutions · Remote',
    detail:
      'Built backend Python workflows and validated automation pipelines across production engineering deliverables. Completed August 20, 2026.'
  },
  {
    period: 'Jul 2026',
    role: 'AI Web Development Intern',
    org: 'InAmigos Foundation · Remote',
    detail:
      'Shipped the official interactive side-scrolling website with 15+ responsive components using Next.js 16, React 19, TypeScript, and Tailwind CSS.'
  },
  {
    period: 'Aug – Oct 2026',
    role: 'PR & Sponsors Head',
    org: 'E-Cell · Medicaps University',
    detail:
      'Directed sponsorship outreach, partner communications, and external brand visibility for campus entrepreneurship initiatives.'
  },
  {
    period: '2024 – 2026',
    role: 'Head of PR & Outreach',
    org: 'Yog & Spiritual Club · MU-STIC',
    detail:
      'Managed promotions for a 150+ participant campus event and anchored major auditorium showcases including Udbhav and Kritika Deepotsav.'
  }
];

export const HACKATHONS = [
  {
    rank: '#253',
    scale: 'of 25,000+',
    title: 'CodeChef Starters 252',
    detail: 'Global Rank · Rated Division 4 · Score 700',
    description:
      'Finished in the top ~1% of more than 25,000 global participants in CodeChef Starters 252, solving algorithmic challenges under strict time pressure.',
    image: null
  },
  {
    rank: '#182',
    scale: 'of 20,000+',
    title: 'Nexus AI Quiz Ignite 2026',
    detail: 'National AI leaderboard finish',
    description:
      'Secured a top-200 national rank among 20,000+ contenders testing applied AI engineering, LLM architecture, and core machine learning fundamentals.',
    image: null
  },
  {
    rank: 'R2',
    scale: 'Round 2',
    title: 'Adobe University Hackathon',
    detail: '2026 · Brand Visibility Case Study',
    description:
      'Advanced to Round 2 of the Adobe University Hackathon with a structured brand visibility strategy and interactive product case study.',
    image: null
  },
  {
    rank: 'SIH',
    scale: 'Internal Round',
    title: 'Smart India Hackathon 2025',
    detail: 'Team Bug_Busters · SIH25040 ARGO Ocean Data AI',
    description:
      'Built an AI exploration prototype for ARGO oceanography datasets under Problem Statement SIH25040 with Team Bug_Busters during the university internal round.',
    image: null
  },
  {
    rank: '05',
    scale: 'Nov 2026',
    title: 'November Hackathon Sprint',
    detail: 'Completed 5 hackathons in one month (incl. AGNITIA ’26)',
    description:
      'Shipped five end-to-end hackathon builds across a single intense month including AGNITIA ’26, rapidly iterating across AI, web, and product prototypes.',
    image: null
  },
  {
    rank: 'HM',
    scale: 'Award',
    title: 'Model United Nations',
    detail: 'Honourable Mention · CDGI / MUN Factory (France)',
    description:
      'Awarded Honourable Mention representing France at CDGI / MUN Factory, recognized for structured policy research, diplomacy, and persuasive debate.',
    image: null
  }
];

export const CERTIFICATIONS = [
  'Google — AI for Data Analysis (Coursera)',
  'GeeksforGeeks — Data Structures & Algorithms',
  'freeCodeCamp — Python Developer',
  'HackerRank — Software Engineer & Java',
  'Oracle — Java Foundations',
  'Tata Forage — GenAI Data Analytics',
  'IIT Bombay — C Programming Training',
  'MANIT Bhopal — Robotics Workshop',
  'MU ACM — HackShield & Design Unlocked'
];
