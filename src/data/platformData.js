// Structured content for Cloud Computing subject, Hackathon Projects, SkillLearn, and Careers

export const cloudComputingData = {
  courseCode: '22CS102014',
  title: 'Cloud Computing',
  subtitle: 'Distributed Infrastructure, Virtualization, Serverless & Cloud-Native Engineering',
  modules: [
    {
      id: 1,
      title: 'Module 1: Cloud Fundamentals, NIST Models & Architecture',
      summary: 'On-demand self-service, elasticity, IaaS/PaaS/SaaS service models, public/private/hybrid deployment topologies, and CapEx vs OpEx.',
      topics: ['NIST 5 Essential Characteristics', 'IaaS vs PaaS vs SaaS', 'Public, Private & Hybrid Clouds', 'Shared Responsibility Model']
    },
    {
      id: 2,
      title: 'Module 2: Virtualization, Hypervisors & Containers',
      summary: 'Type-1 vs Type-2 hypervisors, KVM/VMware, Linux namespaces & cgroups, Docker image layering, and container orchestration with Kubernetes.',
      topics: ['Hardware & OS Virtualization', 'Dockerfiles & Multi-stage Builds', 'Kubernetes Pods & Deployments', 'Service Discovery & Ingress']
    },
    {
      id: 3,
      title: 'Module 3: Core Cloud Services (AWS, Azure & GCP)',
      summary: 'Compute (EC2, Compute Engine), object/block storage (S3, EBS), VPC networking, subnets, NAT gateways, load balancers, and managed databases.',
      topics: ['VPC Subnets & Route Tables', 'Object Storage & Lifecycle Policies', 'Auto Scaling & Load Balancing', 'RDS & NoSQL Managed Databases']
    },
    {
      id: 4,
      title: 'Module 4: Serverless Computing & Microservices',
      summary: 'Event-driven FaaS architectures (AWS Lambda, Cloud Functions), API Gateways, message queues (SQS/PubSub), and Infrastructure as Code with Terraform.',
      topics: ['Serverless Cold Starts & Scaling', 'Event-Driven Queues & Topics', 'API Gateway & Edge Routing', 'Terraform & IaC State Management']
    },
    {
      id: 5,
      title: 'Module 5: Cloud Security, IAM & DevOps Observability',
      summary: 'Least-privilege IAM policies, KMS encryption at rest/in transit, CI/CD pipelines, distributed tracing, and FinOps cost optimization.',
      topics: ['IAM Roles, Policies & OIDC', 'Zero-Trust Networking & KMS', 'CI/CD GitHub Actions Pipelines', 'CloudWatch, Prometheus & FinOps']
    }
  ],
  labs: [
    {
      id: 'cc-1',
      number: 1,
      title: 'VPC Subnetting & CIDR Block Calculator',
      difficulty: 'Beginner',
      tools: ['Networking', 'Python', 'CIDR'],
      description: 'Design public and private subnets across availability zones and validate IP address allocation ranges.'
    },
    {
      id: 'cc-2',
      number: 2,
      title: 'Containerizing a Python FastAPI Microservice',
      difficulty: 'Intermediate',
      tools: ['Docker', 'Containers', 'Linux'],
      description: 'Write a multi-stage Dockerfile, configure health checks, and minimize container image attack surface.'
    },
    {
      id: 'cc-3',
      number: 3,
      title: 'Serverless S3 Event Processing Pipeline',
      difficulty: 'Intermediate',
      tools: ['AWS Lambda', 'S3', 'IAM'],
      description: 'Trigger automated data validation workflows whenever CSV datasets land in object storage.'
    },
    {
      id: 'cc-4',
      number: 4,
      title: 'Auto-Scaling & Load Balancer Simulation',
      difficulty: 'Advanced',
      tools: ['Auto Scaling', 'FinOps', 'Python'],
      description: 'Model burst traffic workloads, target tracking policies, and compute hourly cost vs latency trade-offs.'
    }
  ]
};

