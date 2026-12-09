// ============================================================
// PROJECTS DATA — Edit to add/update/remove projects
// ============================================================

import drowsinessImg from "../assets/projects/drowsiness.jpg";
import roadSafetyImg from "../assets/projects/road-safety.jpg";
import codeIntelImg from "../assets/projects/code-intel.svg";
import docIntelImg from "../assets/projects/doc-intel.jpg";
import jarvisImg from "../assets/projects/jarvis.jpg";
import cybersecurityImg from "../assets/projects/cybersecurity.jpg";
import smartCampusImg from "../assets/projects/smart-campus.jpg";
import cookvuImg from "../assets/projects/cookvu.jpg";

export const projects = [
  {
    id: "01",
    title: "Real-Time Driver Drowsiness & Fatigue Detection System",
    shortTitle: "Drowsiness Detection",
    slug: "drowsiness-detection",
    status: "completed", // "completed" | "in-progress" | "planned"
    featured: true,
    year: "2024",
    category: "Computer Vision",
    description:
      "An intelligent computer vision-based driver monitoring system that detects signs of drowsiness and fatigue by analyzing facial landmarks and eye movements in real time.",
    longDescription:
      "This project uses Google MediaPipe Face Mesh to track 468 facial landmarks in real time and calculates the Eye Aspect Ratio (EAR) to determine whether a driver's eyes are closing. When prolonged eye closure is detected, the system triggers an alert to prevent accidents caused by driver fatigue.",
    features: [
      "Real-time webcam monitoring",
      "Facial landmark detection (468 points)",
      "Eye Aspect Ratio (EAR) calculation",
      "Eye closure monitoring",
      "Drowsiness detection",
      "Fatigue alerts",
      "Real-time video processing",
    ],
    tech: ["Python", "OpenCV", "MediaPipe", "NumPy", "Pandas"],
    github: "https://github.com/dasarya146-cmyk/netraguard",
    demo: "https://netraguardbyarya.streamlit.app/",
    thumbnail: drowsinessImg,
    color: "#FF3030",
  },
  {
    id: "02",
    title: "SmartAttend — Smart Geo Attendance Platform",
    shortTitle: "SmartAttend",
    slug: "smart-attend",
    status: "completed",
    featured: true,
    year: "2026",
    category: "Full-Stack / AI",
    description:
      "A multi-college Smart Geo Attendance System featuring dynamic campus geofencing, browser-based AI face verification (face-api.js), Google OAuth, and an admin analytics dashboard.",
    longDescription:
      "Built from scratch with Next.js 14, Tailwind CSS, MongoDB Atlas, and NextAuth.js. Uses 128-D face descriptors via face-api.js in the browser alongside campus geolocation radius checks for secure attendance verification.",
    features: [
      "Multi-college registration & management",
      "Dynamic geolocation radius & attendance window",
      "Browser-based AI face verification (face-api.js)",
      "Google OAuth authentication (NextAuth.js)",
      "Admin analytics dashboard & CSV exports",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "face-api.js", "NextAuth.js"],
    github: "https://github.com/dasarya146-cmyk/SmartAttend",
    demo: "https://smart-attend-ebon.vercel.app",
    thumbnail: smartCampusImg,
    color: "#FF3030",
  },
  {
    id: "03",
    title: "CookVu — Scan. Order. Watch It Cook.",
    shortTitle: "CookVu",
    slug: "cookvu",
    status: "completed",
    featured: true,
    year: "2026",
    category: "Full-Stack / SaaS",
    description:
      "A unified mobile-first restaurant & hotel QR dine-in ordering platform syncing Customer QR Menus, a Dark-Mode Staff Kitchen Display (KDS), and an Admin Portal in real time.",
    longDescription:
      "Built with Next.js 16, React 19, TypeScript, Tailwind CSS, and Supabase (PostgreSQL + Realtime). Features dietary filters, floating Live Kitchen PiP hygiene feed, 1-tap table actions, real-time 4-step order tracking, smart Google Maps review funnel, and printable Table QR tent cards.",
    features: [
      "Customer QR menu with dietary filters & live kitchen PiP",
      "Real-time 4-step order tracker & 1-tap table requests",
      "High-contrast dark-mode Staff Kitchen Display (KDS)",
      "Admin Portal with live stats, menu manager & QR generator",
      "Supabase PostgreSQL + Realtime sync & SSE fallback",
    ],
    tech: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Supabase", "PostgreSQL"],
    github: "https://github.com/dasarya146-cmyk/CookVu",
    demo: "https://cookvu.vercel.app",
    thumbnail: cookvuImg,
    color: "#FF3030",
  },
  {
    id: "04",
    title: "AI-Powered Autonomous Road Safety Intelligence System",
    shortTitle: "Road Safety AI",
    slug: "road-safety-ai",
    status: "planned",
    featured: true,
    year: "2025",
    category: "Computer Vision / AI",
    description:
      "An intelligent road safety platform combining computer vision and machine learning to detect dangerous driving situations and identify potential road hazards.",
    longDescription:
      "A comprehensive road safety intelligence platform that integrates multiple AI models for real-time detection of driving hazards including drowsiness, vehicle proximity, accidents, and traffic violations.",
    features: [
      "Driver drowsiness detection",
      "Vehicle detection",
      "Accident detection",
      "Number plate recognition",
      "Helmet detection",
      "Lane violation detection",
      "Traffic analytics",
      "Incident monitoring dashboard",
    ],
    tech: ["Python", "YOLO", "OpenCV", "PyTorch", "FastAPI", "React", "MongoDB"],
    github: null,
    demo: null,
    thumbnail: roadSafetyImg,
    color: "#FF3030",
  },
  {
    id: "05",
    title: "AI-Powered Code Intelligence and Review Platform",
    shortTitle: "Code Intelligence AI",
    slug: "code-intelligence",
    status: "planned",
    featured: true,
    year: "2025",
    category: "AI / Developer Tools",
    description:
      "An AI-powered software engineering platform that analyzes repositories, identifies potential code issues, explains complex logic and generates useful development insights.",
    longDescription:
      "A developer productivity tool that uses large language models to analyze code repositories, detect bugs, generate documentation, suggest tests, and explain complex code logic.",
    features: [
      "GitHub repository integration",
      "Code analysis",
      "Bug detection assistance",
      "Code quality reports",
      "Documentation generation",
      "Automated test suggestions",
      "Dependency visualization",
      "AI-powered code explanations",
    ],
    tech: ["Python", "FastAPI", "React", "LLM APIs", "GitHub API", "PostgreSQL"],
    github: null,
    demo: null,
    thumbnail: codeIntelImg,
    color: "#FF3030",
  },
  {
    id: "06",
    title: "Multimodal AI Document Intelligence Platform",
    shortTitle: "Document Intelligence",
    slug: "document-intelligence",
    status: "planned",
    featured: false,
    year: "2025",
    category: "AI / NLP",
    description:
      "An intelligent document analysis platform that understands PDFs, images and documents using OCR, embeddings and retrieval-augmented generation.",
    longDescription:
      "A powerful document processing system that extracts text from various file formats and enables semantic search, summarization, and question-answering using RAG architecture.",
    features: [
      "PDF and DOCX upload",
      "Image text extraction",
      "Document summarization",
      "Semantic search",
      "Question answering",
      "Multi-document comparison",
      "Page-level citations",
      "RAG architecture",
    ],
    tech: ["Python", "FastAPI", "React", "OCR", "Vector DB", "LLM APIs"],
    github: null,
    demo: null,
    thumbnail: docIntelImg,
    color: "#FF3030",
  },
  {
    id: "07",
    title: "JARVIS — Personal AI Agent and Desktop Assistant",
    shortTitle: "JARVIS AI Agent",
    slug: "jarvis-ai",
    status: "completed",
    featured: true,
    year: "2026",
    category: "AI Agents",
    description:
      "A personalized AI assistant capable of understanding voice commands, interacting with applications, managing information and executing approved multi-step workflows.",
    longDescription:
      "An intelligent personal assistant that combines voice recognition, natural language understanding, and tool-use capabilities to automate desktop tasks and research.",
    features: [
      "Voice interaction",
      "Natural language understanding",
      "Desktop automation",
      "File searching",
      "Task management",
      "Contextual memory",
      "AI-powered research",
      "Multi-step tool execution",
      "User approval before sensitive actions",
    ],
    tech: ["Python", "FastAPI", "React", "LLM APIs", "Speech Recognition", "AI Agent Frameworks"],
    github: "https://github.com/dasarya146-cmyk/Jarvis-AI",
    demo: "https://jarvis-ai-phi-tawny.vercel.app",
    thumbnail: jarvisImg,
    color: "#FF3030",
  },
  {
    id: "08",
    title: "AI-Powered Cybersecurity Threat Detection Platform",
    shortTitle: "Threat Detection AI",
    slug: "threat-detection",
    status: "planned",
    featured: false,
    year: "2025",
    category: "AI / Security",
    description:
      "A machine learning-based security monitoring system designed to analyze network behaviour, detect suspicious activity and generate threat intelligence reports.",
    longDescription:
      "A cybersecurity platform that applies machine learning algorithms to analyze network traffic patterns, detect anomalies, identify intrusion attempts, and generate actionable security reports.",
    features: [
      "Network traffic analysis",
      "Anomaly detection",
      "Suspicious login detection",
      "Intrusion detection",
      "Security analytics",
      "Incident reports",
      "Threat monitoring dashboard",
    ],
    tech: ["Python", "Scikit-learn", "Pandas", "Scapy", "FastAPI", "React", "PostgreSQL"],
    github: null,
    demo: null,
    thumbnail: cybersecurityImg,
    color: "#FF3030",
  },
  {
    id: "09",
    title: "CampusTwin — Smart Campus Digital Twin",
    shortTitle: "CampusTwin",
    slug: "smart-campus",
    status: "completed",
    featured: true,
    year: "2026",
    category: "IoT / 3D Digital Twin",
    description:
      "An interactive 3D Smart Campus Digital Twin combining Three.js procedural 3D campus visualization, real-time IoT telemetry, Eco-HVAC controls, and a FastAPI + MongoDB backend.",
    longDescription:
      "Built with React, Three.js, Tailwind CSS, and a Python FastAPI + MongoDB (Motor) telemetry API. Features 6 clickable 3D campus buildings with live status glows, click-to-inspect building telemetry (occupancy, temp, AQI, Wi-Fi load, kW), Eco-HVAC & Smart Lighting toggles, Time-of-Day lighting simulator, and real-time campus alerts.",
    features: [
      "Interactive 3D campus with 6 clickable buildings & status glows",
      "Building Digital Twin Inspector (occupancy, temp, AQI, kW)",
      "Eco-HVAC Mode & Smart Lighting energy-saving toggles",
      "Time-of-Day simulator (09:00, 13:00, 18:00, 23:00)",
      "Real-time IoT telemetry engine + FastAPI & MongoDB backend",
    ],
    tech: ["React", "Three.js", "Tailwind CSS", "Python", "FastAPI", "MongoDB"],
    github: "https://github.com/dasarya146-cmyk/CampusTwin",
    demo: "https://campustwin-seven.vercel.app",
    thumbnail: smartCampusImg,
    color: "#FF3030",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
