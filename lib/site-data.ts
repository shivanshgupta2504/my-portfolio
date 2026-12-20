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

export type ExperienceGroup = {
  title: string;
  period?: string;
  summary?: string;
  highlights: string[];
  // Shown behind a "Show more" toggle so the timeline stays easy to scan.
  more?: string[];
};

export type Job = {
  role: string;
  org: string;
  location: string;
  period: string;
  groups: ExperienceGroup[];
};

export const jobs: Job[] = [
  {
    role: "Associate Software Developer",
    org: "Boeing",
    location: "Bangalore",
    period: "Sept 2024 – Present",
    groups: [
      {
        title: "AI Verification Harness in Kiro IDE",
        period: "Sept 2026 – Present",
        summary:
          "A team-built AI harness (about 11 contributors) that generates DO-178C DAL B verification artifacts for Boeing's Flight Management System software: test cases, Python test procedures, and validation reports against Boeing work instructions. It runs as agent workflows in Kiro IDE, backed by Python MCP servers that connect the agent to CI, source control, requirements, design documents and Simulink models.",
        highlights: [
          "Second-largest code contributor on the team: 50 commits across three releases.",
          "Designed and shipped 5 new MCP tools and reworked a sixth, giving the agent access to CI build details, pull request diffs, design document search, Simulink model-to-test tracing and source-file ownership.",
          "Cut unrelated requirements in the agent's context by 94%, from 72 (of 131 pulled in) to 4, by fixing how requirement sections were scoped. Before/after replay tests showed every other output stayed the same.",
          "Fixed CI tool responses that overflowed the agent's 30k-character limit by adding selectable detail sections, credential redaction and fail-safe fallbacks. Test runs now link automatically to the exact software build they ran against, which used to be a manual step.",
        ],
        more: [
          "Automated Simulink model-to-test tracing and source-file-to-team ownership lookups, replacing manual steps in code coverage triage.",
          "Hardened installation: token validation on entry, atomic credential writes, and config updates that keep user settings, with backups. Root-caused a Windows 24H2 setup failure by comparing affected and unaffected machines.",
          "Prototyping a multi-agent design (scoped sub-agents, model-tier selection, bounded retries) to lower AI cost and run time.",
        ],
      },
      {
        title: "Other work at Boeing",
        highlights: [
          "Automated the conversion of Excel-based test cases into structured Markdown documentation for the avionics software development process.",
          "Used OpenAI LLMs to automate parts of the Flight Management Software CI/CD pipeline, generating high- and low-level requirements, C++ code, test procedures and test cases from system requirements. Also built a tool that extracts system requirements from industry documents.",
          "Built a RAG chatbot that answers questions over aerospace domain documents, for new and experienced engineers.",
          "Built a custom LangChain chat model and embedding model around Boeing's internal LLM APIs, so engineering teams could use them with LangChain.",
        ],
      },
    ],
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
