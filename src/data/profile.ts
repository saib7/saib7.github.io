// Single source of truth for all site content, extracted from data/Saib-CV.pdf,
// data/Publication-paper-medinform-2026-1-e82545.pdf and data/google-scholar.txt.
// Update this file (not the components) when the CV changes.

export const identity = {
  name: "Saib Ahmed",
  title: "Software Engineer (AI)",
  company: "BJIT Group",
  location: "Dhaka, Bangladesh",
  email: "saibahmed7@gmail.com",
  phone: "+88 (017) 96965-173",
  phoneHref: "+8801796965173",
  tagline:
    "AI engineer and researcher building LLM-powered systems — from agentic test automation platforms to published research on clinical NLP.",
  about:
    "I work at the intersection of large language models and real-world software. At BJIT Group I lead AI engineering on TAP, an AI-native test automation platform built around LangGraph agent pipelines, and I've shipped production RAG systems, computer-vision pipelines, and MCP-server integrations. My research on parameter-efficient fine-tuning of LLMs for clinical note generation is published in JMIR Medical Informatics.",
  interests: [
    "NLP",
    "LLMs",
    "Agentic AI",
    "RAG",
    "PEFT",
    "MCP Servers",
    "Medical Informatics",
    "Data Science",
    "Machine Learning",
  ],
};

export const socials = [
  { label: "GitHub", url: "https://github.com/saib7", icon: "github" },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/saib-ahmed-409a06160/",
    icon: "linkedin",
  },
  {
    label: "Google Scholar",
    url: "https://scholar.google.com/citations?hl=en&authuser=1&user=WobrdiQAAAAJ",
    icon: "scholar",
  },
  { label: "ORCID", url: "https://orcid.org/0009-0000-7204-8378", icon: "orcid" },
  { label: "Email", url: "mailto:saibahmed7@gmail.com", icon: "email" },
] as const;

export interface ExperienceEntry {
  role: string;
  org: string;
  location: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: "Software Engineer (AI)",
    org: "BJIT Group",
    location: "Dhaka, Bangladesh",
    period: "Apr 2025 — Present",
    current: true,
    highlights: [
      "Leading AI engineering on TAP, an AI-native test automation platform — designed the LangGraph-based Architect–Critic agent pipeline and PostgreSQL JSONB persistence layer powering DOM grounding, Smart Fingerprints, and Self-Healing test recovery.",
      "Designed and implemented a Retrieval-Augmented Generation (RAG) pipeline using LangGraph, reducing hallucination rates by 92% in policy retrieval tasks.",
      "Built an automated engineering-drawing analysis system with YOLOv11 detecting machining symbols, position balloons, and weld markers — 95%+ mAP50, cutting manual inspection time by 80%.",
      "Engineered AI-driven solutions with MCP servers, RAG applications, LLM fine-tuning, and classical ML models across diverse client projects.",
      "Executed comprehensive testing of AI modules to validate accuracy, robustness, and reliability under production conditions.",
    ],
  },
  {
    role: "Trainee Software Engineer (AI)",
    org: "BJIT Group",
    location: "Dhaka, Bangladesh",
    period: "Nov 2024 — Feb 2025",
    highlights: [
      "Selected from 3,000 applicants and ranked 2nd overall in a 4-month professional AI training program.",
      "Built an Image Gallery Chatbot — a web app combining image upload, gallery management, and an AI chatbot with multimodal RAG support.",
      "Hands-on training in probability, calculus, machine learning, deep learning, AI frameworks, and state-of-the-art LLMs.",
    ],
  },
  {
    role: "Mathematics Instructor",
    org: "LearnON",
    location: "Bangladesh (online)",
    period: "Dec 2020 — Jan 2022",
    highlights: [
      "Delivered live online mathematics classes to high-school students on a local EdTech platform.",
      "Provided one-on-one tutoring, clarifying complex concepts and improving student performance.",
    ],
  },
];

export interface Project {
  name: string;
  role: string;
  period: string;
  description: string;
  points: string[];
  tags: string[];
}

export const projects: Project[] = [
  {
    name: "TAP — AI-Native Test Automation Platform",
    role: "Software Engineer (AI)",
    period: "Jan 2026 — Present",
    description:
      "A three-pillar QA automation system: a Chrome extension for Smart Fingerprint capture, a React human-in-the-loop review console, and a FastAPI orchestration backend on AWS serverless infrastructure.",
    points: [
      "Governed test state machine in LangGraph orchestrating the full lifecycle — AI-generated Gherkin steps to frozen Playwright/Python execution scripts, with HITL-gated self-healing recovery.",
      "Provider-abstracted Architect–Critic agent layer (Anthropic Claude / OpenAI / AWS Bedrock) behind a unified LLMClient protocol for zero-code-change provider swaps.",
      "PostgreSQL JSONB persistence for the Object Bank and Smart Fingerprints — multi-attribute DOM grounding, single-state rollback, and end-to-end traceability validated with Pydantic v2.",
    ],
    tags: ["LangGraph", "FastAPI", "AWS", "PostgreSQL", "Playwright", "Pydantic v2"],
  },
  {
    name: "BJIT Policy Bot",
    role: "Software Engineer",
    period: "Apr 2025 — Dec 2025",
    description:
      "A scalable RAG-based enterprise assistant for policy document understanding, deployed in production.",
    points: [
      "Improved information-retrieval accuracy to 95% and document-parsing precision by 12×.",
      "Integrated LangGraph workflows, vector search, and multimodal reasoning.",
      "Production deployment with FastAPI and Next.js enabling real-time, stateful AI conversations.",
    ],
    tags: ["RAG", "LangGraph", "Vector Search", "FastAPI", "Next.js"],
  },
  {
    name: "Clinical Note Generation with PEFT LLMs",
    role: "Master's Thesis · BRAC University",
    period: "Published Jun 2026",
    description:
      "Fine-tuned decoder-only LLMs (Llama, Mistral, Meditron) with LoRA/QLoRA to generate clinical notes from doctor-patient conversations — published in JMIR Medical Informatics.",
    points: [
      "State-of-the-art results among open-source PEFT models on the MTS-Dialog dataset (1,700 conversations).",
      "Llama-3-8B and Meditron-7B led automated metrics (ROUGE, BERTScore); expert physician evaluation validated ~90% clinical accuracy.",
      "Assessed medical accuracy, bias, and computational efficiency under practical hardware constraints.",
    ],
    tags: ["LLM Fine-Tuning", "LoRA/QLoRA", "Hugging Face", "Clinical NLP"],
  },
];

