import certGlucianImg from "../assets/certificates/cert_01_0bcd8621.jpg";
import certTataCyberImg from "../assets/certificates/cert_02_21cd1094.jpg";
import certNielitDroneImg from "../assets/certificates/cert_03_2e1a58cd.jpg";
import certGoogleGenAiImg from "../assets/certificates/cert_04_83b1cb3c.jpg";
import certYbiAiImg from "../assets/certificates/cert_05_1e264204.jpg";
import certReliancePyImg from "../assets/certificates/cert_06_4da8df4b.jpg";
import certMsCopilotImg from "../assets/certificates/cert_07_854a5cc5.jpg";
import certScrimbaVibeImg from "../assets/certificates/cert_08_87c4f467.jpg";
import certStpDcaImg from "../assets/certificates/cert_09_e63b0880.jpg";
import certOracleDsImg from "../assets/certificates/cert_10_47cec0c8.jpg";
import certTataGenAiImg from "../assets/certificates/cert_11_4c4ba9d0.jpg";
import certYbiCloudImg from "../assets/certificates/cert_12_02a4a791.jpg";
import certYbiDsAimlImg from "../assets/certificates/cert_13_7b69906a.jpg";

// ============================================================
// EXPERIENCE & EDUCATION DATA
// ============================================================

export const education = [
  {
    id: "btech",
    type: "education",
    degree: "B.Tech — Computer Science and Engineering",
    institution: "Gandhi Institute of Technology and Management (GITAM)",
    location: "Bhubaneswar, Odisha",
    startYear: "2023",
    endYear: "2027",
    cgpa: "7.8 / 10 (till 7th Semester)",
    description:
      "Pursuing a Bachelor of Technology in Computer Science & Engineering with focus on Data Science, Artificial Intelligence, Computer Vision, and Software Engineering.",
    achievements: [],
    current: true,
  },
  {
    id: "plus2",
    type: "education",
    degree: "+2 Science (Higher Secondary)",
    institution: "MNCL, Bhubaneswar",
    location: "Bhubaneswar, Odisha",
    startYear: "2021",
    endYear: "2023",
    cgpa: "",
    description: "Board: CHSE, Odisha — Completed Higher Secondary education in Science.",
    achievements: [],
    current: false,
  },
  {
    id: "10th",
    type: "education",
    degree: "BSE, Odisha (Secondary)",
    institution: "SVSK, Bhubaneswar",
    location: "Bhubaneswar, Odisha",
    startYear: "2021",
    endYear: "2021",
    cgpa: "",
    description: "Board: BSE, Odisha — Completed Secondary School examination.",
    achievements: [],
    current: false,
  },
];

// ============================================================
// INTERNSHIPS / EXPERIENCE
// ============================================================
export const experience = [
  {
    id: "exp-nirmaan",
    type: "internship",
    role: "AI and ML Intern",
    organization: "Nirmaan (in association with Microsoft & Redington)",
    location: "India",
    startDate: "March 16, 2026",
    endDate: "July 2026",
    duration: "4+ months",
    description:
      "Contributing to the design and development of AI-driven solutions in an industry-backed program.",
    responsibilities: [
      "Contributing to the design and development of AI-driven solutions",
      "Participating in daily stand-ups and technical discussions to plan project implementation",
    ],
    tech: ["Python", "Machine Learning", "AI Solutions"],
  },
  {
    id: "exp-glucian",
    type: "internship",
    role: "Core Java Intern",
    organization: "GLUCIAN",
    location: "India",
    startDate: "Jun 2025",
    endDate: "Jul 2025",
    duration: "2 months",
    description:
      "Hands-on software development internship focused on Core Java and object-oriented programming.",
    responsibilities: [
      "Learned Java fundamentals and OOP concepts",
      "Built and debugged small Java programs",
      "Gained exposure to software development practices",
    ],
    tech: ["Java", "OOP", "Debugging"],
  },
  {
    id: "exp-ybi",
    type: "internship",
    role: "Data Science Intern",
    organization: "YBI Foundation",
    location: "India",
    startDate: "June 2024",
    endDate: "June 2024",
    duration: "1 month",
    description:
      "Demonstrated proficiency in the end-to-end data science lifecycle.",
    responsibilities: [
      "Data pre-processing and feature engineering",
      "Model training, deployment, and monitoring",
    ],
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn"],
  },
];

