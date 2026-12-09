// ============================================================
// SKILLS DATA — Edit categories and items as needed
// ============================================================

export const skillCategories = [
  {
    id: "languages",
    label: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "Python", icon: "python", level: "proficient" },
      { name: "C", icon: "c", level: "intermediate" },
      { name: "Java", icon: "java", level: "intermediate" },
      { name: "JavaScript", icon: "javascript", level: "intermediate" },
    ],
  },
  {
    id: "ai-ml",
    label: "AI & Data Science",
    icon: "Brain",
    skills: [
      { name: "NumPy", icon: "numpy", level: "proficient" },
      { name: "Pandas", icon: "pandas", level: "proficient" },
      { name: "OpenCV", icon: "opencv", level: "proficient" },
      { name: "MediaPipe", icon: "mediapipe", level: "proficient" },
      { name: "Machine Learning", icon: "ml", level: "learning" },
      { name: "Computer Vision", icon: "cv", level: "intermediate" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend Development",
    icon: "Layout",
    skills: [
      { name: "HTML", icon: "html", level: "proficient" },
      { name: "CSS", icon: "css", level: "proficient" },
      { name: "JavaScript", icon: "javascript", level: "intermediate" },
      { name: "TypeScript", icon: "typescript", level: "intermediate" },
      { name: "React.js / Next.js", icon: "react", level: "intermediate" },
      { name: "Tailwind CSS", icon: "tailwind", level: "intermediate" },
    ],
  },
  {
    id: "backend",
    label: "Backend Development",
    icon: "Server",
    skills: [
      { name: "FastAPI", icon: "fastapi", level: "intermediate" },
      { name: "REST APIs", icon: "api", level: "intermediate" },
      { name: "Node.js", icon: "nodejs", level: "learning" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    icon: "Database",
    skills: [
      { name: "MongoDB", icon: "mongodb", level: "intermediate" },
      { name: "Supabase", icon: "supabase", level: "intermediate" },
      { name: "Firebase", icon: "firebase", level: "intermediate" },
      { name: "PostgreSQL", icon: "postgresql", level: "learning" },
    ],
  },
  {
    id: "tools",
    label: "Vibe Coding & AI Tools",
    icon: "Wrench",
    skills: [
      { name: "Vibe Coding", icon: "vibecoding", level: "proficient" },
      { name: "Cursor AI", icon: "cursor", level: "proficient" },
      { name: "GitHub Copilot", icon: "copilot", level: "proficient" },
      { name: "Google Antigravity", icon: "antigravity", level: "proficient" },
      { name: "Git & GitHub", icon: "github", level: "proficient" },
      { name: "VS Code & Postman", icon: "vscode", level: "proficient" },
    ],
  },
];

// Tech colors for badges
export const techColors = {
  Python: "#3776AB",
  JavaScript: "#F7DF1E",
  Java: "#ED8B00",
  C: "#A8B9CC",
  React: "#61DAFB",
  "React.js": "#61DAFB",
  FastAPI: "#009688",
  MongoDB: "#47A248",
  PostgreSQL: "#336791",
  Firebase: "#FFCA28",
  OpenCV: "#5C3EE8",
  MediaPipe: "#FF4081",
  NumPy: "#013243",
  Pandas: "#150458",
  YOLO: "#FF6B35",
  PyTorch: "#EE4C2C",
  "Tailwind CSS": "#06B6D4",
  "Three.js": "#000000",
  "LLM APIs": "#FF3030",
  "GitHub API": "#333333",
  "Vector DB": "#FF3030",
  "Speech Recognition": "#4285F4",
  Scapy: "#2D7E9A",
  "Scikit-learn": "#F7931E",
  WebSockets: "#010101",
  OCR: "#FF3030",
  default: "#292929",
};
