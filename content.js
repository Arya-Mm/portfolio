// Everything a visitor reads. Edit this file to update the site; the 3D worlds never need touching.
// Sources: Arya's GitHub repos (READMEs) and LinkedIn profile, Dec 2026.
const GH = 'https://github.com/Arya-Mm/';
export const PROFILE = {
  name: 'Arya Mishra',
  role: 'AI engineer · multi-agent systems · robotics',
  city: 'Pune, India',
  email: 'aryamishra101211@gmail.com',
  github: 'https://github.com/Arya-Mm',
  linkedin: 'https://www.linkedin.com/in/aryamm',
  resumePdf: '',                         // TODO: drop resume.pdf in this folder and put 'resume.pdf' here (the page prints itself until then)
};

// the journey: one entry per world, in scroll order (scene.js builds the same six worlds in the same order)
export const WORLDS = [
  { id: 'origin', tab: 'Origin', kicker: 'Pune · open to work', fx: 'fold',
    title: 'I build AI that decides, and code that keeps it honest.',
    stats: [['7×', 'hackathon wins'], ['1st', 'DeerHack 2026'], ['9.1', 'CGPA']],
    links: [['Scroll ↓', '#vajrawatch'], ['Projects', 'projects.html']] },
  { id: 'vajrawatch', tab: 'VajraWatch', kicker: 'DeerHack 2026 · champion', fx: 'slide',
    title: 'Glacial-lake flood warnings, decided by agents.',
    stats: [['48 h', 'built'], ['<10 ms', 'risk score'], ['87%', 'precision']],
    links: [['Code', GH + 'VAJRAWATCH-CORE']] },
  { id: 'robotics', tab: 'Robotics', kicker: 'Robotics · edge AI', fx: 'flip',
    title: 'Drones that see. A hand that signs.',
    stats: [['95%+', 'detection'], ['80 ms', 'on a Pi'], ['5', 'servo fingers']],
    links: [['Samvad', GH + 'Samvad']] },
  { id: 'structura', tab: 'StructuraAI', kicker: 'Construction intelligence', fx: 'unroll',
    title: 'Blueprints in. Build plans out.',
    stats: [['Offline', 'local LLM'], ['What-if', 'scheduling']],
    links: [['Code', GH + 'Goggins']] },
  { id: 'dockclock', tab: 'DockClock', kicker: 'PayPal AI Hackathon', fx: 'stamp',
    title: 'Drivers get paid for the wait.',
    stats: [['AI reads', 'code decides'], ['PayPal', 'executes']],
    links: [['Live', 'https://dockclock-roan.vercel.app'], ['Code', GH + 'DockClock']] },
  { id: 'contact', tab: 'Hello', kicker: 'Open to work', fx: 'letter',
    title: 'Let’s build something.',
    stats: [],
    links: [['Contact', 'contact.html'], ['Résumé', 'resume.html'], ['All projects', 'projects.html']] },
];