export const education = [
  {
    degree: "MSc in Computer Science & Engineering",
    school: "BRAC University",
    location: "Dhaka, Bangladesh",
    date: "August 2025",
    gpa: "3.78 / 4.00",
    note: "Thesis published in JMIR Medical Informatics.",
  },
  {
    degree: "BSc in Physics",
    school: "University of Rajshahi",
    location: "Rajshahi, Bangladesh",
    date: "February 2021",
    gpa: "3.14 / 4.00",
    note: "Foundation in mathematics, statistics, and numerical methods.",
  },
];

export const skillGroups = [
  {
    group: "Languages",
    items: ["Python", "JavaScript", "Rust (beginner)"],
  },
  {
    group: "Deep Learning & NLP",
    items: [
      "PyTorch",
      "TensorFlow",
      "Hugging Face Transformers",
      "LangChain",
      "LangGraph",
      "MCP Servers",
      "Pydantic v2",
    ],
  },
  {
    group: "Data Science & Audio",
    items: ["Scikit-learn", "NumPy", "Pandas", "SciPy", "Matplotlib", "Seaborn", "Librosa"],
  },
  {
    group: "Web Development",
    items: ["FastAPI", "React"],
  },
  {
    group: "Tools & Cloud",
    items: [
      "AWS (Fargate, SQS, Bedrock, Cognito, KMS)",
      "PostgreSQL (JSONB)",
      "Playwright",
      "Linux",
      "Git",
      "LaTeX",
    ],
  },
];

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  status: "published" | "in-preparation";
  date?: string;
  citation?: string;
  doi?: string;
  doiUrl?: string;
  url?: string;
  summary: string;
  metrics?: { value: string; label: string }[];
}

export const publications: Publication[] = [
  {
    title:
      "Clinical Note Generation From Doctor-Patient Conversations Using Parameter-Efficient Fine-Tuning Large Language Models: Comparative Study",
    authors: "Saib Ahmed, Farig Yousuf Sadeque",
    venue: "JMIR Medical Informatics",
    status: "published",
    date: "June 3, 2026",
    citation: "JMIR Med Inform 2026;14:e82545",
    doi: "10.2196/82545",
    doiUrl: "https://doi.org/10.2196/82545",
    url: "https://medinform.jmir.org/2026/1/e82545",
    summary:
      "Evaluates parameter-efficient fine-tuning (LoRA/QLoRA) of decoder-only LLMs — Llama-3-8B, Meditron-7B, and Mistral-7B — for generating clinical notes from doctor-patient conversations. Fine-tuned on the MTS-Dialog dataset, Llama-3-8B and Meditron-7B achieved state-of-the-art results among open-source PEFT models, and an expert physician validated the clinical quality of the generated notes.",
    metrics: [
      { value: "0.4574", label: "ROUGE-1 (Llama-3-8B)" },
      { value: "0.9060", label: "BERTScore-F1" },
      { value: "4.72 / 5", label: "Physician-rated quality" },
    ],
  },
  {
    title:
      "Comparative Study of Encoder-Only and LLM-Based Guardrails for Malicious Prompt Detection",
    authors: "Saib Ahmed, Raihan Kabir",
    venue: "Manuscript under preparation",
    status: "in-preparation",
    date: "2026",
    summary:
      "Compares encoder-only classifiers with LLM-based guardrails for detecting malicious prompts, examining the accuracy–latency trade-offs of each approach.",
  },
];

export const certifications = [
  {
    name: "PyTorch for Deep Learning Professional Certificate",
    issuer: "DeepLearning.AI",
    detail: "Tracks: Fundamentals · Techniques & Ecosystem Tools · Advanced Architectures & Deployment",
  },
];

export const achievements = [
  {
    title: "2nd Place — Trainee Software Engineer Recruitment Program",
    detail: "Ranked 2nd among 3,000 applicants in BJIT's competitive AI recruitment and training program.",
    date: "November 2024",
  },
  {
    title: "IELTS — Overall Band 7.0",
    detail: "Reading 7.0 · Listening 8.0 · Speaking 7.0 · Writing 6.5",
    date: "January 2026",
  },
];
