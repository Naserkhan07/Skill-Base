export interface LearningPathStep {
  title: string;
  path: string;
}

export interface LearningPath {
  id: string;
  title: string;
  level: "Beginner" | "Intermediate";
  duration: string;
  description: string;
  steps: LearningPathStep[];
}

export const learningPaths: LearningPath[] = [
  {
    id: "first-web-page",
    title: "Build Your First Web Page",
    level: "Beginner",
    duration: "4 lessons",
    description: "Go from document structure to a styled, interactive page.",
    steps: [
      { title: "HTML structure", path: "/html/introduction" },
      { title: "CSS foundations", path: "/css/introduction" },
      { title: "Responsive layout", path: "/css/flexbox-intro" },
      { title: "Add interaction", path: "/javascript/introduction" },
    ],
  },
  {
    id: "frontend-builder",
    title: "Frontend Builder",
    level: "Beginner",
    duration: "5 lessons",
    description: "Practice browser structure, styling, state, and reusable components.",
    steps: [
      { title: "Semantic markup", path: "/html/semantics" },
      { title: "CSS Grid", path: "/css/grid-intro" },
      { title: "DOM interaction", path: "/javascript/html-dom" },
      { title: "Type-safe code", path: "/typescript/what-typescript-adds" },
      { title: "Reusable UI", path: "/react/components" },
    ],
  },
  {
    id: "data-explorer",
    title: "Data Explorer",
    level: "Beginner",
    duration: "5 lessons",
    description: "Query, transform, and explain a small dataset with a reproducible workflow.",
    steps: [
      { title: "Ask a data question", path: "/data-science/ask-a-measurable-question" },
      { title: "Python collections", path: "/python/lists" },
      { title: "Array operations", path: "/numpy/creating-arrays" },
      { title: "Analyze a table", path: "/pandas/dataframes" },
      { title: "Query records", path: "/sql/select" },
    ],
  },
  {
    id: "backend-builder",
    title: "Backend Builder",
    level: "Intermediate",
    duration: "5 lessons",
    description: "Connect HTTP services, databases, and version control in a small backend workflow.",
    steps: [
      { title: "Node.js foundations", path: "/nodejs/what-is-node-js" },
      { title: "Build an API", path: "/javascript/fetch-api" },
      { title: "Relational queries", path: "/postgresql/postgresql-overview" },
      { title: "Document database", path: "/mongodb/mongodb-overview" },
      { title: "Track changes", path: "/git/what-version-control-solves" },
    ],
  },
  {
    id: "systems-starter",
    title: "Systems Starter",
    level: "Intermediate",
    duration: "4 lessons",
    description: "Compare compiled languages and learn how types and memory shape program behavior.",
    steps: [
      { title: "C foundations", path: "/c/intro" },
      { title: "C++ containers", path: "/cpp/vectors" },
      { title: "Go packages", path: "/go/install-go" },
      { title: "Rust ownership", path: "/rust/ownership" },
    ],
  },
  {
    id: "responsible-ai",
    title: "Responsible AI Builder",
    level: "Intermediate",
    duration: "4 lessons",
    description: "Frame an AI task, evaluate responses, and plan for privacy and human review.",
    steps: [
      { title: "AI foundations", path: "/ai/what-artificial-intelligence-means" },
      { title: "Generative AI", path: "/gen-ai/what-generative-ai-is" },
      { title: "Evaluate a model", path: "/python/ml-intro" },
      { title: "Security mindset", path: "/cybersecurity/security-mindset" },
    ],
  },
];