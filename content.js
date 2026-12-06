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
  resumePdf: '',                         // a PDF here would publish your phone number; the résumé page prints itself instead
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
  { id: 'structura', tab: 'StructuraAI', kicker: 'Construction intelligence', fx: 'unroll',
    title: 'Blueprints in. Build plans out.',
    stats: [['Offline', 'local LLM'], ['What-if', 'scheduling']],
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
  { id: 'dockclock', name: 'DockClock', line: 'Agentic payments that settle truck detention on PayPal.', tag: 'AI', badge: 'PayPal AI Hackathon', world: 'assets/world-dockclock.webp', stack: ['TypeScript', 'PayPal APIs', 'Agents'], code: GH + 'DockClock', live: 'https://dockclock-roan.vercel.app',
    problem: 'Truck drivers wait hours at loading docks unpaid; fewer than half of detention invoices ever get paid.',
    how: ['A PayPal hold is placed when the load is dispatched', 'The wait is measured from evidence: geofence, gate log, check-in, photos', 'Agents choose from typed actions; a mandate guard approves or blocks each one', 'The AI reads, code decides, PayPal executes. No model output becomes a money amount'],
    stats: [['8', 'judge scenarios'], ['0', 'AI-set amounts']] },
  { id: 'structura', name: 'StructuraAI', line: 'Structural drawings to schedules, risk and buildability.', tag: 'AI', world: 'assets/world-structura.webp', stack: ['Python', 'NetworkX', 'Ollama', 'Plotly', 'Streamlit'], code: GH + 'Goggins',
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
  { role: 'Contributor', org: 'theboringeducation', when: 'Sep 2026 – now', where: 'Remote', type: 'Current', points: [], stack: [] },   // TODO(Arya): one line on what you do here
  { role: 'Startup Incubatee', org: 'Wadhwani Foundation · Liftoff', when: 'Jul 2025 – now', where: 'Remote', type: 'Program', points: ['Selected for the Liftoff entrepreneurship program: business strategy, validation, go-to-market.'], stack: [] },
  { role: 'Technical Team Lead', org: 'E-Cell GHRCEM', when: 'Jul 2025 – Jan 2026', where: 'Pune', type: 'Leadership', points: ['Led the technical team; campus ambassador alongside.', 'Team member before that, from Sep 2024.'], stack: ['Full-stack', 'ML'] },
  { role: 'Software Developer', org: 'Team Abhyuday Racing', when: 'Jan 2025 – Jan 2026', where: 'Hybrid', type: 'Part-time', points: ['Software on embedded GPUs for the team’s vehicle.'], stack: ['Jetson', 'CUDA'] },   // TODO(Arya): confirm or sharpen this line
  { role: 'Full-Stack Developer', org: 'Nectarguard Pvt. Ltd.', when: 'Dec 2024 – May 2025', where: 'Remote', type: 'Contract', points: ['Cut P99 dashboard latency 40% across 50+ nodes by tracing an N+1 query in Cassandra and rewriting it as batch reads.', 'Shipped a B2B/B2C platform for 3 business verticals with multi-tier RBAC and real-time sync; zero downtime since launch.'], stack: ['React', 'Cassandra', 'RBAC'] },
  { role: 'AI Engineer Intern', org: 'Miti Pvt. Ltd.', when: 'Jun 2024 – Dec 2024', where: 'Remote', type: 'Contract', points: ['Removed 80% of a manual workflow (~15 person-hours a week) with ML classification plus rule-based automation.', 'Held a live D2C platform at 99.9% uptime with load balancing and automated failover tests.'], stack: ['ML', 'Node', 'Firebase'] },
  { role: 'Full-Stack Developer', org: 'Diycam Pvt. Ltd.', when: 'Jan 2024 – Jun 2024', where: 'Remote', type: 'Contract', points: ['Real-time WebSocket service streaming IoT camera data to a cloud dashboard at under 100 ms.', 'Cut React load time 30% by fixing re-render bottlenecks.'], stack: ['WebSockets', 'React', 'IoT'] },
  { role: 'Frontend + Backend Developer Intern', org: 'Ease My AI Pvt. Ltd.', when: 'Jun 2023 – Dec 2023', where: 'Mumbai', type: 'Internship', points: ['Shipped 3 feature releases in 6 months (React, PHP, SQL) with third-party AI API integrations.'], stack: ['React', 'PHP', 'SQL'] },
];
export const MENTORING = ['Mentor, Nepal National Hackathon (all 7 provinces)', 'Mentor on an EU-funded digital-skills program', 'KU special guest'];

export const RESUME = {
  summary: 'Backend and applied-AI engineer with 2+ years across four startups. I build LLM-powered multi-agent pipelines and the backend systems around them, and I root-cause why systems misbehave in production. DeerHack 2026 International Champion; 7× hackathon winner.',
  education: [['B.Tech Computer Engineering (AI minor)', 'G.H. Raisoni College of Engineering & Management, Pune', '2023 – 2027', 'CGPA 9.1']],
  wins: ['DeerHack 2026: International Champion (VajraWatch)', '6× national hackathon winner (AI, IoT, full-stack)', 'Mentor, Nepal National Hackathon (7 provinces)', 'Mentor on an EU-funded digital-skills program'],
  skills: [['AI', 'LangGraph multi-agent · tool-calling · guardrails · NVIDIA NIM · Ollama · XGBoost · PyTorch · YOLO'], ['Backend', 'Python · TypeScript · FastAPI · Node · WebSockets · RBAC'], ['Data', 'Postgres · MongoDB · Redis · Cassandra · MySQL'], ['Reliability', 'root-cause debugging · failover tests · CI/CD · Docker · AWS'], ['Systems', 'ROS · CUDA · C++ · Unity · Blender']],
  certs: ['HackerRank: Software Engineer Intern', 'HackerRank: SQL (Advanced)', 'HackerRank: REST API (Intermediate)', 'HackerRank: Python'],
};