// ============================================================
// CERTIFICATIONS
// ============================================================
export const certifications = [
  {
    id: "cert-oracle",
    name: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
    issuer: "Oracle University",
    year: "Aug 21, 2025",
    category: "AI & Data Science",
    credentialId: "321849474OCI25DSOCP",
    highlight: "Valid until Aug 21, 2027",
    credentialUrl: "",
    image: certOracleDsImg,
  },
  {
    id: "cert-scrimba-vibe",
    name: "Vibe Coding with Cursor AI",
    issuer: "Scrimba (Coursera)",
    year: "Aug 30, 2025",
    category: "Vibe Coding & AI",
    credentialId: "08PW2W66RQEH",
    highlight: "Course Certificate",
    credentialUrl: "https://coursera.org/verify/08PW2W66RQEH",
    image: certScrimbaVibeImg,
  },
  {
    id: "cert-ms-copilot",
    name: "Introduction to GitHub Copilot",
    issuer: "Microsoft (Coursera)",
    year: "Aug 30, 2025",
    category: "Vibe Coding & AI",
    credentialId: "ELQWHKIZBA1U",
    highlight: "Course Certificate",
    credentialUrl: "https://coursera.org/verify/ELQWHKIZBA1U",
    image: certMsCopilotImg,
  },
  {
    id: "cert-nielit-drone",
    name: "Drone Engineering: UAV Systems — Fundamentals, Assembly & Real-World Applications",
    issuer: "NIELIT Bhubaneswar (MeitY, Govt. of India)",
    year: "Aug 26, 2025",
    category: "Engineering & Hardware",
    credentialId: "25-26/PT/055/6127",
    highlight: "Grade 'S' (86/100) · 40 hrs",
    credentialUrl: "",
    image: certNielitDroneImg,
  },
  {
    id: "cert-google-genai",
    name: "Introduction to Generative AI",
    issuer: "Google Cloud · Simplilearn SkillUp",
    year: "Aug 23, 2025",
    category: "Vibe Coding & AI",
    credentialId: "8841485",
    highlight: "Certificate of Completion",
    credentialUrl: "",
    image: certGoogleGenAiImg,
  },
  {
    id: "cert-tata-genai",
    name: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata (Forage)",
    year: "Aug 22, 2025",
    category: "AI & Data Science",
    credentialId: "PkzkMEmGzqCcyPTbN",
    highlight: "Job Simulation",
    credentialUrl: "",
    image: certTataGenAiImg,
  },
  {
    id: "cert-tata-cyber",
    name: "Cybersecurity Analyst Job Simulation",
    issuer: "Tata (Forage)",
    year: "Aug 22, 2025",
    category: "Engineering & Security",
    credentialId: "Gvjr5prk685qAH5KAW",
    highlight: "IAM & Security Simulation",
    credentialUrl: "",
    image: certTataCyberImg,
  },
  {
    id: "cert-reliance-py",
    name: "Python Programming",
    issuer: "Reliance Foundation Skilling Academy",
    year: "Aug 27, 2025",
    category: "Programming & Core",
    credentialId: "RFSA000278905",
    highlight: "Certificate of Completion",
    credentialUrl: "",
    image: certReliancePyImg,
  },
  {
    id: "cert-ybi-ai",
    name: "AI and Data Skills Internship Cum Certificate Program",
    issuer: "YBI Foundation (ISO 9001:2015)",
    year: "Jun 23, 2024",
    category: "Internships",
    credentialId: "B9DYAJBG80E8Q",
    highlight: "2-Week Internship",
    credentialUrl: "",
    image: certYbiAiImg,
  },
  {
    id: "cert-glucian-java",
    name: "Core Java Internship",
    issuer: "Glucian India Pvt. Ltd. (ISO 9001:2015)",
    year: "Jun 2024",
    category: "Internships",
    credentialId: "",
    highlight: "01 Jun – 30 Jun 2024",
    credentialUrl: "",
    image: certGlucianImg,
  },
  {
    id: "cert-stp-dca",
    name: "Diploma in Computer Applications (DCA Course)",
    issuer: "STP Computer Education (MSME Regd.)",
    year: "Jan 10, 2024",
    category: "Programming & Core",
    credentialId: "Diploma No. 167419",
    highlight: "Grade 'A' · 6 Months",
    credentialUrl: "",
    image: certStpDcaImg,
  },
  {
    id: "cert-deloitte",
    name: "Data Analytics Job Simulation",
    issuer: "Deloitte (Forage)",
    year: "2025",
    category: "AI & Data Science",
    credentialId: "",
    highlight: "Job Simulation",
    credentialUrl: "",
  },
  {
    id: "cert-ybi-cloud",
    name: "Cloud Computing and Big Data Internship",
    issuer: "YBI Foundation (ISO 9001:2015)",
    year: "Jul 21, 2024",
    category: "Internships",
    credentialId: "1A733VQWJ0O4P",
    highlight: "1-Month Internship",
    credentialUrl: "",
    image: certYbiCloudImg,
  },
  {
    id: "cert-ybi-ds-aiml",
    name: "Data Science and AIML Internship",
    issuer: "YBI Foundation (ISO 9001:2015)",
    year: "Jul 01, 2024",
    category: "Internships",
    credentialId: "9PKMGN3U2VSW7",
    highlight: "2-Week Internship",
    credentialUrl: "",
    image: certYbiDsAimlImg,
  },
  {
    id: "cert-stp-excel",
    name: "Excel & Word (Advanced)",
    issuer: "STP Computers",
    year: "2024",
    category: "Programming & Core",
    credentialId: "",
    highlight: "Advanced Office Suite",
    credentialUrl: "",
  },
];