export const hackathonProjectsData = [
  {
    id: 'multi-agent-ai',
    title: 'Multi-Agent AI Reasoning & Verification Engine',
    category: 'AI & Data Science',
    status: 'Presented',
    badge: 'Hackathon Finalist',
    year: '2025',
    teamSize: 4,
    summary: 'Web-based multi-agent orchestration platform where specialized LLM agents decompose problems, cross-verify claims, and produce auditable reasoning chains.',
    highlights: [
      'Designed multi-step planner, researcher, and verifier agent roles with structured JSON handoffs.',
      'Reduced hallucinated responses by adding automated citation and consistency verification passes.',
      'Built an interactive live trace visualizer for judges to inspect each agent step.'
    ],
    techStack: ['Python', 'React', 'FastAPI', 'Multi-Agent Systems', 'Tailwind CSS'],
    repoUrl: 'https://github.com/manchalabhargavi307-afk'
  },
  {
    id: 'skillswap-platform',
    title: 'SkillSwap Peer Exchange Platform',
    category: 'Full-Stack Web',
    status: 'Completed',
    badge: 'Featured Build',
    year: '2025',
    teamSize: 3,
    summary: 'Community web platform enabling university students to barter technical skills, schedule mentoring sessions, and build verified reputation through ratings.',
    highlights: [
      'Implemented role-based authentication, personalized skill matching dashboard, and session history.',
      'Built relational MySQL schema for skill offers, requests, peer reviews, and rating aggregates.',
      'Responsive UI with instant search across student skills and availability slots.'
    ],
    techStack: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
    repoUrl: 'https://github.com/manchalabhargavi307-afk'
  },
  {
    id: 'smart-home-fire-sensor',
    title: 'Smart Home Fire & Hazard Alert System',
    category: 'IoT & Cloud',
    status: 'Completed',
    badge: 'Mini Project',
    year: '2024',
    teamSize: 2,
    summary: 'Low-latency sensor monitoring pipeline that detects anomalous smoke/temperature spikes and dispatches early proactive alerts.',
    highlights: [
      'Threshold + rolling-average anomaly filtering to minimize false-positive kitchen alarms.',
      'Real-time telemetry logging and alert dispatch workflow for emergency contacts.',
      'Designed modular sensor node architecture suitable for cloud MQTT ingestion.'
    ],
    techStack: ['IoT Sensors', 'Python', 'Embedded C', 'Telemetry', 'Alerting'],
    repoUrl: 'https://github.com/manchalabhargavi307-afk'
  },
  {
    id: 'cloud-cost-optimizer',
    title: 'CloudSight FinOps Anomaly Detector',
    category: 'Cloud Computing',
    status: 'Prototype',
    badge: 'Cloud Track',
    year: '2026',
    teamSize: 3,
    summary: 'Data science + cloud billing dashboard that flags idle compute instances, predicts monthly cloud spend, and suggests right-sizing actions.',
    highlights: [
      'Uses Pandas and Z-score anomaly detection on synthetic cloud billing exports.',
      'Generates interactive Matplotlib spend breakdowns by service and region.',
      'Can be prototyped directly inside the built-in Pyodide Wasm playground.'
    ],
    techStack: ['Python', 'Pandas', 'Matplotlib', 'AWS Billing', 'FinOps'],
    repoUrl: 'https://github.com/manchalabhargavi307-afk',
    playgroundLink: true
  }
];

export const skillLearnTracks = [
  {
    id: 'python-ds',
    title: 'Python for Data Science',
    level: 'Core Track',
    duration: '6 Weeks',
    accent: 'cyan',
    description: 'Master vectorized computation, tabular wrangling, and exploratory visualization using NumPy, Pandas, and Matplotlib.',
    lessons: [
      { id: 'py-1', title: 'NumPy ndarrays, Broadcasting & Vectorized Math', linkHash: '#/exp/1/1a' },
      { id: 'py-2', title: 'Pandas DataFrames, Filtering & GroupBy Pipelines', linkHash: '#/exp/1/2a' },
      { id: 'py-3', title: 'Handling Missing Values & Statistical Imputation', linkHash: '#/exp/2/3a' },
      { id: 'py-4', title: 'Interactive Data Visualization with Matplotlib & Seaborn', linkHash: '#/exps' }
    ]
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps Foundations',
    level: 'Intermediate',
    duration: '5 Weeks',
    accent: 'indigo',
    description: 'Build production-ready cloud architectures with containers, serverless functions, IAM security, and Infrastructure as Code.',
    lessons: [
      { id: 'cl-1', title: 'Cloud Service Models (IaaS, PaaS, SaaS) & Global Regions', linkHash: '#/subjects/cloud-computing' },
      { id: 'cl-2', title: 'Docker Containers, Multi-Stage Builds & Registries', linkHash: '#/subjects/cloud-computing' },
      { id: 'cl-3', title: 'VPC Networking, Subnets, Security Groups & Load Balancers', linkHash: '#/subjects/cloud-computing' },
      { id: 'cl-4', title: 'CI/CD Automation & Least-Privilege IAM Policies', linkHash: '#/subjects/cloud-computing' }
    ]
  },
  {
    id: 'ml-analytics',
    title: 'Applied Machine Learning & BI',
    level: 'Intermediate',
    duration: '6 Weeks',
    accent: 'emerald',
    description: 'Move from exploratory statistics to supervised models, feature engineering, SQL querying, and executive Power BI dashboards.',
    lessons: [
      { id: 'ml-1', title: 'Feature Selection, Scaling & Train/Test Validation', linkHash: '#/module/2' },
      { id: 'ml-2', title: 'Linear & Logistic Regression with Scikit-Learn', linkHash: '#/tools' },
      { id: 'ml-3', title: 'SQL Joins, Window Functions & Analytical Queries', linkHash: '#/module/1' },
      { id: 'ml-4', title: 'KPI Storytelling & Dashboard Design in Power BI', linkHash: '#/module/5' }
    ]
  },
  {
    id: 'fullstack-ai',
    title: 'Full-Stack Web & AI Apps',
    level: 'Builder Track',
    duration: '4 Weeks',
    accent: 'amber',
    description: 'Ship interactive web frontends in React + Tailwind and connect them to Python APIs and AI agent workflows.',
    lessons: [
      { id: 'fs-1', title: 'React Component Architecture, Hooks & State Management', linkHash: '#/hackathons' },
      { id: 'fs-2', title: 'REST API Design & Authentication Patterns', linkHash: '#/hackathons' },
      { id: 'fs-3', title: 'Prompt Engineering & Structured Outputs for AI Agents', linkHash: '#/hackathons' },
      { id: 'fs-4', title: 'Deploying Static & Serverless Apps on Netlify/Vercel', linkHash: '#/subjects/cloud-computing' }
    ]
  }
];

