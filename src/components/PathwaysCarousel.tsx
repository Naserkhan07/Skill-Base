import { useNavigate } from "react-router-dom";
import { Carousel } from "./Carousel";
import { Tilt3D } from "./Motion";

export interface PathwayItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  duration: string;
  lessonsCount: number;
  projectsCount: number;
  primaryCourse: string;
  accentColor: string;
  gradient: string;
  icon: string;
  skills: string[];
  description: string;
}

export const pathways: PathwayItem[] = [
  {
    id: "fullstack-architect",
    title: "Full-Stack Web Architect",
    tagline: "Build end-to-end modern web applications from scratch.",
    category: "Web Development",
    level: "All Levels",
    duration: "45 Hours",
    lessonsCount: 140,
    projectsCount: 12,
    primaryCourse: "html",
    accentColor: "#ffffff",
    gradient: "linear-gradient(135deg, #18181b 0%, #27272a 50%, #09090b 100%)",
    icon: "🌐",
    skills: ["HTML5", "Modern CSS", "JavaScript", "React", "Node.js"],
    description: "Master the full web stack. Learn responsive layouts, component architectures, asynchronous data streaming, and RESTful APIs with hands-on projects.",
  },
  {
    id: "ai-python-engineering",
    title: "AI & Python Data Science",
    tagline: "Unlock machine learning, analytics, and intelligent automation.",
    category: "AI & Data Science",
    level: "All Levels",
    duration: "38 Hours",
    lessonsCount: 110,
    projectsCount: 10,
    primaryCourse: "python",
    accentColor: "#ffffff",
    gradient: "linear-gradient(135deg, #27272a 0%, #1f1f23 50%, #09090b 100%)",
    icon: "🤖",
    skills: ["Python 3.12", "NumPy", "Pandas", "SciPy", "Gen-AI"],
    description: "Go from fundamental Python programming to numerical computing, exploratory data analytics, neural model prompts, and real-time visualization dashboards.",
  },
  {
    id: "database-cloud-mastery",
    title: "Database Architect & SQL",
    tagline: "Design resilient databases, write lightning queries, and model complex data.",
    category: "Data & Systems",
    level: "Intermediate",
    duration: "32 Hours",
    lessonsCount: 88,
    projectsCount: 8,
    primaryCourse: "sql",
    accentColor: "#ffffff",
    gradient: "linear-gradient(135deg, #1f1f23 0%, #27272a 50%, #09090b 100%)",
    icon: "⚡",
    skills: ["SQL", "MySQL", "PostgreSQL", "MongoDB", "Data Modeling"],
    description: "Master relational schema design, indexing strategies, recursive CTEs, window functions, and NoSQL document storage for high-concurrency systems.",
  },
  {
    id: "modern-reactive-ui",
    title: "Next-Gen Frontend & React",
    tagline: "Craft high-performance, accessible, and cinematic web interfaces.",
    category: "Frontend UI/UX",
    level: "Intermediate",
    duration: "30 Hours",
    lessonsCount: 95,
    projectsCount: 14,
    primaryCourse: "react",
    accentColor: "#ffffff",
    gradient: "linear-gradient(135deg, #27272a 0%, #18181b 50%, #09090b 100%)",
    icon: "✨",
    skills: ["React 19", "TypeScript", "Tailwind CSS", "Animations", "UI Patterns"],
    description: "Design fluid user interactions, micro-animations, glassmorphic themes, state management pipelines, and robust TypeScript applications.",
  },
  {
    id: "systems-performance",
    title: "High-Performance Systems",
    tagline: "Conquer low-level memory, concurrency, and algorithm design.",
    category: "Core Engineering",
    level: "Advanced",
    duration: "50 Hours",
    lessonsCount: 120,
    projectsCount: 15,
    primaryCourse: "cpp",
    accentColor: "#ffffff",
    gradient: "linear-gradient(135deg, #18181b 0%, #27272a 50%, #09090b 100%)",
    icon: "🚀",
    skills: ["C++", "C", "Data Structures", "Algorithms", "Memory Ops"],
    description: "Deep dive into pointer mechanics, cache locality, memory management, multi-threaded pipelines, and foundational computational problem solving.",
  },
];

export function PathwaysCarousel() {
  const navigate = useNavigate();

  return (
    <section className="pathways-carousel-section py-16 px-4 relative overflow-hidden bg-black text-white" id="pathways">
      {/* Background ambient lighting - dark neutral */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-neutral-800/20 blur-3xl" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-neutral-900/40 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-3 bg-neutral-900 text-neutral-300 border border-neutral-800">
            <span>✨</span> Curated Structured Journeys
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Featured <span className="text-white">Learning Pathways</span>
          </h2>
          <p className="text-neutral-400 mt-2 max-w-2xl mx-auto text-sm md:text-base">
            Follow battle-tested curricula designed by industry engineers. Step-by-step from day one to production-ready confidence.
          </p>
        </div>

        {/* 3D Multi-Card Carousel */}
        <div className="carousel-wrapper">
          <Carousel
            ariaLabel="Learning Pathways"
            className="pathway-carousel-root"
            autoPlay={true}
            interval={6000}
          >
            {pathways.map((pathway) => (
              <div key={pathway.id} className="pathway-slide-content w-full max-w-3xl mx-auto px-2">
                <Tilt3D max={8} glare={true} scale={1.01} className="w-full">
                  <div className="pathway-card glow-border relative overflow-hidden">
                    {/* Top ambient banner stripe */}
                    <div
                      className="pathway-banner-bg"
                      style={{ background: pathway.gradient }}
                    >
                      <div className="flex items-center justify-between px-6 py-4">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl p-2 rounded-xl bg-white/20 backdrop-blur-md shadow-inner">
                            {pathway.icon}
                          </span>
                          <div>
                            <span className="text-xs uppercase font-extrabold tracking-widest text-white/80 block">
                              {pathway.category}
                            </span>
                            <span className="text-sm font-semibold text-white">
                              {pathway.level}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="px-3 py-1 rounded-full bg-black/30 backdrop-blur-md text-xs font-mono font-bold text-white border border-white/20">
                            ⏱️ {pathway.duration}
                          </div>
                          <div className="px-3 py-1 rounded-full bg-black/30 backdrop-blur-md text-xs font-mono font-bold text-white border border-white/20">
                            🎯 {pathway.projectsCount} Projects
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Content Body */}
                    <div className="pathway-body p-6 md:p-8">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-2xl md:text-3xl font-black text-slate-100 mb-1">
                            {pathway.title}
                          </h3>
                          <p className="text-slate-300 font-medium text-sm md:text-base">
                            {pathway.tagline}
                          </p>
                        </div>

                        <button
                          onClick={() => navigate(`/${pathway.primaryCourse}/home`)}
                          className="pathway-cta-btn flex-shrink-0"
                          style={{
                            background: pathway.gradient,
                            boxShadow: `0 8px 24px -6px ${pathway.accentColor}88`,
                          }}
                        >
                          <span>Explore Pathway</span>
                          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                          </svg>
                        </button>
                      </div>

                      <p className="text-slate-400 text-sm leading-relaxed mb-6">
                        {pathway.description}
                      </p>

                      {/* Included Skills & Badges */}
                      <div className="pt-4 border-t border-slate-700/50 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">
                            Stack:
                          </span>
                          {pathway.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-800/80 text-slate-200 border border-slate-700/80"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                          <span>📚 {pathway.lessonsCount} lessons</span>
                          <span>🏆 Verified Badge</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tilt3D>
              </div>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
