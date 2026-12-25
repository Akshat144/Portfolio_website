export const PROFILE = {
  name: 'AKSHAT AGRAWAL',
  firstName: 'AKSHAT',
  email: 'aakshat4444@gmail.com',
  github: 'https://github.com/Akshat144',
  linkedin: 'https://www.linkedin.com/in/akshat-agrawal-b62b8b344/',
  linktree: 'https://linktr.ee/Akshat144',
  resume: './ResumeAkshat.pdf',
  location: 'INDORE, INDIA',
  coords: '22.7196° N · 75.8577° E',
  degree: 'B.Tech CSE (AI) · Medicaps University (2024–2028) · CGPA 7.9/10'
};

export const PROJECTS = [
  {
    id: '01',
    code: 'RAG // 01',
    title: 'Telecom Support RAG Assistant',
    year: '2026',
    metric: '+35%',
    metricLabel: 'Retrieval Accuracy',
    summary:
      'Production RAG agent powered by Qwen3-32B via Groq and LangChain across 3 structured knowledge sources. Cuts manual alarm-log mapping time by 50% for billing and connectivity diagnostics.',
    stack: ['Python', 'LangChain', 'Qwen3-32B', 'Groq', 'Vector DB', 'Streamlit'],
    liveUrl: 'https://telecom-support-rag-assistant-jshmssimurx7uv77s3ct3p.streamlit.app/',
    repoUrl: 'https://github.com/Akshat144/Telecom-Support-RAG-Assistant'
  },
  {
    id: '02',
    code: 'AGT // 02',
    title: 'EduAgent',
    year: '2026',
    metric: '50+',
    metricLabel: 'ATS Resumes Generated',
    summary:
      'Multi-agent AI interview prep platform orchestrating realistic HR and technical rounds with adaptive feedback via Gemini API. Reduced interview preparation time by 40%.',
    stack: ['Python', 'Gemini API', 'Multi-Agent Systems', 'Streamlit'],
    liveUrl: 'https://ai-projects-c6nshazm99p5xquumf8mks.streamlit.app/',
    repoUrl: 'https://github.com/Akshat144/Edu-Agent'
  },
  {
    id: '03',
    code: 'VOX // 03',
    title: 'BolKirana',
    year: '2026',
    metric: 'HI / EN',
    metricLabel: 'Voice-First Ordering',
    summary:
      'Voice-first neighbourhood kirana ordering for elderly and less tech-savvy users in Hindi or English—handling mid-sentence corrections, offline-ready counter dashboard, and voice Khata ledger.',
    stack: ['JavaScript', 'Voice AI', 'Docker', 'Vercel', 'Offline Dashboard'],
    liveUrl: 'https://bolkirana.vercel.app',
    repoUrl: 'https://github.com/Akshat144/BolKirana'
  },
  {
    id: '04',
    code: 'WEB // 04',
    title: 'InAmigos Foundation',
    year: '2026',
    metric: '15+',
    metricLabel: 'Interactive Components',
    summary:
      'Interactive side-scrolling storytelling website turning a nonprofit’s initiatives into a guided journey—built in a tight 2-week sprint with keyboard and mobile controls.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://in-amigos-website-sigma.vercel.app/',
    repoUrl: 'https://github.com/Akshat144/InAmigos-Website'
  },
  {
    id: '05',
    code: 'CLI // 05',
    title: 'Binance Futures Trading Bot',
    year: '2026',
    metric: '100%',
    metricLabel: 'Pre-Send Validation',
    summary:
      'Modular Python CLI for Market and Limit orders on Binance USDT-M Futures Testnet. Client-side validation catches every bad parameter before hitting the exchange, cutting API overhead by 25%.',
    stack: ['Python', 'python-binance', 'Typer', 'Rich', 'REST APIs'],
    liveUrl: null,
    repoUrl: 'https://github.com/Akshat144/AI-TRADING-BOT'
  },
  {
    id: '06',
    code: 'AUT // 06',
    title: 'Job Applyer',
    year: '2026',
    metric: 'AUTO',
    metricLabel: 'Full-Stack Pipeline',
    summary:
      'Automated job discovery and tracking stack combining a TypeScript/Vite interface, Express server, Firebase/Firestore state, Python scraper, and Gmail Apps Script status scanning.',
    stack: ['TypeScript', 'Vite', 'Express', 'Firebase', 'Python', 'Gmail Script'],
    liveUrl: null,
    repoUrl: 'https://github.com/Akshat144/job_applyer'
  }
];

