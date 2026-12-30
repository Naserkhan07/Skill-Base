import { useState, useEffect, useMemo, type CSSProperties } from "react";
import { BrowserRouter, Routes, Route, NavLink, useNavigate, useParams, useLocation } from "react-router-dom";
import { sectionsByPath, courses, Section, NavItem } from "./data/navigation";
import { allContent as baseContent, TopicContent, ContentSection } from "./data/content";
import { courseProfiles } from "./data/courses";
import { courseLogos, CourseIllustration, CourseLogoAsset } from "./data/courseLogos";
import { buildTopicDetails } from "./data/lessonDetails";
import { Reveal, Tilt3D, CountUp } from "./components/Motion";
import { PathwaysCarousel } from "./components/PathwaysCarousel";
import { InteractiveCodePlayground } from "./components/InteractiveCodePlayground";
import BrandLogo from "./components/BrandLogo";
import TeacherExplainer from "./components/TeacherExplainer";
import ExecutionTerminal from "./components/ExecutionTerminal";
import { GlassHeroBackground } from "./components/GlassHeroBackground";
import { AsciiCursor } from "./components/AsciiCursor";
import SmoothScroll from "./components/SmoothScroll";
import { LearnerProvider, useLearner } from "./learning/LearnerContext";
import { AuthProvider, useAuth } from "./learning/AuthContext";
import AuthPage from "./learning/AuthPage";
import Avatar from "./learning/Avatar";
import LeaderboardPage from "./learning/LeaderboardPage";
import ProfilePage from "./learning/ProfilePage";
import HomeArenaLeaderboard from "./components/HomeArenaLeaderboard";
import TopicQuiz from "./learning/TopicQuiz";
import TopicProject from "./learning/TopicProject";
import LegalIndexPage from "./pages/LegalIndexPage";
import LegalDocumentPage from "./pages/LegalDocumentPage";
import NotFoundPage from "./pages/NotFoundPage";
import CookieConsent from "./components/CookieConsent";
import {
  additionalHtmlContent,
  additionalCssContent,
  additionalJsContent,
  additionalSqlContent,
  additionalPythonContent,
  additionalReactContent,
  additionalJavaContent,
  additionalPhpContent,
  additionalDjangoContent,
  additionalNumpyContent,
  additionalPandasContent,
  additionalCppContent,
  additionalXmlContent,
} from "./data/content2";
import {
  extraHtmlContent,
  extraCssContent,
  extraSqlContent,
  extraPythonContent,
  extraJsContent,
  extraJavaContent,
} from "./data/content3";

const allContent: Record<string, TopicContent> = {
  ...baseContent,
  ...additionalHtmlContent,
  ...additionalCssContent,
  ...additionalJsContent,
  ...additionalSqlContent,
  ...additionalPythonContent,
  ...additionalReactContent,
  ...additionalJavaContent,
  ...additionalPhpContent,
  ...additionalDjangoContent,
  ...additionalNumpyContent,
  ...additionalPandasContent,
  ...additionalCppContent,
  ...additionalXmlContent,
  ...extraHtmlContent,
  ...extraCssContent,
  ...extraSqlContent,
  ...extraPythonContent,
  ...extraJsContent,
  ...extraJavaContent,
};

// ─── Color map ───────────────────────────────────────────────────────────────
const courseColors: Record<string, { bg: string; text: string; light: string; border: string }> = {
  html:       { bg: "#e44d26", text: "#fff", light: "#fff3f0", border: "#e44d26" },
  css:        { bg: "#264de4", text: "#fff", light: "#f0f4ff", border: "#264de4" },
  javascript: { bg: "#f0db4f", text: "#222", light: "#fffdf0", border: "#f0db4f" },
  sql:        { bg: "#e48900", text: "#fff", light: "#fff8ee", border: "#e48900" },
  python:     { bg: "#3572a5", text: "#fff", light: "#f0f6ff", border: "#3572a5" },
  java:       { bg: "#b07219", text: "#fff", light: "#fff8ee", border: "#b07219" },
  php:        { bg: "#4f5d95", text: "#fff", light: "#f4f5ff", border: "#4f5d95" },
  howto:      { bg: "#04aa6d", text: "#fff", light: "#f0fff8", border: "#04aa6d" },
  nocss:      { bg: "#397f76", text: "#fff", light: "#eef8f5", border: "#397f76" },
  c:          { bg: "#555555", text: "#fff", light: "#f5f5f5", border: "#555" },
  cpp:        { bg: "#f34b7d", text: "#fff", light: "#fff0f5", border: "#f34b7d" },
  csharp:     { bg: "#178600", text: "#fff", light: "#f0fff0", border: "#178600" },
  react:      { bg: "#20232a", text: "#61dafb", light: "#f0faff", border: "#61dafb" },
  mysql:      { bg: "#00758f", text: "#fff", light: "#f0fbff", border: "#00758f" },
  jquery:     { bg: "#0769ad", text: "#fff", light: "#f0f6ff", border: "#0769ad" },
  excel:      { bg: "#1d6f42", text: "#fff", light: "#f0fff5", border: "#1d6f42" },
  xml:        { bg: "#f89820", text: "#fff", light: "#fff8ee", border: "#f89820" },
  django:     { bg: "#092e20", text: "#fff", light: "#f0fff5", border: "#092e20" },
  numpy:      { bg: "#4dabcf", text: "#fff", light: "#f0faff", border: "#4dabcf" },
  pandas:     { bg: "#150458", text: "#fff", light: "#f5f0ff", border: "#150458" },
  nextjs:     { bg: "#111827", text: "#fff", light: "#f3f4f6", border: "#111827" },
  tailwind:   { bg: "#06b6d4", text: "#fff", light: "#ecfeff", border: "#06b6d4" },
  docker:     { bg: "#2496ed", text: "#fff", light: "#eff6ff", border: "#2496ed" },
  kubernetes: { bg: "#326ce5", text: "#fff", light: "#eff4ff", border: "#326ce5" },
  fastapi:    { bg: "#009688", text: "#fff", light: "#e0f2f1", border: "#009688" },
  flutter:    { bg: "#02569b", text: "#fff", light: "#e1f5fe", border: "#02569b" },
  dart:       { bg: "#0075c2", text: "#fff", light: "#e3f2fd", border: "#0075c2" },
  redis:      { bg: "#dc382d", text: "#fff", light: "#fff1f0", border: "#dc382d" },
  graphql:    { bg: "#e10098", text: "#fff", light: "#fdf0f7", border: "#e10098" },
  pytorch:    { bg: "#ee4c2c", text: "#fff", light: "#fff2ef", border: "#ee4c2c" },
  solidity:   { bg: "#363636", text: "#fff", light: "#f5f5f5", border: "#363636" },
  ruby:       { bg: "#cc342d", text: "#fff", light: "#fff1f0", border: "#cc342d" },
  "system-design": { bg: "#4f46e5", text: "#fff", light: "#eef2ff", border: "#4f46e5" },
};

const preferredCourseOrder = [
  "intro-programming", "git", "html", "css", "tailwind", "javascript", "typescript", "react", "nextjs", "vue",
  "python", "fastapi", "django", "sql", "mysql", "postgresql", "mongodb", "redis", "graphql", "nodejs",
  "docker", "kubernetes", "flutter", "dart", "java", "kotlin", "swift", "c", "cpp", "csharp", "go", "rust",
  "ruby", "solidity", "system-design", "pytorch", "numpy", "pandas", "scipy", "ai", "gen-ai", "cybersecurity",
  "dsa", "aws", "bash", "php", "r", "jquery", "sass", "nocss", "xml", "excel", "howto", "tools",
];

function getCourseColor(courseId: string) {
  if (courseColors[courseId]) return courseColors[courseId];
  const bg = courseProfiles[courseId]?.color || courseColors.html.bg;
  return { bg, text: "#fff", light: `${bg}18`, border: bg };
}

