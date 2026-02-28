import type { Project, Exploration } from './types';
import { InstagramIcon, AtomIcon, BrainCircuitIcon, GithubIcon, LinkIcon } from './components/ui/Icons';


export const EXPLORATIONS: Exploration[] = [
  {
    title: '@esotericintelligence',
    description: 'A platform dedicated to elevating the mind and healing. Here, I decode the principles of consciousness, energy, and spiritual growth, offering tools and insights to help you reprogram your reality.',
    url: 'https://www.instagram.com/esotericintelligence',
    icon: AtomIcon
  },
  {
    title: 'OpenDev Labs',
    description: 'The official hub for my work in AI development at OpenDev Labs. Follow for project showcases, technical insights, and explorations into building intelligent, automated systems with cutting-edge AI.',
    url: 'https://opendev-labs.github.io',
    icon: LinkIcon
  },
  {
    title: '@iamyash.io',
    description: 'My personal platform where I teach men how to master solitude, build unwavering consistency, and transmute heartbreak into personal power. A direct look into the philosophies that forge resilience.',
    url: 'https://www.instagram.com/iamyash.io',
    icon: InstagramIcon
  },
];


export const PROJECTS: Project[] = [
  {
    title: "QBET",
    slug: "qbet",
    description: "The Sovereign Reality Engine. A state-of-the-art High-Performance Sovereign Language designed for the deterministic manifestation of complex systems. Built for conductors who demand total control over digital law, QBET enforces strict Law-Governed Integrity through Zero-Entropy Conduction.",
    tags: ["Sovereign Language", "Reality Engine", "High-Performance"],
    repoUrl: "https://github.com/opendev-labs/QBET",
    liveUrl: "https://opendev-labs.github.io/QBET/",
    features: [
      { 
        icon: "layers", 
        title: "Three-Layer Architecture", 
        description: "Enforces a strict hierarchy: Creation Layer (Declaration), Execution Layer (Collapse), and Law Layer (Physical Constant) to maintain systemic coherence."
      },
      { 
        icon: "cpu", 
        title: "Zero-Entropy Conduction", 
        description: "Strict separation of intent from execution. Bridging high-level human intention with mechanical physical laws for exact reality declaration."
      },
      { 
        icon: "brain", 
        title: "Law-Bound Safety", 
        description: "Manifestations are verified against the Kernel Law Contract (c.qb), a permanent contract defining the boundaries of what can exist within the field."
      },
      { 
        icon: "link", 
        title: "Universal Portability", 
        description: "Distributed via Snap Store for global presence. Speak it in QBET, and the kernel makes it law across any Linux environment."
      },
    ]
  },
  {
    title: "AgentBash",
    slug: "agentbash",
    description: "An expert AI development partner that automates entire workflows with a single command. AgentBash uses a multi-agent architecture to generate complete, executable scripts for Windows (PowerShell) and Linux (Bash). Simply provide a high-level goal, approve the AI's intelligent plan, and run the generated script to build full applications, refactor existing code, or automate complex tasks.",
    tags: ["Active in Demo (Team Only)"],
    repoUrl: "https://github.com/opendev-labs/agentbash.io",
    liveUrl: "https://agentbash.vercel.app/",
    features: [
      { 
        icon: "layers", 
        title: "Multi-Agent Architecture", 
        description: "Uses a suite of specialized agents, each an expert in its domain (e.g., React, Docker, CI/CD), to handle complex, multi-faceted development tasks with precision."
      },
      { 
        icon: "cpu", 
        title: "Full Application Generation", 
        description: "Generates a single, complete script that builds an entire project structure, installs dependencies, and writes all necessary code for a fully functional application."
      },
      { 
        icon: "brain", 
        title: "Intelligent & Interactive Process", 
        description: "The AI analyzes your request, presents a clear, step-by-step plan for approval, generates the script, and can even assist with debugging."
      },
      { 
        icon: "github", 
        title: "Developer-Focused Tools", 
        description: "Includes a 'Script Book' to save and reuse scripts, and the ability to upload existing projects for AI-powered analysis, refactoring, or feature additions."
      },
    ]
  },
  {
    title: "Auto-Notion",
    slug: "auto-notion",
    description: "High-Fidelity AI Agent Orchestration & Institutional Automation. Deploy hyperintelligent AI agents to autonomously manage your Instagram sales funnel with cosmic timing and institutional precision.",
    tags: ["Under Development"],
    repoUrl: "https://github.com/opendev-labs/auto-notion",
    liveUrl: "https://auto-notion.web.app"
  },
  {
    title: "ScanTrade",
    slug: "scantrade",
    description: "Professional High-Density Market Intelligence & Execution Node. An institutional-grade, high-density trading workspace designed for rapid market screening and real-time intelligence.",
    tags: ["Under Development"],
    repoUrl: "https://github.com/opendev-labs/scantrade",
    liveUrl: "https://scantrade.web.app"
  },
  {
    title: "PollyScanner",
    slug: "polyscanner",
    description: "Next-generation prediction market intelligence and screening platform. Analyzes real-time probability markets to surface crowd sentiment, conviction shifts, and market inefficiencies.",
    tags: ["Under Development"],
    repoUrl: "https://github.com/opendev-labs/polyscanner",
    liveUrl: "https://polyscanner.vercel.app"
  },
  {
    title: "VOID",
    slug: "void",
    description: "Hyper-Intelligent Virtual Environment Manager. A sophisticated tool for managing virtual environments and development workflows.",
    tags: ["Under Development"],
    repoUrl: "https://github.com/opendev-labs/void",
    liveUrl: "https://github.com/opendev-labs/void"
  },
  {
    title: "Quantum-NLP",
    slug: "quantum-nlp",
    description: "Quantum Native Natural Language Processing experiments utilizing PyTorch, Transformers, PennyLane, and Qiskit for hybrid quantum-classical models.",
    tags: ["Under Development"],
    repoUrl: "https://github.com/opendev-labs/Quantum-NLP",
    liveUrl: "https://github.com/opendev-labs/Quantum-NLP"
  },
  {
    title: "GitHub Sync Desk",
    slug: "gh-sync-desk",
    description: "High-Performance Synchronization Engine for Cloud & Local Workflows. Modern, Electron-based desktop application for Enterprise-grade repository lifecycle management.",
    tags: ["Developed", "Beta"],
    repoUrl: "https://github.com/opendev-labs/gh-sync-desk",
    liveUrl: "https://github.com/opendev-labs/gh-sync-desk"
  },
  {
    title: "Quantum-API",
    slug: "quantum-api",
    description: "RESTful API delivering quantum computing capabilities through an easy-to-use developer interface. Leverages PennyLane, Qiskit, and FastAPI.",
    tags: ["Developed"],
    repoUrl: "https://github.com/opendev-labs/Quantum-API",
    liveUrl: "https://github.com/opendev-labs/Quantum-API"
  },
  {
    title: "Quantum-compute",
    slug: "quantum-compute",
    description: "Advanced quantum computing algorithms and simulations. Exploring the frontiers of quantum information science and computational advantage.",
    tags: ["Developed"],
    repoUrl: "https://github.com/opendev-labs/Quantum-compute",
    liveUrl: "https://github.com/opendev-labs/Quantum-compute"
  },
  {
    title: "Quantum-ML",
    slug: "quantum-ml",
    description: "Cutting-edge framework integrating quantum computing with machine learning. Enables high-performance quantum tasks directly through an API.",
    tags: ["Developed"],
    repoUrl: "https://github.com/opendev-labs/Quantum-ML",
    liveUrl: "https://github.com/opendev-labs/Quantum-ML"
  }
];