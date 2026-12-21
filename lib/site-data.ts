// All the text on the home page lives here.
// To change wording, edit this file. The components only handle layout.

export const profile = {
  name: "Shivansh Gupta",
  role: "Associate Software Developer",
  company: "Boeing",
  focus: "Software developer building agentic AI and RAG systems",
  tagline: "Grounding probabilistic AI in deterministic, real-world systems.",
  location: "Bangalore, India",
  email: "shivanshsg25@gmail.com",
  description:
    "Associate Software Developer at Boeing building agentic AI and RAG systems. Projects, case studies and blog posts.",
};

export type NavLink = {
  label: string;
  href: string;
  // Files in public/ (like the resume PDF) open in a new tab instead of
  // using page navigation.
  isFile?: boolean;
};

// /projects and /blog arrive in phases 2 and 3. The resume PDF gets added
// once the resume is updated. Until then these links show "not found".
export const navLinks: NavLink[] = [
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Resume", href: "/resume.pdf", isFile: true },
];

export type SocialId = "linkedin" | "github" | "hackerrank" | "leetcode";

export const socialLinks: { id: SocialId; label: string; href: string }[] = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/shivanshgupta2504/" },
  { id: "github", label: "GitHub", href: "https://github.com/shivanshgupta2504" },
  { id: "hackerrank", label: "HackerRank", href: "https://www.hackerrank.com/profile/shivanshsg25" },
  { id: "leetcode", label: "LeetCode", href: "https://leetcode.com/u/shivanshsg25/" },
];

export const about = {
  paragraphs: [
    "At Boeing, I build AI tools for the teams that verify Flight Management System software: agent workflows and MCP servers that generate test cases and procedures from requirements, and RAG systems that answer questions over long aerospace standards.",
    "Most of my work sits where AI meets strict process. Generated output is only useful if people can check it and trace it back to where it came from, so I pair LLMs with deterministic checks, validation and clear audit trails.",
    "Outside work, I study the math behind machine learning and build small projects to understand the ideas properly, like a visualizer that compares gradient descent optimizers.",
  ],
};

// Kept short on purpose: visitors skim. The full details live in the plan
// files and go into the project case study pages (phase 2).
export type Job = {
  role: string;
  org: string;
  location: string;
  period: string;
  summary: string;
  // A few results with numbers, shown as small chips.
  highlights: string[];
};

export const jobs: Job[] = [
  {
    role: "Associate Software Developer",
    org: "Boeing",
    location: "Bangalore",
    period: "Sept 2024 – Present",
    summary:
      "Core developer on FlowAI, a RAG workbench for aerospace standards. Now part of an 11-person team building an AI harness that writes test cases from requirements.",
    highlights: ["2nd-largest contributor (50 commits)", "5 MCP tools shipped", "94% less irrelevant context"],
  },
];

export const education = [
  {
    school: "RV College of Engineering",
    degree: "Bachelor of Engineering, Computer Science",
    period: "2020 – 2024",
    grade: "CGPA 8.13 / 10",
  },
  {
    school: "Doon International School",
    degree: "Class XII",
    period: "2018 – 2019",
    grade: "92.1%",
  },
];

export const skillGroups = [
  { title: "Languages", items: ["Python", "SQL"] },
  {
    title: "AI and LLMs",
    items: [
      "LangChain",
      "LangGraph",
      "LangSmith",
      "RAG",
      "OpenAI API",
      "Hugging Face",
      "TensorFlow",
      "Prompt engineering",
      "MCP server and tool design",
      "Multi-agent workflows",
      "Kiro IDE",
    ],
  },
  {
    title: "Frameworks and libraries",
    items: ["FastAPI", "Pydantic", "React", "ChromaDB", "NumPy", "Pandas", "Matplotlib"],
  },
  {
    title: "Tools",
    items: [
      "Git and GitHub",
      "Docker",
      "Linux",
      "MySQL",
      "SQLite",
      "pytest",
      "Postman",
      "Swagger",
      "Power BI",
      "PowerShell",
      "Bash",
    ],
  },
];

export const certifications = [
  {
    title: "Mathematics for Machine Learning and Data Science",
    issuer: "Coursera",
    date: "July 2025",
    description: "Linear algebra, calculus, probability and statistics for machine learning and data science.",
    verifyUrl: "https://coursera.org/verify/specialization/N7310HMTGI4J",
  },
  {
    title: "Generative AI for Software Developers Specialization",
    issuer: "IBM",
    date: "September 2024",
    description:
      "Generative AI, prompt engineering, AI-assisted code generation and building LLM-powered software.",
    verifyUrl: "https://www.coursera.org/account/accomplishments/specialization/5VJXH2DJ4HEE",
  },
];

export const contact = {
  intro: "Email is the best way to reach me. You can also find me on the sites below.",
};
