// Linked data for Careers (4 Target Roles) & Hackathon Projects (tagged by career role)

export const careerRolesData = [
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    shortLabel: 'Data Scientist',
    demand: 'High Demand',
    salaryRange: '₹7L – ₹16L / yr',
    match: '94% Profile Match',
    summary:
      'Turn messy real-world datasets into statistical models, causal insights, and predictive decision systems.',
    requiredSkills: ['Python', 'Pandas & NumPy', 'Statistics', 'SQL', 'Scikit-Learn', 'Power BI'],
    milestones: [
      { id: 'ds-m1', label: 'Master EDA, data cleaning & statistical hypothesis testing in Python' },
      { id: 'ds-m2', label: 'Build end-to-end supervised & unsupervised ML pipelines with Scikit-Learn' },
      { id: 'ds-m3', label: 'Write analytical SQL window queries & executive KPI dashboards' },
      { id: 'ds-m4', label: 'Ship 2+ data-driven hackathon case studies with reproducible notebooks' }
    ]
  },
  {
    id: 'cloud-solutions-architect',
    title: 'Cloud Solutions Architect',
    shortLabel: 'Cloud Architect',
    demand: 'High Demand',
    salaryRange: '₹9L – ₹20L / yr',
    match: '86% Profile Match',
    summary:
      'Design resilient, multi-AZ, cost-optimized cloud infrastructure across AWS, Azure, Kubernetes, and serverless platforms.',
    requiredSkills: ['AWS / Azure', 'VPC Networking', 'Docker & K8s', 'Terraform / SAM', 'IAM Security', 'FinOps'],
    milestones: [
      { id: 'csa-m1', label: 'Architect multi-AZ VPCs with public/private subnets, NAT & Load Balancers' },
      { id: 'csa-m2', label: 'Containerize microservices with Docker & autoscale on Kubernetes (HPA)' },
      { id: 'csa-m3', label: 'Automate serverless infrastructure with AWS SAM / Terraform IaC' },
      { id: 'csa-m4', label: 'Implement Zero-Trust IAM, KMS encryption & FinOps cost governance' }
    ]
  },
  {
    id: 'ml-engineer',
    title: 'ML Engineer',
    shortLabel: 'ML Engineer',
    demand: 'Fastest Growing',
    salaryRange: '₹9L – ₹22L / yr',
    match: '90% Profile Match',
    summary:
      'Productionize machine learning and LLM models with low-latency APIs, experiment tracking, CI/CD, and drift monitoring.',
    requiredSkills: ['Python', 'PyTorch / Sklearn', 'FastAPI', 'Docker', 'MLOps / MLflow', 'Vector DBs'],
    milestones: [
      { id: 'mle-m1', label: 'Track experiments, hyperparameters & model artifacts with MLflow/DVC' },
      { id: 'mle-m2', label: 'Package models into low-latency FastAPI + Docker inference services' },
      { id: 'mle-m3', label: 'Build RAG & evaluation pipelines for reliable LLM inference' },
      { id: 'mle-m4', label: 'Monitor production latency, throughput & feature/data drift' }
    ]
  },
  {
    id: 'fullstack-ai-developer',
    title: 'Full-Stack AI Developer',
    shortLabel: 'Full-Stack AI',
    demand: 'Very High',
    salaryRange: '₹7L – ₹18L / yr',
    match: '91% Profile Match',
    summary:
      'Build interactive web applications powered by streaming LLMs, multi-agent reasoning backends, and cloud databases.',
    requiredSkills: ['React & Tailwind', 'Python / Node.js', 'LLM APIs & Agents', 'REST / WebSockets', 'SQL / Postgres', 'Cloud Deploy'],
    milestones: [
      { id: 'fsai-m1', label: 'Build responsive React UIs with streaming chat & state management' },
      { id: 'fsai-m2', label: 'Orchestrate tool-calling & multi-agent AI backends with structured JSON' },
      { id: 'fsai-m3', label: 'Integrate authentication, relational DBs & real-time telemetry' },
      { id: 'fsai-m4', label: 'Deploy full-stack AI apps to Netlify/Vercel & cloud containers' }
    ]
  }
];

