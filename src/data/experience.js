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
    endYear: "2027", // Update when confirmed
    cgpa: "", // Fill in your actual CGPA
    description:
      "Pursuing a comprehensive Computer Science education with focus on algorithms, data structures, software engineering, artificial intelligence and machine learning.",
    achievements: [
      // Add real achievements here
      // "Example: Dean's List 2024",
    ],
    current: true,
  },
];

// ============================================================
// CERTIFICATIONS — Only add real certifications you have earned
// ============================================================
export const certifications = [
  {
    id: "cert-1",
    name: "Oracle Certified Data Scientist",
    issuer: "Oracle",
    year: "", // Fill in actual year
    credentialId: "", // Fill in if available
    credentialUrl: "", // Fill in if available
    verified: true,
  },
  {
    id: "cert-2",
    name: "Cybersecurity Analyst Job Simulation",
    issuer: "", // Fill in actual issuer (e.g., Forage)
    year: "", // Fill in actual year
    credentialId: "",
    credentialUrl: "",
    verified: true,
  },
  {
    id: "cert-3",
    name: "Certified Prompt Engineer",
    issuer: "", // Fill in actual issuer
    year: "", // Fill in actual year
    credentialId: "",
    credentialUrl: "",
    verified: true,
  },
  {
    id: "cert-4",
    name: "Advanced Excel",
    issuer: "", // Fill in actual issuer
    year: "", // Fill in actual year
    credentialId: "",
    credentialUrl: "",
    verified: true,
  },
  {
    id: "cert-5",
    name: "Diploma in Computer Applications",
    issuer: "", // Fill in actual issuer
    year: "", // Fill in actual year
    credentialId: "",
    credentialUrl: "",
    verified: true,
  },
];

// ============================================================
// INTERNSHIPS / EXPERIENCE
// — Only add real, verified experience
// ============================================================
export const experience = [
  // Example structure — delete this comment and add your real entries:
  // {
  //   id: "exp-1",
  //   type: "internship",
  //   role: "Software Engineering Intern",
  //   organization: "Company Name",
  //   location: "City, State",
  //   startDate: "Month Year",
  //   endDate: "Month Year",
  //   duration: "X months",
  //   description: "Brief description of your role and contributions.",
  //   responsibilities: [
  //     "What you worked on",
  //     "What you built or learned",
  //   ],
  //   tech: ["Python", "React"],
  // },
];

export const timelineItems = [
  ...education.map((e) => ({ ...e, itemType: "education" })),
  ...experience.map((e) => ({ ...e, itemType: "experience" })),
].sort((a, b) => {
  const yearA = parseInt(a.startYear || a.startDate?.split(" ").pop() || "0");
  const yearB = parseInt(b.startYear || b.startDate?.split(" ").pop() || "0");
  return yearB - yearA;
});