const courseCategories: Record<string, string> = {
  html: "Web", css: "Web", javascript: "Web", nodejs: "Web", typescript: "Web", nocss: "Web", "intro-html-css": "Web",
  tailwind: "Web", nextjs: "Web",
  react: "Frameworks", angular: "Frameworks", angularjs: "Frameworks", vue: "Frameworks", bootstrap: "Frameworks", sass: "Frameworks", jquery: "Frameworks", django: "Frameworks",
  fastapi: "Backend", graphql: "Backend",
  flutter: "Mobile", dart: "Mobile",
  c: "Programming", cpp: "Programming", csharp: "Programming", python: "Programming", java: "Programming", kotlin: "Programming", swift: "Programming", go: "Programming", rust: "Programming", r: "Programming", php: "Programming", bash: "Programming", asp: "Programming", ruby: "Programming",
  sql: "Data", mysql: "Data", postgresql: "Data", mongodb: "Data", redis: "Data", numpy: "Data", pandas: "Data", scipy: "Data", excel: "Data", "data-science": "Data", dsa: "Data",
  docker: "DevOps", kubernetes: "DevOps",
  aws: "Cloud & AI", ai: "Cloud & AI", "gen-ai": "Cloud & AI", pytorch: "Cloud & AI",
  solidity: "Web3", "system-design": "Architecture",
  cybersecurity: "Security", git: "Tools", tools: "Tools", howto: "Tools", xml: "Tools", "intro-programming": "Learning",
};

function getCourseCategory(courseId: string): string {
  return courseCategories[courseId] || "Other";
}

function CourseIllustrationMark({ kind }: { kind: CourseIllustration }) {
  switch (kind) {
    case "terminal":
      return <><rect x="5" y="7" width="38" height="34" rx="5" /><path d="m12 18 7 6-7 6m12 0h9" /></>;
    case "database":
      return <><ellipse cx="24" cy="10" rx="15" ry="6" /><path d="M9 10v27c0 3 7 6 15 6s15-3 15-6V10M9 19c0 3 7 6 15 6s15-3 15-6M9 28c0 3 7 6 15 6s15-3 15-6" /></>;
    case "palette":
      return <><path d="M24 5C13 5 5 13 5 23c0 11 9 20 20 20h4a5 5 0 0 0 3-9 3 3 0 0 1 2-5h2a7 7 0 0 0 7-7C43 12 34 5 24 5Z" /><circle cx="15" cy="18" r="2" /><circle cx="24" cy="14" r="2" /><circle cx="33" cy="18" r="2" /></>;
    case "wrench":
      return <><path d="M39 9a12 12 0 0 1-15 15L11 37a5 5 0 0 1-7-7l13-13A12 12 0 0 1 32 2l-7 7 7 7 7-7Z" /><circle cx="8" cy="34" r="1" /></>;
    case "browser":
      return <><rect x="4" y="6" width="40" height="36" rx="4" /><path d="M4 15h40M10 10h1m5 0h1m5 0h1M10 21h11v15H10zm18 0h10m-10 6h10m-10 6h7" /></>;
    case "spreadsheet":
      return <><rect x="6" y="5" width="36" height="38" rx="3" /><path d="M6 15h36M6 24h36M6 33h36M18 15v28m12-28v28" /><path d="m10 10 3 3m0-3-3 3" /></>;
    case "cloud":
      return <><path d="M13 37h23a8 8 0 0 0 1-16 14 14 0 0 0-27-3 10 10 0 0 0 3 19Z" /><path d="M24 31V18m-6 6 6-6 6 6" /></>;
    case "server":
      return <><rect x="7" y="6" width="34" height="15" rx="3" /><rect x="7" y="27" width="34" height="15" rx="3" /><circle cx="13" cy="13" r="1" /><circle cx="13" cy="34" r="1" /><path d="M19 13h15m-15 21h15" /></>;
    case "network":
      return <><circle cx="24" cy="10" r="5" /><circle cx="11" cy="34" r="5" /><circle cx="37" cy="34" r="5" /><circle cx="24" cy="25" r="5" /><path d="m21 14-7 15m10-14v5m3-6 7 15M16 34h16" /></>;
    case "toolkit":
      return <><rect x="5" y="15" width="38" height="27" rx="4" /><path d="M17 15V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6m-26 8h38m-24 0v6h10v-6" /></>;
    case "shield":
      return <><path d="M24 4 40 10v12c0 10-7 17-16 22C15 39 8 32 8 22V10Z" /><path d="m16 24 5 5 11-12m-8-7v7" /></>;
    case "brackets":
      return <><path d="m18 12-12 12 12 12m12-24 12 12-12 12m-3-29-6 34" /></>;
  }
}

function CourseLogo({ courseId, size = "card" }: { courseId: string; size?: "menu" | "card" | "detail" | "hero" }) {
  const color = getCourseColor(courseId);
  const logo: CourseLogoAsset = courseLogos[courseId] || { illustration: "terminal" };
  const brandLogo = "path" in logo;

  return (
    <span className={`course-logo course-logo-${size} ${brandLogo ? "course-logo-brand" : "course-logo-custom"}`} style={{ borderColor: color.bg, color: color.bg }} aria-hidden="true">
      {brandLogo ? (
        <svg viewBox="0 0 24 24" focusable="false">
          <path fill={`#${logo.hex}`} d={logo.path} />
        </svg>
      ) : (
        <svg viewBox="0 0 48 48" focusable="false">
          <CourseIllustrationMark kind={logo.illustration} />
        </svg>
      )}
    </span>
  );
}

