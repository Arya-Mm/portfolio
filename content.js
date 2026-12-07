// Everything a visitor reads. Edit this file to update the site; the 3D worlds never need touching.
// Sources: Arya's GitHub repos (READMEs) and LinkedIn profile, Dec 2026.
const GH = 'https://github.com/Arya-Mm/';
export const PROFILE = {
  name: 'Arya Mishra',
  role: 'AI engineer · multi-agent systems · robotics',
  city: 'Pune, India',
  email: 'aryamishra828@gmail.com',
  github: 'https://github.com/Arya-Mm',
  linkedin: 'https://www.linkedin.com/in/aryamm',
  resumePdf: 'Arya_Mishra_Resume.pdf',   // the résumé page's Download button (note: this PDF includes your phone number)
};

// the journey: one entry per world, in scroll order (scene.js builds the same six worlds in the same order)
export const WORLDS = [
  { id: 'origin', tab: 'Origin', kicker: 'Pune · open to work', fx: 'fold',
    title: 'I build AI that decides, and code that keeps it honest.',
    stats: [['2+ yrs', '4 startups'], ['7×', 'hackathon wins'], ['9.1', 'CGPA']],
    links: [['Scroll ↓', '#vajrawatch'], ['Experience', 'experience.html']] },
  { id: 'vajrawatch', tab: 'VajraWatch', kicker: 'DeerHack 2026 · champion', fx: 'slide',
    title: 'Glacial-lake flood warnings, decided by agents.',
    stats: [['48 h', 'built'], ['<10 ms', 'risk score'], ['87%', 'precision']],
    links: [['Details', 'projects.html#vajrawatch'], ['Code', GH + 'VAJRAWATCH-CORE']] },
  { id: 'robotics', tab: 'Robotics', kicker: 'Robotics · edge AI', fx: 'flip',
    title: 'Drones that see. A hand that signs.',
    stats: [['95%+', 'detection'], ['80 ms', 'on a Pi'], ['5', 'servo fingers']],
    links: [['Samvad', 'projects.html#samvad'], ['Drone', 'projects.html#drone']] },
  { id: 'structura', tab: 'StructuraAI', kicker: 'Rackathon · winner', fx: 'unroll',
    title: 'Structural drawings to schedules, risk and buildability.',
    stats: [['Winner', 'Rackathon'], ['Offline', 'local LLM'], ['What-if', 'scheduling']],
    links: [['Details', 'projects.html#structura'], ['Code', GH + 'Goggins']] },
  { id: 'dockclock', tab: 'DockClock', kicker: 'PayPal AI Hackathon', fx: 'stamp',
    title: 'Drivers get paid for the wait.',
    stats: [['AI reads', 'code decides'], ['PayPal', 'executes']],
    links: [['Details', 'projects.html#dockclock'], ['Live', 'https://dockclock-roan.vercel.app']] },
  { id: 'contact', tab: 'Hello', kicker: 'Remote · contract · Pune · Mumbai · Bengaluru', fx: 'letter',
    title: 'Let’s build something. Open to roles and contract work, remote or anywhere in India.',
    stats: [],
    links: [['Contact', 'contact.html'], ['Experience', 'experience.html'], ['All projects', 'projects.html']] },
];

