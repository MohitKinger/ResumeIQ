export const mockAnalysisResult = {
  atsScore: 78,
  strengths: [
    "Strong use of action verbs throughout experience section",
    "Quantified achievements with specific metrics",
    "Clean, well-structured format with clear section headings",
    "Relevant technical skills prominently listed",
    "Education section properly formatted",
  ],
  weaknesses: [
    "Missing a professional summary section",
    "Some bullet points lack quantifiable results",
    "Resume exceeds recommended 1-page length for mid-level roles",
    "Inconsistent date formatting across sections",
  ],
  missingSkills: [
    "Cloud Computing (AWS/Azure)",
    "CI/CD Pipeline Experience",
    "Agile/Scrum Methodology",
    "Data Analytics Tools",
    "API Development",
  ],
  suggestions: [
    "Add a compelling professional summary at the top highlighting your key value proposition",
    "Incorporate more industry-specific keywords to improve ATS compatibility",
    "Quantify all achievements — use numbers, percentages, and dollar amounts",
    "Reformat dates to maintain consistency (e.g., 'Jan 2022 – Present')",
    "Add a skills section with both hard and soft skills organized by category",
    "Consider adding relevant certifications or professional development",
  ],
};

export const mockJobMatchResult = {
  matchPercentage: 72,
  matchedKeywords: [
    "React", "TypeScript", "JavaScript", "REST API", "Git",
    "Agile", "Problem Solving", "Team Collaboration",
  ],
  missingKeywords: [
    "GraphQL", "Docker", "Kubernetes", "AWS Lambda",
    "PostgreSQL", "Redis", "Microservices",
  ],
  improvements: [
    "Highlight experience with cloud infrastructure and deployment",
    "Add specific mentions of database management experience",
    "Include containerization and orchestration tool experience",
    "Emphasize experience with serverless architectures",
    "Mention any experience with message queues or event-driven systems",
  ],
};

export const mockPreviousAnalyses = [
  { id: 1, name: "Software_Engineer_Resume.pdf", date: "2026-02-25", score: 78 },
  { id: 2, name: "Product_Manager_Resume.pdf", date: "2026-02-20", score: 85 },
  { id: 3, name: "Data_Analyst_Resume.pdf", date: "2026-02-15", score: 62 },
];

export const mockStats = {
  totalResumes: 3,
  averageScore: 75,
  bestScore: 85,
};
