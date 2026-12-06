// Everything a visitor reads. Edit this file to update the site; the 3D worlds never need touching.
// Sources: Arya's GitHub repos (READMEs) and LinkedIn profile, Dec 2026.
// TODO(Arya): add a résumé link and the live demo links marked '#'.
const GH = 'https://github.com/Arya-Mm/';
export const PROFILE = {
  name: 'Arya Mishra',
  role: 'AI engineer · Multi-agent systems · Robotics',
  city: 'Pune, India',
  email: 'aryamishra101211@gmail.com',
  github: 'https://github.com/Arya-Mm',
  linkedin: 'https://www.linkedin.com/in/aryamm',
  resume: '#',                           // TODO: a PDF in this folder (e.g. resume.pdf) or a Drive link
};

// one entry per world, in scroll order (scene.js builds the same six worlds in the same order)
export const WORLDS = [
  {
    id: 'origin', tab: 'Origin', kicker: 'Pune, India · open to work',
    title: 'I build AI systems that make decisions, and code that keeps them honest.',
    body: 'Final-year Computer Engineering (AI minor) at G.H. Raisoni College of Engineering, Pune. Wadhwani Foundation Liftoff incubatee, former technical team lead at E-Cell GHRCEM, software developer at Team Abhyuday Racing (Jetson, CUDA), and a contributor at theboringeducation.',
    stats: [['7×', 'hackathon wins'], ['1st', 'DeerHack 2026'], ['9.1', 'CGPA'], ['2027', 'graduating']],
    tags: ['LangGraph', 'FastAPI', 'Python', 'TypeScript', 'React', 'ROS', 'CUDA', 'Unity'],
    links: [['Scroll the journey ↓', '#vajrawatch'], ['GitHub', 'https://github.com/Arya-Mm']],
  },
  {
    id: 'vajrawatch', tab: 'VajraWatch', kicker: 'DeerHack 2026 · International Champion',
    title: 'VajraWatch: early warning for glacial lake floods',
    body: 'A command center for glacial lake outburst floods (GLOF) in the Himalaya. A deterministic risk engine scores eight satellite, weather and seismic signals in under 10 ms. LangGraph agents explain the risk, and a Skeptic agent challenges every alarm. Villages downstream get voice alerts in Nepali. Built in 48 hours.',
    stats: [['48 h', 'built in'], ['<10 ms', 'risk scoring'], ['87%', 'precision'], ['1st', 'DeerHack 2026']],
    tags: ['LangGraph agents', 'XGBoost', 'NVIDIA FourCastNet', 'Neo4j', 'PostGIS', 'FastAPI', 'React'],
    links: [['Code', GH + 'VAJRAWATCH-CORE']],
  },
  {
    id: 'robotics', tab: 'Robotics', kicker: 'Robotics · Edge AI',
    title: 'Machines that see, fly and sign',
    body: 'Autonomous drone navigation: a ROS stack with YOLO perception that runs on a Raspberry Pi. Samvad: a robotic hand that signs. Text typed in a mobile app becomes finger positions on five servos, so a deaf user can read a message from someone who doesn’t know sign language.',
    stats: [['95%+', 'detection accuracy'], ['80 ms', 'on a Raspberry Pi'], ['5', 'servo fingers']],
    tags: ['ROS', 'YOLO', 'Raspberry Pi', 'Arduino', 'Flask', 'Expo'],
    links: [['Samvad code', GH + 'Samvad']],
  },
  {
    id: 'structura', tab: 'StructuraAI', kicker: 'Construction intelligence',
    title: 'StructuraAI: blueprints to build plans',
    body: 'A pre-construction decision engine. It turns structural drawings into a digital twin and a dependency graph, then into a construction schedule. It simulates how risk spreads, scores buildability and runs what-if changes. A local LLM explains each decision, and it all runs offline.',
    stats: [['Offline', 'local LLM'], ['What-if', 'optimisation']],
    tags: ['Python', 'NetworkX', 'Ollama', 'Plotly', 'Streamlit'],
    links: [['Code', GH + 'Goggins']],
  },
  {
    id: 'dockclock', tab: 'DockClock', kicker: 'PayPal AI Hackathon 2026',
    title: 'DockClock: truck drivers get paid for the wait',
    body: 'Drivers wait at loading docks for hours without pay. DockClock places a PayPal hold at dispatch, measures the wait from evidence (geofence, gate log, check-in, photos), and settles detention automatically. The rule: the AI reads, code decides, PayPal executes. No model output ever becomes a money amount.',
    stats: [['8', 'judged scenarios'], ['0', 'AI-set amounts']],
    tags: ['Agentic payments', 'PayPal APIs', 'TypeScript', 'Mandate guard'],
    links: [['Live demo', 'https://dockclock-roan.vercel.app'], ['Code', GH + 'DockClock']],
  },
  {
    id: 'contact', tab: 'Contact', kicker: 'Open to work · remote, Singapore, UAE, EU, US',
    title: 'Let’s build something.',
    body: 'I’m looking for AI engineering roles. Mentor at Nepal’s National Hackathon and an EU-funded mentorship appointee. The fastest way to reach me is email.',
    stats: [],
    tags: [],
    links: 'contact',
    more: [
      ['GroundTruth: AR lens for Snap Spectacles that shows buried utilities', GH + 'Ground-truth'],
      ['ReconAI: ledger and settlement reconciliation with guarded LLM review', GH + 'ReconAi'],
      ['Aether Engine: script to finished vertical video with Blender and FFmpeg', GH + 'Aether-Engine'],
      ['AI To-Do Engine: a planner that learns your pace (Q-learning)', GH + 'ai-todo-engine'],
      ['QuantAlpha: statistically validated trading signals on NSE', GH + 'QuantAlpha'],
      ['Invoice SaaS: GST invoices, BullMQ workers, Cloudflare R2', GH + 'invoice-saas'],
      ['SimpleKafka: Kafka-like broker from scratch in Java', GH + 'making-kafka-from-scratch'],
      ['Ray tracer in C++ and CUDA', GH + 'ray-tracing-engine'],
      ['Fruit Slicer VR: Unity mesh-slicing game', GH + 'fruit-ninja-vr'],
    ],
  },
];