// the projects page: one line each; tag drives the filter
// the projects page: one line on the card; click a card for its dossier (problem, how it works, stack, links).
// world: the journey world it stands in (its render becomes the dossier's picture)
export const PROJECTS = [
  { id: 'vajrawatch', name: 'VajraWatch', line: 'Multi-agent early warning for glacial lake floods.', tag: 'AI', badge: 'DeerHack 2026 · 1st', world: 'assets/world-vajrawatch.webp', stack: ['LangGraph', 'XGBoost', 'NVIDIA FourCastNet', 'Neo4j', 'PostGIS', 'FastAPI', 'React'], code: GH + 'VAJRAWATCH-CORE',
    problem: 'Glacial lakes in the Himalaya can burst with hours of warning, and the villages below hear about it too late.',
    how: ['A deterministic risk engine scores 8 satellite, weather and seismic signals in under 10 ms', 'LangGraph agents explain the risk; a Skeptic agent challenges every alarm', 'A Neo4j graph maps each lake to the villages and plants it threatens', 'Voice alerts in Nepali for the people downstream'],
    stats: [['48 h', 'built'], ['87%', 'precision'], ['<10 ms', 'scoring']] },
  { id: 'dockclock', name: 'DockClock', line: 'Agentic payments that settle truck detention on PayPal.', tag: 'AI', badge: 'PayPal AI Hackathon', world: 'assets/world-dockclock.webp', stack: ['Next.js', 'TypeScript', 'Postgres', 'PayPal APIs', 'Gemini', 'Playwright'], code: GH + 'DockClock', live: 'https://dockclock-roan.vercel.app',
    problem: 'Truck drivers wait hours at loading docks unpaid; fewer than half of detention invoices ever get paid.',
    how: ['A PayPal hold is placed when the load is dispatched', 'The wait is measured from evidence: geofence, gate log, check-in, photos', 'Agents choose from typed actions; a mandate guard approves or blocks each one', 'The AI reads, code decides, PayPal executes. No model output becomes a money amount', 'Every decision lands in a hash-chained ledger; webhooks are signature-verified, writes idempotent'],
    stats: [['85', 'automated tests'], ['12', 'red-team attacks'], ['10', 'PayPal APIs']] },
  { id: 'structura', name: 'StructuraAI', line: 'Structural drawings to schedules, risk and buildability.', tag: 'AI', badge: 'Rackathon · Winner', world: 'assets/world-structura.webp', stack: ['Python', 'NetworkX', 'Ollama', 'Plotly', 'Streamlit'], code: GH + 'Goggins',
    problem: 'Construction plans are read by hand, and conflicts surface on site, where they are most expensive.',
    how: ['Blueprint to a digital structural twin', 'A dependency graph becomes an executable schedule', 'Risk propagation and buildability scoring, with what-if changes', 'A local LLM explains each decision, fully offline'],
    stats: [['Offline', 'local LLM']] },
  { id: 'samvad', name: 'Samvad', line: 'A robotic hand that signs typed text.', tag: 'Robotics', world: 'assets/world-robotics.webp', stack: ['Arduino', 'Servos', 'Flask', 'Expo'], code: GH + 'Samvad',
    problem: 'A deaf person and someone who doesn’t know sign language have no shared channel.',
    how: ['Type a message in the mobile app', 'Each letter becomes a five-finger pattern', 'Sent over serial to an Arduino driving five servos', 'The hand acknowledges each gesture, so letters never overlap'],
    stats: [['5', 'servo fingers']] },
  { id: 'drone', name: 'Autonomous drone', line: 'ROS + YOLO navigation, 80 ms on a Raspberry Pi.', tag: 'Robotics', world: 'assets/world-robotics.webp', stack: ['ROS', 'YOLO', 'Raspberry Pi'],
    problem: 'Autonomy on small drones usually needs a heavy companion computer.',
    how: ['YOLO perception tuned to run on a Raspberry Pi', 'ROS navigation stack acting on detections', 'Edge inference, no cloud round trip'],
    stats: [['95%+', 'accuracy'], ['80 ms', 'on a Pi']] },
  { id: 'groundtruth', name: 'GroundTruth', line: 'AR lens for Snap Spectacles that shows buried utilities.', tag: 'XR', stack: ['Lens Studio', 'TypeScript', 'Spectacles'], code: GH + 'Ground-truth',
    problem: 'Crews dig by spray-painted marks with a tolerance, while maps draw one falsely precise line.',
    how: ['Shows each buried line as an uncertainty corridor at its real depth', 'A tolerance ring reacts to a hand or an excavator bucket', 'One pinch confirms the exposed pipe and snaps the corridor to it'] },
  { id: 'reconai', name: 'ReconAI', line: 'Ledger reconciliation with guarded LLM review.', tag: 'AI', stack: ['Python', 'RapidFuzz', 'LLM'], code: GH + 'ReconAi',
    problem: 'Month-end reconciliation is done by hand in spreadsheets.',
    how: ['Four passes: exact, rules, fuzzy, split payments', 'Only ambiguous cases go to an LLM, at temperature 0, in strict JSON', 'A policy layer decides whether to accept; the rest go to a human queue'] },
  { id: 'todo', name: 'AI To-Do Engine', line: 'A planner that learns your real pace.', tag: 'AI', stack: ['Python', 'Q-learning', 'Random forest'], code: GH + 'ai-todo-engine',
    problem: 'Plans fail because they assume a fixed daily capacity.',
    how: ['Reads your phase: stable, surge or collapse', 'Q-learning on a 14-feature state picks how many hours to commit', 'A random forest forecasts which milestones will miss'] },
  { id: 'quantalpha', name: 'QuantAlpha', line: 'Statistically validated trading signals on NSE.', tag: 'AI', stack: ['Python', 'TypeScript'], code: GH + 'QuantAlpha',
    problem: 'Backtests overfit: strategies look great in-sample and fail live.',
    how: ['Triple-barrier labels and purged, combinatorial cross-validation', 'Probability of backtest overfitting and a deflated Sharpe ratio', 'False discovery control across many signals'] },
  { id: 'aether', name: 'Aether Engine', line: 'One line of script to a finished vertical video.', tag: 'Systems', stack: ['Blender', 'FFmpeg', 'edge-tts'], code: GH + 'Aether-Engine',
    problem: 'Short-form video still needs an editor for every cut.',
    how: ['Text to voiceover and timed captions', 'A JSON scene drives headless Blender; the voice sets the timeline', 'FFmpeg muxes frames, voice and captions to MP4'] },
  { id: 'invoice', name: 'Invoice SaaS', line: 'GST invoices, rendered and delivered by queue workers.', tag: 'Systems', stack: ['Node', 'BullMQ', 'Cloudflare R2', 'Puppeteer'], code: GH + 'invoice-saas',
    problem: 'Slow PDF rendering and flaky providers shouldn’t block the person billing.',
    how: ['The request path only validates, calculates, saves and queues', 'Workers render PDFs, version them in R2, then email and WhatsApp them', 'Money in integer minor units; atomic invoice numbers'] },
  { id: 'kafka', name: 'SimpleKafka', line: 'A Kafka-like broker from scratch, ~1,100 msg/s.', tag: 'Systems', stack: ['Java', 'ZooKeeper', 'TCP'], code: GH + 'making-kafka-from-scratch',
    problem: 'Understanding Kafka by building one.',
    how: ['Custom binary protocol over TCP', 'Segmented append-only log with an index', 'Leader–follower replication, ZooKeeper controller election, a web UI'] },
  { id: 'raytracer', name: 'Ray tracer', line: 'CPU + CUDA ray tracing with BVH and soft shadows.', tag: 'Systems', stack: ['C++', 'CUDA'], code: GH + 'ray-tracing-engine',
    problem: 'Light transport, from scratch.',
    how: ['Phong shading, multiple lights, recursive reflections', 'Soft shadows by stochastic sampling, BVH acceleration', 'A CUDA renderer, one thread per pixel'] },
  { id: 'fruitvr', name: 'Fruit Slicer VR', line: 'Real-time mesh slicing in VR.', tag: 'XR', stack: ['Unity', 'C#', 'XR Toolkit'], code: GH + 'fruit-ninja-vr',
    problem: 'Make slicing feel physical, not scripted.',
    how: ['Each swing cuts the mesh along the blade’s plane', 'Cut faces are capped; loose halves fall with physics', 'Score race against a countdown, bombs included'] },
];