// ─── Code Block ───────────────────────────────────────────────────────────────
function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };
  return (
    <div className="my-4 rounded-lg overflow-hidden border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between bg-gray-800 px-4 py-2">
        <span className="text-xs text-gray-400 uppercase tracking-widest font-mono">{language || "code"}</span>
        <button
          onClick={copy}
          className="text-xs px-3 py-1 rounded bg-gray-700 text-gray-200 hover:bg-green-600 hover:text-white transition-colors"
        >
          {copied ? "✓ Copied!" : "Copy"}
        </button>
      </div>
      <pre className="bg-gray-900 text-green-300 p-4 overflow-x-auto text-sm leading-relaxed font-mono">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// ─── Content Renderer ─────────────────────────────────────────────────────────
function ContentRenderer({ section }: { section: ContentSection }) {
  return (
    <div className="mb-8">
      {section.heading && (
        <h2 className="text-2xl font-bold text-gray-800 mb-3 mt-6">{section.heading}</h2>
      )}
      {section.body && (
        <p className="text-gray-700 leading-relaxed mb-3 whitespace-pre-line">{section.body}</p>
      )}
      {section.list && (
        <ul className="list-disc list-inside space-y-1 mb-3 text-gray-700">
          {section.list.map((item, i) => (
            <li key={i} className="leading-relaxed">{item}</li>
          ))}
        </ul>
      )}
      {section.table && (
        <div className="overflow-x-auto mb-4">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-100">
                {section.table.headers.map((h, i) => (
                  <th key={i} className="border border-gray-300 px-4 py-2 text-left font-semibold text-gray-700">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, ri) => (
                <tr key={ri} className={ri % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="border border-gray-300 px-4 py-2 text-gray-700 font-mono text-xs">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {section.code && <CodeBlock code={section.code} language={section.language} />}
      {section.note && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-3 rounded-r-lg">
          <p className="text-yellow-800 text-sm"><span className="font-bold">📝 Note: </span>{section.note}</p>
        </div>
      )}
      {section.tip && (
        <div className="bg-green-50 border-l-4 border-green-500 p-4 my-3 rounded-r-lg">
          <p className="text-green-800 text-sm"><span className="font-bold">💡 Tip: </span>{section.tip}</p>
        </div>
      )}
      {section.warning && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 my-3 rounded-r-lg">
          <p className="text-red-800 text-sm"><span className="font-bold">⚠️ Warning: </span>{section.warning}</p>
        </div>
      )}
    </div>
  );
}

type PracticeExample = { heading: string; code: string; language?: string };

function buildTopicExample(topic: string, profile: (typeof courseProfiles)[string] | undefined): PracticeExample {
  const language = profile?.examples[0]?.language?.toLowerCase() || "text";
  const quotedTopic = JSON.stringify(topic);
  const examples: Record<string, string> = {
    html: `<article class="lesson-card">\n  <h2>${topic}</h2>\n  <p>Learn ${topic} with live interactive execution on SkillBase.</p>\n  <button onclick="alert('Mastering ${topic}!')">Run Demo 🚀</button>\n</article>`,
    css: `.topic-card {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  padding: 1.5rem;\n  border-radius: 12px;\n  background: linear-gradient(135deg, #0ea5e9, #6366f1);\n  color: white;\n  box-shadow: 0 10px 25px rgba(14, 165, 233, 0.3);\n}\n\n.topic-card:hover {\n  transform: translateY(-2px);\n}`,
    javascript: `// SkillBase JS Runtime - Topic: ${topic}\nconst topic = ${quotedTopic};\nconsole.log("⚡ Exploring:", topic);\n\nconst principles = ["Understand the Why", "Write the Code", "Inspect the Output"];\nprinciples.forEach((step, idx) => {\n  console.log(\`  \${idx + 1}. \${step}\`);\n});\n\nconst status = { topic, completed: true, xpEarned: 50 };\nconsole.log("Learner Progress:", status);`,
    typescript: `// SkillBase TypeScript 5.5 - Topic: ${topic}\ntype Check = { label: string; score: number };\n\nconst topic: string = ${quotedTopic};\nconst checks: Check[] = [\n  { label: "Understand the concept", score: 95 },\n  { label: "Execute live in terminal", score: 100 },\n];\n\nconsole.log("📘 TS Topic:", topic);\nchecks.forEach((c) => console.log(\`- \${c.label} (\${c.score}%)\`));`,
    python: `# SkillBase Python 3.12 Engine - Topic: ${topic}\ntopic = ${quotedTopic}\nprint(f"🐍 Learning: {topic}")\n\nmetrics = [85, 92, 98, 100]\nprint("Scores:", metrics)\nprint("Highest Score:", max(metrics))\nprint("Average Score:", sum(metrics) / len(metrics))\n\nprint("Status: Execution Successful! 🚀")`,
    sql: `SELECT id, name, email, xp, role\nFROM users\nWHERE xp >= 3500\nORDER BY xp DESC\nLIMIT 5;`,
    bash: `#!/usr/bin/env bash\n# SkillBase Interactive Terminal - Topic: ${topic}\nset -euo pipefail\n\necho "🐚 Running checks for: ${topic}..."\npwd\nls -la`,
    c: `#include <stdio.h>\n\nint main(void) {\n    printf("🔵 C23 Runtime: Exploring %s\\n", ${quotedTopic});\n    printf("Memory allocated safely on call stack.\\n");\n    return 0;\n}`,
    cpp: `#include <iostream>\n#include <string_view>\n\nint main() {\n    constexpr std::string_view topic = ${quotedTopic};\n    std::cout << "🔴 Modern C++23 Engine: " << topic << '\\n';\n    std::cout << "Zero-cost abstractions active.\\n";\n    return 0;\n}`,
    csharp: `using System;\n\nclass Program {\n    static void Main() {\n        string topic = ${quotedTopic};\n        Console.WriteLine($"🟢 C# 12 / .NET 8: {topic}");\n        Console.WriteLine("Running with 0 compile errors.");\n    }\n}`,
    go: `package main\n\nimport "fmt"\n\nfunc main() {\n    topic := ${quotedTopic}\n    fmt.Println("🐹 Go 1.22 Runtime:", topic)\n    fmt.Println("Goroutines & channels ready.")\n}`,
    rust: `fn main() {\n    let topic = ${quotedTopic};\n    println!("🦀 Rust 2024 Engine: {}", topic);\n    println!("Memory safety guaranteed without garbage collection.");\n}`,
    java: `public class Main {\n    public static void main(String[] args) {\n        String topic = ${quotedTopic};\n        System.out.println("☕ Java 21 LTS JVM: " + topic);\n        System.out.println("Virtual threads and records ready.");\n    }\n}`,
    php: `<?php\ndeclare(strict_types=1);\n$topic = ${quotedTopic};\necho "🐘 PHP 8.3 Engine: " . $topic . PHP_EOL;\necho "Execution completed successfully." . PHP_EOL;\n?>`,
    ruby: `# Ruby 3.3 YJIT - Topic: ${topic}\ntopic = ${quotedTopic}\nputs "💎 Ruby 3.3 Engine: #{topic}"\nitems = [1, 2, 3, 4, 5].map { |n| n * 10 }\nputs "Transformed: #{items.inspect}"`,
    swift: `import Foundation\nlet topic = ${quotedTopic}\nprint("🕊️ Swift 6 Engine: \(topic)")\nprint("Strict concurrency checks passed.")`,
    kotlin: `fun main() {\n    val topic = ${quotedTopic}\n    println("🎯 Kotlin 2.0 K2: $topic")\n    val items = listOf("Foundations", "Idioms", "Production")\n    println("Curriculum: $items")\n}`,
    dart: `void main() {\n  final topic = ${quotedTopic};\n  print("🎯 Dart 3.4 Runtime: $topic");\n  print("Sound null-safety verified.");\n}`,
    r: `topic <- ${quotedTopic}\ncat(paste("📊 R 4.4 Engine:", topic, "\\n"))\nscores <- c(88, 92, 97, 100)\nprint(summary(scores))`,
    solidity: `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.25;\n\ncontract TopicVerification {\n    string public topic = ${quotedTopic};\n    event TopicExplored(address indexed learner, string topic);\n}`,
    docker: `FROM alpine:3.19\nLABEL maintainer="SkillBase"\nENV TOPIC=${quotedTopic}\nCMD echo "Containerizing $TOPIC"`,
    kubernetes: `apiVersion: v1\nkind: Pod\nmetadata:\n  name: topic-runner\nspec:\n  containers:\n  - name: app\n    image: busybox\n    command: ["sh", "-c", "echo Mastering ${topic}"]`,
    graphql: `query InspectTopic {\n  topic(name: ${quotedTopic}) {\n    id\n    title\n    mastered\n  }\n}`,
    redis: `SET "topic:${topic.toLowerCase().replace(/[^a-z0-9]/g, "_")}" "completed" EX 3600\nGET "topic:${topic.toLowerCase().replace(/[^a-z0-9]/g, "_")}"`,
    mongodb: `db.topics.insertOne({\n  title: ${quotedTopic},\n  masteredAt: new Date(),\n  status: "active"\n});`,
    excel: `="Excel Modern: " & ${quotedTopic}\n=LET(data, A2:A10, FILTER(data, data > 50))`,
    json: `{"topic": ${quotedTopic}, "status": "active", "standardsCompliant": true}`,
    yaml: `topic: ${quotedTopic}\nstatus: production\nversion: 1.0`,
  };

  return {
    heading: `Apply ${topic}`,
    code: examples[language] || `// Practice: ${topic}\n// 1. Define the expected behavior according to language rules.\n// 2. Try an idiomatic example.\n// 3. Inspect output and handle edge cases.`,
    language,
  };
}

// ─── Glassmorphic Sidebar ───────────────────────────────────────────────────
function Sidebar({
  courseId,
  sections,
  activePath,
  collapsed,
  onToggle,
}: {
  courseId: string;
  sections: Section[];
  activePath: string;
  collapsed: boolean;
  onToggle: () => void;
}) {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const color = getCourseColor(courseId);
  const courseProfile = courseProfiles[courseId];
  const courseLabel = courseProfile?.label || courses.find((course) => course.id === courseId)?.label || courseId.toUpperCase();
  const courseIcon = courseProfile?.icon || courses.find((c) => c.id === courseId)?.icon || "📚";
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");

  const totalConcepts = sections.reduce((acc, s) => acc + s.items.length, 0);

  useEffect(() => {
    // Auto-expand sections that contain the active topic or expand all by default
    const expanded: Record<string, boolean> = {};
    sections.forEach((section) => {
      expanded[section.title] = true;
    });
    setExpandedSections(expanded);
  }, [sections]);

  const toggleSection = (title: string) => {
    setExpandedSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  // Filter sections by search query if user types in search box
  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return sections;
    const query = searchQuery.toLowerCase().trim();
    return sections
      .map((sec) => ({
        ...sec,
        items: sec.items.filter((item) => item.label.toLowerCase().includes(query)),
      }))
      .filter((sec) => sec.items.length > 0);
  }, [sections, searchQuery]);

  const matchedCount = filteredSections.reduce((acc: number, s: Section) => acc + s.items.length, 0);

  if (collapsed) {
    return (
      <aside
        aria-label="Collapsed course sidebar"
        className="glass-sidebar-root w-16 h-full text-slate-100 flex flex-col items-center py-4 gap-4 flex-shrink-0 select-none z-20"
      >
        <div className="glass-sidebar-aura">
          <div className="glass-sidebar-orb-top" style={{ backgroundColor: color.bg }} />
        </div>
        <button
          onClick={onToggle}
          title="Expand curriculum sidebar"
          className="relative z-10 w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg"
        >
          <span className="text-base">☰</span>
        </button>
        <button
          onClick={() => navigate(`/${courseId}/home`)}
          title={`${courseLabel} Home`}
          className="relative z-10 w-10 h-10 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-lg transition-all duration-200 hover:scale-105 shadow-inner"
        >
          {courseIcon}
        </button>
        <div className="w-8 h-[1px] bg-white/10 my-1 relative z-10" />
        <button
          onClick={() => navigate("/")}
          title="Return to Home Catalog"
          className="relative z-10 w-9 h-9 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all text-sm"
        >
          🏠
        </button>
        <button
          onClick={() => navigate("/leaderboard")}
          title="Leaderboard"
          className="relative z-10 w-9 h-9 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all text-sm"
        >
          🏆
        </button>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Course curriculum navigation"
      className="glass-sidebar-root w-72 h-full text-slate-100 flex flex-col flex-shrink-0 select-none z-20"
    >
      {/* Dynamic Ambient Glass Glow */}
      <div className="glass-sidebar-aura">
        <div className="glass-sidebar-orb-top" style={{ backgroundColor: color.bg }} />
        <div className="glass-sidebar-orb-bottom" style={{ backgroundColor: color.bg }} />
      </div>

      {/* Glass Header */}
      <div className="relative z-10 px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-3 flex-shrink-0 bg-white/[0.02]">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 shadow-lg border border-white/20"
            style={{
              background: `linear-gradient(135deg, ${color.bg}40 0%, rgba(255,255,255,0.05) 100%)`,
              boxShadow: `0 4px 16px -2px ${color.bg}30`,
            }}
          >
            {courseIcon}
          </div>
          <div className="min-w-0">
            <h2 className="font-bold text-sm text-white truncate tracking-tight">{courseLabel}</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: color.bg, boxShadow: `0 0 6px ${color.bg}` }}
              />
              <span className="text-[11px] text-slate-400 font-medium">
                {totalConcepts} atomic concepts
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={onToggle}
          title="Collapse sidebar"
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-slate-400 hover:text-white transition-all active:scale-95 flex-shrink-0"
        >
          <span className="text-xs">✕</span>
        </button>
      </div>

      {/* Glass Concept Search Bar */}
      <div className="relative z-10 px-3 pt-3 pb-2 flex-shrink-0">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search concepts..."
            className="w-full bg-white/[0.05] hover:bg-white/[0.08] focus:bg-white/[0.12] border border-white/10 focus:border-white/30 rounded-xl px-3 py-1.5 pl-8 text-xs text-white placeholder-slate-400 focus:outline-none transition-all duration-200 shadow-inner"
          />
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none">
            🔍
          </span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs"
            >
              ✕
            </button>
          )}
        </div>
        {searchQuery && (
          <div className="mt-1 px-1 flex items-center justify-between text-[10px] text-slate-400">
            <span>Filtered results</span>
            <span className="font-mono text-slate-300 font-semibold">{matchedCount} matches</span>
          </div>
        )}
      </div>

      {/* Navigation Sections */}
      <nav className="relative z-10 flex-1 px-2.5 py-1 overflow-y-auto glass-scroll space-y-1">
        {filteredSections.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-400 bg-white/[0.03] rounded-xl border border-white/5 my-2">
            No concepts match "{searchQuery}"
          </div>
        ) : (
          filteredSections.map((section: Section) => {
            const isExpanded = searchQuery.trim() ? true : (expandedSections[section.title] ?? true);
            return (
              <div key={section.title} className="mb-1">
                <button
                  type="button"
                  onClick={() => toggleSection(section.title)}
                  className="glass-accordion-header w-full flex items-center justify-between px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-slate-400 hover:text-slate-100 rounded-lg border border-transparent transition-all"
                >
                  <span className="truncate pr-2">{section.title}</span>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-white/10 text-slate-300 font-mono">
                      {section.items.length}
                    </span>
                    <span
                      className={`text-[9px] text-slate-400 transition-transform duration-200 inline-block ${
                        isExpanded ? "rotate-90" : "rotate-0"
                      }`}
                    >
                      ▶
                    </span>
                  </div>
                </button>
                {isExpanded && (
                  <div className="pl-1.5 pr-0.5 py-0.5 space-y-0.5 border-l border-white/5 ml-2 mt-0.5">
                    {section.items.map((item: NavItem) => {
                      const cleanActive = ("/" + activePath).toLowerCase().replace(/\/+$/, "");
                      const cleanItem = item.path.toLowerCase().replace(/\/+$/, "");
                      const isActive = cleanActive === cleanItem || activePath === item.path || "/" + activePath === item.path;
                      return (
                        <button
                          key={item.path}
                          type="button"
                          onClick={() => navigate(item.path)}
                          className={`glass-item-btn w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between group ${
                            isActive
                              ? "is-active text-white font-semibold"
                              : "text-slate-300 hover:text-white"
                          }`}
                          style={
                            isActive
                              ? {
                                  borderLeft: `3px solid ${color.bg}`,
                                  backgroundColor: "rgba(255, 255, 255, 0.12)",
                                }
                              : {}
                          }
                        >
                          <span className="truncate pr-2">{item.label}</span>
                          {isActive ? (
                            <span
                              className="w-1.5 h-1.5 rounded-full flex-shrink-0 animate-pulse"
                              style={{
                                backgroundColor: color.bg,
                                boxShadow: `0 0 8px ${color.bg}`,
                              }}
                            />
                          ) : (
                            <span className="text-slate-500 opacity-0 group-hover:opacity-100 text-[10px] transition-opacity">
                              →
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </nav>

      {/* Glass Footer Actions */}
      <div className="relative z-10 p-2.5 border-t border-white/10 flex-shrink-0 space-y-1 bg-white/[0.02]">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="glass-action-btn w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-white/[0.04] border border-white/5"
        >
          <span>🏠</span>
          <span className="truncate">Home Catalog</span>
        </button>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => navigate("/leaderboard")}
            className="glass-action-btn flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-white/[0.04] border border-white/5"
          >
            <span>🏆</span>
            <span className="truncate">Ranks</span>
          </button>
          {user && (
            <button
              type="button"
              onClick={() => navigate("/profile")}
              className="glass-action-btn flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-white/[0.04] border border-white/5"
            >
              <Avatar name={user.displayName} avatar={user.avatar} size="sm" />
              <span className="truncate">Profile</span>
            </button>
          )}
        </div>
        {user && (
          <button
            type="button"
            onClick={signOut}
            className="w-full text-center py-1 text-[11px] text-slate-500 hover:text-rose-400 transition-colors"
          >
            Sign out · {user.displayName}
          </button>
        )}
      </div>
    </aside>
  );
}

// ─── Topic Page ───────────────────────────────────────────────────────────────
function TopicPage() {
  const { courseId = "", "*": rest = "" } = useParams();
  const navigate = useNavigate();
  const fullPath = `${courseId}/${rest}`;
  const sections = sectionsByPath[courseId] || [];
  const color = getCourseColor(courseId);
  const courseProfile = courseProfiles[courseId];
  const courseLabel = courseProfile?.label || courses.find((course) => course.id === courseId)?.label || courseId.toUpperCase();
  const learner = useLearner();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const isKnownCourse = courses.some((course) => course.id === courseId) || !!sectionsByPath[courseId];
  if (!isKnownCourse) {
    return <NotFoundPage />;
  }

  useEffect(() => {
    learner.visitTopic(fullPath);
  }, [fullPath]);

  // Find content
  const content: TopicContent | undefined = allContent[fullPath];

  // Flatten all items for prev/next with robust path matching
  const allItems = sections.flatMap((s) => s.items);
  const normalizedPath = ("/" + fullPath).toLowerCase().replace(/\/+$/, "");
  let currentIdx = allItems.findIndex((item) => {
    const itemPath = item.path.toLowerCase().replace(/\/+$/, "");
    return itemPath === normalizedPath || decodeURIComponent(itemPath) === decodeURIComponent(normalizedPath);
  });
  if (currentIdx === -1 && rest) {
    const cleanRest = rest.toLowerCase().replace(/\/+$/, "");
    currentIdx = allItems.findIndex((item) => {
      const parts = item.path.split("/");
      const lastPart = parts[parts.length - 1]?.toLowerCase();
      return lastPart === cleanRest;
    });
  }
  const effectiveIdx = currentIdx >= 0 ? currentIdx : 0;
  const activeItem = allItems[effectiveIdx];
  const prevItem = effectiveIdx > 0 ? allItems[effectiveIdx - 1] : null;
  const nextItem = effectiveIdx < allItems.length - 1 ? allItems[effectiveIdx + 1] : null;

  // Generic fallback content
  const fallbackContent: TopicContent = {
    title: activeItem?.label || "Topic",
    intro: `This page covers ${activeItem?.label || "this topic"} in detail.`,
    sections: [
      {
        heading: "Overview",
        body: `${courseProfile?.overview || `Explore ${courseLabel} through practical examples.`} This lesson focuses on ${activeItem?.label || "this topic"}. Use the practice station below to experiment with course-specific examples.`,
      },
      {
        heading: "Key Concepts",
        body: "Use these course goals as a checklist while you work through the topic:",
        list: courseProfile?.goals || ["Identify the important syntax", "Try a small example", "Adapt the idea to a real task"],
      },
      {
        heading: "Put it to work",
        body: `Start with a small version of ${activeItem?.label || "the topic"}, then change one part at a time. Compare what you expected with what the program actually does.`,
        tip: "Make one deliberate change per run. Small experiments make cause and effect easier to see.",
      },
    ],
  };

  const displayContent = content || fallbackContent;
  const topicLabel = activeItem?.label || displayContent.title;
  const topicExamples: PracticeExample[] = [
    ...displayContent.sections
      .filter((section) => section.code)
      .map((section) => ({ heading: section.heading, code: section.code || "", language: section.language })),
    ...(courseProfile?.examples || []).map((example) => ({ heading: example.title, code: example.code, language: example.language })),
  ];
  if (topicExamples.length < 3) topicExamples.push(buildTopicExample(topicLabel, courseProfile));
  const practiceExamples = topicExamples.slice(0, 3);
  const relatedTopics = [prevItem?.label, nextItem?.label].filter((label): label is string => Boolean(label));
  const teacherLessonSections = buildTopicDetails(topicLabel, courseLabel, practiceExamples, relatedTopics);
  const extraReferenceSections = (content?.sections || []).filter(
    (s) => s.table || (s.code && s.code !== practiceExamples[0]?.code)
  );

  const completeContent: TopicContent = {
    ...displayContent,
    intro: `Explained simply, like a teacher talking to a friend. No dry textbook jargon.`,
    sections: [
      ...teacherLessonSections,
      ...(extraReferenceSections.length > 0 ? extraReferenceSections : []),
    ],
  };
  const topicCompleted = learner.data.completedTopics.includes(fullPath);
  const topicBookmarked = learner.data.bookmarkedTopics.includes(fullPath);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-black text-white">
      <Sidebar
        courseId={courseId}
        sections={sections}
        activePath={fullPath}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Content Scroll Area */}
      <main id="main-content-scroll" className="flex-1 h-screen overflow-y-auto min-w-0 bg-black text-white">
        {/* Top bar with quick navigation */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-3 border-b border-neutral-800 bg-black/90 text-white backdrop-blur shadow-sm">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-1.5 rounded-lg border border-neutral-800 hover:bg-neutral-900 text-neutral-300 transition-colors flex items-center gap-1.5 text-xs font-semibold shrink-0"
              title={sidebarCollapsed ? "Expand curriculum sidebar" : "Collapse curriculum sidebar"}
            >
              <span>☰</span>
              <span className="hidden sm:inline">{sidebarCollapsed ? "Curriculum" : "Collapse"}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors shrink-0"
            >
              🏠 Home
            </button>
            <span className="text-neutral-600 shrink-0">/</span>
            <button
              type="button"
              onClick={() => navigate(`/${courseId}/home`)}
              className="text-xs sm:text-sm font-semibold hover:underline shrink-0"
              style={{ color: color.bg }}
            >
              {courseLabel}
            </button>
            <span className="text-neutral-600 shrink-0">/</span>
            <span className="text-xs sm:text-sm text-neutral-300 truncate">{displayContent.title}</span>
          </div>

          {/* Quick jump navigation right at top */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => prevItem ? navigate(prevItem.path) : navigate(`/${courseId}/home`)}
              className="px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg border border-neutral-800 text-neutral-300 hover:bg-neutral-900 transition-all flex items-center gap-1 shadow-xs"
              title={prevItem ? `Previous: ${prevItem.label}` : `${courseLabel} Overview`}
            >
              <span>←</span>
              <span className="hidden md:inline">{prevItem ? prevItem.label : "Overview"}</span>
            </button>
            <button
              type="button"
              onClick={() => nextItem ? navigate(nextItem.path) : navigate(`/${courseId}/home`)}
              className="px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg text-white transition-all flex items-center gap-1 shadow-xs hover:opacity-95"
              style={{ backgroundColor: color.bg }}
              title={nextItem ? `Next: ${nextItem.label}` : `Complete ${courseLabel}`}
            >
              <span className="hidden md:inline">{nextItem ? nextItem.label : "Complete"}</span>
              <span>→</span>
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-8">
          {/* Page Title */}
          <div
            className="rounded-xl p-6 mb-8 bg-[#0a0a0a] border border-neutral-800"
            style={{ borderLeft: `4px solid ${color.bg}` }}
          >
            <h1 className="text-3xl font-bold text-white mb-2">{displayContent.title}</h1>
            <p className="text-lg text-neutral-400">{displayContent.intro}</p>
          </div>

          <div className="lesson-action-row">
            <button type="button" className={topicCompleted ? "lesson-state-button is-complete" : "lesson-state-button"} onClick={() => learner.toggleCompleted(fullPath)}>
              <span aria-hidden="true">{topicCompleted ? "✓" : "○"}</span>{topicCompleted ? "Completed" : "Mark complete"}
            </button>
            <button type="button" className={topicBookmarked ? "lesson-state-button is-bookmarked" : "lesson-state-button"} onClick={() => learner.toggleBookmark(fullPath)}>
              <span aria-hidden="true">{topicBookmarked ? "★" : "☆"}</span>{topicBookmarked ? "Saved" : "Bookmark"}
            </button>
            <span className="lesson-quality-signal">26-part guide · {practiceExamples.length} examples · {practiceExamples[0]?.language || courseId}</span>
          </div>

          <div className="topic-flow" aria-label={`Learning flow for ${topicLabel}`}>
            <span>{prevItem?.label || "Foundations"}</span><b aria-hidden="true">→</b><strong>{topicLabel}</strong><b aria-hidden="true">→</b><span>{nextItem?.label || "Practice project"}</span>
          </div>

          {/* Teacher's Masterclass Explanation */}
          <TeacherExplainer
            courseId={courseId}
            courseLabel={courseLabel}
            topicTitle={displayContent.title}
            intro={displayContent.intro}
            color={color}
          />

          {/* Sections */}
          {completeContent.sections.map((section, i) => (
            <ContentRenderer key={i} section={section} />
          ))}

          {/* Working Interactive Execution Terminal */}
          <ExecutionTerminal
            key={fullPath}
            courseId={courseId}
            courseLabel={courseLabel}
            topicTitle={displayContent.title}
            examples={practiceExamples}
            accentColor={color.bg}
          />

          <TopicQuiz key={`quiz-${fullPath}`} topic={topicLabel} course={courseLabel} onComplete={(score, total) => learner.recordQuiz(fullPath, score, total)} />

          <TopicProject key={`project-${fullPath}`} topic={topicLabel} course={courseLabel} onSave={(reflection) => learner.addProject({ title: `${topicLabel} mini project`, courseId, topicPath: fullPath, reflection })} />

          {/* Prev / Next Navigation - Always rendered with guaranteed actions */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-12 pt-6 border-t border-gray-200">
            {prevItem ? (
              <button
                type="button"
                onClick={() => navigate(prevItem.path)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold hover:opacity-90 transition-all shadow-md active:scale-95"
                style={{ backgroundColor: color.bg }}
              >
                ← Previous: {prevItem.label}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate(`/${courseId}/home`)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold border-2 border-slate-200 text-slate-700 bg-slate-50 hover:bg-slate-100 transition-all shadow-sm active:scale-95"
              >
                ← {courseLabel} Overview
              </button>
            )}

            {nextItem ? (
              <button
                type="button"
                onClick={() => navigate(nextItem.path)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold hover:opacity-90 transition-all shadow-md active:scale-95"
                style={{ backgroundColor: color.bg }}
              >
                Next: {nextItem.label} →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate(`/${courseId}/home`)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white transition-all shadow-lg active:scale-95 hover:opacity-95"
                style={{
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                }}
              >
                ✓ Complete {courseLabel} Course →
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────
function HomePage() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [courseMenuQuery, setCourseMenuQuery] = useState("");
  const [courseMenuOpen, setCourseMenuOpen] = useState(false);
  const [courseCategory, setCourseCategory] = useState("All courses");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const courseOrder = new Map(preferredCourseOrder.map((id, index) => [id, index]));
  const alphabetizedCourses = [...courses].sort((first, second) =>
    (courseOrder.get(first.id) ?? Number.MAX_SAFE_INTEGER) - (courseOrder.get(second.id) ?? Number.MAX_SAFE_INTEGER) ||
    first.label.localeCompare(second.label)
  );
  const filtered = alphabetizedCourses.filter(
    (c) => (courseCategory === "All courses" || getCourseCategory(c.id) === courseCategory) &&
      c.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (courseCategory === "All courses" || getCourseCategory(c.id) === courseCategory) &&
      c.id.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const menuCourses = alphabetizedCourses.filter((course) =>
    `${course.label} ${course.id}`.toLowerCase().includes(courseMenuQuery.toLowerCase())
  );

  useEffect(() => {
    if (!courseMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCourseMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [courseMenuOpen]);



  return (
    <div className="min-h-screen bg-black text-white selection:bg-neutral-800 selection:text-white">
      <div className="aurora" aria-hidden="true" />
      {/* Top Nav */}
      <header className={`bg-black text-white top-nav border-b border-neutral-900 ${scrolled ? "is-scrolled" : ""}`}>
        <div className="max-w-7xl mx-auto px-4 course-nav-anchor">
          <div className="flex items-center justify-between h-14">
            <BrandLogo
              theme="dark"
              size="md"
              onClick={() => navigate("/")}
              className="cursor-pointer"
            />
            <div className="home-nav-actions">
              {user ? (
                <>
                  <NavLink to="/leaderboard" className="account-nav-button">Leaderboard</NavLink>
                  <NavLink to="/profile" className="account-nav-button account-profile-link">
                    <Avatar name={user.displayName} avatar={user.avatar} size="sm" />
                    <span>Profile</span>
                  </NavLink>
                  <button type="button" className="account-nav-button" onClick={signOut}>Sign out</button>
                </>
              ) : (
                <>
                  <NavLink to="/profile" className="account-nav-button">Profile</NavLink>
                  <button type="button" className="account-nav-button" onClick={() => navigate("/login")}>Sign in</button>
                  <button type="button" className="account-nav-button account-signup-link" onClick={() => navigate("/signup")}>Create account</button>
                </>
              )}
              <button
                type="button"
                className="course-menu-trigger"
                aria-expanded={courseMenuOpen}
                aria-controls="course-catalog-panel"
                onClick={() => setCourseMenuOpen((open) => !open)}
              >
                <span>Browse courses</span>
                <span className="course-menu-count">{courses.length}</span>
                <span aria-hidden="true">{courseMenuOpen ? "−" : "+"}</span>
              </button>
            </div>
          </div>
          {courseMenuOpen && (
            <section id="course-catalog-panel" className="course-menu-panel" aria-label="All courses">
              <div className="course-menu-heading">
                <div>
                  <span className="course-menu-kicker">LEARNING CATALOG</span>
                  <h2>Choose your next skill</h2>
                  <p>{menuCourses.length} of {courses.length} courses</p>
                </div>
                <label className="course-menu-search">
                  <span className="sr-only">Filter courses</span>
                  <span aria-hidden="true">⌕</span>
                  <input
                    type="search"
                    value={courseMenuQuery}
                    onChange={(event) => setCourseMenuQuery(event.target.value)}
                    placeholder="Find a course"
                  />
                </label>
              </div>
              {menuCourses.length ? (
                <nav className="course-menu-grid" aria-label="Course links">
                  {menuCourses.map((course) => (
                    <button
                      type="button"
                      key={course.id}
                      onClick={() => navigate(`/${course.id}/home`)}
                      className="course-menu-link"
                    >
                      <CourseLogo courseId={course.id} size="menu" />
                      <span>{course.label}</span>
                      <span className="course-menu-arrow" aria-hidden="true">↗</span>
                    </button>
                  ))}
                </nav>
              ) : (
                <p className="course-menu-empty">No courses match that search.</p>
              )}
            </section>
          )}
        </div>
      </header>

      {/* Hero with 3D Glass Cuboid Refraction Background */}
      <section className="relative w-full bg-black text-white hero-stage overflow-hidden">
        <GlassHeroBackground>
          {/* Animated stats */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-8">
            <div className="stat-pill backdrop-blur-md bg-black/40 border border-white/20"><b className="text-white"><CountUp value={40} suffix="+" /></b><span>Courses</span></div>
            <div className="stat-pill backdrop-blur-md bg-black/40 border border-white/20"><b className="text-white"><CountUp value={1200} suffix="+" /></b><span>Lessons</span></div>
            <div className="stat-pill backdrop-blur-md bg-black/40 border border-white/20"><b className="text-white"><CountUp value={950} suffix="+" /></b><span>Examples</span></div>
            <div className="stat-pill backdrop-blur-md bg-black/40 border border-white/20"><b className="text-white"><CountUp value={100} suffix="%" /></b><span>Free</span></div>
          </div>
        </GlassHeroBackground>
      </section>

      {/* Animated skills ticker */}
      <div className="marquee-track overflow-hidden bg-gray-900 py-3 border-y border-gray-800">
        <div className="marquee" aria-hidden="true" style={{ gap: 0 }}>
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-6 pr-6 items-center">
              {["HTML5", "CSS3 Grid", "JavaScript ESNext", "React 19", "Python 3.12", "SQL", "PostgreSQL", "Node.js", "TypeScript", "Git", "C++", "Rust", "Go", "Docker", "Machine Learning"].map((skill) => (
                <span key={`${copy}-${skill}`} className="text-gray-400 text-xs md:text-sm font-bold tracking-widest uppercase whitespace-nowrap flex items-center gap-2">
                  <span>{skill}</span>
                  <span className="text-cyan-400 text-[10px]">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Featured 3D Learning Pathways Carousel */}
      <PathwaysCarousel />

      {/* Interactive Code Playground / Sandbox */}
      <InteractiveCodePlayground />

      {/* SkillBase Arena: Global Developer League */}
      <HomeArenaLeaderboard onNavigate={navigate} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-14" id="tutorials">
        <Reveal variant="zoom" className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-3 bg-neutral-900 text-neutral-300 border border-neutral-800">
            <span>📚</span> Interactive Tutorial Library
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Explore 40+ Hands-On Courses
          </h2>
          <p className="text-white font-medium mt-2 max-w-xl mx-auto text-sm md:text-base">
            Select any technology below to launch step-by-step interactive lessons, live code exercises, and topic quizzes.
          </p>
        </Reveal>

        {/* Interactive Category Pills Bar */}
        <div className="mb-8">
          <div className="category-pills-bar">
            {["All courses", "Web", "Frameworks", "Programming", "Data", "Cloud & AI", "Security", "Tools", "Learning"].map((cat) => {
              const count = cat === "All courses"
                ? courses.length
                : courses.filter((c) => getCourseCategory(c.id) === cat).length;
              const isActive = courseCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCourseCategory(cat)}
                  className={`category-pill ${isActive ? "is-active" : ""}`}
                >
                  <span>{cat}</span>
                  <span className="category-pill-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-4 mt-3 pt-2 text-xs text-white border-t border-neutral-800">
            <span>Showing <strong className="text-white font-bold">{filtered.length}</strong> available courses</span>
            {courseCategory !== "All courses" && (
              <button
                type="button"
                onClick={() => setCourseCategory("All courses")}
                className="text-neutral-300 hover:text-white hover:underline font-semibold"
              >
                Reset to all courses
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map((course, index) => {
            const color = getCourseColor(course.id);
            const sections = sectionsByPath[course.id] || [];
            const totalTopics = sections.reduce((acc, s) => acc + s.items.length, 0);
            return (
              <Reveal key={course.id} delay={(index % 10) * 45} variant="zoom" className="h-full">
                <Tilt3D className="h-full" max={14}>
                  <button
                    onClick={() => navigate(`/${course.id}/home`)}
                    className="group p-5 rounded-xl border border-neutral-800 hover:border-neutral-700 bg-[#0a0a0a] shadow-sm transition-all duration-200 flex flex-col items-center gap-3 text-center w-full h-full glow-border course-tile"
                  >
                    <CourseLogo courseId={course.id} size="card" />
                    <div>
                      <div className="font-bold text-white text-sm">{course.label}</div>
                      <div className="text-xs text-white/90 mt-1">{totalTopics} topics</div>
                    </div>
                    <div
                      className="text-xs font-semibold px-3 py-1 rounded-full text-white w-full"
                      style={{ backgroundColor: color.bg }}
                    >
                      Learn {course.label}
                    </div>
                  </button>
                </Tilt3D>
              </Reveal>
            );
          })}
        </div>

        {/* Feature Boxes */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {[
            { icon: "📚", title: "Comprehensive Tutorials", body: "Detailed explanations with examples for every topic from beginner to advanced level." },
            { icon: "💻", title: "Code Examples", body: "Every concept is illustrated with practical, runnable code examples you can copy and modify." },
            { icon: "🎯", title: "40+ Courses", body: "Languages, frameworks, data tools, cloud topics, and practical developer skills." },
          ].map((feature, index) => (
            <Reveal key={feature.title} delay={index * 110} variant="rise">
              <div className="feature-card p-6 text-center h-full bg-[#0a0a0a] border border-neutral-800 rounded-xl">
                <div className="text-4xl mb-3 bob">{feature.icon}</div>
                <h3 className="font-bold text-white text-lg mb-2">{feature.title}</h3>
                <p className="text-white/90 text-sm relative z-10 leading-relaxed">{feature.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 3D flip cards — hover to reveal the description */}
        <div className="mt-16">
          <Reveal>
            <h2 className="text-3xl font-bold text-center text-white mb-2">Start with a classic</h2>
            <p className="text-center text-white/90 mb-8 font-medium">Hover a card to flip it in 3D and read the full intro</p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {["html", "css", "javascript", "python"].map((id, index) => {
              const color = getCourseColor(id);
              const course = courses.find((c) => c.id === id);
              return (
                <Reveal key={id} delay={index * 90} variant="flip">
                  <div className="flip-card w-full">
                    <div className="flip-card-inner">
                      <div className="flip-face bg-[#0a0a0a] border border-neutral-800 text-white">
                        <CourseLogo courseId={id} size="detail" />
                        <span className="text-lg font-bold text-white">{course?.label}</span>
                        <span className="text-xs uppercase tracking-widest text-white/80">Hover to flip</span>
                      </div>
                      <div className="flip-face flip-back" style={{ backgroundColor: color.bg }}>
                        <span className="text-xs uppercase tracking-widest text-white/80">{course?.label} Tutorial</span>
                        <p className="text-sm leading-relaxed text-white">
                          Learn {course?.label} from the basics upward with guided lessons, runnable examples, and practice prompts you can copy and edit.
                        </p>
                        <button
                          onClick={() => navigate(`/${id}/home`)}
                          className="mt-auto text-xs font-bold text-white pressable bg-white/20 rounded-full px-3 py-1"
                        >
                          Start learning →
                        </button>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Course Detail Cards */}
        <div className="mt-16 space-y-8">
          {[
            { id: "html", desc: "HTML is the standard markup language for Web pages. With HTML you can create your own Website. HTML is easy to learn - You will enjoy it!" },
            { id: "css", desc: "CSS is the language we use to style an HTML document. CSS describes how HTML elements should be displayed. This tutorial will teach you CSS from basic to advanced." },
            { id: "javascript", desc: "JavaScript is the world's most popular programming language. JavaScript is the programming language of the Web. JavaScript is easy to learn." },
            { id: "python", desc: "Python is a popular programming language. Python can be used on a server to create web applications. Python can also be used alongside software to create workflows." },
            { id: "sql", desc: "SQL is a standard language for storing, manipulating and retrieving data in databases. Our SQL tutorial will teach you how to use SQL in: MySQL, SQL Server, MS Access, Oracle, Sybase, etc." },
            { id: "java", desc: "Java is a popular programming language, created in 1995. It is owned by Oracle, and more than 3 billion devices run Java. It is used for mobile, desktop, and web applications." },
            { id: "php", desc: "PHP is a server scripting language, and a powerful tool for making dynamic and interactive Web pages. PHP is a widely-used, free, and efficient alternative to competitors." },
            { id: "react", desc: "React is a JavaScript library for building user interfaces. React is used to build single-page applications. React allows us to create reusable UI components." },
          ].map((item) => {
            const color = courseColors[item.id] || courseColors.html;
            const course = courses.find((c) => c.id === item.id);
            return (
              <Reveal key={item.id} variant="rise-left">
                <div className="rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 shadow-sm border border-neutral-800 bg-[#0a0a0a] hover-lift feature-card">
                  <div className="relative z-10">
                    <CourseLogo courseId={item.id} size="detail" />
                  </div>
                  <div className="flex-1 relative z-10">
                    <h3 className="text-xl font-bold text-white mb-1">{course?.label} Tutorial</h3>
                    <p className="text-white/90 text-sm mb-4 leading-relaxed">{item.desc}</p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => navigate(`/${item.id}/home`)}
                        className="px-5 py-2 rounded-lg text-white font-semibold text-sm hover:opacity-90 transition-all shine pressable"
                        style={{ backgroundColor: color.bg }}
                      >
                        Start Learning →
                      </button>
                      <button
                        onClick={() => navigate(`/${item.id}/home`)}
                        className="px-5 py-2 rounded-lg font-semibold text-sm border-2 hover:opacity-80 transition-all pressable"
                        style={{ borderColor: color.bg, color: color.bg }}
                      >
                        View Examples
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white mt-16 py-10 px-4 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-8">
            <div>
              <h4 className="text-white font-bold mb-3">Web Development</h4>
              <div className="space-y-1 text-sm text-neutral-200">
                <button onClick={() => navigate("/html/home")} className="block hover:text-white transition-colors">HTML</button>
                <button onClick={() => navigate("/css/home")} className="block hover:text-white transition-colors">CSS</button>
                <button onClick={() => navigate("/javascript/home")} className="block hover:text-white transition-colors">JavaScript</button>
                <button onClick={() => navigate("/react/home")} className="block hover:text-white transition-colors">React</button>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3">Backend</h4>
              <div className="space-y-1 text-sm text-neutral-200">
                <button onClick={() => navigate("/python/home")} className="block hover:text-white transition-colors">Python</button>
                <button onClick={() => navigate("/java/home")} className="block hover:text-white transition-colors">Java</button>
                <button onClick={() => navigate("/php/home")} className="block hover:text-white transition-colors">PHP</button>
                <button onClick={() => navigate("/django/home")} className="block hover:text-white transition-colors">Django</button>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3">Data</h4>
              <div className="space-y-1 text-sm text-neutral-200">
                <button onClick={() => navigate("/sql/home")} className="block hover:text-white transition-colors">SQL</button>
                <button onClick={() => navigate("/mysql/home")} className="block hover:text-white transition-colors">MySQL</button>
                <button onClick={() => navigate("/numpy/home")} className="block hover:text-white transition-colors">NumPy</button>
                <button onClick={() => navigate("/pandas/home")} className="block hover:text-white transition-colors">Pandas</button>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3">Systems</h4>
              <div className="space-y-1 text-sm text-neutral-200">
                <button onClick={() => navigate("/c/home")} className="block hover:text-white transition-colors">C</button>
                <button onClick={() => navigate("/cpp/home")} className="block hover:text-white transition-colors">C++</button>
                <button onClick={() => navigate("/csharp/home")} className="block hover:text-white transition-colors">C#</button>
                <button onClick={() => navigate("/xml/home")} className="block hover:text-white transition-colors">XML</button>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3">Legal & Documents</h4>
              <div className="space-y-1 text-sm text-neutral-200">
                <button onClick={() => navigate("/legal")} className="block hover:text-white transition-colors">Legal Center (All Docs)</button>
                <button onClick={() => navigate("/terms")} className="block hover:text-white transition-colors">Terms & Conditions</button>
                <button onClick={() => navigate("/privacy")} className="block hover:text-white transition-colors">Privacy Policy</button>
                <button onClick={() => navigate("/cookies")} className="block hover:text-white transition-colors">Cookie Policy</button>
                <button onClick={() => navigate("/refund-policy")} className="block hover:text-white transition-colors">Refund Policy</button>
                <button onClick={() => navigate("/user-agreement")} className="block hover:text-white transition-colors">User Agreement</button>
              </div>
            </div>
          </div>
          <div className="border-t border-neutral-800 pt-6 text-center text-sm">
            <div className="flex justify-center mb-3">
              <BrandLogo
                theme="dark"
                size="md"
                showTagline
                tagline="NEXT-GEN LEARNING PLATFORM"
                onClick={() => navigate("/")}
              />
            </div>
            <p className="text-white font-medium">SkillBase • Small steps. Real code. A practice-first learning space.</p>
            <div className="flex flex-wrap justify-center items-center gap-3 mt-3 text-xs text-neutral-200">
              <span>© {new Date().getFullYear()} SkillBase Education Global Inc. All rights reserved.</span>
              <span>•</span>
              <button onClick={() => navigate("/legal")} className="hover:text-white transition-colors">Legal Center</button>
              <span>•</span>
              <button onClick={() => navigate("/terms")} className="hover:text-white transition-colors">Terms</button>
              <span>•</span>
              <button onClick={() => navigate("/privacy")} className="hover:text-white transition-colors">Privacy</button>
              <span>•</span>
              <button onClick={() => navigate("/cookies")} className="hover:text-white transition-colors">Cookies</button>
              <span>•</span>
              <button onClick={() => navigate("/refund-policy")} className="hover:text-white transition-colors">Refunds</button>
              <span>•</span>
              <button onClick={() => navigate("/user-agreement")} className="hover:text-white transition-colors">User Agreement</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── Course Home Page ─────────────────────────────────────────────────────────
function CourseHomePage() {
  const { courseId = "" } = useParams();
  const navigate = useNavigate();
  const sections = sectionsByPath[courseId] || [];
  const color = getCourseColor(courseId);
  const course = courses.find((c) => c.id === courseId);
  const profile = courseProfiles[courseId];
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const content = allContent[`${courseId}/home`];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-black text-white">
      <Sidebar
        courseId={courseId}
        sections={sections}
        activePath={`${courseId}/home`}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <main id="main-content-scroll" className="flex-1 h-screen overflow-y-auto min-w-0 bg-black text-white">
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center gap-3 px-6 py-3 border-b border-neutral-800 bg-black/90 text-white backdrop-blur shadow-sm">
          <button
            type="button"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1.5 rounded-lg border border-neutral-800 hover:bg-neutral-900 text-neutral-300 transition-colors flex items-center gap-1.5 text-xs font-semibold mr-1"
            title={sidebarCollapsed ? "Expand curriculum sidebar" : "Collapse curriculum sidebar"}
          >
            <span>☰</span>
            <span className="hidden sm:inline">{sidebarCollapsed ? "Curriculum" : "Collapse"}</span>
          </button>
          <button onClick={() => navigate("/")} className="text-sm text-neutral-400 hover:text-white transition-colors">🏠 Home</button>
          <span className="text-neutral-600">/</span>
          <span className="text-sm font-semibold" style={{ color: color.bg }}>{course?.label || courseId.toUpperCase()}</span>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-8">
          {/* Hero */}
          <Reveal variant="zoom">
            <div className="glow-border rounded-2xl">
              <div className="rounded-2xl p-8 mb-8 text-white relative overflow-hidden" style={{ backgroundColor: color.bg }}>
                <span className="hero-orb hero-orb-b" aria-hidden="true" />
                <div className="relative z-10">
                  <CourseLogo courseId={courseId} size="hero" />
                  <h1 className="text-4xl font-black mb-3">{course?.label} Tutorial</h1>
                  {(content?.intro || profile?.overview) && <p className="text-lg opacity-90">{content?.intro || profile?.overview}</p>}
                </div>
              </div>
            </div>
          </Reveal>

          {profile && (
            <Reveal delay={90} variant="rise">
              <section className="course-preview-panel glass" aria-label={`${course?.label} course preview`}>
                <div><span className="learning-kicker">COURSE PREVIEW</span><h2>What you will practice</h2></div>
                <ul>{profile.goals.map((goal) => <li key={goal}>{goal}</li>)}</ul>
                <p>{sections.flatMap((section) => section.items).length} lessons · course examples included · progress saved on this device</p>
              </section>
            </Reveal>
          )}

          {/* Teacher's Masterclass for Course */}
          <TeacherExplainer
            courseId={courseId}
            courseLabel={course?.label || courseId}
            topicTitle={`${course?.label || courseId} Foundations`}
            intro={content?.intro || profile?.overview}
            color={color}
          />

          {/* Content */}
          {content && content.sections.map((section, i) => (
            <ContentRenderer key={i} section={section} />
          ))}

          {/* Course Execution Terminal */}
          {profile?.examples && profile.examples.length > 0 && (
            <ExecutionTerminal
              courseId={courseId}
              courseLabel={course?.label || courseId}
              topicTitle={`${course?.label || courseId} Playground`}
              examples={profile.examples.map((ex) => ({ heading: ex.title, code: ex.code, language: ex.language }))}
              accentColor={color.bg}
            />
          )}

          {/* Topic grid */}
          <h2 className="text-2xl font-bold text-gray-800 mt-10 mb-5">All {course?.label} Topics</h2>
          <div className="space-y-6">
            {sections.map((section, si) => (
              <Reveal key={section.title} delay={si * 70} variant="rise">
                <div>
                  <h3 className="text-lg font-bold mb-3 pb-2 border-b-2" style={{ borderColor: color.bg, color: color.bg }}>
                    {section.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                    {section.items.map((item) => (
                      <button
                        key={item.path}
                        onClick={() => navigate(item.path)}
                        className="text-left px-4 py-2.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:border-gray-400 hover:bg-gray-50 transition-all hover:shadow-sm flex items-center gap-2 pressable"
                      >
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: color.bg }} />
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Start button */}
          {sections.length > 0 && sections[0].items.length > 0 && (
            <div className="mt-10 text-center">
              <button
                onClick={() => navigate(sections[0].items[0].path)}
                className="px-8 py-4 rounded-xl text-white font-bold text-lg hover:opacity-90 transition-all shadow-lg shine pressable"
                style={{ backgroundColor: color.bg }}
              >
                Start {course?.label} Tutorial →
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// ─── App Router ───────────────────────────────────────────────────────────────
function AppRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/signup" element={<AuthPage mode="signup" />} />
      <Route path="/leaderboard" element={<LeaderboardPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/legal" element={<LegalIndexPage />} />
      <Route path="/terms" element={<LegalDocumentPage docId="terms" />} />
      <Route path="/privacy" element={<LegalDocumentPage docId="privacy" />} />
      <Route path="/cookies" element={<LegalDocumentPage docId="cookies" />} />
      <Route path="/refund-policy" element={<LegalDocumentPage docId="refund-policy" />} />
      <Route path="/user-agreement" element={<LegalDocumentPage docId="user-agreement" />} />
      <Route path="/legal/:docId" element={<LegalDocumentPage />} />
      <Route path="/:courseId/home" element={<CourseHomePage />} />
      <Route path="/:courseId/*" element={<TopicPage />} />
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

/**
 * ScrollChrome — global scroll affordances: a top progress bar, a
 * back-to-top button, and a scroll cue. Both read the same scroll
 * position so they stay perfectly in sync.
 */
function ScrollChrome() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = (e?: Event) => {
      const scrollEl = document.getElementById("main-content-scroll");
      const target = e?.target;
      const el = (target instanceof HTMLElement) ? target : (scrollEl || document.documentElement);
      const scrollTop = el.scrollTop || window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = el.scrollHeight || document.documentElement.scrollHeight;
      const clientHeight = el.clientHeight || window.innerHeight;
      const scrollable = scrollHeight - clientHeight;
      setProgress(scrollable > 0 ? Math.min(scrollTop / scrollable, 1) : 0);
      setShowTop(scrollTop > 350);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const toTop = () => {
    const mainEl = document.getElementById("main-content-scroll");
    if (mainEl) {
      mainEl.scrollTo({ top: 0, behavior: "smooth" });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div
        className="scroll-progress"
        style={{ ["--scroll-progress" as string]: progress } as CSSProperties}
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      />
      {/* From Uiverse.io by waliddu001 */}
      <button
        type="button"
        className={`button uiverse-top-btn ${showTop ? "is-visible" : ""}`}
        onClick={toTop}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <svg viewBox="0 0 384 512" className="svgIcon">
          <path
            d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"
          />
        </svg>
      </button>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <AsciiCursor color="#ffffff" size={14} spread={1} persistence={0.35} enableBloom={true} bloomRadius={2} />
      <ScrollChrome />
      <AuthProvider>
        <LearnerProvider>
          <AppRoutes />
          <CookieConsent />
        </LearnerProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