// the projects page: one line each; tag drives the filter
export const PROJECTS = [
  { name: 'VajraWatch', line: 'Multi-agent early warning for glacial lake floods.', tag: 'AI', badge: 'DeerHack 2026 · 1st', stack: ['LangGraph', 'XGBoost', 'Neo4j'], code: GH + 'VAJRAWATCH-CORE' },
  { name: 'DockClock', line: 'Agentic payments that settle truck detention on PayPal.', tag: 'AI', badge: 'PayPal AI Hackathon', stack: ['TypeScript', 'PayPal'], code: GH + 'DockClock', live: 'https://dockclock-roan.vercel.app' },
  { name: 'StructuraAI', line: 'Structural drawings to schedules, risk and buildability.', tag: 'AI', stack: ['NetworkX', 'Ollama', 'Streamlit'], code: GH + 'Goggins' },
  { name: 'GroundTruth', line: 'AR lens for Snap Spectacles that shows buried utilities.', tag: 'XR', stack: ['Lens Studio', 'TypeScript'], code: GH + 'Ground-truth' },
  { name: 'Samvad', line: 'A robotic hand that signs typed text.', tag: 'Robotics', stack: ['Arduino', 'Flask', 'Expo'], code: GH + 'Samvad' },
  { name: 'Autonomous drone', line: 'ROS + YOLO navigation, 80 ms on a Raspberry Pi.', tag: 'Robotics', stack: ['ROS', 'YOLO'] },
  { name: 'ReconAI', line: 'Ledger reconciliation with guarded LLM review.', tag: 'AI', stack: ['Python', 'RapidFuzz', 'LLM'], code: GH + 'ReconAi' },
  { name: 'AI To-Do Engine', line: 'A planner that learns your real pace.', tag: 'AI', stack: ['Q-learning', 'Python'], code: GH + 'ai-todo-engine' },
  { name: 'QuantAlpha', line: 'Statistically validated trading signals on NSE.', tag: 'AI', stack: ['Python', 'TypeScript'], code: GH + 'QuantAlpha' },
  { name: 'Aether Engine', line: 'One line of script to a finished vertical video.', tag: 'Systems', stack: ['Blender', 'FFmpeg', 'TTS'], code: GH + 'Aether-Engine' },
  { name: 'Invoice SaaS', line: 'GST invoices, rendered and delivered by queue workers.', tag: 'Systems', stack: ['BullMQ', 'R2', 'Puppeteer'], code: GH + 'invoice-saas' },
  { name: 'SimpleKafka', line: 'A Kafka-like broker from scratch, ~1,100 msg/s.', tag: 'Systems', stack: ['Java', 'ZooKeeper'], code: GH + 'making-kafka-from-scratch' },
  { name: 'Ray tracer', line: 'CPU + CUDA ray tracing with BVH and soft shadows.', tag: 'Systems', stack: ['C++', 'CUDA'], code: GH + 'ray-tracing-engine' },
  { name: 'Fruit Slicer VR', line: 'Real-time mesh slicing in VR.', tag: 'XR', stack: ['Unity', 'C#'], code: GH + 'fruit-ninja-vr' },
];

export const RESUME = {
  summary: 'AI engineer building multi-agent systems, robotics and the infrastructure under them. 7× hackathon winner, DeerHack 2026 International Champion.',
  experience: [
    ['Contributor', 'theboringeducation', 'Sep 2026 – now', 'Remote'],
    ['Startup Incubatee', 'Wadhwani Foundation · Liftoff', 'Jul 2025 – now', 'Remote'],
    ['Technical Team Lead', 'E-Cell GHRCEM', 'Jul 2025 – Jan 2026', 'Pune'],
    ['Software Developer', 'Team Abhyuday Racing', 'Jan 2025 – Jan 2026', 'Jetson · CUDA'],
    ['Technical Team Member', 'E-Cell GHRCEM', 'Sep 2024 – Jul 2025', 'React'],
    ['Frontend Developer (Intern)', 'Ease My AI', 'Jun – Jul 2023', 'Mumbai'],
  ],
  education: [['B.Tech Computer Engineering (AI minor)', 'G.H. Raisoni College of Engineering & Management, Pune', '2023 – 2027', 'CGPA 9.1']],
  wins: ['DeerHack 2026: International Champion (VajraWatch)', '7 hackathon wins', 'Mentor, Nepal National Hackathon', 'EU-funded mentorship appointee'],
  skills: [['AI', 'LangGraph · XGBoost · YOLO · RL · LLM agents'], ['Backend', 'FastAPI · Node · BullMQ · Kafka · Neo4j'], ['Front', 'React · TypeScript · three.js'], ['Systems', 'ROS · CUDA · C++ · Unity · Blender']],
  certs: ['HackerRank: Software Engineer Intern', 'HackerRank: SQL (Advanced)', 'HackerRank: REST API (Intermediate)', 'HackerRank: Python'],
};