// the experience page (and the résumé): newest first. type is the badge on each card.
// Contract = paid startup work done outside a formal employment listing (not on LinkedIn); keep these exactly as you would
// describe them in a reference or background check.
export const EXPERIENCE = [
  { role: 'Contributor', org: 'theboringeducation', when: 'Sep 2026 – now', where: 'Remote · full-time', type: 'Current', src: 'LinkedIn', points: [], stack: [] },
  { role: 'Startup Incubatee', org: 'Wadhwani Foundation', when: 'Jul 2025 – now', where: 'India · remote', type: 'Program', src: 'LinkedIn', points: ['Cohort member, Liftoff Entrepreneurship Program (Jul 2025 – Oct 2026).'], stack: ['Business strategy', 'Analytical skills'] },
  { role: 'ISTE Student Member', org: 'The Indian Society for Technical Education', when: 'Jan 2026 – now', where: 'India', type: 'Membership', src: 'LinkedIn', points: [], stack: [] },
  { role: 'Technical Team Lead', org: 'E-Cell GHRCEM', when: 'Jul 2025 – Jan 2026', where: 'Pune · hybrid', type: 'Leadership', src: 'LinkedIn', points: ['Also Campus Ambassador, Jul 2025 – Feb 2026.'], stack: ['Full-stack development', 'Machine learning'] },
  { role: 'Software Developer', org: 'Team Abhyuday Racing', when: 'Jan 2025 – Jan 2026', where: 'India · hybrid · part-time', type: 'Part-time', src: 'LinkedIn', points: [], stack: ['Jetson', 'CUDA'] },
  { role: 'Technical Team Member', org: 'E-Cell GHRCEM', when: 'Sep 2024 – Jul 2025', where: 'Pune · on-site', type: 'Leadership', src: 'LinkedIn', points: [], stack: ['React'] },
  { role: 'Full-Stack Developer', org: 'Nectarguard Pvt. Ltd.', when: 'Dec 2024 – May 2025', where: 'Remote', type: 'Contract', src: 'Résumé', points: ['Cut P99 dashboard latency 40% across 50+ nodes by tracing the slowdown to an N+1 query in the Cassandra data layer and rewriting it as batch reads.', 'Shipped a B2B/B2C platform serving 3 business verticals with zero downtime since launch: React.js and Cassandra with multi-tier role-based access and real-time sync.'], stack: ['React', 'Cassandra', 'RBAC'] },
  { role: 'AI Engineer Intern', org: 'Miti Pvt. Ltd.', when: 'Jun 2024 – Dec 2024', where: 'Remote', type: 'Contract', src: 'Résumé', points: ['Kept a live D2C platform at 99.9% uptime by adding load balancing and automated failover tests (React.js, Node.js, Firebase).', 'Removed 80% of a manual workflow (about 15 person-hours a week) by deploying ML classification with rule-based automation.'], stack: ['ML', 'Node.js', 'Firebase'] },
  { role: 'Full-Stack Developer', org: 'Diycam Pvt. Ltd.', when: 'Jan 2024 – Jun 2024', where: 'Remote', type: 'Contract', src: 'Résumé', points: ['Delivered sub-100ms camera-to-dashboard latency with a real-time WebSocket service for IoT cameras, and cut React load time by 30%.'], stack: ['WebSockets', 'React', 'IoT'] },
  { role: 'Frontend + Backend Developer Intern', org: 'Ease My AI Pvt. Ltd.', when: 'Jun 2023 – Dec 2023', where: 'Mumbai · on-site', type: 'Internship', src: 'LinkedIn + résumé', points: ['Shipped 3 feature releases in 6 months (React, PHP, SQL) in Agile sprints, integrating third-party AI APIs.'], stack: ['React', 'PHP', 'SQL'] },
];
export const MENTORING = ['Mentor, Nepal National Hackathon (all 7 provinces)', 'Mentor on an EU-funded digital-skills program', 'KU special guest'];