export const hackathonItemsData = [
  {
    id: 'multi-agent-ai',
    title: 'Multi-Agent AI Reasoning & Verification Engine',
    type: 'Student Build',
    roleIds: ['ml-engineer', 'fullstack-ai-developer'],
    badge: 'Hackathon Finalist',
    difficulty: 'Advanced',
    duration: '36 Hours',
    year: '2025',
    teamSize: 4,
    summary:
      'Web-based multi-agent orchestration platform where planner, researcher, and verifier agents decompose complex prompts and audit claims for accuracy.',
    problemStatement:
      'Single-pass LLMs frequently hallucinate facts in high-stakes academic and enterprise workflows. Build a transparent multi-agent pipeline that cross-checks claims and exposes reasoning traces.',
    highlights: [
      'Designed structured JSON handoffs between planner, researcher, and verifier agents.',
      'Reduced hallucinated claims via automated consistency & citation verification passes.',
      'Built an interactive React trace visualizer for judges to inspect every agent step.'
    ],
    techStack: ['Python', 'React', 'FastAPI', 'Multi-Agent Systems', 'Tailwind CSS'],
    repoUrl: 'https://github.com/manchalabhargavi307-afk'
  },
  {
    id: 'student-dropout-predictor',
    title: 'Campus Early-Warning Student Success Predictor',
    type: 'Problem Statement',
    roleIds: ['data-scientist', 'ml-engineer'],
    badge: 'Data Science Challenge',
    difficulty: 'Intermediate',
    duration: '24 Hours',
    year: '2026',
    teamSize: 3,
    summary:
      'Predict at-risk students early in the semester using attendance, assignment velocity, and LMS engagement while ensuring explainable SHAP feature attributions.',
    problemStatement:
      'Universities often identify struggling students too late after midterms. Design an interpretable classification pipeline with calibrated risk scores and an advisor dashboard.',
    highlights: [
      'Handle missing attendance records and imbalanced risk classes via stratified CV.',
      'Generate per-student feature importance explanations so faculty can intervene early.',
      'Prototype data cleaning and model metrics directly inside the Pyodide Playground.'
    ],
    techStack: ['Python', 'Pandas', 'Scikit-Learn', 'Matplotlib', 'SQL'],
    repoUrl: 'https://github.com/manchalabhargavi307-afk',
    playgroundLink: true
  },
  {
    id: 'cloudsight-finops',
    title: 'CloudSight Multi-Cloud FinOps Anomaly Detector',
    type: 'Problem Statement',
    roleIds: ['cloud-solutions-architect', 'data-scientist'],
    badge: 'Cloud & DS Track',
    difficulty: 'Intermediate',
    duration: '24 Hours',
    year: '2026',
    teamSize: 3,
    summary:
      'Ingest AWS/Azure billing exports, detect sudden spend anomalies using rolling Z-scores, and recommend idle EC2/Kubernetes right-sizing actions.',
    problemStatement:
      'Engineering teams frequently suffer surprise cloud bill spikes from orphaned volumes or misconfigured autoscalers. Build an automated billing analyzer and architecture advisor.',
    highlights: [
      'Detects anomalous daily cloud spend spikes across services and regions.',
      'Generates automated right-sizing & S3 lifecycle savings recommendations.',
      'Includes IaC budget guardrail templates for AWS SAM and Kubernetes HPA.'
    ],
    techStack: ['AWS Billing', 'Python', 'Pandas', 'Kubernetes', 'FinOps'],
    repoUrl: 'https://github.com/manchalabhargavi307-afk',
    playgroundLink: true
  },
  {
    id: 'zero-trust-k8s-mesh',
    title: 'Zero-Trust Auto-Scaling Kubernetes Platform',
    type: 'Problem Statement',
    roleIds: ['cloud-solutions-architect'],
    badge: 'Cloud Architecture',
    difficulty: 'Advanced',
    duration: '36 Hours',
    year: '2026',
    teamSize: 3,
    summary:
      'Design a hardened, multi-AZ Kubernetes deployment blueprint with default-deny NetworkPolicies, HPA autoscaling, and automated CI/CD container scanning.',
    problemStatement:
      'Default Kubernetes clusters allow unrestricted east-west pod traffic and lack automated scaling guardrails. Deliver a production-ready YAML & Terraform security blueprint.',
    highlights: [
      'Default-deny NetworkPolicies isolating database pods to authorized API labels.',
      'Multi-stage non-root Dockerfiles with SBOM generation and health probes.',
      'CPU/memory HPA scaling policies validated against burst load simulations.'
    ],
    techStack: ['Kubernetes', 'Docker', 'AWS EKS', 'YAML', 'Zero-Trust Security'],
    repoUrl: 'https://github.com/manchalabhargavi307-afk'
  },
  {
    id: 'skillswap-platform',
    title: 'SkillSwap Peer Learning & Exchange Platform',
    type: 'Student Build',
    roleIds: ['fullstack-ai-developer'],
    badge: 'Featured Build',
    year: '2025',
    difficulty: 'Intermediate',
    duration: '48 Hours',
    teamSize: 3,
    summary:
      'Full-stack peer exchange platform enabling students to barter technical skills, book study sessions, and build verified community ratings.',
    problemStatement:
      'Students possess complementary skills (Python, React, Cloud, Power BI) but lack a structured campus marketplace to exchange mentorship.',
    highlights: [
      'Implemented user authentication, personalized skill matching dashboard & ratings.',
      'Built relational MySQL schema for skill offers, bookings, and peer feedback.',
      'Clean responsive frontend ready for AI-powered peer recommendation upgrades.'
    ],
    techStack: ['React', 'PHP', 'MySQL', 'JavaScript', 'HTML5/CSS3'],
    repoUrl: 'https://github.com/manchalabhargavi307-afk'
  },
  {
    id: 'rag-syllabus-copilot',
    title: 'Campus RAG Syllabus & Lab Copilot',
    type: 'Problem Statement',
    roleIds: ['ml-engineer', 'fullstack-ai-developer'],
    badge: 'GenAI Track',
    difficulty: 'Intermediate',
    duration: '24 Hours',
    year: '2026',
    teamSize: 4,
    summary:
      'Build a Retrieval-Augmented Generation (RAG) assistant over university lecture notes and lab manuals that cites exact module sections and generates practice quizzes.',
    problemStatement:
      'Generic chatbots miss course-specific syllabus terminology and exam rubrics. Create a grounded RAG web app with chunking, cosine similarity retrieval, and citation links.',
    highlights: [
      'Chunks 5+ syllabus modules into vector embeddings with semantic top-K retrieval.',
      'Streams cited answers into a modern React chat interface with quiz mode.',
      'Includes automated groundedness evaluation against syllabus test questions.'
    ],
    techStack: ['Python', 'LLMs / RAG', 'React', 'Vector Search', 'FastAPI'],
    repoUrl: 'https://github.com/manchalabhargavi307-afk',
    playgroundLink: true
  }
];

export const getRoleById = (roleId) =>
  careerRolesData.find((r) => r.id === roleId) || null;