export const careersData = {
  roles: [
    {
      id: 'data-scientist',
      title: 'Junior Data Scientist',
      demand: 'High Demand',
      salaryRange: '₹6L – ₹14L / yr',
      match: '92% Profile Match',
      skills: ['Python', 'Pandas', 'Scikit-Learn', 'Statistics', 'SQL'],
      description: 'Build predictive models, run experiments, and translate raw datasets into product and business decisions.'
    },
    {
      id: 'data-analyst',
      title: 'Data & BI Analyst',
      demand: 'Very High',
      salaryRange: '₹4.5L – ₹10L / yr',
      match: '95% Profile Match',
      skills: ['SQL', 'Power BI', 'Excel', 'Python', 'Data Storytelling'],
      description: 'Own KPI dashboards, cohort reporting, and diagnostic analytics for cross-functional teams.'
    },
    {
      id: 'cloud-engineer',
      title: 'Cloud & DevOps Engineer',
      demand: 'High Demand',
      salaryRange: '₹6L – ₹15L / yr',
      match: '84% Profile Match',
      skills: ['AWS', 'Docker', 'Linux', 'CI/CD', 'Terraform'],
      description: 'Design resilient cloud infrastructure, automate deployments, and optimize security and cloud spend.'
    },
    {
      id: 'ml-engineer',
      title: 'AI / ML Engineer',
      demand: 'Fastest Growing',
      salaryRange: '₹8L – ₹18L / yr',
      match: '88% Profile Match',
      skills: ['Python', 'LLMs & Agents', 'FastAPI', 'MLOps', 'Cloud'],
      description: 'Productionize machine learning models, retrieval pipelines, and multi-agent AI applications.'
    }
  ],
  readinessChecklist: [
    { id: 'cr-1', label: 'Keep GitHub portfolio updated with 3+ documented projects & READMEs' },
    { id: 'cr-2', label: 'Complete all 10 Data Science Python Lab experiments in Pyodide IDE' },
    { id: 'cr-3', label: 'Prepare 2-minute STAR stories for Hackathon & SkillSwap projects' },
    { id: 'cr-4', label: 'Practice 50 SQL + Pandas data manipulation interview problems' },
    { id: 'cr-5', label: 'Earn AWS Cloud Practitioner or Azure Fundamentals certification' }
  ],
  interviewTopics: [
    {
      topic: 'Statistics & Data Cleaning',
      question: 'When would you impute missing values with the median instead of the mean?',
      answer: 'Use the median when the numerical distribution is skewed or contains outliers, because extreme values pull the mean away from the true center while the median remains robust.'
    },
    {
      topic: 'Machine Learning',
      question: 'How do you detect and prevent overfitting in a supervised model?',
      answer: 'Compare training vs. validation metrics (high train accuracy, low validation accuracy signals overfitting). Mitigate with cross-validation, regularization (L1/L2), simpler models, feature selection, or more training data.'
    },
    {
      topic: 'Cloud Architecture',
      question: 'What is the difference between vertical and horizontal scaling in the cloud?',
      answer: 'Vertical scaling (scale-up) adds CPU/RAM to a single instance and hits hardware limits; horizontal scaling (scale-out) adds more instances behind a load balancer for fault tolerance and elastic demand.'
    },
    {
      topic: 'SQL & Databases',
      question: 'What is the difference between WHERE and HAVING clauses in SQL?',
      answer: 'WHERE filters individual rows before grouping (GROUP BY), whereas HAVING filters aggregated groups after GROUP BY has been computed.'
    }
  ]
};