// the résumé page shows exactly what the PDF says (Arya_Mishra_Resume.pdf), section by section
export const RESUME = {
  title: 'Software Engineer | AI Agents, Backend & Reliability',
  where: 'Pune, India (Remote, can overlap PT / CST)',
  summary: 'Backend and applied-AI engineer with 2+ years across four startups. I build LLM-powered multi-agent pipelines (LangGraph, tool-calling, fallbacks when a model or data source fails) and the backend systems around them: real-time services, APIs and data stores including MongoDB and Redis. My strength is root-causing why a system misbehaves in production and proving the fix: cut P99 latency 40% by tracing an N+1 query, and held a live platform at 99.9% uptime with automated failover tests. B.Tech Computer Engineering (AI Minor), CGPA 9.1, graduating June 2027; DeerHack 2026 International Champion.',
  skills: [
    ['AI Agents & LLMs', 'Multi-agent systems (LangGraph), LLM integration and tool-calling, agent fallback handling, guardrails and red-team testing (prompt injection), NVIDIA NIM, Ollama (local LLMs), NLP, XGBoost, PyTorch, TensorFlow, Computer Vision (OpenCV, YOLO)'],
    ['Backend', 'Python, Java, JavaScript/TypeScript, C++, SQL; FastAPI, Node.js, Express.js, REST APIs, WebSockets, role-based access control'],
    ['Data', 'MongoDB, Redis, PostgreSQL, MySQL, Apache Cassandra; query profiling and batch-read optimisation'],
    ['Reliability & Testing', 'Root-cause debugging, latency analysis, automated failover tests, load balancing, CI/CD (GitHub Actions), Docker, Linux, AWS (EC2, S3, Lambda), Git'],
  ],
  // the résumé's own experience list (the four startup roles)
  experience: ['Nectarguard Pvt. Ltd.', 'Miti Pvt. Ltd.', 'Diycam Pvt. Ltd.', 'Ease My AI Pvt. Ltd.'],
  projects: [
    { name: 'DockClock — Guard-Railed AI Agents Settling Payments on PayPal', badge: 'PayPal AI Hackathon 2026', links: [['GitHub', GH + 'DockClock'], ['Live demo', 'https://dockclock-web.onrender.com/judge']], points: [
      'Why: truck drivers are held unpaid at 39% of stops and under half of detention invoices get paid, a ~$15B/yr problem (ATRI 2024). What: DockClock places a PayPal hold at dispatch, measures the wait from evidence, and pays the driver at the gate automatically, with a dispute-defence pack if challenged.',
      'Made AI agents safe to move money: agents pick only from typed action menus, a mandate guard allows, blocks or escalates every action, and each decision lands in a hash-chained ledger. 12 red-team attack tests (prompt injection via documents, tampered plans, double-accepts, over-budget spend) check that no model output becomes a money amount.',
      'Production-grade build: Next.js, TypeScript, Postgres; 10 PayPal sandbox APIs with idempotent writes, signature-verified webhooks and nightly reconciliation; 85 automated tests incl. Playwright end-to-end; Gemini with model rotation, a daily spend cap and deterministic fallbacks.'] },
    { name: 'VajraWatch — Multi-Agent Early Warning System', badge: 'DeerHack 2026, 1st (Intl.)', links: [['GitHub', GH + 'VAJRAWATCH-CORE']], points: [
      'Raises a risk-scored hazard alert within 8 seconds from a FastAPI + LangGraph multi-agent pipeline that fuses live satellite, weather and seismic data and scores risk with XGBoost plus an LLM agent. Won 1st among international teams in a 48-hour build.',
      'Kept alerts flowing when a model or data source fails through graceful fallbacks around NVIDIA FourCastNet NIM and multilingual voice alerts (ElevenLabs).'] },
  ],
  education: ['B.Tech, Computer Engineering (AI Minor) — G.H. Raisoni College of Engineering, Pune', 'June 2027 | CGPA 9.1'],
  awards: 'International Champion, DeerHack 2026 (Nepal); 6x national hackathon winner; mentor, Nepal National Hackathon (7 provinces).',
  certs: ['Software Engineer Intern (HackerRank, Mar 2026)', 'SQL (Advanced) (HackerRank, Mar 2026)', 'REST API (Intermediate) (HackerRank, Mar 2026)', 'Python (HackerRank, Mar 2026)'],
};