export const HOTSPOTS = [
  {
    id: 'optics',
    x: 60,
    y: 25,
    side: 'left',
    code: 'SYS // 01',
    title: 'RAG & Multi-Agent Core',
    detail: 'Qwen3-32B · LangChain · Gemini API · +35% retrieval boost'
  },
  {
    id: 'shoulder',
    x: 34,
    y: 44,
    side: 'left',
    code: 'SYS // 02',
    title: 'CodeChef Starters 252',
    detail: 'Global Rank 253 / 25,000+ · Div 4 · Score 700'
  },
  {
    id: 'chest',
    x: 56,
    y: 57,
    side: 'left',
    code: 'SYS // 03',
    title: 'Nexus AI Quiz Ignite 2026',
    detail: 'Rank 182 / 20,000+ registrations nationwide'
  },
  {
    id: 'arm',
    x: 78,
    y: 72,
    side: 'left',
    code: 'SYS // 04',
    title: 'Shipped Production Apps',
    detail: 'Telecom RAG · EduAgent · BolKirana · InAmigos'
  }
];

export const EXPERIENCE = [
  {
    period: 'JUL – AUG 2026',
    role: 'Python Developer Intern',
    org: 'Sysslan IT Solutions (Remote)',
    detail:
      'Built backend Python workflows and validated automation pipelines across real engineering deliverables. Completed Aug 20, 2026.'
  },
  {
    period: 'JUL 2026',
    role: 'AI Web Development Intern',
    org: 'InAmigos Foundation (Remote)',
    detail:
      'Shipped the official interactive side-scrolling website with 15+ responsive components using Next.js 16, React 19, TypeScript, and Tailwind CSS.'
  },
  {
    period: 'AUG – OCT 2026',
    role: 'PR & Sponsors Head',
    org: 'E-Cell, Medicaps University',
    detail:
      'Led sponsorship outreach, partner communications, and external brand visibility for campus entrepreneurship initiatives.'
  },
  {
    period: '2024 – 2026',
    role: 'Head of PR & Outreach',
    org: 'Yog & Spiritual Club · MU-STIC',
    detail:
      'Promoted and ran a 150+ participant campus event; anchored major auditorium showcases including Udbhav and Kritika Deepotsav.'
  }
];

export const HACKATHONS = [
  {
    rank: '#253',
    scale: '/ 25,000+',
    title: 'CodeChef Starters 252',
    detail: 'Global Rank · Rated Division 4 · Score 700'
  },
  {
    rank: '#182',
    scale: '/ 20,000+',
    title: 'Nexus AI Quiz Ignite 2026',
    detail: 'National AI competition leaderboard finish'
  },
  {
    rank: 'R2',
    scale: 'ROUND 2',
    title: 'Adobe University Hackathon 2026',
    detail: 'Advanced to Round 2 — Brand Visibility Case Study'
  },
  {
    rank: 'SIH',
    scale: 'INTERNAL',
    title: 'Smart India Hackathon 2025',
    detail: 'Team Bug_Busters · SIH25040 ARGO Ocean Data AI'
  },
  {
    rank: '05',
    scale: 'NOV 2026',
    title: 'November Hackathon Sprint',
    detail: 'Completed 5 hackathons in a single month (incl. AGNITIA ’26)'
  },
  {
    rank: 'HM',
    scale: 'AWARD',
    title: 'Model United Nations',
    detail: 'Honourable Mention · CDGI / MUN Factory (France)'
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
