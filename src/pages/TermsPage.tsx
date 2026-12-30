import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";

interface Section {
  id: string;
  title: string;
  badge?: string;
  icon: string;
  content: React.ReactNode;
}

export default function TermsPage() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("acceptance");
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const sections: Section[] = [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      badge: "Core",
      icon: "📜",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            By accessing or using <strong className="text-white">SkillBase</strong> ("the Platform", "we", "our", or "us"), you agree to be bound by these Terms and Conditions ("Terms"). If you do not agree to these Terms in their entirety, you must discontinue your use of our services immediately.
          </p>
          <p>
            These Terms apply to all visitors, registered learners, software developers, educators, and others who access or utilize our comprehensive interactive programming tutorials, code sandboxes, assessment engines, and certification trackers.
          </p>
          <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-indigo-200 text-xs">
            💡 <strong>Educational Commitment:</strong> SkillBase is built with a practice-first pedagogical mission. Our services are engineered to empower individuals worldwide with verified technological literacy and practical development skills.
          </div>
        </div>
      ),
    },
    {
      id: "eligibility",
      title: "2. Eligibility & Accounts",
      icon: "👤",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            You must be at least 13 years of age (or the minimum legal age of digital consent in your jurisdiction) to create an account or use interactive features. By registering, you warrant that all information provided is accurate, current, and complete.
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2 text-slate-300">
            <li><strong>Credential Confidentiality:</strong> You are responsible for safeguarding your authentication credentials and any activity conducted under your account.</li>
            <li><strong>Single Identity:</strong> Creating automated, bot-driven, or duplicate accounts to artificially boost rank on leaderboards is strictly prohibited.</li>
            <li><strong>Breach Notification:</strong> You must promptly notify SkillBase administrators of any unauthorized use or security vulnerability discovered on your profile.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "educational-scope",
      title: "3. Educational Nature & Content",
      icon: "🎓",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            SkillBase offers curriculum covering 59+ programming languages, modern frameworks, data systems, and cloud infrastructure. All curriculum, code examples, quizzes, and projects are created for rigorous educational, training, and self-study purposes.
          </p>
          <p>
            While our pedagogical engineers continuously update course material to match contemporary standards (e.g. Python 3.12+, React 19, Modern ECMAScript, Go 1.22+), technological specifications change rapidly. We encourage cross-verifying mission-critical production decisions with official vendor documentation.
          </p>
        </div>
      ),
    },
    {
      id: "code-execution",
      title: "4. Interactive Code Execution & Sandboxes",
      badge: "Crucial",
      icon: "⚡",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            Our interactive coding stations and in-browser execution terminals allow users to experiment with live code directly on their client machines. By using these tools, you agree:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-emerald-400 font-bold block mb-1">✔ Permitted Use</span>
              <p className="text-xs text-slate-400">
                Writing, testing, refactoring, profiling, and experimenting with educational software code, algorithmic problem sets, and web components.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-800/40">
              <span className="text-rose-400 font-bold block mb-1">✖ Strictly Prohibited</span>
              <p className="text-xs text-slate-400">
                Executing malicious payloads, denial-of-service simulations, credential scraping, cryptocurrency mining, or probing platform infrastructure.
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-400">
            Client-side sandboxes operate under restricted browser security contexts. SkillBase reserves the right to terminate client sessions exhibiting abusive memory or execution profiles.
          </p>
        </div>
      ),
    },
    {
      id: "intellectual-property",
      title: "5. Intellectual Property & Attribution",
      icon: "🛡️",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            The SkillBase branding, logo marks, visual designs, course structure, atomic concept maps, and proprietary software interfaces are owned by SkillBase and protected by international copyright and intellectual property laws.
          </p>
          <p>
            <strong>Your Code Remains Yours:</strong> Any code snippets, reflections, mini-projects, or personal notes authored by you in the course of your learning remain your personal intellectual property. SkillBase does not claim ownership over solutions you write in our exercises.
          </p>
          <p>
            Open-source code snippets embedded within tutorials are distributed under permissive licenses (such as MIT, Apache 2.0, or BSD-3) and respect original ecosystem creators.
          </p>
        </div>
      ),
    },
    {
      id: "community-conduct",
      title: "6. Leaderboard & Fair Play Conduct",
      icon: "🏆",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            SkillBase maintains real-time rankings, knowledge milestones, and achievement badges to foster collaborative learning. Users agree to engage in fair, ethical conduct:
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2 text-slate-300">
            <li>No exploiting API endpoints or script injections to manipulate XP totals or completion timestamps.</li>
            <li>No offensive, defamatory, or discriminatory user avatars or display names.</li>
            <li>Accounts found falsifying assessments will have their badges revoked and ranking reset.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "caching-cdn",
      title: "7. CDN & Browser Cache Operation",
      icon: "🚀",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            To deliver instantaneous page loads globally, SkillBase utilizes Content Delivery Networks (CDNs) and aggressive local browser cache policies. By using the site, you acknowledge:
          </p>
          <p>
            Static assets, runtime icons, and course syllabi may be cached in your local browser cache (via Cache-Control headers and local web storage). You can refresh or flush this cache at any time via browser settings without impairing platform access.
          </p>
        </div>
      ),
    },
    {
      id: "disclaimer",
      title: "8. Disclaimer of Warranties",
      badge: "Legal Notice",
      icon: "⚖️",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p className="uppercase text-xs tracking-wider text-amber-300 font-semibold">
            Provided "As-Is" and "As-Available"
          </p>
          <p>
            SkillBase makes no warranties of any kind, express or implied, regarding the accuracy, completeness, uptime, or merchantability of the tutorials or code execution engines. We do not guarantee that interactive tutorials will be uninterrupted, error-free, or devoid of bugs.
          </p>
        </div>
      ),
    },
    {
      id: "liability",
      title: "9. Limitation of Liability",
      icon: "🛑",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            To the maximum extent permitted by applicable law, SkillBase, its founders, contributors, and affiliates shall not be liable for any direct, indirect, incidental, special, or consequential damages resulting from your use of or inability to use the Platform, including loss of data or code.
          </p>
        </div>
      ),
    },
    {
      id: "modifications",
      title: "10. Updates & Termination",
      icon: "🔄",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            We reserve the right to modify these Terms at any time. When material changes occur, we will update the "Last Revised" date at the top of this document. Continued use of SkillBase after modifications constitute binding acceptance of the revised Terms.
          </p>
          <p>
            You may terminate your agreement with SkillBase at any time by ceasing usage and requesting deletion of your learner profile.
          </p>
        </div>
      ),
    },
    {
      id: "contact",
      title: "11. Contact & Legal Inquiries",
      icon: "📬",
      content: (
        <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
          <p>
            For inquiries regarding these Terms and Conditions or intellectual property permissions, contact our legal counsel:
          </p>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <p className="text-white font-medium">SkillBase Legal & Compliance Department</p>
            <p className="text-slate-400 text-xs">Email: <span className="text-cyan-400 font-mono">legal@skillbase.dev</span></p>
            <p className="text-slate-400 text-xs">Physical: SkillBase Education Global Inc., 100 Innovation Way, Suite 400</p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500/30">
      {/* Background Aurora Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[20%] w-[600px] h-[500px] rounded-full bg-cyan-600/10 blur-[130px]" />
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[140px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[500px] rounded-full bg-emerald-600/10 blur-[140px]" />
      </div>

      {/* Top Header */}
      <header className="relative z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <BrandLogo theme="dark" size="md" onClick={() => navigate("/")} className="cursor-pointer" />
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 pl-4 border-l border-white/10">
              <button onClick={() => navigate("/")} className="hover:text-white transition-colors">
                Home
              </button>
              <span>/</span>
              <span className="text-slate-200 font-medium">Terms and Conditions</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/privacy")}
              className="text-xs text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/5 transition-all"
            >
              Privacy Policy →
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-110 transition-all shadow-md"
            >
              Start Learning
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative z-10 pt-12 pb-10 px-4 sm:px-6 border-b border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-4">
            <span>⚖️</span> Official Legal Agreement
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Terms & Conditions of Service
          </h1>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Please read these terms carefully before accessing SkillBase tutorials, in-browser execution runtimes, and learning analytics.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-6 text-xs text-slate-400 font-mono">
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
              Effective Date: October 2026
            </span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
              Version: 2.4.0 (Global)
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              ● Active & Enforced
            </span>
          </div>

          <div className="flex justify-center gap-2.5 mt-6">
            <button
              type="button"
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-center gap-1.5"
            >
              <span>🖨️</span> Print Terms
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-center gap-1.5"
            >
              <span>🔗</span> {copiedLink ? "Link Copied!" : "Share Link"}
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Quick Table of Contents Sidebar (Desktop) */}
          <aside className="lg:col-span-4 hidden lg:block">
            <div className="sticky top-24 p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-xl space-y-4">
              <div>
                <h2 className="text-xs uppercase font-mono tracking-wider font-bold text-slate-400">
                  Document Navigation
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">Jump to specific legal clause</p>
              </div>

              <nav className="space-y-1 max-h-[60vh] overflow-y-auto pr-1">
                {sections.map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => scrollTo(section.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-all ${
                        isActive
                          ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                          : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                      }`}
                    >
                      <span className="truncate pr-2">
                        {section.icon} {section.title}
                      </span>
                      {section.badge && (
                        <span className="text-[9px] uppercase px-1.5 py-0.2 rounded bg-white/10 font-mono text-slate-300">
                          {section.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => navigate("/privacy")}
                  className="w-full py-2 px-3 rounded-xl text-xs font-semibold text-center bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 transition-all"
                >
                  View Privacy Policy →
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="w-full py-2 px-3 rounded-xl text-xs text-center text-slate-400 hover:text-white transition-colors"
                >
                  Return to Course Catalog
                </button>
              </div>
            </div>
          </aside>

          {/* Clauses Content */}
          <div className="lg:col-span-8 space-y-6">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 p-6 sm:p-7 rounded-2xl bg-slate-900/50 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all shadow-lg"
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl p-2 rounded-xl bg-white/5 border border-white/10">
                      {section.icon}
                    </span>
                    <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      {section.title}
                    </h2>
                  </div>
                  {section.badge && (
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                      {section.badge}
                    </span>
                  )}
                </div>

                {section.content}
              </section>
            ))}

            {/* Bottom Acknowledgment Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/40 border border-emerald-500/30 text-center space-y-3">
              <span className="text-3xl">🤝</span>
              <h3 className="text-lg font-bold text-white">Ready to begin your learning journey?</h3>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                By participating in SkillBase, you are joining an enthusiastic international community of programmers, developers, and educators.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-110 shadow-lg transition-all"
                >
                  Accept & Explore 59+ Courses →
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/privacy")}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                >
                  Read Privacy Policy
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-slate-950 py-8 px-4 sm:px-6 mt-16 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} SkillBase Education Global Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <button onClick={() => navigate("/terms")} className="text-slate-400 hover:text-white transition-colors">Terms of Service</button>
            <button onClick={() => navigate("/privacy")} className="text-slate-400 hover:text-white transition-colors">Privacy Policy</button>
            <button onClick={() => navigate("/")} className="text-slate-400 hover:text-white transition-colors">Curriculum</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
