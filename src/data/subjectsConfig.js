import { modulesData } from './modulesData';
import { experimentsData } from './experimentsData';
import { cloudModulesData, cloudLabsData } from './cloudComputingData';

export const subjectsConfig = {
  'data-science': {
    id: 'data-science',
    name: 'Data Science',
    shortName: 'DS',
    courseCode: '22DS102006',
    subtitle: 'Lecture Modules, 10 Python Lab Experiments & Pyodide Wasm IDE',
    modulesDescription:
      'Comprehensive lecture notes covering 3Vs of data, feature selection, preprocessing, statistical analytics, and visualization.',
    labsTitle: 'LAB EXPERIMENTS',
    labsBadge: '10 Labs (25 Parts)',
    labsDescription:
      'Interactive Python lab codes with real-time WebAssembly compilation, plots, and expected outputs.',
    labGroupCount: 10,
    modules: modulesData,
    labs: experimentsData.filter((e) => e.id !== 'tools'),
    sandbox: {
      title: 'TOOLS & PLAYGROUND',
      badge: 'Pyodide Wasm',
      description:
        'Run real Data Science experiments directly in the browser with Pyodide without installing Python locally.',
      features: [
        'NumPy, Pandas, SciPy',
        'Matplotlib & Seaborn Graphics',
        'Scikit-Learn ML Models'
      ],
      buttonLabel: 'Launch Interactive Playground',
      route: '#/tools'
    },
    routes: {
      subject: '#/subjects/data-science',
      modulesBase: '#/module',
      modulesAll: '#/modules',
      labsDirectory: '#/exps',
      sandbox: '#/tools'
    }
  },
  'cloud-computing': {
    id: 'cloud-computing',
    name: 'Cloud Computing',
    shortName: 'Cloud',
    courseCode: '22CS102014',
    subtitle: 'Virtualization, AWS/Azure, Docker, Kubernetes, Serverless & Cloud Security',
    modulesDescription:
      '5 complete syllabus units covering virtualization, AWS/Azure core services, Docker containers, Kubernetes orchestration, and cloud security.',
    labsTitle: 'HANDS-ON LAB GUIDES',
    labsBadge: '6 Labs (CLI / YAML / Docker)',
    labsDescription:
      'Hands-on cloud lab configurations with live YAML/Dockerfile validation, architecture topology preview, and expected outputs.',
    labGroupCount: 6,
    modules: cloudModulesData,
    labs: cloudLabsData,
    sandbox: {
      title: 'YAML & ARCHITECTURE SANDBOX',
      badge: 'Live Validator',
      description:
        'Author, validate, and visualize Kubernetes manifests, Docker Compose stacks, Dockerfiles, and AWS SAM templates in real time.',
      features: [
        'YAML / K8s / SAM Syntax & Lint Validator',
        'Dockerfile Security & Best-Practice Audit',
        'Live Architecture Topology Visualizer'
      ],
      buttonLabel: 'Launch YAML / Architecture Sandbox',
      route: '#/cloud-sandbox'
    },
    routes: {
      subject: '#/subjects/cloud-computing',
      modulesBase: '#/cloud-module',
      modulesAll: '#/cloud-modules',
      labsDirectory: '#/cloud-labs',
      sandbox: '#/cloud-sandbox'
    }
  }
};

export const getSubjectConfig = (subjectId) =>
  subjectsConfig[subjectId] || subjectsConfig['data-science'];