// ============================================================
// SALES, RECRUITMENT & MARKET RESEARCH EXPERIENCE
// ============================================================
export const salesExperience = [
  {
    id: "sales-sarbocha",
    role: "Recruiter, Mediator & Market Research Associate",
    organization: "Sarbocha Innovative Pvt. Ltd.",
    duration: "1 Year",
    category: "Recruitment & Stakeholder Mediation",
    description:
      "Managed end-to-end candidate sourcing, screening, and client-side coordination while mediating communication between candidates and hiring teams.",
    highlights: [
      "Sourced, screened, and shortlisted candidates against role-specific requirements while coordinating interview schedules and timely follow-ups.",
      "Acted as a primary mediator between candidates and hiring teams, ensuring clear verbal and written communication throughout onboarding.",
    ],
    skills: ["Candidate Sourcing", "Stakeholder Mediation", "Market Research", "Interview Coordination"],
  },
  {
    id: "sales-ircr",
    role: "Qualitative Recruiter, Survey Executive & Data Quality Analyst",
    organization: "Integrated Rural Communication and Research (IRCR)",
    duration: "1 Year",
    category: "Field Research & Qualitative Recruitment",
    description:
      "Led qualitative participant recruitment, structured field screenings, and end-to-end data quality reporting for multi-stakeholder research operations.",
    highlights: [
      "Led qualitative participant recruitment and structured screening interviews, verifying candidate eligibility and communication readiness.",
      "Managed end-to-end data processing, quality assurance reporting, and Excel-based tracking logs for multi-stakeholder research operations.",
    ],
    skills: ["Qualitative Recruitment", "Survey Execution", "Data Quality Assurance", "Excel Reporting"],
  },
];
